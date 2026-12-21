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
  constructor(state) { this.state = state; }
  async fetch(request) {
    const url = new URL(request.url);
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
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return fail(lang, 400);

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
    'End with a short final answer summary and one check-understanding question.\n' +
    'JSON schema: {"steps": [{"title": string, "text": string, "why": string}], "answer": string, "check": string}',
    p => Array.isArray(p.steps) && p.steps.length >= 1 && p.steps.every(s => s && typeof s.text === 'string') && typeof p.answer === 'string',
    { maxTokens: 1600 });
  return json({ ok: true, kind: 'steps', steps: out.steps, answer: out.answer, check: out.check || '' });
}

async function handleQuiz(env, b) {
  const lang = b.lang === 'id' ? 'id' : 'en';
  const topic = clampStr(b.topic, 120);
  if (!topic) return fail(lang, 400);
  const level = ['basic', 'intermediate', 'advanced'].includes(b.level) ? b.level : 'basic';
  const count = [1, 5, 10, 15].includes(b.count) ? b.count : 5;
  const avoid = Array.isArray(b.avoid) ? b.avoid.slice(0, 20).map(x => clampStr(x, 160)) : [];
  const out = await callJSON(env,
    'You write multiple-choice practice questions for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Questions must be factually correct, unambiguous, with exactly one correct option and three plausible wrong options. Vary the position of the correct answer.',
    'Create ' + count + ' multiple-choice questions about "' + topic + '" at ' + level + ' level.' +
    (avoid.length ? '\nDo not repeat these questions: ' + avoid.join(' | ') : '') +
    '\nJSON schema: {"questions": [{"question": string, "options": [string, string, string, string], "answer_index": number (0-3), "explanation": string}]}',
    p => validQuiz(p, Math.min(count, 1)),
    { maxTokens: count > 5 ? 3200 : 2000, temperature: 0.7 });
  out.questions = out.questions.slice(0, count);
  return json({ ok: true, quiz: { topic, level, questions: out.questions } });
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
async function handleDaily(env, url) {
  const lang = url.searchParams.get('lang') === 'id' ? 'id' : 'en';
  const today = new Date().toISOString().slice(0, 10);
  const dayIdx = Math.floor(Date.parse(today + 'T00:00:00Z') / 86400000);
  const topic = DAILY_TOPICS[dayIdx % DAILY_TOPICS.length];
  const cacheKey = 'daily:' + today + ':' + lang;
  if (env.USERS) {
    const cached = await env.USERS.get(cacheKey, 'json').catch(() => null);
    if (cached) return json({ ok: true, date: today, topic, question: cached });
  }
  const out = await callJSON(env,
    'You write one multiple-choice question for Indonesian vocational (SMK) students, in ' + langName(lang) + '. Factually correct, exactly one correct option.',
    'Create 1 multiple-choice question about "' + topic + '" at basic level.\nJSON schema: {"questions": [{"question": string, "options": [string,string,string,string], "answer_index": number, "explanation": string}]}',
    p => validQuiz(p, 1), { maxTokens: 600, temperature: 0.7 });
  const q = out.questions[0];
  if (env.USERS) await env.USERS.put(cacheKey, JSON.stringify(q), { expirationTtl: 172800 }).catch(() => {});
  return json({ ok: true, date: today, topic, question: q });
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
  if (raw.length > 200000) return json({ ok: false, error: 'too large' }, 413);
  await env.USERS.put(key, raw);
  return json({ ok: true });
}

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
