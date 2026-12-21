/* AunuTutor — Cloudflare Worker
   Serves the SPA and proxies study requests to the AunuCore AI Gateway.
   The gateway demo key lives only in the GATEWAY_API_KEY secret.
   Optional Google sign-in (guest-first): enabled when GOOGLE_CLIENT_ID,
   GOOGLE_CLIENT_SECRET and SESSION_SECRET secrets are present. */

import { PAGE_HTML } from './page.js';

const GATEWAY_URL = 'https://api.glx.qzz.io/v1/chat/completions';
/* Primary: the gateway's free model ($0). Fallbacks are cheap paid models
   used only when the free model's legs are rate-limited or consent-blocked;
   the demo account carries a small balance for this. */
const MODEL_CHAIN = ['mimo-v2-6-flash', 'mimo-v2-5', 'deepseek-v4-flash'];
const ORIGIN = 'https://tutor.aunucore.cv';

/* ---------------- rate limiting ----------------
   Primary: a Durable Object per client IP (globally consistent counters).
   Fallback: per-isolate in-memory buckets if the DO binding is absent. */
export class RateLimiter {
  constructor(state, env) { this.state = state; this.env = env; }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/daily') return this.daily(url);
    const minLimit = parseInt(url.searchParams.get('min') || '20', 10);
    const dayLimit = parseInt(url.searchParams.get('day') || '200', 10);
    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);
    let rec = await this.state.storage.get('rec');
    if (!rec) rec = { minute: [], day: '', dayCount: 0 };
    rec.minute = rec.minute.filter(t => now - t < 60000);
    if (rec.day !== day) { rec.day = day; rec.dayCount = 0; }
    let limited = false;
    if (rec.minute.length >= minLimit || rec.dayCount >= dayLimit) {
      limited = true;
    } else {
      rec.minute.push(now);
      rec.dayCount += 1;
    }
    await this.state.storage.put('rec', rec);
    return new Response(JSON.stringify({ limited }), { headers: { 'Content-Type': 'application/json' } });
  }
  /* Daily question: one DO instance per calendar date. blockConcurrencyWhile
     serializes get-or-create, so exactly one question is ever generated per
     date — every visitor sees the identical question all day. The record is
     mirrored to KV as daily:YYYY-MM-DD. */
  async daily(url) {
    const date = url.searchParams.get('date');
    const lang = url.searchParams.get('lang') === 'id' ? 'id' : 'en';
    const rec = await this.state.blockConcurrencyWhile(async () => {
      let r = await this.state.storage.get('dailyrec');
      if (r && r.date === date && r.en && r.id) return r;
      if (this.env && this.env.USERS) {
        const kv = await this.env.USERS.get('daily:' + date, 'json').catch(() => null);
        if (kv && kv.en && kv.id) {
          await this.state.storage.put('dailyrec', kv);
          return kv;
        }
      }
      const topic = dailyTopicFor(date);
      const en = await generateDailyQuestion(this.env, topic, 'en');
      let id = null;
      try { id = await translateDailyQuestion(this.env, en); } catch (e) { id = null; }
      if (!id) id = await generateDailyQuestion(this.env, topic, 'id');
      r = { date, topic, en, id };
      await this.state.storage.put('dailyrec', r);
      if (this.env && this.env.USERS) {
        await this.env.USERS.put('daily:' + date, JSON.stringify(r), { expirationTtl: 2592000 }).catch(() => {});
      }
      return r;
    });
    return new Response(JSON.stringify({ ok: true, date: rec.date, topic: rec.topic, question: rec[lang] }),
      { headers: { 'Content-Type': 'application/json' } });
  }
}
const rlMinute = new Map();
const rlDay = new Map();
function rateLimitedMemory(ip) {
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  let arr = rlMinute.get(ip) || [];
  arr = arr.filter(t => now - t < 60000);
  if (arr.length >= 20) return true;
  arr.push(now);
  rlMinute.set(ip, arr);
  let d = rlDay.get(ip);
  if (!d || d.day !== day) d = { day, count: 0 };
  d.count += 1;
  rlDay.set(ip, d);
  if (d.count > 200) return true;
  if (rlMinute.size > 5000) { rlMinute.clear(); rlDay.clear(); }
  return false;
}
async function rateLimited(env, ip) {
  if (env.RATE_LIMITER) {
    try {
      // Per-IP bucket: 20/min, 200/day. Global bucket: 150/min, 3000/day —
      // protects the demo balance even if client IPs rotate.
      const perIp = env.RATE_LIMITER.get(env.RATE_LIMITER.idFromName('ip:' + ip));
      const r1 = await perIp.fetch('https://rate-limiter/check?min=20&day=200');
      if ((await r1.json()).limited) return true;
      const global = env.RATE_LIMITER.get(env.RATE_LIMITER.idFromName('__global__'));
      const r2 = await global.fetch('https://rate-limiter/check?min=150&day=3000');
      return !!(await r2.json()).limited;
    } catch (e) { /* fall through to memory limiter */ }
  }
  return rateLimitedMemory(ip);
}

/* ---------------- helpers ---------------- */
function json(obj, status = 200, headers = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers }
  });
}
function fail(lang, status = 502) {
  const msg = lang === 'id'
    ? 'Layanan AI sedang bermasalah. Coba lagi sebentar ya.'
    : 'The AI service hit a problem. Please try again in a moment.';
  return json({ ok: false, error: msg }, status);
}
function langName(lang) { return lang === 'id' ? 'Bahasa Indonesia' : 'English'; }
function clampStr(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }

async function callGateway(env, messages, { temperature = 0.6, maxTokens = 1600 } = {}) {
  let lastErr = null;
  for (let i = 0; i < MODEL_CHAIN.length; i++) {
    const model = MODEL_CHAIN[i];
    const attempts = i === 0 ? 2 : 1; // retry the free model once on transient 429/502
    for (let a = 0; a < attempts; a++) {
      try {
        const res = await fetch(GATEWAY_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + env.GATEWAY_API_KEY
          },
          body: JSON.stringify({ model, messages, temperature, max_tokens: maxTokens })
        });
        if (!res.ok) {
          lastErr = new Error('gateway ' + res.status + ' on ' + model);
          if ((res.status === 429 || res.status === 502) && a + 1 < attempts) {
            await new Promise(r => setTimeout(r, 1500));
            continue;
          }
          break;
        }
        const data = await res.json();
        const content = data?.choices?.[0]?.message?.content;
        if (!content) { lastErr = new Error('empty completion on ' + model); break; }
        return content;
      } catch (e) {
        lastErr = e;
        break;
      }
    }
  }
  throw lastErr || new Error('gateway failed');
}

function extractJSON(text) {
  if (!text) return null;
  let t = text.trim();
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  try { return JSON.parse(t); } catch (e) { /* fall through */ }
  const start = t.indexOf('{');
  const end = t.lastIndexOf('}');
  if (start >= 0 && end > start) {
    try { return JSON.parse(t.slice(start, end + 1)); } catch (e) { /* fall through */ }
  }
  return null;
}

/* Ask the model for JSON, validate with `check`, retry once with a repair
   prompt if the first answer is unusable. */
async function callJSON(env, system, user, check, opts = {}) {
  const messages = [
    { role: 'system', content: system + '\nRespond with ONLY valid JSON. No markdown fences, no commentary.' },
    { role: 'user', content: user }
  ];
  let raw = await callGateway(env, messages, opts);
  let parsed = extractJSON(raw);
  if (parsed && check(parsed)) return parsed;
  const repair = [
    { role: 'system', content: 'You fix malformed JSON. Output ONLY valid JSON matching the requested schema. No markdown fences.' },
    { role: 'user', content: 'Schema request was:\n' + user + '\n\nBroken output to repair:\n' + String(raw).slice(0, 6000) }
  ];
  raw = await callGateway(env, repair, { temperature: 0.2, maxTokens: opts.maxTokens || 1600 });
  parsed = extractJSON(raw);
  if (parsed && check(parsed)) return parsed;
  throw new Error('json validation failed');
}

function validQuiz(q, minQ = 1) {
  if (!q || !Array.isArray(q.questions) || q.questions.length < minQ) return false;
  return q.questions.every(x =>
    x && typeof x.question === 'string' && Array.isArray(x.options) && x.options.length === 4 &&
    Number.isInteger(x.answer_index) && x.answer_index >= 0 && x.answer_index < 4 &&
    typeof x.explanation === 'string');
}
function validCards(c, min = 3) {
  return c && Array.isArray(c.cards) && c.cards.length >= min &&
    c.cards.every(x => x && typeof x.front === 'string' && typeof x.back === 'string');
}

/* ---------------- mode handlers ---------------- */

async function handleTutor(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const subject = clampStr(b.subject, 60) || 'General';
  const level = ['simple', 'standard', 'advanced'].includes(b.level) ? b.level : 'standard';
  const socratic = !!b.socratic;
  const reveal = !!b.reveal;
  const history = Array.isArray(b.messages) ? b.messages.slice(-12) : [];
  const msgs = history
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!msgs.length) return fail(lang, 400);
  if (msgs[msgs.length - 1].role !== 'user') {
    // Socratic reveal: the UI sends the history ending with the tutor hint.
    if (!reveal) return fail(lang, 400);
    msgs.push({ role: 'user', content: 'I tried — please show me the steps now.' });
  }

  const levelText = {
    simple: 'Use very simple words and short sentences, as if explaining to a 12-year-old.',
    standard: 'Explain clearly for a vocational high-school (SMK) student.',
    advanced: 'Explain in depth with precise technical terms, for an advanced student.'
  }[level];

  const system =
    'You are AunuTutor, a patient tutor for Indonesian vocational (SMK) students. ' +
    'Subject: ' + subject + '. ' + levelText + ' ' +
    'Answer in ' + langName(lang) + ', unless the student clearly wrote in another language — then answer in that language. ' +
    'Use concrete examples from vocational school life (computer networks, Linux, workshop math, technical English, basic programming). ' +
    'Never invent facts; if unsure, say so plainly.';

  if (socratic && !reveal) {
    const out = await callJSON(env, system,
      'The student asked: "' + msgs[msgs.length - 1].content + '"\n' +
      'Do NOT give the final answer yet. Give ONE guiding hint and ONE small question that helps the student take the first step themselves.\n' +
      'JSON schema: {"hint": string, "question": string}',
      p => typeof p.hint === 'string' && typeof p.question === 'string',
      { maxTokens: 500 });
    return json({ ok: true, kind: 'hint', hint: out.hint, question: out.question });
  }

  const transcript = msgs.map(m => (m.role === 'user' ? 'Student: ' : 'Tutor: ') + m.content).join('\n');
  const out = await callJSON(env, system,
    'Conversation so far:\n' + transcript + '\n\n' +
    'Answer the last student message step by step. Break the explanation into 2-5 short steps. ' +
    'Each step has a short title, the step text, and a one-sentence "why" explaining why that step matters. ' +
    'End with a short final answer summary, one check-understanding question, and 2-3 short follow-up topics the student could learn next.\n' +
    'JSON schema: {"steps": [{"title": string, "text": string, "why": string}], "answer": string, "check": string, "next": [string]}',
    p => Array.isArray(p.steps) && p.steps.length >= 1 && p.steps.every(s => s && typeof s.text === 'string') && typeof p.answer === 'string',
    { maxTokens: 1800 });
  let next = Array.isArray(out.next) ? out.next.filter(x => typeof x === 'string' && x.trim()).slice(0, 3) : [];
  if (!next.length) {
    // The model occasionally omits follow-up topics; derive them from the
    // explanation steps so the "Next" suggestions always appear.
    const deeper = lang === 'id' ? 'Pendalaman: ' : 'Go deeper: ';
    next = out.steps.filter(s => s && typeof s.title === 'string' && s.title.trim())
      .slice(-2).map(s => deeper + s.title.trim());
    next.push(lang === 'id' ? 'Latihan soal tentang topik ini' : 'Practice questions on this topic');
    next = next.slice(0, 3);
  }
  return json({
    ok: true, kind: 'steps', steps: out.steps, answer: out.answer, check: out.check || '',
    next
  });
}

const QUIZ_TYPES = ['mc', 'tf', 'fill', 'match'];
function validQuestion(q) {
  if (!q || typeof q.question !== 'string' || typeof q.explanation !== 'string') return false;
  const type = q.type || 'mc';
  if (type === 'mc') {
    return Array.isArray(q.options) && q.options.length === 4 &&
      Number.isInteger(q.answer_index) && q.answer_index >= 0 && q.answer_index < 4;
  }
  if (type === 'tf') return typeof q.answer === 'boolean';
  if (type === 'fill') return typeof q.answer === 'string' && q.answer.trim().length > 0;
  if (type === 'match') {
    return Array.isArray(q.pairs) && q.pairs.length === 4 &&
      q.pairs.every(p => p && typeof p.left === 'string' && typeof p.right === 'string');
  }
  return false;
}
function validMixedQuiz(q, minQ = 1) {
  return q && Array.isArray(q.questions) && q.questions.length >= minQ && q.questions.every(validQuestion);
}
function normalizeQuestion(q) {
  const type = QUIZ_TYPES.includes(q.type) ? q.type : 'mc';
  const base = { type, question: q.question, explanation: q.explanation, subtopic: typeof q.subtopic === 'string' ? q.subtopic.slice(0, 60) : '' };
  if (type === 'mc') return { ...base, options: q.options.slice(0, 4), answer_index: q.answer_index };
  if (type === 'tf') return { ...base, answer: q.answer };
  if (type === 'fill') {
    return { ...base, answer: q.answer, accept: Array.isArray(q.accept) ? q.accept.filter(x => typeof x === 'string').slice(0, 4) : [] };
  }
  return { ...base, pairs: q.pairs.slice(0, 4).map(p => ({ left: p.left, right: p.right })) };
}

async function handleQuiz(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const topic = clampStr(b.topic, 120);
  if (!topic) return fail(lang, 400);
  const level = ['basic', 'intermediate', 'advanced'].includes(b.level) ? b.level : 'basic';
  const exam = !!b.exam;
  const count = exam ? 15 : ([1, 5, 10, 15].includes(b.count) ? b.count : 5);
  let types = Array.isArray(b.types) ? b.types.filter(x => QUIZ_TYPES.includes(x)) : [];
  if (!types.length) types = exam ? QUIZ_TYPES.slice() : ['mc'];
  const avoid = Array.isArray(b.avoid) ? b.avoid.slice(0, 20).map(x => clampStr(x, 160)) : [];
  const typeGuide = {
    mc: '"mc" = multiple choice: {"type":"mc","question":string,"options":[string,string,string,string],"answer_index":number 0-3,"explanation":string}',
    tf: '"tf" = true/false statement: {"type":"tf","question":string (a statement to judge),"answer":boolean,"explanation":string}',
    fill: '"fill" = fill in the blank: {"type":"fill","question":string containing "___" where the missing word/number goes,"answer":string (the missing text, short),"accept":[string] (acceptable alternatives, may be empty),"explanation":string}',
    match: '"match" = matching: {"type":"match","question":string (short instruction),"pairs":[{"left":string,"right":string}] exactly 4 pairs,"explanation":string}'
  };
  const out = await callJSON(env,
    'You write practice questions for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Every question must be factually correct and unambiguous. For multiple choice: exactly one correct option, three plausible wrong options, vary the correct position. Mix the requested question types across the set' + (exam ? ' and tag each question with a "subtopic" naming the sub-area of the topic it tests' : '') + '.',
    'Create ' + count + ' questions about "' + topic + '" at ' + level + ' level.' +
    '\nUse ONLY these question types, mixed: ' + types.join(', ') + '.' +
    '\nType schemas:\n' + types.map(x => '- ' + typeGuide[x]).join('\n') +
    (exam ? '\nEach question also needs "subtopic": string.' : '') +
    (avoid.length ? '\nDo not repeat these questions: ' + avoid.join(' | ') : '') +
    '\nJSON schema: {"questions": [ ...question objects as above... ]}',
    p => validMixedQuiz(p, Math.min(count, 1)),
    { maxTokens: exam ? 6500 : (count > 5 ? 3800 : 2400), temperature: 0.7 });
  let questions = out.questions.filter(validQuestion).map(normalizeQuestion).slice(0, count);
  if (!questions.length) throw new Error('no valid questions');
  // Top up once if the model returned far fewer questions than requested.
  if (count >= 5 && questions.length < count - 2) {
    try {
      const missing = count - questions.length;
      const extra = await callJSON(env,
        'You write practice questions for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Every question must be factually correct and unambiguous. For multiple choice: exactly one correct option, three plausible wrong options, vary the correct position. Mix the requested question types across the set' + (exam ? ' and tag each question with a "subtopic" naming the sub-area of the topic it tests' : '') + '.',
        'Create ' + missing + ' MORE questions about "' + topic + '" at ' + level + ' level, different from these: ' + questions.map(q => q.question).join(' | ') +
        '\nUse ONLY these question types, mixed: ' + types.join(', ') + '.' +
        '\nType schemas:\n' + types.map(x => '- ' + typeGuide[x]).join('\n') +
        (exam ? '\nEach question also needs "subtopic": string.' : '') +
        '\nJSON schema: {"questions": [ ...question objects as above... ]}',
        p => validMixedQuiz(p, 1),
        { maxTokens: 3000, temperature: 0.7 });
      const seen = new Set(questions.map(q => q.question.toLowerCase()));
      for (const q of extra.questions.filter(validQuestion).map(normalizeQuestion)) {
        if (questions.length >= count) break;
        if (!seen.has(q.question.toLowerCase())) { questions.push(q); seen.add(q.question.toLowerCase()); }
      }
    } catch (e) { /* keep the first batch */ }
  }
  return json({ ok: true, quiz: { topic, level, exam, questions } });
}

async function handleFlashcards(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const topic = clampStr(b.topic, 160);
  const notes = clampStr(b.notes, 6000);
  if (!topic && !notes) return fail(lang, 400);
  const count = Math.min(Math.max(parseInt(b.count, 10) || 12, 5), 20);
  const source = notes
    ? 'from these study notes:\n"""\n' + notes + '\n"""'
    : 'about the topic "' + topic + '"';
  const out = await callJSON(env,
    'You create study flashcards for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Front: a short question or term. Back: a concise answer (1-2 sentences). Hint: a tiny clue that does not give the answer away.',
    'Create ' + count + ' flashcards ' + source + '.\nJSON schema: {"cards": [{"front": string, "back": string, "hint": string}]}',
    p => validCards(p),
    { maxTokens: 2200, temperature: 0.6 });
  out.cards = out.cards.slice(0, count).map(c => ({ front: c.front, back: c.back, hint: c.hint || '' }));
  return json({ ok: true, cards: out.cards, topic: topic || 'My notes' });
}

async function handleExplain(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const text = clampStr(b.text, 4000);
  if (!text.trim()) return fail(lang, 400);
  const out = await callJSON(env,
    'You explain confusing things to Indonesian vocational (SMK) students in ' + langName(lang) + ': error messages, code snippets, or dense paragraphs. Be concrete and practical. If it is code, explain what the important lines do.',
    'Explain this:\n"""\n' + text + '\n"""\n' +
    'JSON schema: {"meaning": string (what it means in plain words), "cause": string (why it happens / what it is about), "fix": string (concrete steps to fix or use it), "terms": [{"term": string, "definition": string}] (2-4 key terms)}',
    p => typeof p.meaning === 'string' && typeof p.cause === 'string' && typeof p.fix === 'string',
    { maxTokens: 1400 });
  return json({ ok: true, result: { meaning: out.meaning, cause: out.cause, fix: out.fix, terms: Array.isArray(out.terms) ? out.terms.slice(0, 4) : [] } });
}

async function handlePlan(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const topic = clampStr(b.topic, 160);
  if (!topic) return fail(lang, 400);
  const days = [3, 7, 14].includes(b.days) ? b.days : 7;
  const minutes = [15, 30, 60, 90].includes(b.minutes) ? b.minutes : 30;
  const out = await callJSON(env,
    'You design realistic study plans for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Each day builds on the previous one: learn new material, practice it, then review. Tasks must be specific and doable in the given minutes.',
    'Create a ' + days + '-day study plan for "' + topic + '", ' + minutes + ' minutes per day.\n' +
    'JSON schema: {"days": [{"day": number, "title": string, "tasks": [{"type": "learn"|"practice"|"review", "text": string}]}]} — exactly ' + days + ' days, 2-4 tasks per day.',
    p => Array.isArray(p.days) && p.days.length >= 1 && p.days.every(d => d && Array.isArray(d.tasks)),
    { maxTokens: 2600, temperature: 0.6 });
  out.days = out.days.slice(0, days);
  return json({ ok: true, plan: { topic, days: out.days, minutes } });
}

async function handlePack(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const notes = clampStr(b.notes, 6000);
  if (notes.trim().length < 40) return fail(lang, 400);
  const out = await callJSON(env,
    'You turn study notes into a complete study pack for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Everything must come from the notes — do not add facts that are not in them. Quiz questions must be answerable from the notes.',
    'Study notes:\n"""\n' + notes + '\n"""\n' +
    'JSON schema: {"summary": string (3-5 sentences), "key_points": [string] (4-7), "terms": [{"term": string, "definition": string}] (3-6), "flashcards": [{"front": string, "back": string, "hint": string}] (6-10), "quiz": [{"question": string, "options": [string,string,string,string], "answer_index": number, "explanation": string}] (exactly 5)}',
    p => typeof p.summary === 'string' && Array.isArray(p.key_points) && validCards({ cards: p.flashcards }, 3) && validQuiz({ questions: p.quiz }, 3),
    { maxTokens: 3600, temperature: 0.5 });
  return json({
    ok: true,
    pack: {
      summary: out.summary,
      key_points: out.key_points.slice(0, 8),
      terms: (out.terms || []).slice(0, 6),
      flashcards: out.flashcards.slice(0, 10),
      quiz: out.quiz.slice(0, 5)
    }
  });
}

async function handleCheatsheet(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const topic = clampStr(b.topic, 160);
  if (!topic) return fail(lang, 400);
  const out = await callJSON(env,
    'You write one-page cheat sheets for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Dense but readable: formulas, commands, rules, and must-remember facts only.',
    'Create a cheat sheet about "' + topic + '".\nJSON schema: {"title": string, "sections": [{"heading": string, "items": [string]}]} — 3-5 sections, 3-6 items each.',
    p => typeof p.title === 'string' && Array.isArray(p.sections) && p.sections.length >= 1,
    { maxTokens: 1800, temperature: 0.5 });
  return json({ ok: true, sheet: out });
}

const DAILY_TOPICS = [
  'Subnetting basics', 'Linux commands', 'Linear equations', 'Technical English vocabulary',
  'OSI model', 'Python basics', 'HTML basics', 'Units and measurements in physics',
  'IP addressing', 'File permissions in Linux', 'Percentages and ratios', 'Passive voice'
];
/* The daily question is keyed to the Asia/Jakarta calendar date so it
   rolls over at local midnight for Indonesian students. */
function jakartaDateStr(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(d);
}
function dailyTopicFor(dateStr) {
  const dayIdx = Math.floor(Date.parse(dateStr + 'T00:00:00Z') / 86400000);
  return DAILY_TOPICS[((dayIdx % DAILY_TOPICS.length) + DAILY_TOPICS.length) % DAILY_TOPICS.length];
}
async function generateDailyQuestion(env, topic, lang) {
  const out = await callJSON(env,
    'You write one multiple-choice question for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Factually correct, exactly one correct option.',
    'Create 1 multiple-choice question about "' + topic + '" at basic level.\nJSON schema: {"questions": [{"question": string, "options": [string,string,string,string], "answer_index": number, "explanation": string}]}',
    p => validQuiz(p, 1), { maxTokens: 600, temperature: 0.7 });
  return out.questions[0];
}
/* Translate the English daily question to Bahasa Indonesia, preserving the
   option order and answer_index so both languages are the same question. */
async function translateDailyQuestion(env, enQ) {
  const out = await callJSON(env,
    'You translate quiz questions from English to Bahasa Indonesia for vocational students. Keep technical terms, commands, and numbers unchanged.',
    'Translate this question JSON to Bahasa Indonesia. Keep the SAME option order and the SAME answer_index.\n' +
    JSON.stringify(enQ) +
    '\nJSON schema: {"question": string, "options": [string,string,string,string], "answer_index": number, "explanation": string}',
    p => validQuiz({ questions: [p] }, 1) && p.answer_index === enQ.answer_index,
    { maxTokens: 700, temperature: 0.3 });
  return out;
}
async function handleDaily(env, url) {
  const lang = url.searchParams.get('lang') === 'id' ? 'id' : 'en';
  let date = jakartaDateStr();
  const sim = url.searchParams.get('date');
  if (sim && /^\d{4}-\d{2}-\d{2}$/.test(sim) && !Number.isNaN(Date.parse(sim + 'T00:00:00Z'))) date = sim;
  if (env.RATE_LIMITER) {
    const stub = env.RATE_LIMITER.get(env.RATE_LIMITER.idFromName('daily:' + date));
    const res = await stub.fetch('https://daily/daily?date=' + date + '&lang=' + lang);
    const data = await res.json().catch(() => null);
    if (data && data.ok) return json(data);
    throw new Error('daily store failed');
  }
  // Fallback without the DO binding: KV record keyed by Jakarta date.
  const topic = dailyTopicFor(date);
  if (env.USERS) {
    const rec = await env.USERS.get('daily:' + date, 'json').catch(() => null);
    if (rec && rec[lang]) return json({ ok: true, date, topic: rec.topic || topic, question: rec[lang] });
  }
  const en = await generateDailyQuestion(env, topic, 'en');
  let id = null;
  try { id = await translateDailyQuestion(env, en); } catch (e) { id = null; }
  if (!id) id = await generateDailyQuestion(env, topic, 'id');
  const rec = { date, topic, en, id };
  if (env.USERS) await env.USERS.put('daily:' + date, JSON.stringify(rec), { expirationTtl: 2592000 }).catch(() => {});
  return json({ ok: true, date, topic, question: rec[lang] });
}

/* ---------------- optional Google sign-in ---------------- */
function authConfigured(env) {
  return !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET);
}
async function hmac(env, data) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.SESSION_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function makeSession(env, user) {
  const payload = btoa(JSON.stringify({ sub: user.sub, name: user.name || '', email: user.email || '', exp: Date.now() + 30 * 86400000 }))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return payload + '.' + await hmac(env, payload);
}
async function readSession(env, request) {
  if (!authConfigured(env)) return null;
  const cookie = request.headers.get('Cookie') || '';
  const m = cookie.match(/at_session=([^;]+)/);
  if (!m) return null;
  const [payload, sig] = m[1].split('.');
  if (!payload || !sig) return null;
  if (await hmac(env, payload) !== sig) return null;
  try {
    const data = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    if (!data.sub || data.exp < Date.now()) return null;
    return data;
  } catch (e) { return null; }
}
function redirect(location, headers = {}) {
  return new Response(null, { status: 302, headers: { Location: location, ...headers } });
}

async function handleAuthStart(env) {
  if (!authConfigured(env)) return redirect('/?auth=unavailable');
  const state = crypto.randomUUID();
  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: ORIGIN + '/auth/callback',
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account'
  });
  return redirect('https://accounts.google.com/o/oauth2/v2/auth?' + params.toString(),
    { 'Set-Cookie': 'at_state=' + state + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600' });
}

async function handleAuthCallback(env, request, url) {
  if (!authConfigured(env)) return redirect('/?auth=unavailable');
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = request.headers.get('Cookie') || '';
  const stateCookie = (cookie.match(/at_state=([^;]+)/) || [])[1];
  if (!code || !state || state !== stateCookie) return redirect('/?auth=failed');
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: ORIGIN + '/auth/callback',
      grant_type: 'authorization_code'
    })
  });
  if (!tokenRes.ok) return redirect('/?auth=failed');
  const tokens = await tokenRes.json();
  const infoRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: 'Bearer ' + tokens.access_token }
  });
  if (!infoRes.ok) return redirect('/?auth=failed');
  const user = await infoRes.json();
  const session = await makeSession(env, user);
  return redirect('/?auth=ok', {
    'Set-Cookie': 'at_session=' + session + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + (30 * 86400)
  });
}

async function handleSync(env, request) {
  const user = await readSession(env, request);
  if (!user) return json({ ok: false, error: 'not signed in' }, 401);
  if (!env.USERS) return json({ ok: false, error: 'sync unavailable' }, 503);
  const key = 'user:' + user.sub;
  if (request.method === 'GET') {
    const data = await env.USERS.get(key, 'json').catch(() => null);
    return json({ ok: true, data: data || null });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad body' }, 400);
  const raw = JSON.stringify(body);
  // Raised from 200 KB: the synced blob now also carries the user's Library
  // (saved quizzes, decks, plans, explanations, mistakes, tutor sessions).
  if (raw.length > 900000) return json({ ok: false, error: 'too large' }, 413);
  await env.USERS.put(key, raw);
  return json({ ok: true });
}

/* ---------------- PWA ---------------- */
const ICON_192_B64 = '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';
const ICON_512_B64 = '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Dv0QAJT8+OOPhw59pR9i09LcNDo6qh8EAHEv/+t3FItF/RCbgYGBttZW/SAAiFo2k9EJkQ69S8ECQBfE7OujR3/4/nv9EKfOzi96e3v1gwAgUvXe/hix8fHxXIOffwsAojQ6OtrS3Kwf4l4BuBdIABClPW1tv/76q36I2elTp7q7u/WDACA6fg5KSUlJ1rPhBACxuXbtWucXf9EP5HK5fD6vHwQAMX3tG7Lj4+P6gRvXr3++b59+EABExPkP/86lYAFARE6ePPndX/+qH7ito31vf3+/fhAARMF1P+42NjbW3NioHyJUoQtiM57P5xoaQmvVmrVr/8///X+RDME//P3fHTxwIKgm1dfv+Id//EffDjsAUu7zzz+/fv16aK3atv3TeIZg+6fBfdhj33577tw53w4BQMoFeMXviSee2FJdHc8QbN5SPWvWrPAmhueCCABS7Zdffulo3xtaq9Zv2DB//vx4RmHBggUfV1WF1qqGbLZQKPiOCABSq7mx8datW6G1alt4RyLT/pHDO/LquXLly4MHfUcEAKlVH979PwsWLKiqWh/bQGz45JO58+YFNz38IEAAkFbnz5/79ptvQmvVluqtlZWVsY3F7NmzN27cFFqrWnfvGhoa9E0RAKRx+R/k+m57fOc/t23bvj20Jg0PD+9q2embIgBIm0Kh0JAN7u0fzzzzzKrVq+MckbXr1i1atCi0VnlGiAAghb768ssrP/0UWqtq6urKyiKdhBUVFdVbt4bWqkOHvrp8+bLviwAgVcK8y/vTT/9HzINSty24U6BisZjN2AQIAFLk5tBQ6+7dobXqxRUrXn/jjZjHZeWqVc8+91xorXIKJABIlV27dt28eTO0VgV4FfQxKy0tra2tC61VF3744eujR31rBAApkQnz/p+Ynv+TrBT0WAgBQEr89NOPX331ZWitevOtt37/4otG5/U33giwH5qbmkZHR42OACD5y//6+mKxGN7K1/L/37oivEvBAwMDe9raDI0AIA0BENy0KyurraszNHcC4NMQT4EyHgshAEi6r78++sP334fWqvc/+GDp0qVG57YVK1567bXXQmtVZ+cX165dMzoCgCQv/13+TYK68C4Fj4+P5xqyhkYAkFS3bt1qbmoKrVWVlZWbY3r9y4QCoG5baWlpaK3ycFABQILtaWv79ddfQ2vV+g2fPPnkk0bnbs8tW/bue++F1qpT33138uRJoyMASKRQH/+53dD8rQDvBSopKcn4QYAAIIl+/vnnzs4vQmvVk08+WbV+g9H5W1trasorKkJrVWMuN57PGx0BQMLkstkAv7qbq6sjfP3LRCxavHjNmjWhter69euff/650REAJEyAb38sif7xnw8W5o/jXAoWACTMv/7rye/++tfQWrV06dLV779vdO5n0+ZNs2fPDq1V7Xv39Pf3Gx0BQGKE+UTf2ohf/zIR8+bNr1q/PrRWjY2NtYR3MzECgHsbz+cbGxoCbNh25z+/JdCHg9Y7BRIAJMRf/vKXn3/+ObRW/f7FF994802j82BV6zcE+COJb7/55vz5c0ZHAJAAYT7M3eMfJqKysnLzli1BTiqbAAFA8H755Zf2vXsDbJj3f01QXZC/CMtmMoVCwegIAILW3NR069at0Fr1xptvvrhihdGZiA8+/HDJkiWhtarnypWvvvzS6AgAgubxn0lXXl5eUxviyxK8J1IAELTvz5//5puvg5tkZWW127YZnYkL87isdffum0NDRkcAEKgwb9dbtXq11788lLffeWf58uWhtermzZs7d+40OmlSeuvWzLz6ecULz//mP3P+wkUjBCRdsOXODgAgUgIAQAAAIAAAEAAACAAABAAAAgAAAQCAAABAAAAgAAAQAAAIAAAEAAACAAABAIAAAEAAACAAABAAAAgAAAQAAAIAAAEAIAAAEAAACAAABAAAAgAAAQCAAABAAAAgAAAQAAAIAAAEAAACAAABAIAAACDGAFjxwvNGCEi0kOvYjAXA+QsXzQyAGayHjoAAIiUAAAQAAAIAAAEAgACYCe4EBZIr8Ao2kwHgTlCAGayEjoAAIiUAAARAqFwGAJIo/NplBwBgBzATXAcGYjazNdAOAMAOIGAuAwDJkoiqZQcAYAcwQ1wGAOI049UvMTsAp0CAehVpAACQwgBwCgTEJoS6l6QdgFMgQKWKNAAASGEATHA3ZBMApGD5H8i5tx0AgB1AQjYBAIkWTq1L3g7AKRCgOkUaAACkMABcCgbSvfwP6qzbDgDADsAmACCa5X+ydwAyAFCL0hYA7gcF0ifAypbsawA2AYAqlLYAsAkALP/tAGwCAPUnsgCYeGDKACDk6h/skYbfAQBEKugAsAkALP/j3QHIAED1jzQApmlUANSZBASAW0KBJAq/dqXtIrBNAKDCpCoAHipIZQAw49U/EUcXidkByABA9Y80AGQAoPrHGwDTOmYAsVWShAWAO4IANSreHYCDICDM5X/iVqiJPAKSAYDqP3UV8Yyi4yPAwjHxO4DJVXNbAWCaakVC15cJvgtIBgCqf6QBIAMA1T/eAJABgOo/aaW3bo3GOXIlLgsDcReQlPwSeHIjYSsAxLx8TM+jIGQAoPo/lJQcAU29oDsOAqU/tlqRtofBTXpsbAVA9Y9tpZi2HcDUq7mtACj9kRSHdAbA1Ff0YgDUhNTXhNS+D2CKo+VECFT/1K8IU7sDMPCAChB7ADyS5bwYAF98ARDvVJAE4MsuAMwMMQC+4AIg4ikiCcCXWgDEPl0kAfgiCwCzRxiAr60AMJ+EAfiSCgDTy4QDX0YBYOYBobAOEwBiAJR+AYAYAKVfACAGQOkXAIgBUPoFgCSQBKDuCwAxACj9AkASAOq+AJAEgLovAIQBoOgLAHkAqPgCAKkAar0AAGDGlekCAAEAgAAAQAAAIAAAEAAACAAABAAAAgAAAQCAAABAAAAgAAAQAAAIAAAEAAACAAABAIAAAEAAACAAABAAAAgAAAQAgAAAQAAAIAAAEAAACAAABAAAAgAAAQCAAABAAAAgAAAQAAAIAAAEAADT7v8Dj0TSFa7KsVIAAAAASUVORK5CYII=';
function pngResponse(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
}
const MANIFEST = {
  name: 'AunuTutor — AI study workspace',
  short_name: 'AunuTutor',
  description: 'Ask a tutor, turn notes into flashcards and quizzes, break down errors and code, and follow a study plan.',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#FAFAF9',
  theme_color: '#1C1917',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }
  ]
};
const SW_JS = `
const CACHE = 'aunututor-shell-v2';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return; // API calls stay online-only
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/auth/')) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put('/', copy));
      return res;
    }).catch(() => caches.match('/')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return res;
  })));
});
`;

/* ---------------- legal pages ---------------- */
function legalPage(title, bodyHtml) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + ' — AunuTutor</title>' +
    '<style>body{background:#FAFAF9;color:#1C1917;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:16px;line-height:1.6;margin:0}' +
    '.wrap{max-width:760px;margin:0 auto;padding:32px 20px 64px}h1{font-size:26px;letter-spacing:-.02em;margin:8px 0 4px}' +
    'h2{font-size:17px;margin:26px 0 6px}p,li{color:#292524}.muted{color:#57534E;font-size:14px}' +
    'a{color:#1C1917}.brand{display:flex;align-items:center;gap:10px}.mark{width:32px;height:32px;border:1.5px solid #1C1917;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700}' +
    '.foot{margin-top:40px;padding-top:16px;border-top:1px solid #E7E5E4;font-size:13px;color:#57534E}</style></head><body><div class="wrap">' +
    '<div class="brand"><div class="mark">A</div><strong>AunuTutor</strong></div>' +
    '<h1>' + title + '</h1>' + bodyHtml +
    '<div class="foot">AunuTutor · <a href="/">Home</a> · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms of Service</a> · Contact: dwia20353@gmail.com</div>' +
    '</div></body></html>';
}
const PRIVACY_HTML = legalPage('Privacy Policy', `
<p class="muted">Effective 21 December 2026. AunuTutor (tutor.aunucore.cv) is a free AI study workspace for vocational (SMK) students, operated by AunuCore.</p>
<h2>What we collect</h2>
<ul>
<li><strong>Google Sign-In (optional):</strong> if you choose to sign in, we receive your name, email address, and profile picture from Google. We use these only to identify your account and sync your study progress across devices.</li>
<li><strong>Study data you create:</strong> quizzes and scores, flashcard decks, study plans and checklists, saved explanations and cheat sheets, mistake notebooks, tutor chat sessions, streaks, XP, and badges.</li>
<li><strong>Study requests:</strong> the questions, topics, and notes you submit to the AI features.</li>
</ul>
<h2>How it is stored</h2>
<ul>
<li><strong>Guest mode:</strong> your study data stays in your own browser (localStorage). Nothing is stored on our servers for guests.</li>
<li><strong>Signed-in mode:</strong> your study data is stored in Cloudflare KV under your account so it can sync across devices.</li>
</ul>
<h2>AI processing</h2>
<p>Your study requests are sent to the AunuCore AI Gateway, which forwards them to an AI model to generate answers, questions, and explanations. Request content is used only to produce your result. We do not sell your data, we do not use it for advertising, and we do not use it to train machine-learning models.</p>
<h2>What we do not do</h2>
<ul>
<li>No advertising trackers or third-party analytics cookies.</li>
<li>No sale or rental of personal data.</li>
<li>No use of your data for ML training.</li>
</ul>
<h2>Your choices and deletion</h2>
<ul>
<li>Use guest mode and clear your browser's site data to erase everything stored locally.</li>
<li>Sign out at any time; your synced data remains until you ask us to delete it.</li>
<li>To delete your account data, email <a href="mailto:dwia20353@gmail.com">dwia20353@gmail.com</a> from your account address. We delete account data within 30 days of a verified request.</li>
</ul>
<h2>Children and students</h2>
<p>AunuTutor is built for students. Sign-in is optional, and guest mode collects no personal data. Students under 18 should use the service with a parent or guardian's knowledge.</p>
<h2>Changes</h2>
<p>If this policy changes, the new version will be published on this page with a new effective date.</p>
<p>Questions: <a href="mailto:dwia20353@gmail.com">dwia20353@gmail.com</a></p>`);
const TERMS_HTML = legalPage('Terms of Service', `
<p class="muted">Effective 21 December 2026.</p>
<h2>The service</h2>
<p>AunuTutor (tutor.aunucore.cv) is a free AI study workspace for vocational (SMK) students: an AI tutor, quiz and flashcard generators, explanations, study plans, and study tools. It is provided by AunuCore at no charge.</p>
<h2>AI content can be wrong</h2>
<p>Answers, questions, and explanations are generated by AI models and can contain mistakes. Always verify important material against your teacher, textbook, or official documentation. AunuTutor is a study aid, not a substitute for your teacher, and exam results remain your own responsibility.</p>
<h2>Fair use</h2>
<ul>
<li>Use the service for your own learning.</li>
<li>Requests are rate-limited to keep the free service available for everyone; automated abuse may be blocked.</li>
<li>Do not use the service to generate content that is illegal, harmful, or infringes others' rights.</li>
</ul>
<h2>Accounts</h2>
<p>Sign-in with Google is optional and only adds cross-device sync of your study data. You are responsible for activity under your account. See the <a href="/privacy">Privacy Policy</a> for how data is handled and deleted.</p>
<h2>No warranty</h2>
<p>The service is provided "as is" without warranties of any kind. We may change or discontinue features at any time. To the extent permitted by law, AunuCore is not liable for losses arising from use of the service or reliance on AI-generated content.</p>
<h2>Contact</h2>
<p><a href="mailto:dwia20353@gmail.com">dwia20353@gmail.com</a></p>`);

/* ---------------- router ---------------- */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/' && request.method === 'GET') {
      return new Response(PAGE_HTML, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' }
      });
    }
    if (path === '/health') return json({ ok: true, service: 'aunututor' });
    if (path === '/privacy') {
      return new Response(PRIVACY_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
    }
    if (path === '/terms') {
      return new Response(TERMS_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
    }
    if (path === '/manifest.webmanifest') {
      return new Response(JSON.stringify(MANIFEST), { headers: { 'Content-Type': 'application/manifest+json', 'Cache-Control': 'public, max-age=3600' } });
    }
    if (path === '/sw.js') {
      return new Response(SW_JS, { headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });
    }
    if (path === '/icon-192.png') return pngResponse(ICON_192_B64);
    if (path === '/icon-512.png') return pngResponse(ICON_512_B64);
    if (path === '/auth/google') return handleAuthStart(env);
    if (path === '/auth/callback') return handleAuthCallback(env, request, url);
    if (path === '/auth/logout') {
      return redirect('/', { 'Set-Cookie': 'at_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
    }
    if (path === '/api/me') {
      const user = await readSession(env, request);
      return json({ ok: true, auth_configured: authConfigured(env), user: user ? { name: user.name, email: user.email } : null });
    }
    if (path === '/api/sync') {
      try { return await handleSync(env, request); }
      catch (e) { return json({ ok: false, error: 'sync failed' }, 502); }
    }
    if (path === '/api/daily') {
      try { return await handleDaily(env, url); }
      catch (e) { return fail(url.searchParams.get('lang') === 'id' ? 'id' : 'en'); }
    }

    if (path.startsWith('/api/') && request.method === 'POST') {
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      let body = {};
      try { body = await request.json(); } catch (e) { return fail('en', 400); }
      const lang = body.lang === 'id' ? 'id' : 'en';
      if (await rateLimited(env, ip)) {
        return json({ ok: false, error: lang === 'id'
          ? 'Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.'
          : 'Too many requests. Please wait a moment and try again.' }, 429);
      }
      try {
        switch (path) {
          case '/api/tutor': return await handleTutor(env, body);
          case '/api/quiz': return await handleQuiz(env, body);
          case '/api/flashcards': return await handleFlashcards(env, body);
          case '/api/explain': return await handleExplain(env, body);
          case '/api/plan': return await handlePlan(env, body);
          case '/api/pack': return await handlePack(env, body);
          case '/api/cheatsheet': return await handleCheatsheet(env, body);
          default: return json({ ok: false, error: 'not found' }, 404);
        }
      } catch (e) {
        return fail(lang);
      }
    }
    return json({ ok: false, error: 'not found' }, 404);
  }
};
