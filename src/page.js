/* AunuTutor single-page app. Served by worker.js at GET /. */
export const PAGE_HTML = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AunuTutor — AI study workspace for SMK students</title>
<meta name="description" content="Ask a tutor, turn notes into flashcards and quizzes, break down errors and code, and follow a study plan. Built for Indonesian vocational (SMK) students.">
<style>
:root{
  --bg:#FAFAF9; --surface:#FFFFFF; --text:#1C1917; --muted:#57534E; --border:#E7E5E4;
  --btn:#1C1917; --btn-text:#FAFAF9; --chip:#F5F5F4; --chip-hover:#E7E5E4;
  --ok:#166534; --ok-bg:#F0FDF4; --bad:#B91C1C; --bad-bg:#FEF2F2; --focus:#44403C;
}
html[data-theme="dark"]{
  --bg:#1C1917; --surface:#292524; --text:#E7E5E4; --muted:#A8A29E; --border:#44403C;
  --btn:#E7E5E4; --btn-text:#1C1917; --chip:#292524; --chip-hover:#44403C;
  --ok:#4ADE80; --ok-bg:#052E16; --bad:#F87171; --bad-bg:#450A0A; --focus:#D6D3D1;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:16px;line-height:1.55}
a{color:inherit}
button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.layout{display:flex;min-height:100vh}
/* sidebar */
.side{width:224px;flex:0 0 224px;border-right:1px solid var(--border);background:var(--surface);padding:20px 14px;display:flex;flex-direction:column;gap:4px;position:sticky;top:0;height:100vh}
.brand{display:flex;align-items:center;gap:10px;padding:2px 8px 16px}
.brand .mark{width:34px;height:34px;border:1.5px solid var(--text);border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}
.brand .name{font-weight:700;font-size:19px;letter-spacing:-.02em}
.brand .tag{font-size:12px;color:var(--muted)}
.navbtn{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:none;border-radius:8px;padding:10px 10px;color:var(--text);font-size:15px;min-height:44px}
.navbtn:hover{background:var(--chip)}
.navbtn.active{background:var(--chip);font-weight:600}
.navbtn svg{width:19px;height:19px;flex:0 0 19px}
.side .spacer{flex:1}
.side .foot{font-size:12px;color:var(--muted);padding:10px 8px 0;border-top:1px solid var(--border)}
/* main */
.main{flex:1;min-width:0;display:flex;flex-direction:column}
.topbar{display:flex;align-items:center;gap:10px;padding:12px 20px;border-bottom:1px solid var(--border);background:var(--surface);position:sticky;top:0;z-index:20}
.topbar h1{font-size:19px;margin:0;font-weight:700;letter-spacing:-.01em}
.topbar .spacer{flex:1}
.seg{display:flex;border:1px solid var(--border);border-radius:8px;overflow:hidden}
.seg button{background:var(--surface);border:none;padding:7px 12px;font-size:13px;color:var(--muted);min-height:36px}
.seg button.on{background:var(--btn);color:var(--btn-text);font-weight:600}
.iconbtn{background:var(--surface);border:1px solid var(--border);border-radius:8px;width:38px;height:38px;display:flex;align-items:center;justify-content:center;color:var(--text)}
.iconbtn svg{width:18px;height:18px}
.signin{background:var(--btn);color:var(--btn-text);border:none;border-radius:8px;padding:9px 14px;font-size:14px;font-weight:600;text-decoration:none;min-height:38px;display:inline-flex;align-items:center}
.userchip{display:flex;align-items:center;gap:8px;font-size:14px}
.userchip a{color:var(--muted);font-size:13px}
.content{max-width:800px;width:100%;margin:0 auto;padding:24px 20px 90px}
section.mode{display:none}
section.mode.on{display:block}
.card{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:18px;margin-bottom:16px}
.card h2{font-size:17px;margin:0 0 6px}
.card h3{font-size:15px;margin:0 0 6px}
.muted{color:var(--muted)}
.small{font-size:13px}
label.flabel{display:block;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:14px 0 6px}
label.flabel:first-child{margin-top:0}
input[type=text],select,textarea{width:100%;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:11px 12px;font:inherit;font-size:15px}
textarea{resize:vertical;min-height:90px}
.btn{background:var(--btn);color:var(--btn-text);border:none;border-radius:8px;padding:11px 18px;font-weight:600;font-size:15px;min-height:44px}
.btn:disabled{opacity:.55;cursor:default}
.btn.ghost{background:var(--surface);color:var(--text);border:1px solid var(--border)}
.btn.small{padding:8px 12px;font-size:14px;min-height:38px}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.row>*{flex:0 0 auto}
.grow{flex:1 1 auto!important}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{background:var(--chip);border:1px solid var(--border);border-radius:999px;padding:7px 12px;font-size:13.5px;color:var(--text);min-height:36px}
.chip:hover{background:var(--chip-hover)}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.tile{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:16px;text-align:left;color:var(--text);min-height:96px}
.tile:hover{border-color:var(--muted)}
.tile .t{font-weight:600;font-size:15.5px;margin:8px 0 2px}
.tile .d{font-size:13px;color:var(--muted)}
.tile svg{width:22px;height:22px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px}
.stat{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:14px}
.stat .n{font-size:24px;font-weight:700;letter-spacing:-.02em}
.stat .l{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin-top:2px}
/* chat */
.chatlog{display:flex;flex-direction:column;gap:12px;margin-bottom:14px}
.bubble{max-width:88%;padding:12px 14px;border-radius:8px;border:1px solid var(--border);background:var(--surface);white-space:pre-wrap;word-break:break-word}
.bubble.user{align-self:flex-end;background:var(--chip)}
.bubble.tutor{align-self:flex-start}
.bubble .who{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.step{border-left:3px solid var(--border);padding:6px 0 6px 12px;margin:10px 0}
.step .st{font-weight:600}
.step .why{font-size:13.5px;color:var(--muted);margin-top:4px}
.step.hidden{display:none}
.hintcard{border:1px dashed var(--muted);border-radius:8px;padding:12px 14px;background:var(--surface)}
.typing{display:inline-flex;gap:4px;align-items:center;color:var(--muted);font-size:14px}
.typing i{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:tp 1s infinite}
.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}
@keyframes tp{0%,100%{opacity:.25}50%{opacity:1}}
.composer{display:flex;gap:10px;align-items:flex-end}
.composer textarea{min-height:46px;max-height:140px}
/* quiz */
.qopt{display:block;width:100%;text-align:left;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px 14px;margin:8px 0;font-size:15px;color:var(--text);min-height:48px}
.qopt:hover{border-color:var(--muted)}
.qopt.correct{background:var(--ok-bg);border-color:var(--ok);color:var(--ok);font-weight:600}
.qopt.wrong{background:var(--bad-bg);border-color:var(--bad);color:var(--bad);font-weight:600}
.qopt:disabled{cursor:default}
.feedback{border-radius:8px;padding:12px 14px;margin-top:10px;font-size:14.5px}
.feedback.ok{background:var(--ok-bg);color:var(--ok)}
.feedback.bad{background:var(--bad-bg);color:var(--bad)}
.progressbar{height:8px;background:var(--chip);border-radius:99px;overflow:hidden;margin:10px 0}
.progressbar i{display:block;height:100%;background:var(--text);transition:width .25s}
/* flashcards */
.flashwrap{perspective:1200px;margin:14px 0}
.flash{position:relative;min-height:220px;transform-style:preserve-3d;transition:transform .45s;cursor:pointer}
.flash.flipped{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}
.face.back{transform:rotateY(180deg)}
.face .fl{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.face .ft{font-size:19px;font-weight:600;max-width:560px}
.face .fh{font-size:13.5px;color:var(--muted)}
/* plan */
.day{border:1px solid var(--border);border-radius:8px;padding:14px 16px;margin-bottom:12px;background:var(--surface)}
.day h3{margin:0 0 8px;font-size:15.5px}
.task{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--border)}
.task:first-of-type{border-top:none}
.task input{width:20px;height:20px;margin-top:2px;flex:0 0 20px}
.task .tt{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);border:1px solid var(--border);border-radius:4px;padding:1px 6px;margin-right:8px}
.task.done .tx{text-decoration:line-through;color:var(--muted)}
/* misc */
.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:var(--btn);color:var(--btn-text);border-radius:8px;padding:11px 16px;font-size:14px;z-index:50;display:none;max-width:92vw;text-align:center}
.toast.on{display:block}
.toast button{background:none;border:1px solid var(--btn-text);color:var(--btn-text);border-radius:6px;margin-left:10px;padding:3px 10px;font-size:13px}
.kbd{font-size:12px;border:1px solid var(--border);border-bottom-width:2px;border-radius:4px;padding:0 5px;background:var(--chip)}
.sheet h2{font-size:20px}
.sheet .sec{margin:14px 0}
.sheet .sec h3{font-size:14px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:0 0 6px}
.sheet ul{margin:0;padding-left:18px}
.bottomnav{display:none}
@media (max-width:860px){
  .side{display:none}
  .content{padding:18px 14px 110px}
  .topbar{padding:10px 14px}
  .bottomnav{display:flex;position:fixed;left:0;right:0;bottom:0;background:var(--surface);border-top:1px solid var(--border);z-index:30;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
  .bottomnav button{flex:1;background:none;border:none;color:var(--muted);font-size:10.5px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:8px;min-height:52px}
  .bottomnav button svg{width:20px;height:20px}
  .bottomnav button.active{color:var(--text);font-weight:700;background:var(--chip)}
  .bubble{max-width:96%}
}
@media print{
  .side,.topbar,.bottomnav,.no-print{display:none!important}
  body{background:#fff;color:#000}
  .content{max-width:none;padding:0}
  section.mode{display:none!important}
  section.mode.printing{display:block!important}
  .card{border:none;padding:0}
}
</style>
</head>
<body>
<div class="layout">
  <aside class="side">
    <div class="brand">
      <div class="mark">A</div>
      <div>
        <div class="name">AunuTutor</div>
        <div class="tag" data-i18n="brand_tag">AI study workspace</div>
      </div>
    </div>
    <nav id="sidenav"></nav>
    <div class="spacer"></div>
    <div class="foot">
      <div data-i18n="foot1">Powered by AunuCore AI Gateway</div>
      <div data-i18n="foot2">Built for ForgeHacks 2026 · AI + Education</div>
    </div>
  </aside>
  <div class="main">
    <div class="topbar">
      <h1 id="modeTitle">Home</h1>
      <div class="spacer"></div>
      <div class="seg" role="group" aria-label="Language">
        <button id="langEn" class="on">EN</button><button id="langId">ID</button>
      </div>
      <button class="iconbtn" id="themeBtn" aria-label="Toggle theme"></button>
      <span id="authArea"></span>
    </div>
    <div class="content" id="content"></div>
  </div>
</div>
<nav class="bottomnav" id="bottomnav"></nav>
<div class="toast" id="toast"></div>
<script>
"use strict";
/* ============ icons (outline SVG, one style) ============ */
function icon(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
var ICONS={
 home:icon('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>'),
 tutor:icon('<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>'),
 quiz:icon('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.7-.9 1.2"/><circle cx="12" cy="17" r=".5" fill="currentColor"/>'),
 cards:icon('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>'),
 explain:icon('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
 plan:icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="m9 16 2 2 4-4"/>'),
 pack:icon('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>'),
 sun:icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:icon('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>'),
 net:icon('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5 5.8 16.7M12 7.5l6.2 9.2M7.5 19h9"/>'),
 linux:icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12.5 15H17"/>'),
 math:icon('<path d="M18 5H8l6 7-6 7h10"/>'),
 eng:icon('<path d="M4 5h9M8.5 3v2c0 4-2 7-4.5 9M6 8c1.5 3 4.5 5.5 8 6.5"/><path d="m13 21 4-9 4 9M14.5 17.5h5"/>'),
 code:icon('<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>'),
 phys:icon('<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>')
};
/* ============ i18n ============ */
var I18N={
en:{brand_tag:"AI study workspace",foot1:"Powered by AunuCore AI Gateway",foot2:"Built for ForgeHacks 2026 · AI + Education",
nav_home:"Home",nav_tutor:"Tutor",nav_quiz:"Quiz",nav_cards:"Flashcards",nav_explain:"Explain",nav_plan:"Study Plan",nav_pack:"Notes to Pack",
signin:"Sign in with Google",signout:"Sign out",guest:"Guest mode",
home_title:"What do you want to study today?",home_sub:"Pick a subject to start with the tutor, or jump into a study tool.",
daily:"Daily question",daily_done:"Answered. Come back tomorrow for a new one.",
streak:"Day streak",quizzes_done:"Quizzes done",avg_score:"Average score",cards_mastered:"Cards mastered",
continue_t:"Continue where you left off",continue_b:"Open",cheat_t:"Cheat sheet",cheat_d:"One printable page of formulas, commands, and must-remember facts.",
cheat_ph:"Topic, e.g. Subnetting",cheat_btn:"Make cheat sheet",print:"Print",
subj_net:"Computer Networks",subj_net_d:"Subnetting, OSI, IP addressing",
subj_linux:"Linux & OS",subj_linux_d:"Commands, permissions, shell",
subj_math:"Mathematics",subj_math_d:"Algebra, ratios, functions",
subj_eng:"English",subj_eng_d:"Grammar and technical vocabulary",
subj_code:"Programming Basics",subj_code_d:"Python, HTML, logic",
subj_phys:"Physics",subj_phys_d:"Units, motion, electricity basics",
subject:"Subject",level:"Level",lv_simple:"Simple",lv_standard:"Standard",lv_advanced:"Advanced",
lv_basic:"Basic",lv_intermediate:"Intermediate",
socratic:"Hint first (Socratic)",direct:"Direct answer",
tutor_ph:"Ask anything about your lesson...",send:"Send",you:"You",tutor_name:"Tutor",
hint_t:"Hint",hint_try:"I tried — show me the steps",next_step:"Next step",why:"Why this step",
answer_t:"Answer",check_t:"Check yourself",copy:"Copy",copied:"Copied",
fu_example:"Give me an example",fu_quiz:"Quiz me on this",fu_simpler:"Explain simpler",
topic:"Topic",topic_ph:"e.g. Subnetting",count:"Questions",timer:"Timer (30s per question)",adaptive:"Adaptive difficulty",
start_quiz:"Start quiz",question:"Question",of:"of",correct:"Correct.",wrong:"Not quite.",correct_is:"The correct answer is",
explain_q:"Explain this question",next_q:"Next question",see_result:"See result",score:"Your score",
review_mistakes:"Review mistakes",new_quiz:"New quiz",time_up:"Time is up.",
cards_from_topic:"From a topic",cards_from_notes:"From my notes",notes_ph:"Paste your lesson notes here...",
make_cards:"Make flashcards",cards_n:"Cards",flip:"Tap the card to flip",know:"Know",dontknow:"Don't know",
shuffle:"Shuffle",export_cards:"Copy deck as text",deck_done:"Deck mastered. Nice work.",card_of:"Card",
restart_deck:"Restart deck",hint_btn:"Show hint",
explain_ph:"Paste an error message, a code snippet, or a confusing paragraph...",
explain_btn:"Explain it",ex_meaning:"What it means",ex_cause:"Why it happens",ex_fix:"How to fix it",ex_terms:"Key terms",
plan_topic_ph:"e.g. Subnetting exam",days:"Days",minutes:"Minutes per day",make_plan:"Make my plan",
day:"Day",start_session:"Start today's session",plan_saved:"Your plan is saved on this device.",
pack_ph:"Paste your lesson notes (at least a few sentences)...",pack_btn:"Build study pack",
pack_summary:"Summary",pack_points:"Key points",pack_terms:"Key terms",pack_cards:"Flashcards",pack_quiz:"Mini quiz",
study_cards:"Study these cards",start_miniquiz:"Start mini quiz",
loading:"Thinking...",retry:"Retry",err_generic:"Something went wrong. Please try again.",
err_empty:"Please fill this in first.",saved_sync:"Progress synced to your account.",
auth_ok:"Signed in. Your progress now syncs across devices.",auth_failed:"Sign-in did not finish. You can keep studying as a guest.",
auth_unavailable:"Sign-in is not available right now. Guest mode works fully.",
keys_hint:"Shortcuts: Enter sends · 1–4 answer quiz · Space flips card",
examples:"Try an example"},
id:{brand_tag:"Ruang belajar AI",foot1:"Didukung AunuCore AI Gateway",foot2:"Dibuat untuk ForgeHacks 2026 · AI + Education",
nav_home:"Beranda",nav_tutor:"Tutor",nav_quiz:"Kuis",nav_cards:"Flashcard",nav_explain:"Jelaskan",nav_plan:"Rencana Belajar",nav_pack:"Catatan ke Paket",
signin:"Masuk dengan Google",signout:"Keluar",guest:"Mode tamu",
home_title:"Mau belajar apa hari ini?",home_sub:"Pilih mata pelajaran untuk mulai dengan tutor, atau langsung pakai alat belajar.",
daily:"Soal harian",daily_done:"Sudah dijawab. Besok ada soal baru.",
streak:"Hari beruntun",quizzes_done:"Kuis selesai",avg_score:"Skor rata-rata",cards_mastered:"Kartu dikuasai",
continue_t:"Lanjutkan yang terakhir",continue_b:"Buka",cheat_t:"Cheat sheet",cheat_d:"Satu halaman siap cetak berisi rumus, perintah, dan fakta penting.",
cheat_ph:"Topik, mis. Subnetting",cheat_btn:"Buat cheat sheet",print:"Cetak",
subj_net:"Jaringan Komputer",subj_net_d:"Subnetting, OSI, alamat IP",
subj_linux:"Linux & OS",subj_linux_d:"Perintah, izin file, shell",
subj_math:"Matematika",subj_math_d:"Aljabar, perbandingan, fungsi",
subj_eng:"Bahasa Inggris",subj_eng_d:"Tata bahasa dan kosakata teknis",
subj_code:"Dasar Pemrograman",subj_code_d:"Python, HTML, logika",
subj_phys:"Fisika",subj_phys_d:"Satuan, gerak, dasar listrik",
subject:"Mata pelajaran",level:"Level",lv_simple:"Sederhana",lv_standard:"Standar",lv_advanced:"Lanjut",
lv_basic:"Dasar",lv_intermediate:"Menengah",
socratic:"Petunjuk dulu (Sokratik)",direct:"Jawaban langsung",
tutor_ph:"Tanyakan apa pun tentang pelajaranmu...",send:"Kirim",you:"Kamu",tutor_name:"Tutor",
hint_t:"Petunjuk",hint_try:"Sudah kucoba — tunjukkan langkahnya",next_step:"Langkah berikutnya",why:"Kenapa langkah ini",
answer_t:"Jawaban",check_t:"Cek pemahamanmu",copy:"Salin",copied:"Tersalin",
fu_example:"Beri contoh",fu_quiz:"Buatkan kuis tentang ini",fu_simpler:"Jelaskan lebih sederhana",
topic:"Topik",topic_ph:"mis. Subnetting",count:"Jumlah soal",timer:"Timer (30 detik per soal)",adaptive:"Kesulitan adaptif",
start_quiz:"Mulai kuis",question:"Soal",of:"dari",correct:"Benar.",wrong:"Belum tepat.",correct_is:"Jawaban yang benar",
explain_q:"Jelaskan soal ini",next_q:"Soal berikutnya",see_result:"Lihat hasil",score:"Skormu",
review_mistakes:"Ulangi yang salah",new_quiz:"Kuis baru",time_up:"Waktu habis.",
cards_from_topic:"Dari topik",cards_from_notes:"Dari catatanku",notes_ph:"Tempel catatan pelajaranmu di sini...",
make_cards:"Buat flashcard",cards_n:"Kartu",flip:"Ketuk kartu untuk membalik",know:"Tahu",dontknow:"Belum tahu",
shuffle:"Acak",export_cards:"Salin deck sebagai teks",deck_done:"Deck dikuasai. Kerja bagus.",card_of:"Kartu",
restart_deck:"Ulangi deck",hint_btn:"Tampilkan petunjuk",
explain_ph:"Tempel pesan error, potongan kode, atau paragraf yang membingungkan...",
explain_btn:"Jelaskan",ex_meaning:"Artinya apa",ex_cause:"Kenapa terjadi",ex_fix:"Cara memperbaikinya",ex_terms:"Istilah penting",
plan_topic_ph:"mis. Ujian subnetting",days:"Hari",minutes:"Menit per hari",make_plan:"Buat rencanaku",
day:"Hari",start_session:"Mulai sesi hari ini",plan_saved:"Rencanamu tersimpan di perangkat ini.",
pack_ph:"Tempel catatan pelajaranmu (minimal beberapa kalimat)...",pack_btn:"Buat paket belajar",
pack_summary:"Ringkasan",pack_points:"Poin kunci",pack_terms:"Istilah penting",pack_cards:"Flashcard",pack_quiz:"Kuis mini",
study_cards:"Pelajari kartu ini",start_miniquiz:"Mulai kuis mini",
loading:"Berpikir...",retry:"Coba lagi",err_generic:"Ada masalah. Coba lagi ya.",
err_empty:"Isi dulu kolom ini.",saved_sync:"Progres tersinkron ke akunmu.",
auth_ok:"Berhasil masuk. Progresmu kini tersinkron antarperangkat.",auth_failed:"Masuk belum selesai. Kamu tetap bisa belajar sebagai tamu.",
auth_unavailable:"Masuk belum tersedia saat ini. Mode tamu berfungsi penuh.",
keys_hint:"Pintasan: Enter mengirim · 1–4 menjawab kuis · Spasi membalik kartu",
examples:"Coba contoh"}
};
function t(k){return (I18N[S.lang]&&I18N[S.lang][k])||I18N.en[k]||k;}
/* ============ state ============ */
var S={
 lang:localStorage.getItem("at_lang")||"en",
 theme:localStorage.getItem("at_theme")||"light",
 mode:"home", user:null, authConfigured:false,
 progress:loadProgress(),
 tutor:{messages:[],subject:"Computer Networks",level:"standard",socratic:true,pendingHint:false},
 quiz:null, deck:null, plan:null, pack:null
};
function loadProgress(){
 try{var p=JSON.parse(localStorage.getItem("at_progress")||"null");if(p)return p;}catch(e){}
 return {activityDays:[],quizzes:[],decks:{},plans:{},planChecks:{},lastMode:"home",lastTopic:"",dailyAnswered:{},cardsMastered:0};
}
var syncTimer=null;
function saveProgress(){
 localStorage.setItem("at_progress",JSON.stringify(S.progress));
 if(S.user){clearTimeout(syncTimer);syncTimer=setTimeout(syncPush,1200);}
}
function todayStr(){return new Date().toISOString().slice(0,10);}
function markActivity(){
 var d=todayStr();
 if(S.progress.activityDays.indexOf(d)<0){S.progress.activityDays.push(d);saveProgress();}
}
function streak(){
 var days={};S.progress.activityDays.forEach(function(d){days[d]=1;});
 var n=0;var d=new Date();
 if(!days[todayStr()])d.setDate(d.getDate()-1);
 while(days[d.toISOString().slice(0,10)]){n++;d.setDate(d.getDate()-1);}
 return n;
}
/* ============ api + toast ============ */
var lastRetry=null;
function api(path,body){
 return fetch(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})
  .then(function(r){return r.json().then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||t("err_generic"));return j;});});
}
function toast(msg,retryFn){
 var el=document.getElementById("toast");
 el.innerHTML="";
 el.appendChild(document.createTextNode(msg));
 if(retryFn){var b=document.createElement("button");b.textContent=t("retry");b.onclick=function(){el.className="toast";retryFn();};el.appendChild(b);}
 el.className="toast on";
 clearTimeout(el._t);el._t=setTimeout(function(){el.className="toast";},6000);
}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function mdLite(s){
 var h=esc(s);
 h=h.replace(/\\*\\*([^*]+)\\*\\*/g,"<strong>$1</strong>");
 h=h.replace(/\\x60([^\\x60]+)\\x60/g,'<code style="background:var(--chip);padding:1px 5px;border-radius:4px;font-size:.92em">$1</code>');
 return h.replace(/\\n/g,"<br>");
}
function copyText(txt){
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast(t("copied"));});}
 else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast(t("copied"));}catch(e){}ta.remove();}
}
function loadingHTML(){return '<span class="typing"><i></i><i></i><i></i></span> '+esc(t("loading"));}
/* ============ navigation ============ */
var MODES=["home","tutor","quiz","cards","explain","plan","pack"];
function navHTML(){
 return MODES.map(function(m){
  return '<button class="navbtn'+(S.mode===m?" active":"")+'" data-mode="'+m+'">'+ICONS[m]+'<span>'+esc(t("nav_"+m))+'</span></button>';
 }).join("");
}
function bottomHTML(){
 return MODES.map(function(m){
  return '<button class="'+(S.mode===m?"active":"")+'" data-mode="'+m+'">'+ICONS[m]+'<span>'+esc(t("nav_"+m))+'</span></button>';
 }).join("");
}
function setMode(m){
 S.mode=m;S.progress.lastMode=m;saveProgress();
 document.querySelectorAll("section.mode").forEach(function(s){s.classList.toggle("on",s.id==="mode-"+m);});
 document.getElementById("modeTitle").textContent=t("nav_"+m);
 document.getElementById("sidenav").innerHTML=navHTML();
 document.getElementById("bottomnav").innerHTML=bottomHTML();
 bindNav();
 if(m==="home")renderHome();
 window.scrollTo(0,0);
}
function bindNav(){
 document.querySelectorAll("[data-mode]").forEach(function(b){b.onclick=function(){setMode(b.getAttribute("data-mode"));};});
}
function applyLang(){
 document.documentElement.lang=S.lang;
 document.getElementById("langEn").className=S.lang==="en"?"on":"";
 document.getElementById("langId").className=S.lang==="id"?"on":"";
 document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"));});
 buildSections();
 setMode(S.mode);
 renderAuth();
}
function applyTheme(){
 document.documentElement.setAttribute("data-theme",S.theme);
 document.getElementById("themeBtn").innerHTML=S.theme==="dark"?ICONS.sun:ICONS.moon;
}
/* ============ auth ============ */
function renderAuth(){
 var a=document.getElementById("authArea");
 if(S.user){
  a.innerHTML='<span class="userchip"><span>'+esc(S.user.name||S.user.email)+'</span><a href="/auth/logout">'+esc(t("signout"))+'</a></span>';
 }else if(S.authConfigured){
  a.innerHTML='<a class="signin" href="/auth/google">'+esc(t("signin"))+'</a>';
 }else{
  a.innerHTML='<span class="muted small">'+esc(t("guest"))+'</span>';
 }
}
function syncPush(){
 fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(S.progress)})
  .then(function(r){if(r.ok)toast(t("saved_sync"));}).catch(function(){});
}
function mergeProgress(remote){
 if(!remote)return;
 var L=S.progress;
 (remote.activityDays||[]).forEach(function(d){if(L.activityDays.indexOf(d)<0)L.activityDays.push(d);});
 var seen={};L.quizzes.forEach(function(q){seen[q.ts]=1;});
 (remote.quizzes||[]).forEach(function(q){if(!seen[q.ts])L.quizzes.push(q);});
 Object.keys(remote.decks||{}).forEach(function(id){if(!L.decks[id]||(remote.decks[id].ts||0)>(L.decks[id].ts||0))L.decks[id]=remote.decks[id];});
 Object.keys(remote.plans||{}).forEach(function(id){if(!L.plans[id])L.plans[id]=remote.plans[id];});
 Object.keys(remote.planChecks||{}).forEach(function(k){L.planChecks[k]=remote.planChecks[k]||L.planChecks[k];});
 Object.keys(remote.dailyAnswered||{}).forEach(function(k){L.dailyAnswered[k]=remote.dailyAnswered[k];});
 L.cardsMastered=Math.max(L.cardsMastered||0,remote.cardsMastered||0);
 saveProgress();
}
function initAuth(){
 fetch("/api/me").then(function(r){return r.json();}).then(function(j){
  S.authConfigured=!!j.auth_configured;S.user=j.user||null;renderAuth();
  if(S.user){
   fetch("/api/sync").then(function(r){return r.json();}).then(function(s){mergeProgress(s.data);syncPush();if(S.mode==="home")renderHome();}).catch(function(){});
  }
 }).catch(function(){renderAuth();});
 var q=new URLSearchParams(location.search).get("auth");
 if(q==="ok")setTimeout(function(){toast(t("auth_ok"));},400);
 if(q==="failed")setTimeout(function(){toast(t("auth_failed"));},400);
 if(q==="unavailable")setTimeout(function(){toast(t("auth_unavailable"));},400);
 if(q)history.replaceState(null,"","/");
}
/* ============ sections ============ */
var SUBJECTS=[
 {id:"Computer Networks",key:"net",icon:"net"},
 {id:"Linux & OS",key:"linux",icon:"linux"},
 {id:"Mathematics",key:"math",icon:"math"},
 {id:"English",key:"eng",icon:"eng"},
 {id:"Programming Basics",key:"code",icon:"code"},
 {id:"Physics",key:"phys",icon:"phys"}
];
var EXAMPLES={
 "Computer Networks":["How do I calculate a /26 subnet mask?","What is the difference between TCP and UDP?","Explain the OSI layers with a real example"],
 "Linux & OS":["What does chmod 755 mean?","How do I find a file in Linux terminal?","Explain file permissions for beginners"],
 "Mathematics":["Explain linear equations with a simple example","How do I calculate percentage discount?","What is a function in mathematics?"],
 "English":["Make passive voice sentences about computers","What is the difference between 'since' and 'for'?","Give me 5 technical English words for networking"],
 "Programming Basics":["Explain variables and loops in Python","What does this error mean: IndentationError?","How does a for loop work?"],
 "Physics":["Explain Ohm's law with a simple example","How do I convert km/h to m/s?","What is the difference between mass and weight?"]
};
function buildSections(){
 var c=document.getElementById("content");
 c.innerHTML=
 '<section class="mode" id="mode-home"></section>'+
 '<section class="mode" id="mode-tutor"></section>'+
 '<section class="mode" id="mode-quiz"></section>'+
 '<section class="mode" id="mode-cards"></section>'+
 '<section class="mode" id="mode-explain"></section>'+
 '<section class="mode" id="mode-plan"></section>'+
 '<section class="mode" id="mode-pack"></section>';
 buildTutor();buildQuiz();buildCards();buildExplain();buildPlan();buildPack();
}
/* ---- Home ---- */
function renderHome(){
 var el=document.getElementById("mode-home");
 var qs=S.progress.quizzes;
 var avg=qs.length?Math.round(qs.reduce(function(a,q){return a+q.score/q.total;},0)/qs.length*100):0;
 var tiles=SUBJECTS.map(function(s){
  return '<button class="tile" data-subj="'+esc(s.id)+'">'+ICONS[s.icon]+'<div class="t">'+esc(t("subj_"+s.key))+'</div><div class="d">'+esc(t("subj_"+s.key+"_d"))+'</div></button>';
 }).join("");
 var cont="";
 if(S.progress.lastTopic){
  cont='<div class="card"><h3>'+esc(t("continue_t"))+'</h3><div class="row"><span class="grow">'+esc(S.progress.lastTopic)+'</span><button class="btn small" id="contBtn">'+esc(t("continue_b"))+'</button></div></div>';
 }
 el.innerHTML=
 '<h2 style="font-size:24px;margin:4px 0 4px;letter-spacing:-.02em">'+esc(t("home_title"))+'</h2>'+
 '<p class="muted" style="margin:0 0 18px">'+esc(t("home_sub"))+'</p>'+
 '<div class="tiles">'+tiles+'</div>'+
 '<div style="height:16px"></div>'+
 '<div class="stats">'+
  '<div class="stat"><div class="n">'+streak()+'</div><div class="l">'+esc(t("streak"))+'</div></div>'+
  '<div class="stat"><div class="n">'+qs.length+'</div><div class="l">'+esc(t("quizzes_done"))+'</div></div>'+
  '<div class="stat"><div class="n">'+(qs.length?avg+"%":"—")+'</div><div class="l">'+esc(t("avg_score"))+'</div></div>'+
  '<div class="stat"><div class="n">'+(S.progress.cardsMastered||0)+'</div><div class="l">'+esc(t("cards_mastered"))+'</div></div>'+
 '</div><div style="height:16px"></div>'+
 '<div class="card" id="dailyCard"><h2>'+esc(t("daily"))+'</h2><div id="dailyBody">'+loadingHTML()+'</div></div>'+
 cont+
 '<div class="card"><h2>'+esc(t("cheat_t"))+'</h2><p class="muted small" style="margin:0 0 10px">'+esc(t("cheat_d"))+'</p>'+
 '<div class="row"><input type="text" id="cheatTopic" class="grow" placeholder="'+esc(t("cheat_ph"))+'"><button class="btn" id="cheatBtn">'+esc(t("cheat_btn"))+'</button></div>'+
 '<div id="cheatOut"></div></div>'+
 '<p class="muted small">'+esc(t("keys_hint"))+'</p>';
 el.querySelectorAll("[data-subj]").forEach(function(b){b.onclick=function(){
  S.tutor.subject=b.getAttribute("data-subj");S.progress.lastTopic=S.tutor.subject;saveProgress();
  setMode("tutor");renderTutorChips();
  var sel=document.getElementById("tutorSubject");if(sel)sel.value=S.tutor.subject;
 };});
 var cb=document.getElementById("contBtn");
 if(cb)cb.onclick=function(){setMode(S.progress.lastMode&&S.progress.lastMode!=="home"?S.progress.lastMode:"tutor");};
 document.getElementById("cheatBtn").onclick=makeCheatsheet;
 document.getElementById("cheatTopic").addEventListener("keydown",function(e){if(e.key==="Enter")makeCheatsheet();});
 loadDaily();
}
function loadDaily(){
 var body=document.getElementById("dailyBody");if(!body)return;
 fetch("/api/daily?lang="+S.lang).then(function(r){return r.json();}).then(function(j){
  if(!j.ok)throw new Error(j.error||"x");
  var q=j.question;var done=S.progress.dailyAnswered[j.date];
  body.innerHTML='<div class="small muted" style="margin-bottom:6px">'+esc(j.topic)+' · '+esc(j.date)+'</div>'+
   '<div style="font-weight:600;margin-bottom:8px">'+esc(q.question)+'</div><div id="dailyOpts"></div><div id="dailyFb"></div>';
  var opts=document.getElementById("dailyOpts");
  q.options.forEach(function(o,i){
   var b=document.createElement("button");b.className="qopt";b.textContent=(i+1)+". "+o;
   if(done!==undefined){b.disabled=true;if(i===q.answer_index)b.className+=" correct";else if(i===done)b.className+=" wrong";}
   b.onclick=function(){
    S.progress.dailyAnswered[j.date]=i;markActivity();saveProgress();
    opts.querySelectorAll("button").forEach(function(x,k){x.disabled=true;if(k===q.answer_index)x.className+=" correct";else if(k===i)x.className+=" wrong";});
    document.getElementById("dailyFb").innerHTML='<div class="feedback '+(i===q.answer_index?"ok":"bad")+'">'+esc(i===q.answer_index?t("correct"):t("wrong")+" "+t("correct_is")+": "+q.options[q.answer_index])+'<div style="margin-top:4px">'+mdLite(q.explanation)+'</div></div><p class="small muted">'+esc(t("daily_done"))+'</p>';
   };
   opts.appendChild(b);
  });
  if(done!==undefined){
   document.getElementById("dailyFb").innerHTML='<div class="feedback '+(done===q.answer_index?"ok":"bad")+'">'+mdLite(q.explanation)+'</div><p class="small muted">'+esc(t("daily_done"))+'</p>';
  }
 }).catch(function(){body.innerHTML='<span class="muted">'+esc(t("err_generic"))+'</span>';});
}
function makeCheatsheet(){
 var topic=document.getElementById("cheatTopic").value.trim();
 var out=document.getElementById("cheatOut");
 if(!topic){toast(t("err_empty"));return;}
 out.innerHTML='<div style="margin-top:12px">'+loadingHTML()+'</div>';
 api("/api/cheatsheet",{topic:topic,lang:S.lang}).then(function(j){
  var s=j.sheet;
  out.innerHTML='<div class="sheet" id="sheetPrint" style="margin-top:14px;border-top:1px solid var(--border);padding-top:12px"><h2>'+esc(s.title)+'</h2>'+
   s.sections.map(function(sec){return '<div class="sec"><h3>'+esc(sec.heading)+'</h3><ul>'+sec.items.map(function(i){return '<li>'+mdLite(i)+'</li>';}).join("")+'</ul></div>';}).join("")+
   '</div><div class="row no-print" style="margin-top:10px"><button class="btn small ghost" id="sheetPrintBtn">'+esc(t("print"))+'</button><button class="btn small ghost" id="sheetCopyBtn">'+esc(t("copy"))+'</button></div>';
  document.getElementById("sheetPrintBtn").onclick=function(){
   var sec=document.getElementById("mode-home");sec.classList.add("printing");
   window.print();setTimeout(function(){sec.classList.remove("printing");},300);
  };
  document.getElementById("sheetCopyBtn").onclick=function(){
   var txt=s.title+"\\n"+s.sections.map(function(sec){return "\\n"+sec.heading+"\\n"+sec.items.map(function(i){return "- "+i;}).join("\\n");}).join("\\n");
   copyText(txt);
  };
  markActivity();
 }).catch(function(e){out.innerHTML="";toast(e.message,function(){makeCheatsheet();});});
}
/* ---- Tutor ---- */
function buildTutor(){
 var el=document.getElementById("mode-tutor");
 var subjOpts=SUBJECTS.map(function(s){return '<option value="'+esc(s.id)+'">'+esc(t("subj_"+s.key))+'</option>';}).join("");
 el.innerHTML=
 '<div class="card"><div class="row">'+
  '<div class="grow"><label class="flabel">'+esc(t("subject"))+'</label><select id="tutorSubject">'+subjOpts+'</select></div>'+
  '<div class="grow"><label class="flabel">'+esc(t("level"))+'</label><select id="tutorLevel">'+
   '<option value="simple">'+esc(t("lv_simple"))+'</option><option value="standard" selected>'+esc(t("lv_standard"))+'</option><option value="advanced">'+esc(t("lv_advanced"))+'</option></select></div>'+
  '<div><label class="flabel">&nbsp;</label><div class="seg"><button id="socOn" class="on">'+esc(t("socratic"))+'</button><button id="socOff">'+esc(t("direct"))+'</button></div></div>'+
 '</div></div>'+
 '<div class="chatlog" id="chatlog"></div>'+
 '<div class="chips" id="tutorChips"></div>'+
 '<div style="height:10px"></div>'+
 '<div class="composer"><textarea id="tutorInput" placeholder="'+esc(t("tutor_ph"))+'" rows="1"></textarea><button class="btn" id="tutorSend">'+esc(t("send"))+'</button></div>';
 document.getElementById("tutorSubject").value=S.tutor.subject;
 document.getElementById("tutorSubject").onchange=function(e){S.tutor.subject=e.target.value;renderTutorChips();};
 document.getElementById("tutorLevel").onchange=function(e){S.tutor.level=e.target.value;};
 document.getElementById("socOn").onclick=function(){S.tutor.socratic=true;syncSoc();};
 document.getElementById("socOff").onclick=function(){S.tutor.socratic=false;syncSoc();};
 document.getElementById("tutorSend").onclick=function(){sendTutor();};
 document.getElementById("tutorInput").addEventListener("keydown",function(e){
  if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendTutor();}
 });
 renderTutorChips();
 renderChat();
}
function syncSoc(){
 document.getElementById("socOn").className=S.tutor.socratic?"on":"";
 document.getElementById("socOff").className=S.tutor.socratic?"":"on";
}
function renderTutorChips(){
 var c=document.getElementById("tutorChips");if(!c)return;
 var ex=EXAMPLES[S.tutor.subject]||[];
 c.innerHTML=ex.map(function(q){return '<button class="chip">'+esc(q)+'</button>';}).join("");
 c.querySelectorAll(".chip").forEach(function(b){b.onclick=function(){sendTutor(b.textContent);};});
}
function renderChat(){
 var log=document.getElementById("chatlog");if(!log)return;
 log.innerHTML=S.tutor.messages.map(function(m){
  if(m.role==="user")return '<div class="bubble user"><div class="who">'+esc(t("you"))+'</div>'+mdLite(m.content)+'</div>';
  return '<div class="bubble tutor"><div class="who">'+esc(t("tutor_name"))+'</div>'+m.html+'</div>';
 }).join("");
 log.scrollTop=log.scrollHeight;
}
function sendTutor(text,opts){
 opts=opts||{};
 var input=document.getElementById("tutorInput");
 var q=(text!==undefined?text:input.value).trim();
 if(!q){toast(t("err_empty"));return;}
 if(!opts.reveal){
  S.tutor.messages.push({role:"user",content:q});
  input.value="";
 }
 S.progress.lastTopic=S.tutor.subject+": "+q.slice(0,60);saveProgress();
 renderChat();
 var log=document.getElementById("chatlog");
 var wait=document.createElement("div");wait.className="bubble tutor";wait.innerHTML=loadingHTML();
 log.appendChild(wait);log.scrollTop=log.scrollHeight;
 var payloadMsgs=S.tutor.messages.filter(function(m){return m.role==="user"||m.role==="assistant";})
  .map(function(m){return {role:m.role,content:m.role==="user"?m.content:(m.plain||"")};});
 api("/api/tutor",{messages:payloadMsgs,subject:S.tutor.subject,level:S.tutor.level,socratic:S.tutor.socratic,reveal:!!opts.reveal,lang:S.lang})
 .then(function(j){
  wait.remove();
  if(j.kind==="hint"){
   S.tutor.pendingHint=true;
   var html='<div class="hintcard"><strong>'+esc(t("hint_t"))+':</strong> '+mdLite(j.hint)+'<div style="margin-top:6px">'+mdLite(j.question)+'</div></div>'+
    '<div class="row" style="margin-top:10px"><button class="btn small" data-reveal="1">'+esc(t("hint_try"))+'</button></div>';
   S.tutor.messages.push({role:"assistant",html:html,plain:j.hint+" "+j.question});
  }else{
   var plain=j.steps.map(function(s){return (s.title?s.title+": ":"")+s.text;}).join("\\n")+"\\n"+j.answer;
   var stepsHtml=j.steps.map(function(s,i){
    return '<div class="step'+(i>0?" hidden":"")+'" data-step="'+i+'"><span class="st">'+esc(s.title||("Step "+(i+1)))+'</span><div>'+mdLite(s.text)+'</div>'+(s.why?'<div class="why">'+esc(t("why"))+': '+mdLite(s.why)+'</div>':"")+'</div>';
   }).join("");
   var html=stepsHtml+
    (j.steps.length>1?'<div class="row" style="margin:6px 0"><button class="btn small ghost" data-nextstep="1">'+esc(t("next_step"))+'</button></div>':"")+
    '<div class="step hidden" data-final="1" style="border-left-color:var(--text)"><span class="st">'+esc(t("answer_t"))+'</span><div>'+mdLite(j.answer)+'</div>'+
    (j.check?'<div class="why"><strong>'+esc(t("check_t"))+':</strong> '+mdLite(j.check)+'</div>':"")+'</div>'+
    '<div class="chips"><button class="chip" data-fu="example">'+esc(t("fu_example"))+'</button><button class="chip" data-fu="quiz">'+esc(t("fu_quiz"))+'</button><button class="chip" data-fu="simpler">'+esc(t("fu_simpler"))+'</button><button class="chip" data-copy="1">'+esc(t("copy"))+'</button></div>';
   S.tutor.messages.push({role:"assistant",html:html,plain:plain});
   if(j.steps.length<=1){
    S.tutor.messages[S.tutor.messages.length-1].html=html.replace('class="step hidden" data-final','class="step" data-final');
   }
  }
  renderChat();bindTutorActions();markActivity();
 }).catch(function(e){
  wait.remove();
  toast(e.message,function(){sendTutor(q,opts);});
 });
}
function bindTutorActions(){
 var log=document.getElementById("chatlog");
 log.querySelectorAll("[data-reveal]").forEach(function(b){b.onclick=function(){
  var lastUser="";for(var i=S.tutor.messages.length-1;i>=0;i--){if(S.tutor.messages[i].role==="user"){lastUser=S.tutor.messages[i].content;break;}}
  sendTutor(lastUser,{reveal:true});
 };});
 log.querySelectorAll("[data-nextstep]").forEach(function(b){b.onclick=function(){
  var bubble=b.closest(".bubble");
  var hidden=bubble.querySelectorAll(".step.hidden[data-step]");
  if(hidden.length){hidden[0].classList.remove("hidden");}
  if(hidden.length<=1){
   var fin=bubble.querySelector("[data-final]");if(fin)fin.classList.remove("hidden");
   b.remove();
  }
 };});
 log.querySelectorAll("[data-fu]").forEach(function(b){b.onclick=function(){
  var k=b.getAttribute("data-fu");
  if(k==="example")sendTutor(S.lang==="id"?"Beri contoh lain yang konkret.":"Give me another concrete example.");
  if(k==="simpler")sendTutor(S.lang==="id"?"Jelaskan lebih sederhana lagi.":"Explain that more simply.");
  if(k==="quiz"){
   setMode("quiz");
   var tp=document.getElementById("quizTopic");if(tp)tp.value=S.tutor.subject;
  }
 };});
 log.querySelectorAll("[data-copy]").forEach(function(b){b.onclick=function(){
  var bubble=b.closest(".bubble");copyText(bubble.innerText.replace(/^(Tutor|TUTOR)\\s*/,""));
 };});
}
/* ---- Quiz ---- */
var LEVELS=["basic","intermediate","advanced"];
function buildQuiz(){
 var el=document.getElementById("mode-quiz");
 el.innerHTML=
 '<div class="card" id="quizSetup"><h2>'+esc(t("nav_quiz"))+'</h2>'+
 '<label class="flabel">'+esc(t("topic"))+'</label><input type="text" id="quizTopic" placeholder="'+esc(t("topic_ph"))+'">'+
 '<div class="chips" id="quizChips"></div>'+
 '<div class="row"><div class="grow"><label class="flabel">'+esc(t("level"))+'</label><select id="quizLevel"><option value="basic">'+esc(t("lv_basic"))+'</option><option value="intermediate">'+esc(t("lv_intermediate"))+'</option><option value="advanced">'+esc(t("lv_advanced"))+'</option></select></div>'+
 '<div class="grow"><label class="flabel">'+esc(t("count"))+'</label><select id="quizCount"><option>5</option><option>10</option><option>15</option></select></div></div>'+
 '<div class="row" style="margin-top:14px"><label class="row" style="gap:6px"><input type="checkbox" id="quizTimer" style="width:18px;height:18px">'+esc(t("timer"))+'</label>'+
 '<label class="row" style="gap:6px"><input type="checkbox" id="quizAdaptive" style="width:18px;height:18px" checked>'+esc(t("adaptive"))+'</label></div>'+
 '<div style="margin-top:16px"><button class="btn" id="quizStart">'+esc(t("start_quiz"))+'</button></div></div>'+
 '<div id="quizRun"></div>';
 var chips=["Subnetting","Linux commands","Linear equations","Technical English","Python basics","OSI model"];
 document.getElementById("quizChips").innerHTML=chips.map(function(c){return '<button class="chip">'+esc(c)+'</button>';}).join("");
 document.querySelectorAll("#quizChips .chip").forEach(function(b){b.onclick=function(){document.getElementById("quizTopic").value=b.textContent;};});
 document.getElementById("quizStart").onclick=startQuiz;
}
function startQuiz(){
 var topic=document.getElementById("quizTopic").value.trim();
 if(!topic){toast(t("err_empty"));return;}
 var level=document.getElementById("quizLevel").value;
 var count=parseInt(document.getElementById("quizCount").value,10);
 S.quiz={topic:topic,level:level,levelIdx:LEVELS.indexOf(level),count:count,idx:0,score:0,questions:[],wrong:[],
  timer:document.getElementById("quizTimer").checked,adaptive:document.getElementById("quizAdaptive").checked,
  seen:[],timerId:null,answered:false};
 S.progress.lastTopic=topic;saveProgress();
 document.getElementById("quizRun").innerHTML='<div class="card">'+loadingHTML()+'</div>';
 fetchQuizQuestion();
}
function fetchQuizQuestion(){
 var Q=S.quiz;
 var need=Q.adaptive?1:Q.count;
 api("/api/quiz",{topic:Q.topic,level:LEVELS[Q.levelIdx],count:need,lang:S.lang,avoid:Q.seen})
 .then(function(j){
  j.quiz.questions.forEach(function(q){Q.questions.push(q);Q.seen.push(q.question);});
  renderQuizQuestion();
 }).catch(function(e){
  document.getElementById("quizRun").innerHTML="";
  toast(e.message,function(){fetchQuizQuestion();});
 });
}
function renderQuizQuestion(){
 var Q=S.quiz;var run=document.getElementById("quizRun");
 if(Q.idx>=Q.count){finishQuiz();return;}
 if(Q.idx>=Q.questions.length){run.innerHTML='<div class="card">'+loadingHTML()+'</div>';fetchQuizQuestion();return;}
 var q=Q.questions[Q.idx];Q.answered=false;
 run.innerHTML='<div class="card"><div class="row"><span class="small muted">'+esc(t("question"))+' '+(Q.idx+1)+' '+esc(t("of"))+' '+Q.count+' · '+esc(Q.topic)+' · '+esc(LEVELS[Q.levelIdx])+'</span><span class="grow"></span>'+(Q.timer?'<span class="small" id="qTimer">30s</span>':"")+'</div>'+
 '<div class="progressbar"><i style="width:'+Math.round(Q.idx/Q.count*100)+'%"></i></div>'+
 '<div style="font-weight:600;font-size:17px;margin:8px 0 4px">'+esc(q.question)+'</div><div id="qOpts"></div><div id="qFb"></div></div>';
 var opts=document.getElementById("qOpts");
 q.options.forEach(function(o,i){
  var b=document.createElement("button");b.className="qopt";b.textContent=(i+1)+". "+o;
  b.onclick=function(){answerQuiz(i);};
  opts.appendChild(b);
 });
 if(Q.timer){
  var left=30;var tel=document.getElementById("qTimer");
  clearInterval(Q.timerId);
  Q.timerId=setInterval(function(){
   left--;if(tel)tel.textContent=left+"s";
   if(left<=0){clearInterval(Q.timerId);if(!Q.answered)answerQuiz(-1);}
  },1000);
 }
}
function answerQuiz(i){
 var Q=S.quiz;if(Q.answered)return;Q.answered=true;
 clearInterval(Q.timerId);
 var q=Q.questions[Q.idx];
 var correct=i===q.answer_index;
 if(correct)Q.score++;else Q.wrong.push(q);
 document.querySelectorAll("#qOpts .qopt").forEach(function(b,k){
  b.disabled=true;
  if(k===q.answer_index)b.className+=" correct";
  else if(k===i)b.className+=" wrong";
 });
 if(Q.adaptive){
  if(correct&&Q.levelIdx<2)Q.levelIdx++;
  if(!correct&&Q.levelIdx>0)Q.levelIdx--;
 }
 var last=Q.idx+1>=Q.count;
 document.getElementById("qFb").innerHTML=
  '<div class="feedback '+(correct?"ok":"bad")+'">'+esc(i<0?t("time_up"):correct?t("correct"):t("wrong")+" "+t("correct_is")+": "+q.options[q.answer_index])+
  '<div style="margin-top:4px">'+mdLite(q.explanation)+'</div></div>'+
  '<div class="row" style="margin-top:12px"><button class="btn small ghost" id="qExplain">'+esc(t("explain_q"))+'</button><span class="grow"></span>'+
  '<button class="btn small" id="qNext">'+esc(last?t("see_result"):t("next_q"))+'</button></div><div id="qExplainOut"></div>';
 document.getElementById("qNext").onclick=function(){Q.idx++;renderQuizQuestion();};
 document.getElementById("qExplain").onclick=function(){
  var out=document.getElementById("qExplainOut");out.innerHTML='<div style="margin-top:10px">'+loadingHTML()+'</div>';
  api("/api/explain",{text:"Question: "+q.question+"\\nCorrect answer: "+q.options[q.answer_index]+"\\nExplain why this answer is correct, step by step.",lang:S.lang})
  .then(function(j){
   out.innerHTML='<div class="card" style="margin-top:10px"><h3>'+esc(t("ex_meaning"))+'</h3><div>'+mdLite(j.result.meaning)+'</div><h3 style="margin-top:10px">'+esc(t("ex_cause"))+'</h3><div>'+mdLite(j.result.cause)+'</div></div>';
  }).catch(function(e){out.innerHTML="";toast(e.message);});
 };
}
function finishQuiz(){
 var Q=S.quiz;
 S.progress.quizzes.push({ts:Date.now(),topic:Q.topic,score:Q.score,total:Q.count});
 markActivity();saveProgress();
 var pct=Math.round(Q.score/Q.count*100);
 document.getElementById("quizRun").innerHTML='<div class="card"><h2>'+esc(t("score"))+': '+Q.score+' / '+Q.count+' ('+pct+'%)</h2>'+
 '<div class="progressbar"><i style="width:'+pct+'%"></i></div>'+
 (Q.wrong.length?'<p class="muted">'+Q.wrong.length+' '+(S.lang==="id"?"soal perlu diulang.":"questions to review.")+'</p>':"")+
 '<div class="row" style="margin-top:12px">'+(Q.wrong.length?'<button class="btn" id="qReview">'+esc(t("review_mistakes"))+'</button>':"")+
 '<button class="btn ghost" id="qAgain">'+esc(t("new_quiz"))+'</button></div></div>';
 document.getElementById("qAgain").onclick=function(){document.getElementById("quizRun").innerHTML="";document.getElementById("quizSetup").scrollIntoView({behavior:"smooth"});};
 var rv=document.getElementById("qReview");
 if(rv)rv.onclick=function(){
  var wrong=Q.wrong.slice();
  S.quiz={topic:Q.topic,level:Q.level,levelIdx:Q.levelIdx,count:wrong.length,idx:0,score:0,questions:wrong,wrong:[],timer:false,adaptive:false,seen:[],timerId:null,answered:false};
  renderQuizQuestion();
 };
}
/* ---- Flashcards ---- */
function buildCards(){
 var el=document.getElementById("mode-cards");
 el.innerHTML=
 '<div class="card"><h2>'+esc(t("nav_cards"))+'</h2>'+
 '<div class="seg" style="margin-bottom:12px"><button id="cardSrcTopic" class="on">'+esc(t("cards_from_topic"))+'</button><button id="cardSrcNotes">'+esc(t("cards_from_notes"))+'</button></div>'+
 '<div id="cardTopicWrap"><label class="flabel">'+esc(t("topic"))+'</label><input type="text" id="cardTopic" placeholder="'+esc(t("topic_ph"))+'"></div>'+
 '<div id="cardNotesWrap" style="display:none"><label class="flabel">'+esc(t("cards_from_notes"))+'</label><textarea id="cardNotes" placeholder="'+esc(t("notes_ph"))+'"></textarea></div>'+
 '<div class="row"><div><label class="flabel">'+esc(t("cards_n"))+'</label><select id="cardCount"><option>10</option><option selected>12</option><option>15</option><option>20</option></select></div>'+
 '<div><label class="flabel">&nbsp;</label><button class="btn" id="cardMake">'+esc(t("make_cards"))+'</button></div></div></div>'+
 '<div id="deckArea"></div>';
 var src="topic";
 document.getElementById("cardSrcTopic").onclick=function(){src="topic";syncCardSrc();};
 document.getElementById("cardSrcNotes").onclick=function(){src="notes";syncCardSrc();};
 function syncCardSrc(){
  document.getElementById("cardSrcTopic").className=src==="topic"?"on":"";
  document.getElementById("cardSrcNotes").className=src==="notes"?"on":"";
  document.getElementById("cardTopicWrap").style.display=src==="topic"?"":"none";
  document.getElementById("cardNotesWrap").style.display=src==="notes"?"":"none";
 }
 document.getElementById("cardMake").onclick=function(){
  var body={count:parseInt(document.getElementById("cardCount").value,10),lang:S.lang};
  if(src==="topic"){body.topic=document.getElementById("cardTopic").value.trim();if(!body.topic){toast(t("err_empty"));return;}}
  else{body.notes=document.getElementById("cardNotes").value.trim();if(body.notes.length<40){toast(t("err_empty"));return;}}
  document.getElementById("deckArea").innerHTML='<div class="card">'+loadingHTML()+'</div>';
  api("/api/flashcards",body).then(function(j){
   loadDeck(j.topic||body.topic||"Deck",j.cards);
  }).catch(function(e){document.getElementById("deckArea").innerHTML="";toast(e.message,function(){document.getElementById("cardMake").click();});});
 };
}
function loadDeck(topic,cards){
 var id="deck_"+Date.now();
 S.deck={id:id,topic:topic,cards:cards,queue:cards.map(function(_,i){return i;}),pos:0,known:{},flipped:false};
 S.progress.decks[id]={topic:topic,cards:cards,known:{},ts:Date.now()};
 S.progress.lastTopic=topic;saveProgress();
 renderDeck();
}
function renderDeck(){
 var D=S.deck;var area=document.getElementById("deckArea");if(!D||!area)return;
 var total=D.cards.length;
 var knownCount=Object.keys(D.known).length;
 if(D.pos>=D.queue.length){
  area.innerHTML='<div class="card"><h2>'+esc(D.topic)+'</h2><p>'+esc(t("deck_done"))+'</p>'+
  '<div class="progressbar"><i style="width:100%"></i></div>'+
  '<div class="row"><button class="btn" id="deckRestart">'+esc(t("restart_deck"))+'</button><button class="btn ghost" id="deckExport">'+esc(t("export_cards"))+'</button></div></div>';
  document.getElementById("deckRestart").onclick=function(){D.queue=D.cards.map(function(_,i){return i;});D.pos=0;D.known={};renderDeck();};
  document.getElementById("deckExport").onclick=exportDeck;
  return;
 }
 var idx=D.queue[D.pos];var card=D.cards[idx];
 area.innerHTML='<div class="card"><div class="row"><span class="small muted">'+esc(D.topic)+' · '+esc(t("card_of"))+' '+(D.pos+1)+' '+esc(t("of"))+' '+D.queue.length+' · '+knownCount+'/'+total+' '+esc(t("know"))+'</span><span class="grow"></span>'+
 '<button class="btn small ghost" id="deckShuffle">'+esc(t("shuffle"))+'</button><button class="btn small ghost" id="deckExport">'+esc(t("export_cards"))+'</button></div>'+
 '<div class="progressbar"><i style="width:'+Math.round(knownCount/total*100)+'%"></i></div>'+
 '<div class="flashwrap"><div class="flash'+(D.flipped?" flipped":"")+'" id="flashCard">'+
  '<div class="face"><div class="fl">'+esc(t("question"))+'</div><div class="ft">'+esc(card.front)+'</div>'+(card.hint?'<div class="fh" id="cardHint" style="display:none">'+esc(card.hint)+'</div>':"")+'<div class="fh">'+esc(t("flip"))+'</div></div>'+
  '<div class="face back"><div class="fl">'+esc(t("answer_t"))+'</div><div class="ft">'+esc(card.back)+'</div></div>'+
 '</div></div>'+
 '<div class="row" style="justify-content:center">'+(card.hint?'<button class="btn ghost" id="hintBtn">'+esc(t("hint_btn"))+'</button>':"")+
 '<button class="btn ghost" id="dontKnowBtn">'+esc(t("dontknow"))+'</button><button class="btn" id="knowBtn">'+esc(t("know"))+'</button></div></div>';
 document.getElementById("flashCard").onclick=function(){D.flipped=!D.flipped;renderDeckKeep();};
 var hb=document.getElementById("hintBtn");
 if(hb)hb.onclick=function(e){e.stopPropagation();var h=document.getElementById("cardHint");if(h)h.style.display="";};
 document.getElementById("knowBtn").onclick=function(){
  if(!D.known[idx]){D.known[idx]=1;S.progress.cardsMastered=(S.progress.cardsMastered||0)+1;}
  S.progress.decks[D.id].known=D.known;saveProgress();markActivity();
  D.pos++;D.flipped=false;renderDeck();
 };
 document.getElementById("dontKnowBtn").onclick=function(){
  D.queue.push(idx);D.pos++;D.flipped=false;renderDeck();
 };
 document.getElementById("deckShuffle").onclick=function(){
  var rest=D.queue.slice(D.pos);
  for(var i=rest.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=rest[i];rest[i]=rest[j];rest[j]=tmp;}
  D.queue=D.queue.slice(0,D.pos).concat(rest);D.flipped=false;renderDeck();
 };
 document.getElementById("deckExport").onclick=exportDeck;
}
function renderDeckKeep(){
 var f=document.getElementById("flashCard");
 if(f)f.className="flash"+(S.deck.flipped?" flipped":"");
}
function exportDeck(){
 var D=S.deck;if(!D)return;
 var txt=D.topic+"\\n\\n"+D.cards.map(function(c,i){return (i+1)+". "+c.front+"\\n   → "+c.back;}).join("\\n");
 copyText(txt);
}
/* ---- Explain ---- */
function buildExplain(){
 var el=document.getElementById("mode-explain");
 var examples=["bash: ./script.sh: Permission denied","HTTP 404 Not Found","The OSI model divides network communication into seven layers, each with specific functions and protocols.","Traceback (most recent call last):\\n  File \\"main.py\\", line 3\\n    print(x)\\nNameError: name 'x' is not defined"];
 el.innerHTML=
 '<div class="card"><h2>'+esc(t("nav_explain"))+'</h2>'+
 '<textarea id="explainText" placeholder="'+esc(t("explain_ph"))+'" rows="5"></textarea>'+
 '<div class="chips" id="explainChips"></div>'+
 '<div style="margin-top:14px"><button class="btn" id="explainBtn">'+esc(t("explain_btn"))+'</button></div></div>'+
 '<div id="explainOut"></div>';
 document.getElementById("explainChips").innerHTML=examples.map(function(e,i){
  return '<button class="chip" data-ex="'+i+'">'+esc(e.split("\\n")[0].slice(0,42))+'</button>';
 }).join("");
 document.querySelectorAll("#explainChips .chip").forEach(function(b){
  b.onclick=function(){document.getElementById("explainText").value=examples[parseInt(b.getAttribute("data-ex"),10)];};
 });
 document.getElementById("explainBtn").onclick=function(){
  var text=document.getElementById("explainText").value.trim();
  if(!text){toast(t("err_empty"));return;}
  var out=document.getElementById("explainOut");
  out.innerHTML='<div class="card">'+loadingHTML()+'</div>';
  api("/api/explain",{text:text,lang:S.lang}).then(function(j){
   var r=j.result;
   out.innerHTML=
   '<div class="card"><h3>'+esc(t("ex_meaning"))+'</h3><div>'+mdLite(r.meaning)+'</div></div>'+
   '<div class="card"><h3>'+esc(t("ex_cause"))+'</h3><div>'+mdLite(r.cause)+'</div></div>'+
   '<div class="card"><h3>'+esc(t("ex_fix"))+'</h3><div>'+mdLite(r.fix)+'</div></div>'+
   (r.terms&&r.terms.length?'<div class="card"><h3>'+esc(t("ex_terms"))+'</h3>'+r.terms.map(function(x){return '<div style="padding:6px 0;border-top:1px solid var(--border)"><strong>'+esc(x.term)+'</strong> — '+mdLite(x.definition)+'</div>';}).join("")+'</div>':"")+
   '<div class="row"><button class="btn small ghost" id="explainCopy">'+esc(t("copy"))+'</button></div>';
   document.getElementById("explainCopy").onclick=function(){
    copyText(t("ex_meaning")+": "+r.meaning+"\\n\\n"+t("ex_cause")+": "+r.cause+"\\n\\n"+t("ex_fix")+": "+r.fix);
   };
   markActivity();
  }).catch(function(e){out.innerHTML="";toast(e.message,function(){document.getElementById("explainBtn").click();});});
 };
}
/* ---- Study Plan ---- */
function buildPlan(){
 var el=document.getElementById("mode-plan");
 el.innerHTML=
 '<div class="card"><h2>'+esc(t("nav_plan"))+'</h2>'+
 '<label class="flabel">'+esc(t("topic"))+'</label><input type="text" id="planTopic" placeholder="'+esc(t("plan_topic_ph"))+'">'+
 '<div class="row"><div class="grow"><label class="flabel">'+esc(t("days"))+'</label><select id="planDays"><option>3</option><option selected>7</option><option>14</option></select></div>'+
 '<div class="grow"><label class="flabel">'+esc(t("minutes"))+'</label><select id="planMinutes"><option>15</option><option selected>30</option><option>60</option><option>90</option></select></div></div>'+
 '<div style="margin-top:16px"><button class="btn" id="planMake">'+esc(t("make_plan"))+'</button></div></div>'+
 '<div id="planOut"></div>';
 document.getElementById("planMake").onclick=function(){
  var topic=document.getElementById("planTopic").value.trim();
  if(!topic){toast(t("err_empty"));return;}
  var days=parseInt(document.getElementById("planDays").value,10);
  var minutes=parseInt(document.getElementById("planMinutes").value,10);
  var out=document.getElementById("planOut");
  out.innerHTML='<div class="card">'+loadingHTML()+'</div>';
  api("/api/plan",{topic:topic,days:days,minutes:minutes,lang:S.lang}).then(function(j){
   var id="plan_"+Date.now();
   S.plan={id:id,topic:topic,days:j.plan.days,minutes:minutes};
   S.progress.plans[id]=S.plan;S.progress.lastTopic=topic;saveProgress();
   renderPlan();
  }).catch(function(e){out.innerHTML="";toast(e.message,function(){document.getElementById("planMake").click();});});
 };
}
function renderPlan(){
 var P=S.plan;var out=document.getElementById("planOut");if(!P||!out)return;
 out.innerHTML='<p class="muted small">'+esc(t("plan_saved"))+'</p>'+P.days.map(function(d,di){
  var tasks=d.tasks.map(function(task,ti){
   var key=P.id+":"+di+":"+ti;
   var done=!!S.progress.planChecks[key];
   return '<div class="task'+(done?" done":"")+'"><input type="checkbox" data-check="'+esc(key)+'"'+(done?" checked":"")+'><div class="tx"><span class="tt">'+esc(task.type)+'</span>'+esc(task.text)+'</div></div>';
  }).join("");
  return '<div class="day"><div class="row"><h3 class="grow">'+esc(t("day"))+' '+esc(d.day||(di+1))+': '+esc(d.title)+'</h3><button class="btn small ghost" data-startday="'+di+'">'+esc(t("start_session"))+'</button></div>'+tasks+'</div>';
 }).join("");
 out.querySelectorAll("[data-check]").forEach(function(cb){
  cb.onchange=function(){
   S.progress.planChecks[cb.getAttribute("data-check")]=cb.checked;saveProgress();markActivity();
   cb.closest(".task").classList.toggle("done",cb.checked);
  };
 });
 out.querySelectorAll("[data-startday]").forEach(function(b){
  b.onclick=function(){
   var d=P.days[parseInt(b.getAttribute("data-startday"),10)];
   setMode("tutor");
   sendTutor((S.lang==="id"?"Ajariku topik hari ini dari rencana belajarku: ":"Teach me today's topic from my study plan: ")+P.topic+" — "+d.title);
  };
 });
}
/* ---- Notes to Pack ---- */
function buildPack(){
 var el=document.getElementById("mode-pack");
 el.innerHTML=
 '<div class="card"><h2>'+esc(t("nav_pack"))+'</h2>'+
 '<textarea id="packNotes" placeholder="'+esc(t("pack_ph"))+'" rows="7"></textarea>'+
 '<div style="margin-top:14px"><button class="btn" id="packBtn">'+esc(t("pack_btn"))+'</button></div></div>'+
 '<div id="packOut"></div>';
 document.getElementById("packBtn").onclick=function(){
  var notes=document.getElementById("packNotes").value.trim();
  if(notes.length<40){toast(t("err_empty"));return;}
  var out=document.getElementById("packOut");
  out.innerHTML='<div class="card">'+loadingHTML()+'</div>';
  api("/api/pack",{notes:notes,lang:S.lang}).then(function(j){
   S.pack=j.pack;renderPack();
  }).catch(function(e){out.innerHTML="";toast(e.message,function(){document.getElementById("packBtn").click();});});
 };
}
function renderPack(){
 var P=S.pack;var out=document.getElementById("packOut");if(!P||!out)return;
 out.innerHTML=
 '<div class="card"><h3>'+esc(t("pack_summary"))+'</h3><div>'+mdLite(P.summary)+'</div>'+
 '<h3 style="margin-top:14px">'+esc(t("pack_points"))+'</h3><ul style="margin:0;padding-left:18px">'+P.key_points.map(function(k){return '<li>'+mdLite(k)+'</li>';}).join("")+'</ul></div>'+
 (P.terms.length?'<div class="card"><h3>'+esc(t("pack_terms"))+'</h3>'+P.terms.map(function(x){return '<div style="padding:6px 0;border-top:1px solid var(--border)"><strong>'+esc(x.term)+'</strong> — '+mdLite(x.definition)+'</div>';}).join("")+'</div>':"")+
 '<div class="card"><h3>'+esc(t("pack_cards"))+' ('+P.flashcards.length+')</h3>'+
 P.flashcards.map(function(c){return '<div style="padding:6px 0;border-top:1px solid var(--border)"><strong>'+esc(c.front)+'</strong><div class="muted">'+esc(c.back)+'</div></div>';}).join("")+
 '<div style="margin-top:12px"><button class="btn" id="packStudy">'+esc(t("study_cards"))+'</button></div></div>'+
 '<div class="card"><h3>'+esc(t("pack_quiz"))+'</h3><div id="packQuizArea"><button class="btn" id="packQuizStart">'+esc(t("start_miniquiz"))+'</button></div></div>';
 document.getElementById("packStudy").onclick=function(){
  setMode("cards");loadDeck(S.lang==="id"?"Dari catatanku":"From my notes",P.flashcards);
 };
 document.getElementById("packQuizStart").onclick=function(){
  S.quiz={topic:S.lang==="id"?"Kuis dari catatan":"Quiz from notes",level:"basic",levelIdx:0,count:P.quiz.length,idx:0,score:0,questions:P.quiz.slice(),wrong:[],timer:false,adaptive:false,seen:[],timerId:null,answered:false};
  setMode("quiz");renderQuizQuestion();
 };
 markActivity();
}
/* ============ keyboard + init ============ */
document.addEventListener("keydown",function(e){
 if(e.target&&(e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT"||e.target.tagName==="SELECT"))return;
 if(S.mode==="quiz"&&S.quiz&&!S.quiz.answered&&["1","2","3","4"].indexOf(e.key)>=0){
  answerQuiz(parseInt(e.key,10)-1);
 }
 if(S.mode==="cards"&&S.deck&&e.key===" "){
  e.preventDefault();S.deck.flipped=!S.deck.flipped;renderDeckKeep();
 }
});
document.getElementById("langEn").onclick=function(){S.lang="en";localStorage.setItem("at_lang","en");applyLang();};
document.getElementById("langId").onclick=function(){S.lang="id";localStorage.setItem("at_lang","id");applyLang();};
document.getElementById("themeBtn").onclick=function(){S.theme=S.theme==="dark"?"light":"dark";localStorage.setItem("at_theme",S.theme);applyTheme();};
applyTheme();
applyLang();
initAuth();
if(S.progress.lastMode&&MODES.indexOf(S.progress.lastMode)>=0)setMode(S.progress.lastMode);
</script>
</body>
</html>
`;
