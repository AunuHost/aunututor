# AunuTutor

An AI study workspace for Indonesian vocational (SMK) students: ask a tutor, turn any notes into flashcards and quizzes, break down errors and code, and follow a study plan — in English or Bahasa Indonesia.

**Live demo:** https://tutor.aunucore.cv
**Hackathon:** ForgeHacks December 2026 · Track: **AI + Education**

## The problem

Vocational school classes move fast. Students who fall behind are often too embarrassed to ask the teacher to repeat an explanation, so small gaps compound into failed exams. Existing AI chatbots answer in generic English, hand over final answers instead of teaching, and forget everything between sessions.

AunuTutor is built for SMK students in grades 10–12 (computer networks/TKJ, engineering, and related majors), studying on mid-range Android phones with limited connections. Examples and topics come from their world: subnetting, Linux commands, vocational mathematics, technical English, and programming basics.

## Features

Nine study modes in one page, usable immediately with no account:

- **Home** — hero with live previews of the core tools, an "Ask → Practice → Master" explainer, subject tiles (Computer Networks, Linux & OS, Mathematics, English, Programming Basics, Physics), a **stable daily question** (one question per Jakarta calendar day, identical for every visitor, with the answer state preserved across refreshes), XP/level with a weekly-goal ring, review-due count, achievement badges, and a printable cheat-sheet generator.
- **Tutor** — chat with subject and level selectors. A **Socratic "hint first"** mode gives graduated hints and only reveals the answer after the student tries; a **step reveal** walks through solutions one step at a time with a "why this step" note. Answers can be **read aloud** (browser speech synthesis), follow-up chips suggest concrete next topics, and every session is saved to the Library to resume later.
- **Quiz** — four question types (**multiple choice, true/false, fill in the blank, matching**) with tolerant fill-in grading, instant feedback and explanations, an optional per-question timer, **adaptive difficulty**, an **"Explain this question"** deep-dive, and **Review mistakes**. **Exam mode** runs 15 mixed questions under one total timer with no feedback until submission, then reports the score per subtopic.
- **Flashcards** — decks generated from a topic or from pasted notes, studied with **spaced repetition** (Again / Hard / Good / Easy schedule the next review in 10 minutes, 1, 3, or 7 days). Due cards surface on Home, decks export as text, and a deck can be **shared by link** — opening the link imports it into the recipient's Library.
- **Explain** — paste an error message, a code snippet, or a confusing paragraph and get four structured cards: *What it means · Why it happens · How to fix it · Key terms*. Results can be saved to the Library.
- **Study Plan** — enter a topic, number of days, and minutes per day to get a day-by-day checklist (learn / practice / review) with one-tap "start today's session", plus an integrated **Pomodoro focus timer** that sticks with you across modes.
- **Notes → Study Pack** — paste lesson notes and get a summary, key points, key terms, a flashcard deck, and a 5-question mini quiz from that material in one click.
- **Library** — everything the student produces is kept: finished quizzes (view answers, retake), decks, study plans with checklist progress, saved explanations and cheat sheets, a **mistake notebook** that collects every wrong answer for review (as a quiz or flashcards), and tutor session history. Full-text search across all of it.
- **Tools** — two offline-capable interactive tools for TKJ students: a **Subnet Calculator** (network, broadcast, host range, wildcard, and a 32-bit network/host visualization) and a **Linux Command Trainer** (10-question sessions from a built-in bank of 40+ essential commands, in English or Indonesian).

Cross-cutting:

- **Gamification, kept neutral** — XP for correct answers, mastered cards, daily questions, plan check-offs, and focus sessions; levels 1–10; a weekly XP goal ring; twelve achievement badges. No confetti cannons — progress is shown as numbers that mean something.
- **English by default**, with an EN/ID toggle; AI answers follow the toggle, and questions asked in the other language are answered in that language.
- **Guest-first, optional Google sign-in** — every mode works without an account (progress and Library in `localStorage`); signing in syncs everything across devices. Judges and first-time users never hit a login wall.
- **Installable PWA** — web manifest and a service worker cache the app shell, so AunuTutor installs on a phone and still opens offline (Library and Tools keep working; AI features ask for a connection).
- Neutral light/dark themes, mobile-first layout, keyboard shortcuts (Enter to send, 1–4 to answer, Space to flip), copy/export of results, and a printable cheat-sheet view.

## Design references

The interface deliberately follows proven learning-product patterns rather than generic AI styling. These products were studied as pattern references only; AunuTutor is not affiliated with them:

- **Khan Academy** — subject tiles as the entry point, measurable per-skill progress, and a tutor that intervenes when a student is stuck instead of letting them practice wrong (the basis for Socratic hint-first mode).
- **Quizlet** — "any input, instant study materials": notes become flashcards, practice tests, and study modes (the basis for Notes → Study Pack and the flashcard loop).
- **Photomath** — step-by-step explanations revealed gradually, with "how and why" guidance per step (the basis for step reveal and the Explain cards).

The visual language is intentionally neutral: off-white background, near-black text, hairline borders, black primary buttons, and color reserved for correct/incorrect status. No gradients, no decorative AI purple.

## How it works

```
Browser ──HTTPS/JSON──▶ Cloudflare Worker "aunututor"
                          ├─ GET /               single-page app (vanilla HTML/CSS/JS)
                          ├─ GET /privacy, /terms  legal pages (Google consent)
                          ├─ GET /manifest.webmanifest, /sw.js, /icon-*.png   PWA
                          ├─ GET /api/daily      one stable question per Jakarta date
                          ├─ POST /api/tutor     Socratic / step-reveal tutoring + next topics
                          ├─ POST /api/quiz      mixed-type quiz / exam JSON
                          ├─ POST /api/flashcards deck JSON from topic or notes
                          ├─ POST /api/explain   four-card explanation JSON
                          ├─ POST /api/plan      study plan JSON
                          ├─ POST /api/pack      summary + terms + cards + mini quiz
                          └─ POST /api/cheatsheet printable cheat sheet JSON
                                   │  Bearer key from Worker secret
                                   ▼
                        AunuCore AI Gateway (OpenAI-compatible)
                          free model first, automatic fallback chain
```

- **Stable daily question:** a Durable Object instance per calendar date serializes get-or-create (`blockConcurrencyWhile`), so exactly one question is generated per day — in English, then translated to Indonesian with the same option order — and mirrored to KV as `daily:YYYY-MM-DD`. The client also stores the question and the chosen answer locally, so a refresh can never change the question or lose the answer state. (The first version cached in KV alone; KV's eventual consistency let different edge locations generate different questions — the Durable Object is the fix.)

- **One Cloudflare Worker** serves the page and proxies all AI calls. The gateway API key exists only as a Worker secret; it never reaches the browser or this repository.
- **Model chain:** the gateway's free model (`mimo-v2-6-flash`) is primary; if its routes are rate-limited, the Worker retries once, then falls back to low-cost models so a demo never dies on a 429.
- **Structured outputs:** quiz, flashcard, explain, plan, and pack endpoints ask the model for strict JSON, validate the schema server-side, and retry once with a repair prompt before returning a friendly error.
- **Rate limiting:** a Durable Object keeps per-IP buckets (20/min, 200/day) plus a global bucket that protects the demo budget even if client IPs rotate; an in-memory limiter is the fallback.
- **User sync:** optional Google OAuth (authorization code flow in the Worker, signed httpOnly session cookie). Signed-in progress is stored per user in Workers KV; guest data merges into the account on first sign-in.
- **Frontend:** framework-free vanilla JS in a single file (`src/page.js`), small hand-rolled Markdown rendering, no build step — the whole page stays light for low-end phones.

## Run it locally

Requirements: Node.js and Wrangler (`npm i -g wrangler`), a Cloudflare account, and an API key for an OpenAI-compatible gateway (the code targets [AunuCore AI Gateway](https://ai.aunuhost.bond); point `GATEWAY_URL` in `src/worker.js` at any compatible endpoint).

```bash
wrangler kv namespace create USERS     # paste the id into wrangler.toml
wrangler secret put GATEWAY_API_KEY    # your gateway key (never commit it)
# optional, enables Google sign-in:
wrangler secret put GOOGLE_CLIENT_ID
wrangler secret put GOOGLE_CLIENT_SECRET
wrangler secret put SESSION_SECRET
wrangler dev
```

`wrangler.toml` in this repo is an example with placeholders. `deploy.example.py` outlines the equivalent Cloudflare-API deployment used in production.

## Transparency

AunuTutor was built during **ForgeHacks December 2026 (December 20–27, 2026)** with the help of AI coding tools, and is powered by **AunuCore AI Gateway**, an AI gateway project by the same author. All study content is generated at request time by the gateway's models; prompts are constructed server-side per mode and language. No student data is sold or shared; guest progress never leaves the browser unless the user signs in.

## License

MIT — see [LICENSE](LICENSE).
