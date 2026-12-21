# AunuTutor

An AI study workspace for Indonesian vocational (SMK) students: ask a tutor, turn any notes into flashcards and quizzes, break down errors and code, and follow a study plan — in English or Bahasa Indonesia.

**Live demo:** https://tutor.aunucore.cv
**Hackathon:** ForgeHacks December 2026 · Track: **AI + Education**

## The problem

Vocational school classes move fast. Students who fall behind are often too embarrassed to ask the teacher to repeat an explanation, so small gaps compound into failed exams. Existing AI chatbots answer in generic English, hand over final answers instead of teaching, and forget everything between sessions.

AunuTutor is built for SMK students in grades 10–12 (computer networks/TKJ, engineering, and related majors), studying on mid-range Android phones with limited connections. Examples and topics come from their world: subnetting, Linux commands, vocational mathematics, technical English, and programming basics.

## Features

Six study modes in one page, usable immediately with no account:

- **Home** — subject tiles (Computer Networks, Linux & OS, Mathematics, English, Programming Basics, Physics), a daily question with instant feedback, and a progress strip (study streak, quizzes completed, average score, mastered cards) computed from real local activity.
- **Tutor** — chat with subject and level selectors. A **Socratic "hint first"** mode gives graduated hints and only reveals the answer after the student tries; a **step reveal** walks through solutions one step at a time with a "why this step" note. Follow-up chips ("Give me an example", "Quiz me on this", "Explain simpler") keep the session moving.
- **Quiz** — generated multiple-choice quizzes (topic, level, 5/10/15 questions) with instant feedback and explanations, an optional per-question timer, **adaptive difficulty** within the session, an **"Explain this question"** deep-dive, and a **Review mistakes** round built only from wrong answers.
- **Flashcards** — decks generated from a topic or from pasted notes; flip to reveal, mark **Know / Don't know**, and unknown cards cycle back until mastered. Decks can be exported as plain text.
- **Explain** — paste an error message, a code snippet, or a confusing paragraph and get four structured cards: *What it means · Why it happens · How to fix it · Key terms*.
- **Study Plan** — enter a topic, number of days, and minutes per day to get a day-by-day checklist (learn / practice / review) with one-tap "start today's session" into Tutor or Quiz.
- **Notes → Study Pack** — paste lesson notes and get a summary, key points, key terms, a flashcard deck, and a 5-question mini quiz from that material in one click.

Cross-cutting:

- **English by default**, with an EN/ID toggle; AI answers follow the toggle, and questions asked in the other language are answered in that language.
- **Guest-first, optional Google sign-in** — every mode works without an account (progress in `localStorage`); signing in syncs progress, decks, and study plans across devices. Judges and first-time users never hit a login wall.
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
                          ├─ POST /api/tutor     Socratic / step-reveal tutoring
                          ├─ POST /api/quiz      structured quiz JSON
                          ├─ POST /api/flashcards deck JSON from topic or notes
                          ├─ POST /api/explain   four-card explanation JSON
                          ├─ POST /api/plan      study plan JSON
                          └─ POST /api/pack      summary + terms + cards + mini quiz
                                   │  Bearer key from Worker secret
                                   ▼
                        AunuCore AI Gateway (OpenAI-compatible)
                          free model first, automatic fallback chain
```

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
