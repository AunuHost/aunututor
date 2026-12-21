/* AunuTutor single-page app v2. Served by worker.js at GET /. */
export const PAGE_HTML = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AunuTutor — AI study workspace for SMK students</title>
<meta name="description" content="Ask a tutor, turn notes into flashcards and quizzes, break down errors and code, and follow a study plan. Built for Indonesian vocational (SMK) students.">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#1C1917">
<link rel="icon" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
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
.side{width:228px;flex:0 0 228px;border-right:1px solid var(--border);background:var(--surface);padding:20px 14px;display:flex;flex-direction:column;gap:4px;position:sticky;top:0;height:100vh;overflow-y:auto}
.brand{display:flex;align-items:center;gap:10px;padding:2px 8px 16px}
.brand .mark{width:34px;height:34px;border:1.5px solid var(--text);border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}
.brand .name{font-weight:700;font-size:19px;letter-spacing:-.02em}
.brand .tag{font-size:12px;color:var(--muted)}
.navbtn{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:none;border-radius:8px;padding:10px 10px;color:var(--text);font-size:15px;min-height:44px}
.navbtn:hover{background:var(--chip)}
.navbtn.active{background:var(--chip);font-weight:600}
.navbtn svg{width:19px;height:19px;flex:0 0 19px}
.navbtn .nbadge{margin-left:auto;background:var(--btn);color:var(--btn-text);border-radius:999px;font-size:11px;font-weight:700;padding:1px 7px}
.side .spacer{flex:1}
.side .foot{font-size:12px;color:var(--muted);padding:10px 8px 0;border-top:1px solid var(--border)}
.side .foot a{color:var(--muted)}
.main{flex:1;min-width:0;display:flex;flex-direction:column}
.topbar{display:flex;align-items:center;gap:10px;padding:12px 20px;border-bottom:1px solid var(--border);background:var(--surface);position:sticky;top:0;z-index:20}
.topbar h1{font-size:19px;margin:0;font-weight:700;letter-spacing:-.01em}
.topbar .spacer{flex:1}
.xpchip{border:1px solid var(--border);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600;white-space:nowrap}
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
.btn.danger{background:var(--surface);color:var(--bad);border:1px solid var(--border)}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.row>*{flex:0 0 auto}
.grow{flex:1 1 auto!important}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{background:var(--chip);border:1px solid var(--border);border-radius:999px;padding:7px 12px;font-size:13.5px;color:var(--text);min-height:36px}
.chip:hover{background:var(--chip-hover)}
.checkrow{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px}
.checkrow label{display:flex;gap:6px;align-items:center;font-size:14px}
.checkrow input{width:18px;height:18px}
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
/* hero + how it works */
.hero h2{font-size:30px;line-height:1.2;letter-spacing:-.02em;margin:6px 0 8px}
.hero p{font-size:16.5px;color:var(--muted);margin:0 0 16px;max-width:620px}
.preview3{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:16px}
.preview3 .pv{border:1px solid var(--border);border-radius:8px;padding:14px;background:var(--bg);text-align:left;color:var(--text)}
.preview3 .pv .t{font-weight:700;margin:6px 0 2px}
.preview3 .pv .d{font-size:13.5px;color:var(--muted)}
.preview3 svg{width:22px;height:22px}
.howto{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.howto .step3{border:1px solid var(--border);border-radius:8px;padding:16px;background:var(--surface)}
.howto .num{width:28px;height:28px;border:1.5px solid var(--text);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;margin-bottom:8px}
.howto .t{font-weight:700}
.howto .d{font-size:13.5px;color:var(--muted);margin-top:2px}
.ringwrap{display:flex;align-items:center;gap:14px}
.ringwrap svg{flex:0 0 64px}
.badges{display:flex;flex-wrap:wrap;gap:8px}
.badge{display:flex;align-items:center;gap:7px;border:1px solid var(--border);border-radius:999px;padding:6px 12px 6px 8px;font-size:13px;background:var(--surface)}
.badge.locked{opacity:.45}
.badge svg{width:16px;height:16px}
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
.qopt.picked{border-color:var(--text);font-weight:600;background:var(--chip)}
.qopt:disabled{cursor:default}
.feedback{border-radius:8px;padding:12px 14px;margin-top:10px;font-size:14.5px}
.feedback.ok{background:var(--ok-bg);color:var(--ok)}
.feedback.bad{background:var(--bad-bg);color:var(--bad)}
.progressbar{height:8px;background:var(--chip);border-radius:99px;overflow:hidden;margin:10px 0}
.progressbar i{display:block;height:100%;background:var(--text);transition:width .25s}
.qtype-tag{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;border:1px solid var(--border);border-radius:4px;padding:1px 6px;color:var(--muted)}
.matchgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}
.matchcol{display:flex;flex-direction:column;gap:8px}
.matchbtn{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px 12px;text-align:left;font-size:14.5px;color:var(--text);min-height:44px}
.matchbtn.sel{border-color:var(--text);background:var(--chip);font-weight:600}
.matchbtn.paired{opacity:.55}
.matchbtn.correct{background:var(--ok-bg);border-color:var(--ok);color:var(--ok);opacity:1}
.matchbtn.wrong{background:var(--bad-bg);border-color:var(--bad);color:var(--bad);opacity:1}
.examgrid{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.examgrid button{width:38px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:13px;font-weight:600}
.examgrid button.cur{border-color:var(--text);background:var(--chip)}
.examgrid button.done{background:var(--btn);color:var(--btn-text)}
.subbar{display:flex;align-items:center;gap:10px;margin:8px 0}
.subbar .lab{flex:0 0 150px;font-size:13.5px}
.subbar .bar{flex:1;height:8px;background:var(--chip);border-radius:99px;overflow:hidden}
.subbar .bar i{display:block;height:100%;background:var(--text)}
/* flashcards + SR */
.flashwrap{perspective:1200px;margin:14px 0}
.flash{position:relative;min-height:220px;transform-style:preserve-3d;transition:transform .45s;cursor:pointer}
.flash.flipped{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}
.face.back{transform:rotateY(180deg)}
.face .fl{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.face .ft{font-size:19px;font-weight:600;max-width:560px}
.face .fh{font-size:13.5px;color:var(--muted)}
.srrow{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
.srbtn{border:1px solid var(--border);background:var(--surface);color:var(--text);border-radius:8px;padding:10px 6px;font-size:13.5px;font-weight:600;min-height:52px}
.srbtn small{display:block;font-weight:400;color:var(--muted);font-size:11.5px}
.srbtn:hover{border-color:var(--muted)}
/* library */
.libtabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.libtabs button{border:1px solid var(--border);background:var(--surface);color:var(--muted);border-radius:999px;padding:7px 13px;font-size:13.5px;min-height:36px}
.libtabs button.on{background:var(--btn);color:var(--btn-text);font-weight:600}
.libitem{border:1px solid var(--border);border-radius:8px;padding:14px 16px;margin-bottom:10px;background:var(--surface)}
.libitem .lt{font-weight:600;font-size:15.5px}
.libitem .lm{font-size:12.5px;color:var(--muted);margin:2px 0 8px}
.emptybox{border:1px dashed var(--border);border-radius:8px;padding:26px 18px;text-align:center;color:var(--muted);background:var(--surface)}
/* plan */
.day{border:1px solid var(--border);border-radius:8px;padding:14px 16px;margin-bottom:12px;background:var(--surface)}
.day h3{margin:0 0 8px;font-size:15.5px}
.task{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--border)}
.task:first-of-type{border-top:none}
.task input{width:20px;height:20px;margin-top:2px;flex:0 0 20px}
.task .tt{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);border:1px solid var(--border);border-radius:4px;padding:1px 6px;margin-right:8px}
.task.done .tx{text-decoration:line-through;color:var(--muted)}
/* pomodoro */
.pomo{position:fixed;right:16px;bottom:16px;z-index:40;background:var(--btn);color:var(--btn-text);border-radius:999px;padding:9px 14px;display:none;align-items:center;gap:10px;font-size:14px;font-weight:600;box-shadow:0 4px 18px rgba(0,0,0,.18)}
.pomo.on{display:flex}
.pomo button{background:none;border:1px solid var(--btn-text);color:var(--btn-text);border-radius:999px;padding:2px 10px;font-size:12.5px}
.pomotime{font-size:34px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
/* tools */
.bitgrid{display:flex;flex-direction:column;gap:6px;margin:12px 0}
.bitrow{display:flex;gap:4px;align-items:center}
.bitrow .oct{flex:0 0 34px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.bit{width:26px;height:30px;border:1px solid var(--border);border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:13px;font-variant-numeric:tabular-nums;background:var(--surface)}
.bit.net{background:var(--btn);color:var(--btn-text);font-weight:700}
.kvgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px}
.kv{border:1px solid var(--border);border-radius:8px;padding:10px 12px;background:var(--surface)}
.kv .k{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
.kv .v{font-weight:600;font-variant-numeric:tabular-nums;word-break:break-all}
input[type=range]{width:100%}
/* misc */
.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:var(--btn);color:var(--btn-text);border-radius:8px;padding:11px 16px;font-size:14px;z-index:50;display:none;max-width:92vw;text-align:center}
.toast.on{display:block}
.toast button{background:none;border:1px solid var(--btn-text);color:var(--btn-text);border-radius:6px;margin-left:10px;padding:3px 10px;font-size:13px}
.kbd{font-size:12px;border:1px solid var(--border);border-bottom-width:2px;border-radius:4px;padding:0 5px;background:var(--chip)}
.sheet h2{font-size:20px}
.sheet .sec{margin:14px 0}
.sheet .sec h3{font-size:14px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:0 0 6px}
.sheet ul{margin:0;padding-left:18px}
.pagefoot{margin-top:26px;padding-top:14px;border-top:1px solid var(--border);font-size:12.5px;color:var(--muted);display:flex;gap:14px;flex-wrap:wrap}
.pagefoot a{color:var(--muted)}
.bottomnav{display:none}
@media (max-width:860px){
  .side{display:none}
  .content{padding:18px 14px 110px}
  .topbar{padding:10px 14px}
  .xpchip{display:none}
  .bottomnav{display:flex;position:fixed;left:0;right:0;bottom:0;background:var(--surface);border-top:1px solid var(--border);z-index:30;padding:6px 4px calc(6px + env(safe-area-inset-bottom));overflow-x:auto}
  .bottomnav button{flex:0 0 auto;min-width:64px;background:none;border:none;color:var(--muted);font-size:10.5px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:8px;min-height:52px;position:relative}
  .bottomnav button svg{width:20px;height:20px}
  .bottomnav button.active{color:var(--text);font-weight:700;background:var(--chip)}
  .bottomnav .nbadge{position:absolute;top:2px;right:6px;background:var(--btn);color:var(--btn-text);border-radius:999px;font-size:10px;font-weight:700;padding:0 5px}
  .bubble{max-width:96%}
  .pomo{bottom:84px}
  .hero h2{font-size:25px}
}
@media print{
  .side,.topbar,.bottomnav,.no-print,.pomo{display:none!important}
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
      <div style="margin-top:6px"><a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms of Service</a></div>
    </div>
  </aside>
  <div class="main">
    <div class="topbar">
      <h1 id="modeTitle">Home</h1>
      <div class="spacer"></div>
      <span class="xpchip" id="xpChip"></span>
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
<div class="pomo" id="pomoPill"></div>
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
 library:icon('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
 tools:icon('<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>'),
 sun:icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:icon('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>'),
 net:icon('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5 5.8 16.7M12 7.5l6.2 9.2M7.5 19h9"/>'),
 linux:icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12.5 15H17"/>'),
 math:icon('<path d="M18 5H8l6 7-6 7h10"/>'),
 eng:icon('<path d="M4 5h9M8.5 3v2c0 4-2 7-4.5 9M6 8c1.5 3 4.5 5.5 8 6.5"/><path d="m13 21 4-9 4 9M14.5 17.5h5"/>'),
 code:icon('<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>'),
 phys:icon('<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>'),
 award:icon('<circle cx="12" cy="9" r="6"/><path d="m8.5 14-2 7 5.5-3 5.5 3-2-7"/>'),
 play:icon('<path d="M6 4.5v15l13-7.5z"/>'),
 pause:icon('<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>'),
 vol:icon('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13"/>'),
 trash:icon('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'),
 clock:icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')
};
/* ============ i18n ============ */
var I18N={
en:{brand_tag:"AI study workspace",foot1:"Powered by AunuCore AI Gateway",foot2:"Built for ForgeHacks 2026 · AI + Education",
nav_home:"Home",nav_tutor:"Tutor",nav_quiz:"Quiz",nav_cards:"Flashcards",nav_explain:"Explain",nav_plan:"Study Plan",nav_pack:"Notes to Pack",nav_library:"Library",nav_tools:"Tools",
signin:"Sign in with Google",signout:"Sign out",guest:"Guest mode",
hero_t:"Learn anything, step by step.",hero_d:"A study workspace built for SMK students: ask a patient AI tutor, turn your notes into flashcards and quizzes, and keep everything in your library — in English or Bahasa Indonesia.",
hero_cta1:"Start with Tutor",hero_cta2:"Make a study pack",
pv_tutor_t:"Tutor",pv_tutor_d:"Step-by-step answers with hints first, so you actually learn.",
pv_quiz_t:"Quiz & Exam",pv_quiz_d:"Four question types, adaptive practice, and a timed exam mode.",
pv_cards_t:"Flashcards",pv_cards_d:"Spaced repetition brings cards back right before you forget.",
how_t:"How it works",how1_t:"Ask",how1_d:"Ask the tutor or paste anything confusing — an error, code, a dense paragraph.",
how2_t:"Practice",how2_d:"Quizzes, flashcards, and tools turn understanding into skill with instant feedback.",
how3_t:"Master",how3_d:"Reviews return on schedule, mistakes collect in your notebook, and progress adds up.",
home_title:"What do you want to study today?",home_sub:"Pick a subject to start with the tutor, or jump into a study tool.",
daily:"Daily question",daily_done:"Answered. Come back tomorrow for a new one.",
streak:"Day streak",quizzes_done:"Quizzes done",avg_score:"Average score",cards_mastered:"Cards mastered",
xp:"XP",level:"Level",weekly_goal:"Weekly goal",review_due:"Review due",review_now:"Review now",
badges_t:"Achievements",badge_locked:"Locked",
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
read_aloud:"Read aloud",stop_reading:"Stop",next_topics:"Next",new_chat:"New chat",saved_session:"Session saved to Library",
topic:"Topic",topic_ph:"e.g. Subnetting",count:"Questions",timer:"Timer (30s per question)",adaptive:"Adaptive difficulty",
qtypes:"Question types",qt_mc:"Multiple choice",qt_tf:"True / False",qt_fill:"Fill in the blank",qt_match:"Matching",
exam_mode:"Exam mode",exam_d:"15 mixed questions, one total timer, no feedback until the end.",
exam_minutes:"Exam minutes",start_exam:"Start exam",submit_exam:"Submit exam",exam_report:"Exam report",
per_topic:"Score by subtopic",passed:"Passed",not_passed:"Keep practicing",
start_quiz:"Start quiz",question:"Question",of:"of",correct:"Correct.",wrong:"Not quite.",correct_is:"The correct answer is",
explain_q:"Explain this question",next_q:"Next question",see_result:"See result",score:"Your score",
review_mistakes:"Review mistakes",new_quiz:"New quiz",time_up:"Time is up.",
true_w:"True",false_w:"False",fill_ph:"Type your answer...",check_ans:"Check answer",
match_pick:"Tap a left item, then its match on the right.",match_check:"Check pairs",
prev_q:"Previous",answered_n:"answered",
cards_from_topic:"From a topic",cards_from_notes:"From my notes",notes_ph:"Paste your lesson notes here...",
make_cards:"Make flashcards",cards_n:"Cards",flip:"Tap the card to flip",know:"Know",dontknow:"Don't know",
shuffle:"Shuffle",export_cards:"Copy deck as text",deck_done:"Session complete. Cards will return when they are due.",card_of:"Card",
restart_deck:"Restart deck",hint_btn:"Show hint",
sr_again:"Again",sr_hard:"Hard",sr_good:"Good",sr_easy:"Easy",
sr_again_d:"10 min",sr_hard_d:"1 day",sr_good_d:"3 days",sr_easy_d:"7 days",
due_now:"due now",new_cards:"new",my_decks:"My decks",study_deck:"Study",share_deck:"Copy share link",share_copied:"Share link copied",
deck_imported:"Deck imported to your Library",deck_too_large:"This deck is too large to share by link.",
explain_ph:"Paste an error message, a code snippet, or a confusing paragraph...",
explain_btn:"Explain it",ex_meaning:"What it means",ex_cause:"Why it happens",ex_fix:"How to fix it",ex_terms:"Key terms",
plan_topic_ph:"e.g. Subnetting exam",days:"Days",minutes:"Minutes per day",make_plan:"Make my plan",
day:"Day",start_session:"Start today's session",plan_saved:"Your plan is saved in your Library.",
pomo_t:"Focus timer",pomo_focus:"Focus",pomo_break:"Break",pomo_start:"Start",pomo_pause:"Pause",pomo_resume:"Resume",pomo_reset:"Reset",
pomo_done:"Focus session complete. Take a break.",pomo_break_done:"Break over. Ready for the next round?",pomo_round:"Round",
pack_ph:"Paste your lesson notes (at least a few sentences)...",pack_btn:"Build study pack",
pack_summary:"Summary",pack_points:"Key points",pack_terms:"Key terms",pack_cards:"Flashcards",pack_quiz:"Mini quiz",
study_cards:"Study these cards",start_miniquiz:"Start mini quiz",
lib_t:"My Library",lib_quizzes:"Quizzes",lib_decks:"Decks",lib_plans:"Plans",lib_expl:"Explanations",lib_sheets:"Cheat sheets",lib_mistakes:"Mistakes",lib_tutor:"Tutor history",
lib_search:"Search your library...",lib_empty:"Nothing here yet.",lib_empty_d:"Finish a quiz, make a deck, or save an explanation and it will appear here.",
open:"Open",retake:"Retake",delete:"Delete",deleted:"Deleted",save:"Save",saved:"Saved to Library",
view:"View",close:"Close",clear_all:"Clear all",mistakes_review:"Review as quiz",mistakes_cards:"Make flashcards",
mistakes_empty:"No mistakes recorded. Wrong answers will collect here for review.",
your_answer:"Your answer",correct_answer:"Correct answer",untitled:"Untitled",
tools_t:"Study tools",subnet_t:"Subnet Calculator",subnet_d:"Network, broadcast, host range, and a bit-by-bit view. Runs fully on your device.",
ip_addr:"IP address",prefix:"Prefix length",calc:"Calculate",invalid_ip:"That IP address does not look valid.",
net_addr:"Network address",broadcast:"Broadcast",first_host:"First host",last_host:"Last host",
total_addr:"Total addresses",usable_hosts:"Usable hosts",netmask:"Subnet mask",wildcard:"Wildcard mask",
network_bits:"Network bits",host_bits:"Host bits",copy_result:"Copy result",
trainer_t:"Linux Command Trainer",trainer_d:"Ten quick questions from a built-in bank of essential commands. No AI needed.",
trainer_start:"Start trainer",trainer_done:"Trainer complete",
loading:"Thinking...",retry:"Retry",err_generic:"Something went wrong. Please try again.",
err_empty:"Please fill this in first.",saved_sync:"Progress synced to your account.",
offline:"You seem to be offline. Your library still works; AI features need a connection.",
auth_ok:"Signed in. Your progress now syncs across devices.",auth_failed:"Sign-in did not finish. You can keep studying as a guest.",
auth_unavailable:"Sign-in is not available right now. Guest mode works fully.",
keys_hint:"Shortcuts: Enter sends · 1–4 answer quiz · Space flips card",
examples:"Try an example",
bd_first_quiz:"First Quiz",bd_perfect:"Perfect Score",bd_exam:"Exam Passed",bd_streak3:"3-Day Streak",bd_streak7:"7-Day Streak",
bd_cards50:"50 Cards Mastered",bd_cards100:"100 Cards Mastered",bd_daily5:"Daily ×5",bd_pack:"Pack Creator",bd_subnet:"Subnet Pro",bd_linux:"Linux Pro",bd_level5:"Level 5",
badge_unlocked:"Badge unlocked",level_up:"Level up"},
id:{brand_tag:"Ruang belajar AI",foot1:"Didukung AunuCore AI Gateway",foot2:"Dibuat untuk ForgeHacks 2026 · AI + Education",
nav_home:"Beranda",nav_tutor:"Tutor",nav_quiz:"Kuis",nav_cards:"Flashcard",nav_explain:"Jelaskan",nav_plan:"Rencana Belajar",nav_pack:"Catatan ke Paket",nav_library:"Pustaka",nav_tools:"Alat",
signin:"Masuk dengan Google",signout:"Keluar",guest:"Mode tamu",
hero_t:"Pelajari apa pun, langkah demi langkah.",hero_d:"Ruang belajar untuk siswa SMK: tanya tutor AI yang sabar, ubah catatan jadi flashcard dan kuis, dan simpan semuanya di pustakamu — dalam Bahasa Inggris atau Indonesia.",
hero_cta1:"Mulai dengan Tutor",hero_cta2:"Buat paket belajar",
pv_tutor_t:"Tutor",pv_tutor_d:"Jawaban langkah demi langkah dengan petunjuk dulu, supaya benar-benar paham.",
pv_quiz_t:"Kuis & Ujian",pv_quiz_d:"Empat tipe soal, latihan adaptif, dan mode ujian berwaktu.",
pv_cards_t:"Flashcard",pv_cards_d:"Pengulangan terjadwal mengembalikan kartu tepat sebelum kamu lupa.",
how_t:"Cara kerjanya",how1_t:"Bertanya",how1_d:"Tanya tutor atau tempel apa pun yang membingungkan — error, kode, paragraf padat.",
how2_t:"Berlatih",how2_d:"Kuis, flashcard, dan alat belajar mengubah pemahaman jadi keterampilan dengan umpan balik seketika.",
how3_t:"Menguasai",how3_d:"Ulasan kembali sesuai jadwal, kesalahan terkumpul di buku catatan, dan progres bertambah.",
home_title:"Mau belajar apa hari ini?",home_sub:"Pilih mata pelajaran untuk mulai dengan tutor, atau langsung pakai alat belajar.",
daily:"Soal harian",daily_done:"Sudah dijawab. Besok ada soal baru.",
streak:"Hari beruntun",quizzes_done:"Kuis selesai",avg_score:"Skor rata-rata",cards_mastered:"Kartu dikuasai",
xp:"XP",level:"Level",weekly_goal:"Target mingguan",review_due:"Ulasan jatuh tempo",review_now:"Ulas sekarang",
badges_t:"Pencapaian",badge_locked:"Terkunci",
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
read_aloud:"Bacakan",stop_reading:"Berhenti",next_topics:"Berikutnya",new_chat:"Obrolan baru",saved_session:"Sesi tersimpan di Pustaka",
topic:"Topik",topic_ph:"mis. Subnetting",count:"Jumlah soal",timer:"Timer (30 detik per soal)",adaptive:"Kesulitan adaptif",
qtypes:"Tipe soal",qt_mc:"Pilihan ganda",qt_tf:"Benar / Salah",qt_fill:"Isian singkat",qt_match:"Menjodohkan",
exam_mode:"Mode ujian",exam_d:"15 soal campuran, satu timer total, tanpa umpan balik sampai selesai.",
exam_minutes:"Menit ujian",start_exam:"Mulai ujian",submit_exam:"Kumpulkan ujian",exam_report:"Laporan ujian",
per_topic:"Skor per subtopik",passed:"Lulus",not_passed:"Terus berlatih",
start_quiz:"Mulai kuis",question:"Soal",of:"dari",correct:"Benar.",wrong:"Belum tepat.",correct_is:"Jawaban yang benar",
explain_q:"Jelaskan soal ini",next_q:"Soal berikutnya",see_result:"Lihat hasil",score:"Skormu",
review_mistakes:"Ulangi yang salah",new_quiz:"Kuis baru",time_up:"Waktu habis.",
true_w:"Benar",false_w:"Salah",fill_ph:"Ketik jawabanmu...",check_ans:"Periksa jawaban",
match_pick:"Ketuk item kiri, lalu pasangannya di kanan.",match_check:"Periksa pasangan",
prev_q:"Sebelumnya",answered_n:"terjawab",
cards_from_topic:"Dari topik",cards_from_notes:"Dari catatanku",notes_ph:"Tempel catatan pelajaranmu di sini...",
make_cards:"Buat flashcard",cards_n:"Kartu",flip:"Ketuk kartu untuk membalik",know:"Tahu",dontknow:"Belum tahu",
shuffle:"Acak",export_cards:"Salin deck sebagai teks",deck_done:"Sesi selesai. Kartu akan kembali saat jatuh tempo.",card_of:"Kartu",
restart_deck:"Ulangi deck",hint_btn:"Tampilkan petunjuk",
sr_again:"Ulangi",sr_hard:"Sulit",sr_good:"Bagus",sr_easy:"Mudah",
sr_again_d:"10 mnt",sr_hard_d:"1 hari",sr_good_d:"3 hari",sr_easy_d:"7 hari",
due_now:"jatuh tempo",new_cards:"baru",my_decks:"Deck saya",study_deck:"Pelajari",share_deck:"Salin tautan berbagi",share_copied:"Tautan berbagi tersalin",
deck_imported:"Deck terimpor ke Pustakamu",deck_too_large:"Deck ini terlalu besar untuk dibagikan lewat tautan.",
explain_ph:"Tempel pesan error, potongan kode, atau paragraf yang membingungkan...",
explain_btn:"Jelaskan",ex_meaning:"Artinya apa",ex_cause:"Kenapa terjadi",ex_fix:"Cara memperbaikinya",ex_terms:"Istilah penting",
plan_topic_ph:"mis. Ujian subnetting",days:"Hari",minutes:"Menit per hari",make_plan:"Buat rencanaku",
day:"Hari",start_session:"Mulai sesi hari ini",plan_saved:"Rencanamu tersimpan di Pustaka.",
pomo_t:"Timer fokus",pomo_focus:"Fokus",pomo_break:"Istirahat",pomo_start:"Mulai",pomo_pause:"Jeda",pomo_resume:"Lanjut",pomo_reset:"Ulang",
pomo_done:"Sesi fokus selesai. Istirahat dulu.",pomo_break_done:"Istirahat selesai. Siap ronde berikutnya?",pomo_round:"Ronde",
pack_ph:"Tempel catatan pelajaranmu (minimal beberapa kalimat)...",pack_btn:"Buat paket belajar",
pack_summary:"Ringkasan",pack_points:"Poin kunci",pack_terms:"Istilah penting",pack_cards:"Flashcard",pack_quiz:"Kuis mini",
study_cards:"Pelajari kartu ini",start_miniquiz:"Mulai kuis mini",
lib_t:"Pustaka Saya",lib_quizzes:"Kuis",lib_decks:"Deck",lib_plans:"Rencana",lib_expl:"Penjelasan",lib_sheets:"Cheat sheet",lib_mistakes:"Kesalahan",lib_tutor:"Riwayat tutor",
lib_search:"Cari di pustakamu...",lib_empty:"Belum ada apa-apa di sini.",lib_empty_d:"Selesaikan kuis, buat deck, atau simpan penjelasan dan akan muncul di sini.",
open:"Buka",retake:"Ulangi",delete:"Hapus",deleted:"Terhapus",save:"Simpan",saved:"Tersimpan di Pustaka",
view:"Lihat",close:"Tutup",clear_all:"Hapus semua",mistakes_review:"Ulas sebagai kuis",mistakes_cards:"Buat flashcard",
mistakes_empty:"Belum ada kesalahan tercatat. Jawaban salah akan terkumpul di sini untuk diulas.",
your_answer:"Jawabanmu",correct_answer:"Jawaban benar",untitled:"Tanpa judul",
tools_t:"Alat belajar",subnet_t:"Kalkulator Subnet",subnet_d:"Network, broadcast, rentang host, dan tampilan bit demi bit. Berjalan penuh di perangkatmu.",
ip_addr:"Alamat IP",prefix:"Panjang prefix",calc:"Hitung",invalid_ip:"Alamat IP itu sepertinya tidak valid.",
net_addr:"Alamat network",broadcast:"Broadcast",first_host:"Host pertama",last_host:"Host terakhir",
total_addr:"Total alamat",usable_hosts:"Host yang bisa dipakai",netmask:"Subnet mask",wildcard:"Wildcard mask",
network_bits:"Bit network",host_bits:"Bit host",copy_result:"Salin hasil",
trainer_t:"Latihan Perintah Linux",trainer_d:"Sepuluh soal cepat dari bank perintah penting bawaan. Tanpa AI.",
trainer_start:"Mulai latihan",trainer_done:"Latihan selesai",
loading:"Berpikir...",retry:"Coba lagi",err_generic:"Ada masalah. Coba lagi ya.",
err_empty:"Isi dulu kolom ini.",saved_sync:"Progres tersinkron ke akunmu.",
offline:"Kamu sepertinya offline. Pustakamu tetap bisa dipakai; fitur AI butuh koneksi.",
auth_ok:"Berhasil masuk. Progresmu kini tersinkron antarperangkat.",auth_failed:"Masuk belum selesai. Kamu tetap bisa belajar sebagai tamu.",
auth_unavailable:"Masuk belum tersedia saat ini. Mode tamu berfungsi penuh.",
keys_hint:"Pintasan: Enter mengirim · 1–4 menjawab kuis · Spasi membalik kartu",
examples:"Coba contoh",
bd_first_quiz:"Kuis Pertama",bd_perfect:"Skor Sempurna",bd_exam:"Lulus Ujian",bd_streak3:"Beruntun 3 Hari",bd_streak7:"Beruntun 7 Hari",
bd_cards50:"50 Kartu Dikuasai",bd_cards100:"100 Kartu Dikuasai",bd_daily5:"Harian ×5",bd_pack:"Pembuat Paket",bd_subnet:"Ahli Subnet",bd_linux:"Ahli Linux",bd_level5:"Level 5",
badge_unlocked:"Badge terbuka",level_up:"Naik level"}
};
function t(k){return (I18N[S.lang]&&I18N[S.lang][k])||I18N.en[k]||k;}
/* ============ state ============ */
function jakartaToday(){
 try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta"}).format(new Date());}
 catch(e){return new Date().toISOString().slice(0,10);}
}
function defaultLibrary(){return {quizzes:[],decks:[],plans:[],explanations:[],sheets:[],mistakes:[],tutorSessions:[]};}
function loadProgress(){
 var p=null;
 try{p=JSON.parse(localStorage.getItem("at_progress")||"null");}catch(e){}
 if(!p||typeof p!=="object")p={};
 var d={activityDays:[],quizzes:[],decks:{},plans:{},planChecks:{},lastMode:"home",lastTopic:"",dailyAnswered:{},cardsMastered:0,
  xp:0,xpLog:{},badges:{},subnetUses:0,dailyCount:0,library:defaultLibrary()};
 Object.keys(d).forEach(function(k){if(p[k]===undefined)p[k]=d[k];});
 if(!p.library||typeof p.library!=="object")p.library=defaultLibrary();
 var dl=defaultLibrary();
 Object.keys(dl).forEach(function(k){if(!Array.isArray(p.library[k]))p.library[k]=[];});
 migrateDecks(p);
 return p;
}
function migrateDecks(p){
 /* v1 stored decks in progress.decks; move them into the Library. */
 var old=p.decks||{};
 Object.keys(old).forEach(function(id){
  var exists=p.library.decks.some(function(x){return x.id===id;});
  if(!exists&&old[id]&&Array.isArray(old[id].cards)){
   var sr={};
   Object.keys(old[id].known||{}).forEach(function(i){sr[i]={due:Date.now(),interval:3,reps:1};});
   p.library.decks.push({id:id,ts:old[id].ts||Date.now(),topic:old[id].topic||"Deck",cards:old[id].cards,sr:sr,source:"topic"});
  }
 });
 Object.keys(p.plans||{}).forEach(function(id){
  var exists=p.library.plans.some(function(x){return x.id===id;});
  if(!exists&&p.plans[id])p.library.plans.push(p.plans[id]);
 });
}
var S={
 lang:localStorage.getItem("at_lang")||"en",
 theme:localStorage.getItem("at_theme")||"light",
 mode:"home", user:null, authConfigured:false,
 progress:loadProgress(),
 tutor:{messages:[],subject:"Computer Networks",level:"standard",socratic:true,pendingHint:false,sessionId:null},
 quiz:null, deck:null, plan:null, pack:null, libTab:"quizzes", libQuery:"",
 pomo:{phase:"focus",left:25*60,running:false,focusMin:25,breakMin:5,round:1,timerId:null}
};
var syncTimer=null;
function saveProgress(){
 try{localStorage.setItem("at_progress",JSON.stringify(S.progress));}catch(e){}
 renderXpChip();
 if(S.user){clearTimeout(syncTimer);syncTimer=setTimeout(syncPush,1200);}
}
function todayStr(){return jakartaToday();}
function markActivity(){
 var d=todayStr();
 if(S.progress.activityDays.indexOf(d)<0){S.progress.activityDays.push(d);saveProgress();checkBadges();}
}
function streak(){
 var days={};S.progress.activityDays.forEach(function(d){days[d]=1;});
 var n=0;var d=new Date();
 if(!days[todayStr()])d.setDate(d.getDate()-1);
 for(var i=0;i<370;i++){
  var s=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta"}).format(d);
  if(!days[s])break;
  n++;d.setDate(d.getDate()-1);
 }
 return n;
}
function uid(p){return p+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
/* ============ gamification ============ */
var LEVEL_XP=[0,100,250,500,900,1400,2000,2800,3800,5000];
function levelOf(xp){var l=1;for(var i=0;i<LEVEL_XP.length;i++){if(xp>=LEVEL_XP[i])l=i+1;}return l;}
function weekXp(){
 var now=new Date();var day=(now.getDay()+6)%7;var mon=new Date(now);mon.setDate(now.getDate()-day);
 var sum=0;
 for(var i=0;i<7;i++){var d=new Date(mon);d.setDate(mon.getDate()+i);
  var s=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta"}).format(d);
  sum+=S.progress.xpLog[s]||0;}
 return sum;
}
var BADGES=[
 {id:"first_quiz",key:"bd_first_quiz"},{id:"perfect",key:"bd_perfect"},{id:"exam",key:"bd_exam"},
 {id:"streak3",key:"bd_streak3"},{id:"streak7",key:"bd_streak7"},
 {id:"cards50",key:"bd_cards50"},{id:"cards100",key:"bd_cards100"},
 {id:"daily5",key:"bd_daily5"},{id:"pack",key:"bd_pack"},{id:"subnet",key:"bd_subnet"},
 {id:"linux",key:"bd_linux"},{id:"level5",key:"bd_level5"}
];
function masteredCount(){
 var n=0;
 S.progress.library.decks.forEach(function(d){
  Object.keys(d.sr||{}).forEach(function(i){if(d.sr[i].interval>=3)n++;});
 });
 return n;
}
function dueCount(){
 var now=Date.now(),n=0;
 S.progress.library.decks.forEach(function(d){
  (d.cards||[]).forEach(function(c,i){
   var s=(d.sr||{})[i];
   if(s&&s.due<=now)n++;
  });
 });
 return n;
}
function unlockBadge(id){
 if(S.progress.badges[id])return;
 S.progress.badges[id]=Date.now();
 var b=BADGES.filter(function(x){return x.id===id;})[0];
 toast(t("badge_unlocked")+": "+(b?t(b.key):id));
}
function checkBadges(){
 var P=S.progress;
 if(P.quizzes.length>=1)unlockBadge("first_quiz");
 if(streak()>=3)unlockBadge("streak3");
 if(streak()>=7)unlockBadge("streak7");
 var mc=masteredCount();
 if(mc>=50)unlockBadge("cards50");
 if(mc>=100)unlockBadge("cards100");
 if((P.dailyCount||0)>=5)unlockBadge("daily5");
 if((P.subnetUses||0)>=5)unlockBadge("subnet");
 if(levelOf(P.xp||0)>=5)unlockBadge("level5");
}
function awardXP(n){
 if(!n)return;
 var P=S.progress;
 var before=levelOf(P.xp||0);
 P.xp=(P.xp||0)+n;
 var d=todayStr();P.xpLog[d]=(P.xpLog[d]||0)+n;
 var after=levelOf(P.xp);
 saveProgress();checkBadges();
 if(after>before)toast(t("level_up")+": "+t("level")+" "+after);
 if(S.mode==="home")renderHomeStats();
}
function renderXpChip(){
 var el=document.getElementById("xpChip");if(!el)return;
 el.textContent=t("level")+" "+levelOf(S.progress.xp||0)+" · "+(S.progress.xp||0)+" XP";
}
function addMistake(topic,q,chosenText,correctText){
 var L=S.progress.library;
 var key=q.question+"|"+topic;
 var ex=L.mistakes.filter(function(m){return m.key===key;})[0];
 if(ex){ex.ts=Date.now();ex.chosenText=chosenText;ex.correctText=correctText;ex.q=q;}
 else L.mistakes.unshift({id:uid("mis"),key:key,ts:Date.now(),topic:topic,q:q,chosenText:chosenText,correctText:correctText});
 L.mistakes=L.mistakes.slice(0,200);
 saveProgress();
}
function correctTextOf(q){
 if(!q)return "";
 var type=q.type||"mc";
 if(type==="mc")return q.options[q.answer_index];
 if(type==="tf")return q.answer?t("true_w"):t("false_w");
 if(type==="fill")return q.answer;
 if(type==="match")return q.pairs.map(function(p){return p.left+" → "+p.right;}).join("; ");
 return "";
}
function chosenTextOf(q,chosen){
 if(chosen===null||chosen===undefined)return "—";
 var type=q.type||"mc";
 if(type==="mc")return chosen>=0?q.options[chosen]:"—";
 if(type==="tf")return chosen?t("true_w"):t("false_w");
 if(type==="fill")return String(chosen);
 if(type==="match")return Object.keys(chosen||{}).map(function(k){return k+" → "+chosen[k];}).join("; ");
 return String(chosen);
}
/* ============ api + toast ============ */
var lastRetry=null;
function api(path,body){
 return fetch(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})
  .then(function(r){return r.json().then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||t("err_generic"));return j;});})
  .catch(function(e){
   if(e instanceof TypeError)throw new Error(t("offline"));
   throw e;
  });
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
function fmtDate(ts){
 try{return new Intl.DateTimeFormat(S.lang==="id"?"id-ID":"en-GB",{day:"numeric",month:"short",year:"numeric"}).format(new Date(ts));}
 catch(e){return new Date(ts).toISOString().slice(0,10);}
}
/* ============ navigation ============ */
var MODES=["home","tutor","quiz","cards","explain","plan","pack","library","tools"];
function navBadge(m){
 if(m==="library"){var n=dueCount();return n?'<span class="nbadge">'+n+'</span>':"";}
 return "";
}
function navHTML(){
 return MODES.map(function(m){
  return '<button class="navbtn'+(S.mode===m?" active":"")+'" data-mode="'+m+'">'+ICONS[m]+'<span>'+esc(t("nav_"+m))+'</span>'+navBadge(m)+'</button>';
 }).join("");
}
function bottomHTML(){
 return MODES.map(function(m){
  return '<button class="'+(S.mode===m?"active":"")+'" data-mode="'+m+'">'+ICONS[m]+'<span>'+esc(t("nav_"+m))+'</span>'+navBadge(m)+'</button>';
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
 if(m==="library")renderLibrary();
 if(m==="tools")renderTools();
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
 renderAuth();renderXpChip();
}
function applyTheme(){
 document.documentElement.setAttribute("data-theme",S.theme);
 document.getElementById("themeBtn").innerHTML=S.theme==="dark"?ICONS.sun:ICONS.moon;
}
/* ============ auth + sync ============ */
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
 var payload=JSON.stringify(S.progress);
 if(payload.length>850000){
  var slim=JSON.parse(payload);
  slim.library.tutorSessions=slim.library.tutorSessions.slice(0,5);
  payload=JSON.stringify(slim);
 }
 fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:payload})
  .then(function(r){if(r.ok)toast(t("saved_sync"));}).catch(function(){});
}
function mergeById(local,remote){
 var map={};
 (local||[]).forEach(function(x){map[x.id]=x;});
 (remote||[]).forEach(function(x){
  if(!map[x.id]||(x.ts||0)>(map[x.id].ts||0))map[x.id]=x;
 });
 return Object.keys(map).map(function(k){return map[k];}).sort(function(a,b){return (b.ts||0)-(a.ts||0);});
}
function mergeProgress(remote){
 if(!remote)return;
 var L=S.progress;
 (remote.activityDays||[]).forEach(function(d){if(L.activityDays.indexOf(d)<0)L.activityDays.push(d);});
 var seen={};L.quizzes.forEach(function(q){seen[q.ts]=1;});
 (remote.quizzes||[]).forEach(function(q){if(!seen[q.ts])L.quizzes.push(q);});
 Object.keys(remote.planChecks||{}).forEach(function(k){L.planChecks[k]=remote.planChecks[k]||L.planChecks[k];});
 Object.keys(remote.dailyAnswered||{}).forEach(function(k){L.dailyAnswered[k]=remote.dailyAnswered[k];});
 L.xp=Math.max(L.xp||0,remote.xp||0);
 Object.keys(remote.xpLog||{}).forEach(function(k){L.xpLog[k]=Math.max(L.xpLog[k]||0,remote.xpLog[k]);});
 Object.keys(remote.badges||{}).forEach(function(k){if(!L.badges[k]||remote.badges[k]<L.badges[k])L.badges[k]=remote.badges[k];});
 L.subnetUses=Math.max(L.subnetUses||0,remote.subnetUses||0);
 L.dailyCount=Math.max(L.dailyCount||0,remote.dailyCount||0);
 var rl=remote.library||{};
 L.library.quizzes=mergeById(L.library.quizzes,rl.quizzes);
 L.library.decks=mergeById(L.library.decks,rl.decks);
 L.library.plans=mergeById(L.library.plans,rl.plans);
 L.library.explanations=mergeById(L.library.explanations,rl.explanations);
 L.library.sheets=mergeById(L.library.sheets,rl.sheets);
 L.library.mistakes=mergeById(L.library.mistakes,rl.mistakes);
 L.library.tutorSessions=mergeById(L.library.tutorSessions,rl.tutorSessions);
 migrateDecks(L);
 L.cardsMastered=masteredCount();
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
 '<section class="mode" id="mode-pack"></section>'+
 '<section class="mode" id="mode-library"></section>'+
 '<section class="mode" id="mode-tools"></section>'+
 '<div class="pagefoot"><span>'+esc(t("foot1"))+'</span><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="https://github.com/AunuHost/aunututor" target="_blank" rel="noopener">GitHub</a></div>';
 buildTutor();buildQuiz();buildCards();buildExplain();buildPlan();buildPack();
}
/* ---- Home ---- */
function ringSVG(pct){
 var r=26,c=2*Math.PI*r,off=c*(1-Math.min(pct,100)/100);
 return '<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--border)" stroke-width="7"/>'+
 '<circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 32 32)"/>'+
 '<text x="32" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">'+Math.round(pct)+'%</text></svg>';
}
function renderHome(){
 var el=document.getElementById("mode-home");
 var tiles=SUBJECTS.map(function(s){
  return '<button class="tile" data-subj="'+esc(s.id)+'">'+ICONS[s.icon]+'<div class="t">'+esc(t("subj_"+s.key))+'</div><div class="d">'+esc(t("subj_"+s.key+"_d"))+'</div></button>';
 }).join("");
 var cont="";
 if(S.progress.lastTopic){
  cont='<div class="card"><h3>'+esc(t("continue_t"))+'</h3><div class="row"><span class="grow">'+esc(S.progress.lastTopic)+'</span><button class="btn small" id="contBtn">'+esc(t("continue_b"))+'</button></div></div>';
 }
 el.innerHTML=
 '<div class="hero"><h2>'+esc(t("hero_t"))+'</h2><p>'+esc(t("hero_d"))+'</p>'+
 '<div class="row"><button class="btn" id="heroTutor">'+esc(t("hero_cta1"))+'</button><button class="btn ghost" id="heroPack">'+esc(t("hero_cta2"))+'</button></div>'+
 '<div class="preview3">'+
  '<button class="pv" data-go="tutor">'+ICONS.tutor+'<div class="t">'+esc(t("pv_tutor_t"))+'</div><div class="d">'+esc(t("pv_tutor_d"))+'</div></button>'+
  '<button class="pv" data-go="quiz">'+ICONS.quiz+'<div class="t">'+esc(t("pv_quiz_t"))+'</div><div class="d">'+esc(t("pv_quiz_d"))+'</div></button>'+
  '<button class="pv" data-go="cards">'+ICONS.cards+'<div class="t">'+esc(t("pv_cards_t"))+'</div><div class="d">'+esc(t("pv_cards_d"))+'</div></button>'+
 '</div></div>'+
 '<div style="height:16px"></div><div id="homeStats"></div>'+
 '<div class="card" id="dailyCard"><h2>'+esc(t("daily"))+'</h2><div id="dailyBody">'+loadingHTML()+'</div></div>'+
 '<h2 style="font-size:18px;margin:18px 0 10px">'+esc(t("home_title"))+'</h2>'+
 '<div class="tiles">'+tiles+'</div><div style="height:16px"></div>'+
 cont+
 '<div class="card"><h2>'+esc(t("how_t"))+'</h2><div class="howto">'+
  '<div class="step3"><div class="num">1</div><div class="t">'+esc(t("how1_t"))+'</div><div class="d">'+esc(t("how1_d"))+'</div></div>'+
  '<div class="step3"><div class="num">2</div><div class="t">'+esc(t("how2_t"))+'</div><div class="d">'+esc(t("how2_d"))+'</div></div>'+
  '<div class="step3"><div class="num">3</div><div class="t">'+esc(t("how3_t"))+'</div><div class="d">'+esc(t("how3_d"))+'</div></div>'+
 '</div></div>'+
 '<div class="card"><h2>'+esc(t("badges_t"))+'</h2><div class="badges" id="badgeRow"></div></div>'+
 '<div class="card"><h2>'+esc(t("cheat_t"))+'</h2><p class="muted small" style="margin:0 0 10px">'+esc(t("cheat_d"))+'</p>'+
 '<div class="row"><input type="text" id="cheatTopic" class="grow" placeholder="'+esc(t("cheat_ph"))+'"><button class="btn" id="cheatBtn">'+esc(t("cheat_btn"))+'</button></div>'+
 '<div id="cheatOut"></div></div>'+
 '<p class="muted small">'+esc(t("keys_hint"))+'</p>';
 renderHomeStats();renderBadges();
 el.querySelectorAll("[data-subj]").forEach(function(b){b.onclick=function(){
  S.tutor.subject=b.getAttribute("data-subj");S.progress.lastTopic=S.tutor.subject;saveProgress();
  setMode("tutor");renderTutorChips();
  var sel=document.getElementById("tutorSubject");if(sel)sel.value=S.tutor.subject;
 };});
 el.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){setMode(b.getAttribute("data-go"));};});
 document.getElementById("heroTutor").onclick=function(){setMode("tutor");};
 document.getElementById("heroPack").onclick=function(){setMode("pack");};
 var cb=document.getElementById("contBtn");
 if(cb)cb.onclick=function(){setMode(S.progress.lastMode&&S.progress.lastMode!=="home"?S.progress.lastMode:"tutor");};
 document.getElementById("cheatBtn").onclick=makeCheatsheet;
 document.getElementById("cheatTopic").addEventListener("keydown",function(e){if(e.key==="Enter")makeCheatsheet();});
 loadDaily();
}
function renderHomeStats(){
 var el=document.getElementById("homeStats");if(!el)return;
 var qs=S.progress.quizzes;
 var avg=qs.length?Math.round(qs.reduce(function(a,q){return a+q.score/q.total;},0)/qs.length*100):0;
 var wx=weekXp(),goal=300,pct=wx/goal*100;
 var due=dueCount();
 el.innerHTML=
 '<div class="card"><div class="ringwrap">'+ringSVG(pct)+
 '<div class="grow"><div style="font-weight:700">'+esc(t("level"))+' '+levelOf(S.progress.xp||0)+' · '+(S.progress.xp||0)+' XP</div>'+
 '<div class="small muted">'+esc(t("weekly_goal"))+': '+wx+' / '+goal+' XP</div>'+
 (due?'<div style="margin-top:8px"><button class="btn small" id="dueBtn">'+esc(t("review_due"))+': '+due+' — '+esc(t("review_now"))+'</button></div>':"")+
 '</div></div></div>'+
 '<div class="stats">'+
  '<div class="stat"><div class="n">'+streak()+'</div><div class="l">'+esc(t("streak"))+'</div></div>'+
  '<div class="stat"><div class="n">'+qs.length+'</div><div class="l">'+esc(t("quizzes_done"))+'</div></div>'+
  '<div class="stat"><div class="n">'+(qs.length?avg+"%":"—")+'</div><div class="l">'+esc(t("avg_score"))+'</div></div>'+
  '<div class="stat"><div class="n">'+masteredCount()+'</div><div class="l">'+esc(t("cards_mastered"))+'</div></div>'+
 '</div><div style="height:16px"></div>';
 var db=document.getElementById("dueBtn");
 if(db)db.onclick=function(){setMode("cards");startReviewDue();};
}
function renderBadges(){
 var el=document.getElementById("badgeRow");if(!el)return;
 el.innerHTML=BADGES.map(function(b){
  var got=!!S.progress.badges[b.id];
  return '<span class="badge'+(got?"":" locked")+'" title="'+esc(got?fmtDate(S.progress.badges[b.id]):t("badge_locked"))+'">'+ICONS.award+esc(t(b.key))+'</span>';
 }).join("");
}
/* Daily question: the server serves ONE question per Jakarta calendar date
   (Durable Object get-or-create + KV record). The client also stores the
   question and the chosen answer under daily:YYYY-MM-DD, so a refresh
   renders the identical question with the answer state intact. */
function dailyLocalKey(date){return "daily:"+date;}
function readDailyLocal(date){
 try{return JSON.parse(localStorage.getItem(dailyLocalKey(date))||"null");}catch(e){return null;}
}
function writeDailyLocal(rec){
 try{localStorage.setItem(dailyLocalKey(rec.date),JSON.stringify(rec));}catch(e){}
}
function loadDaily(){
 var body=document.getElementById("dailyBody");if(!body)return;
 var today=jakartaToday();
 var rec=readDailyLocal(today);
 if(rec&&rec.byLang&&rec.byLang[S.lang]){renderDaily(rec);return;}
 fetch("/api/daily?lang="+S.lang).then(function(r){return r.json();}).then(function(j){
  if(!j.ok)throw new Error(j.error||"x");
  var existing=readDailyLocal(j.date);
  rec=existing&&existing.date===j.date?existing:{date:j.date,topic:j.topic,byLang:{},chosen:{}};
  rec.topic=j.topic;rec.byLang[S.lang]=j.question;
  writeDailyLocal(rec);
  renderDaily(rec);
 }).catch(function(){body.innerHTML='<span class="muted">'+esc(t("err_generic"))+'</span>';});
}
function renderDaily(rec){
 var body=document.getElementById("dailyBody");if(!body)return;
 var q=rec.byLang[S.lang];if(!q)return;
 var done=rec.chosen?rec.chosen[S.lang]:undefined;
 body.innerHTML='<div class="small muted" style="margin-bottom:6px">'+esc(rec.topic)+' · '+esc(rec.date)+'</div>'+
  '<div style="font-weight:600;margin-bottom:8px">'+esc(q.question)+'</div><div id="dailyOpts"></div><div id="dailyFb"></div>';
 var opts=document.getElementById("dailyOpts");
 q.options.forEach(function(o,i){
  var b=document.createElement("button");b.className="qopt";b.textContent=(i+1)+". "+o;
  if(done!==undefined){b.disabled=true;if(i===q.answer_index)b.className+=" correct";else if(i===done)b.className+=" wrong";}
  b.onclick=function(){
   rec.chosen=rec.chosen||{};rec.chosen[S.lang]=i;writeDailyLocal(rec);
   S.progress.dailyAnswered[rec.date]=i;
   S.progress.dailyCount=(S.progress.dailyCount||0)+1;
   var correct=i===q.answer_index;
   if(!correct)addMistake(rec.topic,{type:"mc",question:q.question,options:q.options,answer_index:q.answer_index,explanation:q.explanation},q.options[i],q.options[q.answer_index]);
   markActivity();saveProgress();
   awardXP(correct?25:10);
   opts.querySelectorAll("button").forEach(function(x,k){x.disabled=true;if(k===q.answer_index)x.className+=" correct";else if(k===i)x.className+=" wrong";});
   showDailyFb(q,i);
   checkBadges();
  };
  opts.appendChild(b);
 });
 if(done!==undefined)showDailyFb(q,done);
}
function showDailyFb(q,i){
 var fb=document.getElementById("dailyFb");if(!fb)return;
 fb.innerHTML='<div class="feedback '+(i===q.answer_index?"ok":"bad")+'">'+esc(i===q.answer_index?t("correct"):t("wrong")+" "+t("correct_is")+": "+q.options[q.answer_index])+
  '<div style="margin-top:4px">'+mdLite(q.explanation)+'</div></div><p class="small muted">'+esc(t("daily_done"))+'</p>';
}
function makeCheatsheet(){
 var topic=document.getElementById("cheatTopic").value.trim();
 var out=document.getElementById("cheatOut");
 if(!topic){toast(t("err_empty"));return;}
 out.innerHTML='<div style="margin-top:12px">'+loadingHTML()+'</div>';
 api("/api/cheatsheet",{topic:topic,lang:S.lang}).then(function(j){
  renderSheet(out,topic,j.sheet,true);
  markActivity();
 }).catch(function(e){out.innerHTML="";toast(e.message,function(){makeCheatsheet();});});
}
function renderSheet(out,topic,s,withSave){
 out.innerHTML='<div class="sheet" id="sheetPrint" style="margin-top:14px;border-top:1px solid var(--border);padding-top:12px"><h2>'+esc(s.title)+'</h2>'+
  s.sections.map(function(sec){return '<div class="sec"><h3>'+esc(sec.heading)+'</h3><ul>'+sec.items.map(function(i){return '<li>'+mdLite(i)+'</li>';}).join("")+'</ul></div>';}).join("")+
  '</div><div class="row no-print" style="margin-top:10px"><button class="btn small ghost" data-sheet-print>'+esc(t("print"))+'</button><button class="btn small ghost" data-sheet-copy>'+esc(t("copy"))+'</button>'+
  (withSave?'<button class="btn small" data-sheet-save>'+esc(t("save"))+'</button>':"")+'</div>';
 out.querySelector("[data-sheet-print]").onclick=function(){
  var sec=document.getElementById("mode-home");sec.classList.add("printing");
  window.print();setTimeout(function(){sec.classList.remove("printing");},300);
 };
 out.querySelector("[data-sheet-copy]").onclick=function(){
  var txt=s.title+"\\n"+s.sections.map(function(sec){return "\\n"+sec.heading+"\\n"+sec.items.map(function(i){return "- "+i;}).join("\\n");}).join("\\n");
  copyText(txt);
 };
 var sv=out.querySelector("[data-sheet-save]");
 if(sv)sv.onclick=function(){
  S.progress.library.sheets.unshift({id:uid("sheet"),ts:Date.now(),topic:topic,sheet:s});
  S.progress.library.sheets=S.progress.library.sheets.slice(0,50);
  saveProgress();toast(t("saved"));
 };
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
  '<div><label class="flabel">&nbsp;</label><button class="btn ghost" id="tutorNew">'+esc(t("new_chat"))+'</button></div>'+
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
 document.getElementById("tutorNew").onclick=function(){
  S.tutor.messages=[];S.tutor.sessionId=null;S.tutor.pendingHint=false;renderChat();
 };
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
function assistantHTML(m){
 var d=m.data||{};
 if(d.kind==="hint"){
  return '<div class="hintcard"><strong>'+esc(t("hint_t"))+':</strong> '+mdLite(d.hint)+'<div style="margin-top:6px">'+mdLite(d.question)+'</div></div>'+
   '<div class="row" style="margin-top:10px"><button class="btn small" data-reveal="1">'+esc(t("hint_try"))+'</button>'+speakBtn()+'</div>';
 }
 var steps=d.steps||[];
 var stepsHtml=steps.map(function(s,i){
  return '<div class="step'+(i>0?" hidden":"")+'" data-step="'+i+'"><span class="st">'+esc(s.title||("Step "+(i+1)))+'</span><div>'+mdLite(s.text)+'</div>'+(s.why?'<div class="why">'+esc(t("why"))+': '+mdLite(s.why)+'</div>':"")+'</div>';
 }).join("");
 var nextHtml="";
 if(d.next&&d.next.length){
  nextHtml='<div class="chips"><span class="small muted" style="align-self:center">'+esc(t("next_topics"))+':</span>'+
   d.next.map(function(n){return '<button class="chip" data-next-topic="'+esc(n)+'">'+esc(n)+'</button>';}).join("")+'</div>';
 }
 return stepsHtml+
  (steps.length>1?'<div class="row" style="margin:6px 0"><button class="btn small ghost" data-nextstep="1">'+esc(t("next_step"))+'</button></div>':"")+
  '<div class="step'+(steps.length>1?" hidden":"")+'" data-final="1" style="border-left-color:var(--text)"><span class="st">'+esc(t("answer_t"))+'</span><div>'+mdLite(d.answer||"")+'</div>'+
  (d.check?'<div class="why"><strong>'+esc(t("check_t"))+':</strong> '+mdLite(d.check)+'</div>':"")+'</div>'+
  nextHtml+
  '<div class="chips"><button class="chip" data-fu="example">'+esc(t("fu_example"))+'</button><button class="chip" data-fu="quiz">'+esc(t("fu_quiz"))+'</button><button class="chip" data-fu="simpler">'+esc(t("fu_simpler"))+'</button><button class="chip" data-copy="1">'+esc(t("copy"))+'</button>'+speakBtn()+'</div>';
}
function speakBtn(){
 return '<button class="chip" data-speak="1">'+ICONS.vol.replace('viewBox','width="14" height="14" viewBox')+' '+esc(t("read_aloud"))+'</button>';
}
function renderChat(){
 var log=document.getElementById("chatlog");if(!log)return;
 log.innerHTML=S.tutor.messages.map(function(m){
  if(m.role==="user")return '<div class="bubble user"><div class="who">'+esc(t("you"))+'</div>'+mdLite(m.content)+'</div>';
  return '<div class="bubble tutor"><div class="who">'+esc(t("tutor_name"))+'</div>'+assistantHTML(m)+'</div>';
 }).join("");
 bindTutorActions();
 log.scrollTop=log.scrollHeight;
}
function saveTutorSession(){
 var msgs=S.tutor.messages;
 if(!msgs.length)return;
 var firstUser=msgs.filter(function(m){return m.role==="user";})[0];
 if(!S.tutor.sessionId)S.tutor.sessionId=uid("tutor");
 var rec={id:S.tutor.sessionId,ts:Date.now(),title:firstUser?firstUser.content.slice(0,80):t("untitled"),subject:S.tutor.subject,
  messages:msgs.map(function(m){return m.role==="user"?{role:"user",content:m.content}:{role:"assistant",plain:m.plain||"",data:m.data};})};
 var L=S.progress.library.tutorSessions;
 var i=-1;L.forEach(function(x,k){if(x.id===rec.id)i=k;});
 if(i>=0)L[i]=rec;else L.unshift(rec);
 S.progress.library.tutorSessions=L.slice(0,30);
 saveProgress();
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
   S.tutor.messages.push({role:"assistant",plain:j.hint+" "+j.question,data:{kind:"hint",hint:j.hint,question:j.question}});
  }else{
   var plain=j.steps.map(function(s){return (s.title?s.title+": ":"")+s.text;}).join("\\n")+"\\n"+j.answer;
   S.tutor.messages.push({role:"assistant",plain:plain,data:{kind:"steps",steps:j.steps,answer:j.answer,check:j.check||"",next:j.next||[]}});
  }
  renderChat();saveTutorSession();markActivity();
 }).catch(function(e){
  wait.remove();
  toast(e.message,function(){sendTutor(q,opts);});
 });
}
var speaking=false;
function speakText(txt){
 if(!("speechSynthesis" in window)){toast(t("err_generic"));return;}
 if(speaking){window.speechSynthesis.cancel();speaking=false;return;}
 var u=new SpeechSynthesisUtterance(txt.replace(/\\*\\*/g,"").replace(/\\x60/g,""));
 u.lang=S.lang==="id"?"id-ID":"en-US";
 u.rate=0.98;
 u.onend=function(){speaking=false;};
 u.onerror=function(){speaking=false;};
 speaking=true;
 window.speechSynthesis.speak(u);
}
function bindTutorActions(){
 var log=document.getElementById("chatlog");if(!log)return;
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
 log.querySelectorAll("[data-next-topic]").forEach(function(b){b.onclick=function(){
  sendTutor((S.lang==="id"?"Ajariku tentang: ":"Teach me about: ")+b.getAttribute("data-next-topic"));
 };});
 log.querySelectorAll("[data-copy]").forEach(function(b){b.onclick=function(){
  var bubble=b.closest(".bubble");copyText(bubble.innerText.replace(/^(Tutor|TUTOR)\\s*/,""));
 };});
 log.querySelectorAll("[data-speak]").forEach(function(b){b.onclick=function(){
  var bubble=b.closest(".bubble");
  speakText(bubble.innerText.replace(/^(Tutor|TUTOR)\\s*/,""));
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
 '<label class="flabel">'+esc(t("qtypes"))+'</label>'+
 '<div class="checkrow">'+
  '<label><input type="checkbox" data-qtype="mc" checked>'+esc(t("qt_mc"))+'</label>'+
  '<label><input type="checkbox" data-qtype="tf" checked>'+esc(t("qt_tf"))+'</label>'+
  '<label><input type="checkbox" data-qtype="fill" checked>'+esc(t("qt_fill"))+'</label>'+
  '<label><input type="checkbox" data-qtype="match" checked>'+esc(t("qt_match"))+'</label>'+
 '</div>'+
 '<div class="row"><div class="grow"><label class="flabel">'+esc(t("level"))+'</label><select id="quizLevel"><option value="basic">'+esc(t("lv_basic"))+'</option><option value="intermediate">'+esc(t("lv_intermediate"))+'</option><option value="advanced">'+esc(t("lv_advanced"))+'</option></select></div>'+
 '<div class="grow" id="quizCountWrap"><label class="flabel">'+esc(t("count"))+'</label><select id="quizCount"><option>5</option><option>10</option><option>15</option></select></div>'+
 '<div class="grow" id="examMinWrap" style="display:none"><label class="flabel">'+esc(t("exam_minutes"))+'</label><select id="examMinutes"><option>10</option><option selected>15</option><option>20</option></select></div></div>'+
 '<div class="checkrow"><label><input type="checkbox" id="examToggle">'+esc(t("exam_mode"))+'</label>'+
 '<span id="practiceOpts"><label><input type="checkbox" id="quizTimer">'+esc(t("timer"))+'</label>'+
 '<label><input type="checkbox" id="quizAdaptive" checked>'+esc(t("adaptive"))+'</label></span></div>'+
 '<p class="small muted" id="examHint" style="display:none">'+esc(t("exam_d"))+'</p>'+
 '<div style="margin-top:16px"><button class="btn" id="quizStart">'+esc(t("start_quiz"))+'</button></div></div>'+
 '<div id="quizRun"></div>';
 var chips=["Subnetting","Linux commands","Linear equations","Technical English","Python basics","OSI model"];
 document.getElementById("quizChips").innerHTML=chips.map(function(c){return '<button class="chip">'+esc(c)+'</button>';}).join("");
 document.querySelectorAll("#quizChips .chip").forEach(function(b){b.onclick=function(){document.getElementById("quizTopic").value=b.textContent;};});
 document.getElementById("examToggle").onchange=function(e){
  var exam=e.target.checked;
  document.getElementById("quizCountWrap").style.display=exam?"none":"";
  document.getElementById("examMinWrap").style.display=exam?"":"none";
  document.getElementById("practiceOpts").style.display=exam?"none":"";
  document.getElementById("examHint").style.display=exam?"":"none";
  document.getElementById("quizStart").textContent=exam?t("start_exam"):t("start_quiz");
 };
 document.getElementById("quizStart").onclick=startQuiz;
}
function selectedTypes(){
 var out=[];
 document.querySelectorAll("[data-qtype]").forEach(function(c){if(c.checked)out.push(c.getAttribute("data-qtype"));});
 return out.length?out:["mc"];
}
function startQuiz(){
 var topic=document.getElementById("quizTopic").value.trim();
 if(!topic){toast(t("err_empty"));return;}
 var level=document.getElementById("quizLevel").value;
 var exam=document.getElementById("examToggle").checked;
 var count=exam?15:parseInt(document.getElementById("quizCount").value,10);
 S.quiz={topic:topic,level:level,levelIdx:LEVELS.indexOf(level),count:count,idx:0,score:0,questions:[],answers:{},wrong:[],
  types:selectedTypes(),exam:exam,
  timer:!exam&&document.getElementById("quizTimer").checked,
  adaptive:!exam&&document.getElementById("quizAdaptive").checked,
  examMinutes:exam?parseInt(document.getElementById("examMinutes").value,10):0,
  seen:[],timerId:null,examTimerId:null,answered:false,matchSel:null,matchPairs:{},retakeOf:null};
 S.progress.lastTopic=topic;saveProgress();
 document.getElementById("quizRun").innerHTML='<div class="card">'+loadingHTML()+'</div>';
 fetchQuizQuestion();
}
function fetchQuizQuestion(){
 var Q=S.quiz;
 var need=(Q.adaptive&&!Q.exam)?1:Q.count;
 api("/api/quiz",{topic:Q.topic,level:LEVELS[Q.levelIdx],count:need,types:Q.types,exam:Q.exam,lang:S.lang,avoid:Q.seen})
 .then(function(j){
  j.quiz.questions.forEach(function(q){Q.questions.push(q);Q.seen.push(q.question);});
  if(Q.exam)startExamTimer();
  renderQuizQuestion();
 }).catch(function(e){
  document.getElementById("quizRun").innerHTML="";
  toast(e.message,function(){fetchQuizQuestion();});
 });
}
function typeTag(q){
 var m={mc:"qt_mc",tf:"qt_tf",fill:"qt_fill",match:"qt_match"};
 return '<span class="qtype-tag">'+esc(t(m[q.type||"mc"]))+'</span>';
}
function normFill(s){
 return String(s||"").toLowerCase().trim().replace(/\\s+/g," ").replace(/[.!?]+$/,"");
}
function gradeFill(q,val){
 var v=normFill(val);
 if(!v)return false;
 if(v===normFill(q.answer))return true;
 return (q.accept||[]).some(function(a){return normFill(a)===v;});
}
function renderQuizQuestion(){
 var Q=S.quiz;var run=document.getElementById("quizRun");
 if(!Q.exam&&Q.idx>=Q.count){finishQuiz();return;}
 if(Q.idx>=Q.questions.length){
  if(Q.exam){Q.idx=Q.questions.length-1;}
  else{run.innerHTML='<div class="card">'+loadingHTML()+'</div>';fetchQuizQuestion();return;}
 }
 var q=Q.questions[Q.idx];
 Q.answered=Q.answers[Q.idx]!==undefined;
 Q.matchSel=null;Q.matchPairs=(Q.answers[Q.idx]&&q.type==="match")?Object.assign({},Q.answers[Q.idx].chosen):{};
 var head='<div class="card"><div class="row"><span class="small muted">'+esc(t("question"))+' '+(Q.idx+1)+' '+esc(t("of"))+' '+Q.count+' · '+esc(Q.topic)+' · '+esc(LEVELS[Q.levelIdx])+'</span>'+typeTag(q)+'<span class="grow"></span>'+
  (Q.exam?'<span class="small" id="examTimer"></span>':(Q.timer?'<span class="small" id="qTimer">30s</span>':""))+'</div>'+
  '<div class="progressbar"><i style="width:'+Math.round(Q.idx/Q.count*100)+'%"></i></div>';
 if(Q.exam){
  head+='<div class="examgrid">'+Q.questions.map(function(_,i){
   return '<button data-exam-go="'+i+'" class="'+(i===Q.idx?"cur":"")+(Q.answers[i]!==undefined?" done":"")+'">'+(i+1)+'</button>';
  }).join("")+'</div><div class="small muted">'+Object.keys(Q.answers).length+' '+esc(t("answered_n"))+'</div>';
 }
 run.innerHTML=head+'<div style="font-weight:600;font-size:17px;margin:8px 0 4px">'+esc(q.question)+'</div><div id="qBody"></div><div id="qFb"></div></div>';
 renderQuestionBody(q);
 run.querySelectorAll("[data-exam-go]").forEach(function(b){b.onclick=function(){Q.idx=parseInt(b.getAttribute("data-exam-go"),10);renderQuizQuestion();};});
 if(Q.exam)updateExamTimerLabel();
 if(Q.timer&&!Q.exam&&!Q.answered){
  var left=30;var tel=document.getElementById("qTimer");
  clearInterval(Q.timerId);
  Q.timerId=setInterval(function(){
   left--;if(tel)tel.textContent=left+"s";
   if(left<=0){clearInterval(Q.timerId);if(!Q.answered)answerQuiz(null);}
  },1000);
 }
}
function renderQuestionBody(q){
 var Q=S.quiz;var body=document.getElementById("qBody");
 var prev=Q.answers[Q.idx];
 var type=q.type||"mc";
 if(type==="mc"){
  body.innerHTML=q.options.map(function(o,i){
   var cls="qopt";
   if(prev){
    if(Q.exam){if(prev.chosen===i)cls+=" picked";}
    else{if(i===q.answer_index)cls+=" correct";else if(i===prev.chosen)cls+=" wrong";}
   }
   return '<button class="'+cls+'" data-opt="'+i+'"'+(prev&&!Q.exam?" disabled":"")+'>'+(i+1)+'. '+esc(o)+'</button>';
  }).join("");
  body.querySelectorAll("[data-opt]").forEach(function(b){b.onclick=function(){answerQuiz(parseInt(b.getAttribute("data-opt"),10));};});
 }else if(type==="tf"){
  body.innerHTML=[true,false].map(function(v){
   var cls="qopt";
   if(prev){
    if(Q.exam){if(prev.chosen===v)cls+=" picked";}
    else{if(v===q.answer)cls+=" correct";else if(v===prev.chosen)cls+=" wrong";}
   }
   return '<button class="'+cls+'" data-tf="'+v+'"'+(prev&&!Q.exam?" disabled":"")+'>'+esc(v?t("true_w"):t("false_w"))+'</button>';
  }).join("");
  body.querySelectorAll("[data-tf]").forEach(function(b){b.onclick=function(){answerQuiz(b.getAttribute("data-tf")==="true");};});
 }else if(type==="fill"){
  body.innerHTML='<div class="row"><input type="text" id="fillInput" class="grow" placeholder="'+esc(t("fill_ph"))+'" value="'+esc(prev?String(prev.chosen):"")+'"'+(prev&&!Q.exam?" disabled":"")+'><button class="btn" id="fillCheck"'+(prev&&!Q.exam?" disabled":"")+'>'+esc(t("check_ans"))+'</button></div>';
  var fi=document.getElementById("fillInput");
  document.getElementById("fillCheck").onclick=function(){answerQuiz(fi.value);};
  fi.addEventListener("keydown",function(e){if(e.key==="Enter")answerQuiz(fi.value);});
  if(!prev)fi.focus();
 }else if(type==="match"){
  var rights=q.pairs.map(function(p){return p.right;});
  if(!Q._matchOrder||Q._matchOrder.idx!==Q.idx){
   var order=rights.slice();
   for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=order[i];order[i]=order[j];order[j]=tmp;}
   Q._matchOrder={idx:Q.idx,order:order};
  }
  var order2=Q._matchOrder.order;
  var pairedRights={};Object.keys(Q.matchPairs).forEach(function(k){pairedRights[Q.matchPairs[k]]=k;});
  body.innerHTML='<p class="small muted">'+esc(t("match_pick"))+'</p><div class="matchgrid">'+
   '<div class="matchcol">'+q.pairs.map(function(p){
    var cls="matchbtn";
    if(Q.matchSel===p.left)cls+=" sel";
    if(Q.matchPairs[p.left])cls+=" paired";
    if(prev&&!Q.exam)cls+=(Q.matchPairs[p.left]===p.right?" correct":" wrong");
    return '<button class="'+cls+'" data-left="'+esc(p.left)+'">'+esc(p.left)+(Q.matchPairs[p.left]?' <span class="muted">→ '+esc(Q.matchPairs[p.left])+'</span>':"")+'</button>';
   }).join("")+'</div>'+
   '<div class="matchcol">'+order2.map(function(r){
    var cls="matchbtn";
    if(pairedRights[r])cls+=" paired";
    return '<button class="'+cls+'" data-right="'+esc(r)+'">'+esc(r)+'</button>';
   }).join("")+'</div></div>'+
   '<div style="margin-top:12px"><button class="btn" id="matchCheck"'+(Object.keys(Q.matchPairs).length<4||(prev&&!Q.exam)?" disabled":"")+'>'+esc(t("match_check"))+'</button></div>';
  body.querySelectorAll("[data-left]").forEach(function(b){b.onclick=function(){
   if(prev&&!Q.exam)return;
   Q.matchSel=b.getAttribute("data-left");renderQuestionBody(q);
  };});
  body.querySelectorAll("[data-right]").forEach(function(b){b.onclick=function(){
   if(prev&&!Q.exam)return;
   if(!Q.matchSel)return;
   var r=b.getAttribute("data-right");
   Object.keys(Q.matchPairs).forEach(function(k){if(Q.matchPairs[k]===r)delete Q.matchPairs[k];});
   Q.matchPairs[Q.matchSel]=r;Q.matchSel=null;
   if(Q.exam){Q.answers[Q.idx]={chosen:Object.assign({},Q.matchPairs),correct:gradeMatch(q,Q.matchPairs)};}
   renderQuestionBody(q);refreshExamGrid();
  };});
  var mc=document.getElementById("matchCheck");
  if(mc)mc.onclick=function(){answerQuiz(Object.assign({},Q.matchPairs));};
 }
 if(prev&&!Q.exam)showQuizFeedback(q,prev);
 if(Q.exam){
  var fb=document.getElementById("qFb");
  var last=Q.idx+1>=Q.count;
  fb.innerHTML='<div class="row" style="margin-top:12px">'+(Q.idx>0?'<button class="btn small ghost" id="qPrev">'+esc(t("prev_q"))+'</button>':"")+
   '<span class="grow"></span>'+(last?'<button class="btn small" id="qSubmitExam">'+esc(t("submit_exam"))+'</button>':'<button class="btn small" id="qNextE">'+esc(t("next_q"))+'</button>')+'</div>';
  var pv=document.getElementById("qPrev");if(pv)pv.onclick=function(){Q.idx--;renderQuizQuestion();};
  var nx=document.getElementById("qNextE");if(nx)nx.onclick=function(){Q.idx++;renderQuizQuestion();};
  var sb=document.getElementById("qSubmitExam");if(sb)sb.onclick=finishQuiz;
 }
}
function refreshExamGrid(){
 var Q=S.quiz;if(!Q||!Q.exam)return;
 document.querySelectorAll("[data-exam-go]").forEach(function(b){
  var i=parseInt(b.getAttribute("data-exam-go"),10);
  b.className=(i===Q.idx?"cur":"")+(Q.answers[i]!==undefined?" done":"");
 });
}
function gradeMatch(q,pairs){
 return q.pairs.every(function(p){return pairs[p.left]===p.right;});
}
function gradeAnswer(q,chosen){
 var type=q.type||"mc";
 if(type==="mc")return chosen===q.answer_index;
 if(type==="tf")return chosen===q.answer;
 if(type==="fill")return gradeFill(q,chosen);
 if(type==="match")return gradeMatch(q,chosen||{});
 return false;
}
function answerQuiz(chosen){
 var Q=S.quiz;if(!Q)return;
 var q=Q.questions[Q.idx];
 if(!Q.exam&&Q.answered)return;
 clearInterval(Q.timerId);
 var correct=gradeAnswer(q,chosen);
 Q.answers[Q.idx]={chosen:chosen,correct:correct};
 Q.answered=true;
 if(Q.exam){renderQuestionBody(q);refreshExamGrid();return;}
 if(correct){Q.score++;awardXP(10);}
 else{
  Q.wrong.push(q);
  addMistake(Q.topic,q,chosenTextOf(q,chosen),correctTextOf(q));
 }
 if(Q.adaptive){
  if(correct&&Q.levelIdx<2)Q.levelIdx++;
  if(!correct&&Q.levelIdx>0)Q.levelIdx--;
 }
 renderQuestionBody(q);
}
function showQuizFeedback(q,prev){
 var Q=S.quiz;
 var last=Q.idx+1>=Q.count;
 document.getElementById("qFb").innerHTML=
  '<div class="feedback '+(prev.correct?"ok":"bad")+'">'+esc(prev.correct?t("correct"):t("wrong")+" "+t("correct_is")+": "+correctTextOf(q))+
  '<div style="margin-top:4px">'+mdLite(q.explanation)+'</div></div>'+
  '<div class="row" style="margin-top:12px"><button class="btn small ghost" id="qExplain">'+esc(t("explain_q"))+'</button><span class="grow"></span>'+
  '<button class="btn small" id="qNext">'+esc(last?t("see_result"):t("next_q"))+'</button></div><div id="qExplainOut"></div>';
 document.getElementById("qNext").onclick=function(){Q.idx++;renderQuizQuestion();};
 document.getElementById("qExplain").onclick=function(){
  var out=document.getElementById("qExplainOut");out.innerHTML='<div style="margin-top:10px">'+loadingHTML()+'</div>';
  api("/api/explain",{text:"Question: "+q.question+"\\nCorrect answer: "+correctTextOf(q)+"\\nExplain why this answer is correct, step by step.",lang:S.lang})
  .then(function(j){
   out.innerHTML='<div class="card" style="margin-top:10px"><h3>'+esc(t("ex_meaning"))+'</h3><div>'+mdLite(j.result.meaning)+'</div><h3 style="margin-top:10px">'+esc(t("ex_cause"))+'</h3><div>'+mdLite(j.result.cause)+'</div></div>';
  }).catch(function(e){out.innerHTML="";toast(e.message);});
 };
}
function startExamTimer(){
 var Q=S.quiz;if(!Q.exam)return;
 Q.examEndsAt=Date.now()+Q.examMinutes*60000;
 clearInterval(Q.examTimerId);
 Q.examTimerId=setInterval(function(){
  updateExamTimerLabel();
  if(Date.now()>=Q.examEndsAt){clearInterval(Q.examTimerId);finishQuiz();}
 },1000);
}
function updateExamTimerLabel(){
 var Q=S.quiz;var el=document.getElementById("examTimer");
 if(!el||!Q.examEndsAt)return;
 var left=Math.max(0,Math.floor((Q.examEndsAt-Date.now())/1000));
 var mm=Math.floor(left/60),ss=left%60;
 el.textContent=mm+":"+(ss<10?"0":"")+ss;
}
function finishQuiz(){
 var Q=S.quiz;if(!Q)return;
 clearInterval(Q.timerId);clearInterval(Q.examTimerId);
 var score=0;
 Q.questions.forEach(function(q,i){
  var a=Q.answers[i];
  var correct=a?!!a.correct:false;
  if(correct)score++;
  else if(Q.exam)addMistake(Q.topic,q,a?chosenTextOf(q,a.chosen):"—",correctTextOf(q));
 });
 Q.score=score;
 S.progress.quizzes.push({ts:Date.now(),topic:Q.topic,score:score,total:Q.count});
 var saved={id:uid("quiz"),ts:Date.now(),topic:Q.topic,level:Q.level,exam:Q.exam,score:score,total:Q.count,
  questions:Q.questions.map(function(q,i){var a=Q.answers[i];return {q:q,chosen:a?a.chosen:null,correct:a?!!a.correct:false};})};
 S.progress.library.quizzes.unshift(saved);
 S.progress.library.quizzes=S.progress.library.quizzes.slice(0,50);
 Q.savedId=saved.id;
 markActivity();saveProgress();
 awardXP(20);
 var pct=Math.round(score/Q.count*100);
 if(score===Q.count&&Q.count>=5)unlockBadge("perfect");
 if(Q.exam&&pct>=70){unlockBadge("exam");awardXP(100);}
 checkBadges();saveProgress();
 var wrong=Q.questions.filter(function(q,i){var a=Q.answers[i];return !(a&&a.correct);});
 var html='<div class="card"><h2>'+(Q.exam?esc(t("exam_report"))+": ":"")+esc(t("score"))+': '+score+' / '+Q.count+' ('+pct+'%)</h2>'+
 '<div class="progressbar"><i style="width:'+pct+'%"></i></div>';
 if(Q.exam){
  html+='<p>'+esc(pct>=70?t("passed"):t("not_passed"))+'</p><h3>'+esc(t("per_topic"))+'</h3>';
  var groups={};
  Q.questions.forEach(function(q,i){
   var key=q.subtopic||Q.topic;
   if(!groups[key])groups[key]={ok:0,n:0};
   groups[key].n++;
   var a=Q.answers[i];if(a&&a.correct)groups[key].ok++;
  });
  html+=Object.keys(groups).map(function(k){
   var g=groups[k],p=Math.round(g.ok/g.n*100);
   return '<div class="subbar"><span class="lab">'+esc(k)+'</span><span class="bar"><i style="width:'+p+'%"></i></span><span class="small muted">'+g.ok+'/'+g.n+'</span></div>';
  }).join("");
 }
 if(wrong.length){
  html+='<h3 style="margin-top:14px">'+esc(t("review_mistakes"))+' ('+wrong.length+')</h3>'+
  wrong.map(function(q){
   var i=Q.questions.indexOf(q);var a=Q.answers[i];
   return '<div style="padding:8px 0;border-top:1px solid var(--border)"><div style="font-weight:600">'+esc(q.question)+'</div>'+
   '<div class="small"><span style="color:var(--bad)">'+esc(t("your_answer"))+': '+esc(a?chosenTextOf(q,a.chosen):"—")+'</span><br><span style="color:var(--ok)">'+esc(t("correct_answer"))+': '+esc(correctTextOf(q))+'</span></div>'+
   '<div class="small muted">'+mdLite(q.explanation)+'</div></div>';
  }).join("");
 }
 html+='<div class="row" style="margin-top:12px">'+(wrong.length?'<button class="btn" id="qReview">'+esc(t("review_mistakes"))+'</button>':"")+
 '<button class="btn ghost" id="qAgain">'+esc(t("new_quiz"))+'</button><button class="btn ghost" id="qLib">'+esc(t("nav_library"))+'</button></div></div>';
 document.getElementById("quizRun").innerHTML=html;
 document.getElementById("qAgain").onclick=function(){document.getElementById("quizRun").innerHTML="";document.getElementById("quizSetup").scrollIntoView({behavior:"smooth"});};
 document.getElementById("qLib").onclick=function(){S.libTab="quizzes";setMode("library");};
 var rv=document.getElementById("qReview");
 if(rv)rv.onclick=function(){
  startRetake(wrong.map(function(q){return {q:q,chosen:null,correct:false};}),Q.topic+" — "+t("review_mistakes"));
 };
}
function startRetake(savedQuestions,title){
 var qs=savedQuestions.map(function(x){return x.q;});
 S.quiz={topic:title,level:"basic",levelIdx:0,count:qs.length,idx:0,score:0,questions:qs,answers:{},wrong:[],
  types:["mc","tf","fill","match"],exam:false,timer:false,adaptive:false,examMinutes:0,seen:[],timerId:null,examTimerId:null,answered:false,matchSel:null,matchPairs:{},retakeOf:true};
 setMode("quiz");
 renderQuizQuestion();
}
/* ---- Flashcards (spaced repetition) ---- */
var SR_INTERVALS={again:10/1440,hard:1,good:3,easy:7};
function buildCards(){
 var el=document.getElementById("mode-cards");
 el.innerHTML=
 '<div class="card"><h2>'+esc(t("nav_cards"))+'</h2>'+
 '<div class="seg" style="margin-bottom:12px"><button id="cardSrcTopic" class="on">'+esc(t("cards_from_topic"))+'</button><button id="cardSrcNotes">'+esc(t("cards_from_notes"))+'</button></div>'+
 '<div id="cardTopicWrap"><label class="flabel">'+esc(t("topic"))+'</label><input type="text" id="cardTopic" placeholder="'+esc(t("topic_ph"))+'"></div>'+
 '<div id="cardNotesWrap" style="display:none"><label class="flabel">'+esc(t("cards_from_notes"))+'</label><textarea id="cardNotes" placeholder="'+esc(t("notes_ph"))+'"></textarea></div>'+
 '<div class="row"><div><label class="flabel">'+esc(t("cards_n"))+'</label><select id="cardCount"><option>10</option><option selected>12</option><option>15</option><option>20</option></select></div>'+
 '<div><label class="flabel">&nbsp;</label><button class="btn" id="cardMake">'+esc(t("make_cards"))+'</button></div></div></div>'+
 '<div id="deckList"></div><div id="deckArea"></div>';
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
   var deck=saveDeck(j.topic||body.topic||"Deck",j.cards,src);
   studyDeck(deck.id);
  }).catch(function(e){document.getElementById("deckArea").innerHTML="";toast(e.message,function(){document.getElementById("cardMake").click();});});
 };
 renderDeckList();
}
function saveDeck(topic,cards,source){
 var deck={id:uid("deck"),ts:Date.now(),topic:topic,cards:cards,sr:{},source:source||"topic"};
 S.progress.library.decks.unshift(deck);
 S.progress.library.decks=S.progress.library.decks.slice(0,50);
 S.progress.lastTopic=topic;saveProgress();
 renderDeckList();
 return deck;
}
function deckById(id){return S.progress.library.decks.filter(function(d){return d.id===id;})[0];}
function renderDeckList(){
 var el=document.getElementById("deckList");if(!el)return;
 var decks=S.progress.library.decks;
 if(!decks.length){el.innerHTML="";return;}
 var now=Date.now();
 el.innerHTML='<div class="card"><h3>'+esc(t("my_decks"))+'</h3>'+decks.map(function(d){
  var due=(d.cards||[]).filter(function(c,i){var s=(d.sr||{})[i];return s&&s.due<=now;}).length;
  var fresh=(d.cards||[]).filter(function(c,i){return !(d.sr||{})[i];}).length;
  return '<div class="row" style="padding:8px 0;border-top:1px solid var(--border)"><span class="grow"><strong>'+esc(d.topic)+'</strong> <span class="small muted">'+(d.cards||[]).length+' '+esc(t("cards_n"))+(due?' · '+due+' '+esc(t("due_now")):"")+(fresh?' · '+fresh+' '+esc(t("new_cards")):"")+'</span></span>'+
  '<button class="btn small" data-study="'+esc(d.id)+'">'+esc(t("study_deck"))+'</button></div>';
 }).join("")+'</div>';
 el.querySelectorAll("[data-study]").forEach(function(b){b.onclick=function(){studyDeck(b.getAttribute("data-study"));};});
}
function studyDeck(deckId){
 var deck=deckById(deckId);if(!deck)return;
 var now=Date.now();
 var due=[],fresh=[];
 deck.cards.forEach(function(c,i){
  var s=(deck.sr||{})[i];
  if(s&&s.due<=now)due.push(i);
  else if(!s)fresh.push(i);
 });
 due.sort(function(a,b){return deck.sr[a].due-deck.sr[b].due;});
 var queue=due.concat(fresh);
 if(!queue.length)queue=deck.cards.map(function(_,i){return i;});
 S.deck={id:deck.id,topic:deck.topic,queue:queue.map(function(i){return {deckId:deck.id,idx:i};}),pos:0,flipped:false,reviewAll:false};
 renderDeck();
}
function startReviewDue(){
 var now=Date.now();var items=[];
 S.progress.library.decks.forEach(function(d){
  (d.cards||[]).forEach(function(c,i){
   var s=(d.sr||{})[i];
   if(s&&s.due<=now)items.push({deckId:d.id,idx:i,due:s.due});
  });
 });
 items.sort(function(a,b){return a.due-b.due;});
 if(!items.length){toast(t("lib_empty"));return;}
 S.deck={id:null,topic:t("review_due"),queue:items,pos:0,flipped:false,reviewAll:true};
 renderDeck();
}
function renderDeck(){
 var D=S.deck;var area=document.getElementById("deckArea");if(!D||!area)return;
 if(D.pos>=D.queue.length){
  area.innerHTML='<div class="card"><h2>'+esc(D.topic)+'</h2><p>'+esc(t("deck_done"))+'</p>'+
  '<div class="row"><button class="btn" id="deckRestart">'+esc(t("restart_deck"))+'</button>'+
  (D.id?'<button class="btn ghost" id="deckShare">'+esc(t("share_deck"))+'</button><button class="btn ghost" id="deckExport">'+esc(t("export_cards"))+'</button>':"")+
  '<button class="btn ghost" id="deckLib">'+esc(t("nav_library"))+'</button></div></div>';
  document.getElementById("deckRestart").onclick=function(){
   if(D.reviewAll)startReviewDue();else studyDeck(D.id);
  };
  var sh=document.getElementById("deckShare");if(sh)sh.onclick=shareDeck;
  var ex=document.getElementById("deckExport");if(ex)ex.onclick=exportDeck;
  document.getElementById("deckLib").onclick=function(){S.libTab="decks";setMode("library");};
  renderDeckList();
  return;
 }
 var item=D.queue[D.pos];
 var deck=deckById(item.deckId);if(!deck){D.pos++;renderDeck();return;}
 var card=deck.cards[item.idx];
 var mastered=masteredCount();
 area.innerHTML='<div class="card"><div class="row"><span class="small muted">'+esc(deck.topic)+' · '+esc(t("card_of"))+' '+(D.pos+1)+' '+esc(t("of"))+' '+D.queue.length+' · '+mastered+' '+esc(t("cards_mastered"))+'</span><span class="grow"></span>'+
 (D.id?'<button class="btn small ghost" id="deckShare">'+esc(t("share_deck"))+'</button><button class="btn small ghost" id="deckExport">'+esc(t("export_cards"))+'</button>':"")+'</div>'+
 '<div class="progressbar"><i style="width:'+Math.round(D.pos/D.queue.length*100)+'%"></i></div>'+
 '<div class="flashwrap"><div class="flash'+(D.flipped?" flipped":"")+'" id="flashCard">'+
  '<div class="face"><div class="fl">'+esc(t("question"))+'</div><div class="ft">'+esc(card.front)+'</div>'+(card.hint?'<div class="fh" id="cardHint" style="display:none">'+esc(card.hint)+'</div>':"")+'<div class="fh">'+esc(t("flip"))+'</div></div>'+
  '<div class="face back"><div class="fl">'+esc(t("answer_t"))+'</div><div class="ft">'+esc(card.back)+'</div></div>'+
 '</div></div>'+
 '<div class="row" style="justify-content:center">'+(card.hint?'<button class="btn ghost" id="hintBtn">'+esc(t("hint_btn"))+'</button>':"")+'</div>'+
 '<div class="srrow">'+
  '<button class="srbtn" data-grade="again">'+esc(t("sr_again"))+'<small>'+esc(t("sr_again_d"))+'</small></button>'+
  '<button class="srbtn" data-grade="hard">'+esc(t("sr_hard"))+'<small>'+esc(t("sr_hard_d"))+'</small></button>'+
  '<button class="srbtn" data-grade="good">'+esc(t("sr_good"))+'<small>'+esc(t("sr_good_d"))+'</small></button>'+
  '<button class="srbtn" data-grade="easy">'+esc(t("sr_easy"))+'<small>'+esc(t("sr_easy_d"))+'</small></button>'+
 '</div></div>';
 document.getElementById("flashCard").onclick=function(){D.flipped=!D.flipped;renderDeckKeep();};
 var hb=document.getElementById("hintBtn");
 if(hb)hb.onclick=function(e){e.stopPropagation();var h=document.getElementById("cardHint");if(h)h.style.display="";};
 area.querySelectorAll("[data-grade]").forEach(function(b){b.onclick=function(){
  gradeCard(item,b.getAttribute("data-grade"));
 };});
 var sh2=document.getElementById("deckShare");if(sh2)sh2.onclick=shareDeck;
 var ex2=document.getElementById("deckExport");if(ex2)ex2.onclick=exportDeck;
}
function gradeCard(item,grade){
 var deck=deckById(item.deckId);if(!deck)return;
 deck.sr=deck.sr||{};
 var prev=deck.sr[item.idx]||{reps:0};
 var days=SR_INTERVALS[grade];
 deck.sr[item.idx]={due:Date.now()+days*86400000,interval:days,reps:(prev.reps||0)+1,gradedAt:Date.now()};
 S.progress.cardsMastered=masteredCount();
 saveProgress();markActivity();
 if(grade==="good"||grade==="easy")awardXP(5);
 if(grade==="again")S.deck.queue.push(item);
 S.deck.pos++;S.deck.flipped=false;
 checkBadges();
 renderDeck();
}
function renderDeckKeep(){
 var f=document.getElementById("flashCard");
 if(f)f.className="flash"+(S.deck.flipped?" flipped":"");
}
function exportDeck(){
 var deck=deckById(S.deck.id);if(!deck)return;
 var txt=deck.topic+"\\n\\n"+deck.cards.map(function(c,i){return (i+1)+". "+c.front+"\\n   → "+c.back;}).join("\\n");
 copyText(txt);
}
function shareDeck(){
 var deck=deckById(S.deck.id);if(!deck)return;
 try{
  var payload=btoa(unescape(encodeURIComponent(JSON.stringify({topic:deck.topic,cards:deck.cards}))))
   .replace(/\\+/g,"-").replace(/\\//g,"_").replace(/=+$/,"");
  if(payload.length>7000){toast(t("deck_too_large"));return;}
  copyText(location.origin+"/#deck="+payload);
  toast(t("share_copied"));
 }catch(e){toast(t("err_generic"));}
}
function importDeckFromHash(){
 var m=location.hash.match(/#deck=([A-Za-z0-9\\-_]+)/);
 if(!m)return;
 try{
  var json=decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/"))));
  var data=JSON.parse(json);
  if(data&&Array.isArray(data.cards)&&data.cards.length){
   var deck=saveDeck(String(data.topic||"Shared deck").slice(0,120),data.cards.slice(0,30),"import");
   history.replaceState(null,"","/");
   toast(t("deck_imported"));
   setMode("cards");studyDeck(deck.id);
  }
 }catch(e){/* ignore bad hash */}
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
   renderExplain(out,text,j.result,true);
   markActivity();
  }).catch(function(e){out.innerHTML="";toast(e.message,function(){document.getElementById("explainBtn").click();});});
 };
}
function renderExplain(out,input,r,withSave){
 out.innerHTML=
 '<div class="card"><h3>'+esc(t("ex_meaning"))+'</h3><div>'+mdLite(r.meaning)+'</div></div>'+
 '<div class="card"><h3>'+esc(t("ex_cause"))+'</h3><div>'+mdLite(r.cause)+'</div></div>'+
 '<div class="card"><h3>'+esc(t("ex_fix"))+'</h3><div>'+mdLite(r.fix)+'</div></div>'+
 (r.terms&&r.terms.length?'<div class="card"><h3>'+esc(t("ex_terms"))+'</h3>'+r.terms.map(function(x){return '<div style="padding:6px 0;border-top:1px solid var(--border)"><strong>'+esc(x.term)+'</strong> — '+mdLite(x.definition)+'</div>';}).join("")+'</div>':"")+
 '<div class="row"><button class="btn small ghost" data-ex-copy>'+esc(t("copy"))+'</button><button class="btn small ghost" data-ex-speak>'+esc(t("read_aloud"))+'</button>'+
 (withSave?'<button class="btn small" data-ex-save>'+esc(t("save"))+'</button>':"")+'</div>';
 out.querySelector("[data-ex-copy]").onclick=function(){
  copyText(t("ex_meaning")+": "+r.meaning+"\\n\\n"+t("ex_cause")+": "+r.cause+"\\n\\n"+t("ex_fix")+": "+r.fix);
 };
 out.querySelector("[data-ex-speak]").onclick=function(){speakText(r.meaning+" "+r.fix);};
 var sv=out.querySelector("[data-ex-save]");
 if(sv)sv.onclick=function(){
  S.progress.library.explanations.unshift({id:uid("expl"),ts:Date.now(),input:input,result:r});
  S.progress.library.explanations=S.progress.library.explanations.slice(0,50);
  saveProgress();toast(t("saved"));
 };
}
/* ---- Study Plan + Pomodoro ---- */
function buildPlan(){
 var el=document.getElementById("mode-plan");
 el.innerHTML=
 '<div class="card"><h2>'+esc(t("pomo_t"))+'</h2>'+
 '<div class="row"><div><label class="flabel">'+esc(t("pomo_focus"))+'</label><select id="pomoFocus"><option>15</option><option selected>25</option><option>45</option></select></div>'+
 '<div><label class="flabel">'+esc(t("pomo_break"))+'</label><select id="pomoBreak"><option selected>5</option><option>10</option></select></div></div>'+
 '<div class="pomotime" id="pomoTime" style="margin-top:12px">25:00</div>'+
 '<div class="small muted" id="pomoPhase">'+esc(t("pomo_focus"))+' · '+esc(t("pomo_round"))+' 1</div>'+
 '<div class="row" style="margin-top:10px"><button class="btn" id="pomoToggle">'+esc(t("pomo_start"))+'</button><button class="btn ghost" id="pomoReset">'+esc(t("pomo_reset"))+'</button></div></div>'+
 '<div class="card"><h2>'+esc(t("nav_plan"))+'</h2>'+
 '<label class="flabel">'+esc(t("topic"))+'</label><input type="text" id="planTopic" placeholder="'+esc(t("plan_topic_ph"))+'">'+
 '<div class="row"><div class="grow"><label class="flabel">'+esc(t("days"))+'</label><select id="planDays"><option>3</option><option selected>7</option><option>14</option></select></div>'+
 '<div class="grow"><label class="flabel">'+esc(t("minutes"))+'</label><select id="planMinutes"><option>15</option><option selected>30</option><option>60</option><option>90</option></select></div></div>'+
 '<div style="margin-top:16px"><button class="btn" id="planMake">'+esc(t("make_plan"))+'</button></div></div>'+
 '<div id="planOut"></div>';
 document.getElementById("pomoToggle").onclick=togglePomo;
 document.getElementById("pomoReset").onclick=resetPomo;
 document.getElementById("pomoFocus").onchange=function(e){S.pomo.focusMin=parseInt(e.target.value,10);if(!S.pomo.running){S.pomo.left=S.pomo.focusMin*60;renderPomo();}};
 document.getElementById("pomoBreak").onchange=function(e){S.pomo.breakMin=parseInt(e.target.value,10);};
 document.getElementById("planMake").onclick=function(){
  var topic=document.getElementById("planTopic").value.trim();
  if(!topic){toast(t("err_empty"));return;}
  var days=parseInt(document.getElementById("planDays").value,10);
  var minutes=parseInt(document.getElementById("planMinutes").value,10);
  var out=document.getElementById("planOut");
  out.innerHTML='<div class="card">'+loadingHTML()+'</div>';
  api("/api/plan",{topic:topic,days:days,minutes:minutes,lang:S.lang}).then(function(j){
   var plan={id:uid("plan"),ts:Date.now(),topic:topic,days:j.plan.days,minutes:minutes};
   S.plan=plan;
   S.progress.library.plans.unshift(plan);
   S.progress.library.plans=S.progress.library.plans.slice(0,30);
   S.progress.lastTopic=topic;saveProgress();
   renderPlan();
  }).catch(function(e){out.innerHTML="";toast(e.message,function(){document.getElementById("planMake").click();});});
 };
 var existing=S.progress.library.plans[0];
 if(existing){S.plan=existing;renderPlan();}
 renderPomo();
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
   var was=S.progress.planChecks[cb.getAttribute("data-check")];
   S.progress.planChecks[cb.getAttribute("data-check")]=cb.checked;saveProgress();markActivity();
   if(cb.checked&&!was)awardXP(5);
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
function pomoLabel(){
 var m=Math.floor(S.pomo.left/60),s=S.pomo.left%60;
 return m+":"+(s<10?"0":"")+s;
}
function renderPomo(){
 var el=document.getElementById("pomoTime");
 if(el)el.textContent=pomoLabel();
 var ph=document.getElementById("pomoPhase");
 if(ph)ph.textContent=(S.pomo.phase==="focus"?t("pomo_focus"):t("pomo_break"))+" · "+t("pomo_round")+" "+S.pomo.round;
 var tg=document.getElementById("pomoToggle");
 if(tg)tg.textContent=S.pomo.running?t("pomo_pause"):(S.pomo.left<(S.pomo.phase==="focus"?S.pomo.focusMin:S.pomo.breakMin)*60?t("pomo_resume"):t("pomo_start"));
 var pill=document.getElementById("pomoPill");
 if(pill){
  var show=S.pomo.running||S.pomo.left<(S.pomo.phase==="focus"?S.pomo.focusMin:S.pomo.breakMin)*60;
  pill.className="pomo"+(show?" on":"");
  pill.innerHTML='<span>'+(S.pomo.phase==="focus"?t("pomo_focus"):t("pomo_break"))+' '+pomoLabel()+'</span><button id="pomoPillToggle">'+(S.pomo.running?t("pomo_pause"):t("pomo_resume"))+'</button>';
  var pt=document.getElementById("pomoPillToggle");
  if(pt)pt.onclick=togglePomo;
 }
}
function beep(){
 try{
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  [0,0.25,0.5].forEach(function(off){
   var o=ctx.createOscillator(),g=ctx.createGain();
   o.frequency.value=880;o.connect(g);g.connect(ctx.destination);
   g.gain.setValueAtTime(0.12,ctx.currentTime+off);
   g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+off+0.2);
   o.start(ctx.currentTime+off);o.stop(ctx.currentTime+off+0.22);
  });
 }catch(e){}
}
function togglePomo(){
 var P=S.pomo;
 if(P.running){P.running=false;clearInterval(P.timerId);renderPomo();return;}
 P.running=true;
 clearInterval(P.timerId);
 P.timerId=setInterval(function(){
  P.left--;
  if(P.left<=0){
   beep();
   if(P.phase==="focus"){
    awardXP(20);markActivity();
    toast(t("pomo_done"));
    P.phase="break";P.left=P.breakMin*60;
   }else{
    toast(t("pomo_break_done"));
    P.phase="focus";P.round++;P.left=P.focusMin*60;
   }
  }
  renderPomo();
 },1000);
 renderPomo();
}
function resetPomo(){
 var P=S.pomo;
 P.running=false;clearInterval(P.timerId);
 P.phase="focus";P.round=1;P.left=P.focusMin*60;
 renderPomo();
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
   unlockBadge("pack");awardXP(15);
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
  var deck=saveDeck(S.lang==="id"?"Dari catatanku":"From my notes",P.flashcards,"pack");
  setMode("cards");studyDeck(deck.id);
 };
 document.getElementById("packQuizStart").onclick=function(){
  var qs=P.quiz.map(function(q){return Object.assign({type:"mc"},q);});
  startRetake(qs.map(function(q){return {q:q,chosen:null,correct:false};}),S.lang==="id"?"Kuis dari catatan":"Quiz from notes");
 };
 markActivity();
}
/* ---- Library ---- */
var LIB_TABS=[
 {id:"quizzes",key:"lib_quizzes"},{id:"decks",key:"lib_decks"},{id:"plans",key:"lib_plans"},
 {id:"explanations",key:"lib_expl"},{id:"sheets",key:"lib_sheets"},{id:"mistakes",key:"lib_mistakes"},
 {id:"tutorSessions",key:"lib_tutor"}
];
function libSearchText(item,tab){
 try{
  if(tab==="quizzes")return item.topic+" "+item.questions.map(function(x){return x.q.question;}).join(" ");
  if(tab==="decks")return item.topic+" "+item.cards.map(function(c){return c.front+" "+c.back;}).join(" ");
  if(tab==="plans")return item.topic;
  if(tab==="explanations")return item.input+" "+item.result.meaning;
  if(tab==="sheets")return item.topic+" "+item.sheet.title;
  if(tab==="mistakes")return item.topic+" "+item.q.question;
  if(tab==="tutorSessions")return item.title+" "+item.subject;
 }catch(e){}
 return "";
}
function renderLibrary(){
 var el=document.getElementById("mode-library");
 var L=S.progress.library;
 el.innerHTML=
 '<h2 style="font-size:22px;margin:4px 0 12px">'+esc(t("lib_t"))+'</h2>'+
 '<input type="text" id="libSearch" placeholder="'+esc(t("lib_search"))+'" value="'+esc(S.libQuery)+'">'+
 '<div style="height:12px"></div>'+
 '<div class="libtabs">'+LIB_TABS.map(function(x){
  return '<button data-libtab="'+x.id+'" class="'+(S.libTab===x.id?"on":"")+'">'+esc(t(x.key))+' ('+(L[x.id]||[]).length+')</button>';
 }).join("")+'</div>'+
 '<div id="libBody"></div>';
 document.getElementById("libSearch").addEventListener("input",function(e){S.libQuery=e.target.value;renderLibBody();});
 el.querySelectorAll("[data-libtab]").forEach(function(b){b.onclick=function(){S.libTab=b.getAttribute("data-libtab");renderLibrary();};});
 renderLibBody();
}
function libFiltered(){
 var L=S.progress.library;
 var items=(L[S.libTab]||[]).slice().sort(function(a,b){return (b.ts||0)-(a.ts||0);});
 var q=S.libQuery.trim().toLowerCase();
 if(q)items=items.filter(function(x){return libSearchText(x,S.libTab).toLowerCase().indexOf(q)>=0;});
 return items;
}
function libEmpty(){
 return '<div class="emptybox"><div style="font-weight:600;color:var(--text)">'+esc(t("lib_empty"))+'</div><div>'+esc(t("lib_empty_d"))+'</div></div>';
}
function renderLibBody(){
 var body=document.getElementById("libBody");if(!body)return;
 var tab=S.libTab,items=libFiltered(),L=S.progress.library;
 if(tab==="mistakes"){
  var head='<div class="row" style="margin-bottom:12px"><span class="grow small muted">'+L.mistakes.length+' '+esc(t("lib_mistakes"))+'</span>'+
   (L.mistakes.length?'<button class="btn small" id="misReview">'+esc(t("mistakes_review"))+'</button><button class="btn small ghost" id="misCards">'+esc(t("mistakes_cards"))+'</button><button class="btn small danger" id="misClear">'+esc(t("clear_all"))+'</button>':"")+'</div>';
  body.innerHTML=head+(items.length?items.map(function(m){
   return '<div class="libitem"><div class="lt">'+esc(m.q.question)+'</div>'+
   '<div class="lm">'+esc(m.topic)+' · '+esc(fmtDate(m.ts))+'</div>'+
   '<div class="small"><span style="color:var(--bad)">'+esc(t("your_answer"))+': '+esc(m.chosenText)+'</span><br><span style="color:var(--ok)">'+esc(t("correct_answer"))+': '+esc(m.correctText)+'</span></div>'+
   '<div class="small muted" style="margin-top:4px">'+mdLite(m.q.explanation||"")+'</div>'+
   '<div class="row" style="margin-top:8px"><button class="btn small danger" data-del="'+esc(m.id)+'">'+esc(t("delete"))+'</button></div></div>';
  }).join(""):'<div class="emptybox">'+esc(t("mistakes_empty"))+'</div>');
  var rv=document.getElementById("misReview");
  if(rv)rv.onclick=function(){
   startRetake(L.mistakes.slice(0,15).map(function(m){return {q:m.q,chosen:null,correct:false};}),t("lib_mistakes"));
  };
  var mc=document.getElementById("misCards");
  if(mc)mc.onclick=function(){
   var cards=L.mistakes.slice(0,20).map(function(m){return {front:m.q.question,back:m.correctText,hint:m.topic};});
   var deck=saveDeck(t("lib_mistakes"),cards,"mistakes");
   setMode("cards");studyDeck(deck.id);
  };
  var cl=document.getElementById("misClear");
  if(cl)cl.onclick=function(){L.mistakes=[];saveProgress();renderLibrary();toast(t("deleted"));};
 }else if(tab==="quizzes"){
  body.innerHTML=items.length?items.map(function(x){
   return '<div class="libitem"><div class="lt">'+esc(x.topic)+(x.exam?' <span class="qtype-tag">'+esc(t("exam_mode"))+'</span>':"")+'</div>'+
   '<div class="lm">'+esc(fmtDate(x.ts))+' · '+esc(t("score"))+' '+x.score+'/'+x.total+' ('+Math.round(x.score/x.total*100)+'%)</div>'+
   '<div class="row"><button class="btn small" data-retake="'+esc(x.id)+'">'+esc(t("retake"))+'</button><button class="btn small ghost" data-viewq="'+esc(x.id)+'">'+esc(t("view"))+'</button><button class="btn small danger" data-del="'+esc(x.id)+'">'+esc(t("delete"))+'</button></div>'+
   '<div data-qdetail="'+esc(x.id)+'"></div></div>';
  }).join(""):libEmpty();
  body.querySelectorAll("[data-retake]").forEach(function(b){b.onclick=function(){
   var x=L.quizzes.filter(function(y){return y.id===b.getAttribute("data-retake");})[0];
   if(x)startRetake(x.questions,x.topic);
  };});
  body.querySelectorAll("[data-viewq]").forEach(function(b){b.onclick=function(){
   var x=L.quizzes.filter(function(y){return y.id===b.getAttribute("data-viewq");})[0];
   var d=body.querySelector('[data-qdetail="'+b.getAttribute("data-viewq")+'"]');
   if(!x||!d)return;
   if(d.innerHTML){d.innerHTML="";return;}
   d.innerHTML=x.questions.map(function(item,i){
    return '<div style="padding:8px 0;border-top:1px solid var(--border)"><div style="font-weight:600">'+(i+1)+'. '+esc(item.q.question)+' '+typeTag(item.q)+'</div>'+
    '<div class="small"><span style="color:'+(item.correct?"var(--ok)":"var(--bad)")+'">'+esc(t("your_answer"))+': '+esc(chosenTextOf(item.q,item.chosen))+'</span><br><span style="color:var(--ok)">'+esc(t("correct_answer"))+': '+esc(correctTextOf(item.q))+'</span></div>'+
    '<div class="small muted">'+mdLite(item.q.explanation||"")+'</div></div>';
   }).join("");
  };});
 }else if(tab==="decks"){
  var now=Date.now();
  body.innerHTML=items.length?items.map(function(d){
   var due=(d.cards||[]).filter(function(c,i){var s=(d.sr||{})[i];return s&&s.due<=now;}).length;
   var mastered=(d.cards||[]).filter(function(c,i){var s=(d.sr||{})[i];return s&&s.interval>=3;}).length;
   return '<div class="libitem"><div class="lt">'+esc(d.topic)+'</div>'+
   '<div class="lm">'+esc(fmtDate(d.ts))+' · '+(d.cards||[]).length+' '+esc(t("cards_n"))+' · '+mastered+' '+esc(t("cards_mastered"))+(due?' · '+due+' '+esc(t("due_now")):"")+'</div>'+
   '<div class="row"><button class="btn small" data-study="'+esc(d.id)+'">'+esc(t("study_deck"))+'</button><button class="btn small ghost" data-share="'+esc(d.id)+'">'+esc(t("share_deck"))+'</button><button class="btn small ghost" data-export="'+esc(d.id)+'">'+esc(t("export_cards"))+'</button><button class="btn small danger" data-del="'+esc(d.id)+'">'+esc(t("delete"))+'</button></div></div>';
  }).join(""):libEmpty();
  body.querySelectorAll("[data-study]").forEach(function(b){b.onclick=function(){setMode("cards");studyDeck(b.getAttribute("data-study"));};});
  body.querySelectorAll("[data-share]").forEach(function(b){b.onclick=function(){S.deck={id:b.getAttribute("data-share")};shareDeck();};});
  body.querySelectorAll("[data-export]").forEach(function(b){b.onclick=function(){S.deck={id:b.getAttribute("data-export")};exportDeck();};});
 }else if(tab==="plans"){
  body.innerHTML=items.length?items.map(function(p){
   var total=0,done=0;
   (p.days||[]).forEach(function(d,di){(d.tasks||[]).forEach(function(_,ti){total++;if(S.progress.planChecks[p.id+":"+di+":"+ti])done++;});});
   return '<div class="libitem"><div class="lt">'+esc(p.topic)+'</div>'+
   '<div class="lm">'+esc(fmtDate(p.ts))+' · '+(p.days||[]).length+' '+esc(t("days"))+' · '+done+'/'+total+'</div>'+
   '<div class="progressbar"><i style="width:'+(total?Math.round(done/total*100):0)+'%"></i></div>'+
   '<div class="row"><button class="btn small" data-openplan="'+esc(p.id)+'">'+esc(t("open"))+'</button><button class="btn small danger" data-del="'+esc(p.id)+'">'+esc(t("delete"))+'</button></div></div>';
  }).join(""):libEmpty();
  body.querySelectorAll("[data-openplan]").forEach(function(b){b.onclick=function(){
   var p=L.plans.filter(function(y){return y.id===b.getAttribute("data-openplan");})[0];
   if(p){S.plan=p;setMode("plan");renderPlan();}
  };});
 }else if(tab==="explanations"){
  body.innerHTML=items.length?items.map(function(x){
   return '<div class="libitem"><div class="lt">'+esc(x.input.split("\\n")[0].slice(0,90))+'</div>'+
   '<div class="lm">'+esc(fmtDate(x.ts))+'</div>'+
   '<div class="row"><button class="btn small" data-viewe="'+esc(x.id)+'">'+esc(t("view"))+'</button><button class="btn small danger" data-del="'+esc(x.id)+'">'+esc(t("delete"))+'</button></div>'+
   '<div data-edetail="'+esc(x.id)+'"></div></div>';
  }).join(""):libEmpty();
  body.querySelectorAll("[data-viewe]").forEach(function(b){b.onclick=function(){
   var x=L.explanations.filter(function(y){return y.id===b.getAttribute("data-viewe");})[0];
   var d=body.querySelector('[data-edetail="'+b.getAttribute("data-viewe")+'"]');
   if(!x||!d)return;
   if(d.innerHTML){d.innerHTML="";return;}
   renderExplain(d,x.input,x.result,false);
  };});
 }else if(tab==="sheets"){
  body.innerHTML=items.length?items.map(function(x){
   return '<div class="libitem"><div class="lt">'+esc(x.sheet.title)+'</div>'+
   '<div class="lm">'+esc(fmtDate(x.ts))+' · '+esc(x.topic)+'</div>'+
   '<div class="row"><button class="btn small" data-views="'+esc(x.id)+'">'+esc(t("view"))+'</button><button class="btn small danger" data-del="'+esc(x.id)+'">'+esc(t("delete"))+'</button></div>'+
   '<div data-sdetail="'+esc(x.id)+'"></div></div>';
  }).join(""):libEmpty();
  body.querySelectorAll("[data-views]").forEach(function(b){b.onclick=function(){
   var x=L.sheets.filter(function(y){return y.id===b.getAttribute("data-views");})[0];
   var d=body.querySelector('[data-sdetail="'+b.getAttribute("data-views")+'"]');
   if(!x||!d)return;
   if(d.innerHTML){d.innerHTML="";return;}
   renderSheet(d,x.topic,x.sheet,false);
  };});
 }else if(tab==="tutorSessions"){
  body.innerHTML=items.length?items.map(function(x){
   return '<div class="libitem"><div class="lt">'+esc(x.title)+'</div>'+
   '<div class="lm">'+esc(fmtDate(x.ts))+' · '+esc(x.subject)+' · '+x.messages.length+' '+(S.lang==="id"?"pesan":"messages")+'</div>'+
   '<div class="row"><button class="btn small" data-opent="'+esc(x.id)+'">'+esc(t("open"))+'</button><button class="btn small danger" data-del="'+esc(x.id)+'">'+esc(t("delete"))+'</button></div></div>';
  }).join(""):libEmpty();
  body.querySelectorAll("[data-opent]").forEach(function(b){b.onclick=function(){
   var x=L.tutorSessions.filter(function(y){return y.id===b.getAttribute("data-opent");})[0];
   if(!x)return;
   S.tutor.messages=x.messages.map(function(m){return m.role==="user"?{role:"user",content:m.content}:{role:"assistant",plain:m.plain||"",data:m.data};});
   S.tutor.sessionId=x.id;S.tutor.subject=x.subject||S.tutor.subject;
   setMode("tutor");
   var sel=document.getElementById("tutorSubject");if(sel)sel.value=S.tutor.subject;
   renderChat();
  };});
 }
 body.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){
  var id=b.getAttribute("data-del");
  L[tab]=(L[tab]||[]).filter(function(x){return x.id!==id;});
  saveProgress();renderLibrary();toast(t("deleted"));
 };});
}
/* ---- Tools ---- */
function renderTools(){
 var el=document.getElementById("mode-tools");
 el.innerHTML=
 '<h2 style="font-size:22px;margin:4px 0 12px">'+esc(t("tools_t"))+'</h2>'+
 '<div class="card"><h2>'+esc(t("subnet_t"))+'</h2><p class="muted small" style="margin:0 0 10px">'+esc(t("subnet_d"))+'</p>'+
 '<div class="row"><div class="grow"><label class="flabel">'+esc(t("ip_addr"))+'</label><input type="text" id="subIp" value="192.168.1.0"></div>'+
 '<div style="flex:0 0 120px"><label class="flabel">'+esc(t("prefix"))+'</label><input type="text" id="subPrefix" value="26"></div></div>'+
 '<input type="range" id="subRange" min="0" max="32" value="26" style="margin-top:10px">'+
 '<div class="chips">'+[24,26,27,30].map(function(p){return '<button class="chip" data-preset="'+p+'">/'+p+'</button>';}).join("")+'</div>'+
 '<div style="margin-top:12px"><button class="btn" id="subCalc">'+esc(t("calc"))+'</button></div>'+
 '<div id="subOut"></div></div>'+
 '<div class="card"><h2>'+esc(t("trainer_t"))+'</h2><p class="muted small" style="margin:0 0 10px">'+esc(t("trainer_d"))+'</p>'+
 '<button class="btn" id="trainerStart">'+esc(t("trainer_start"))+'</button><div id="trainerOut"></div></div>';
 document.getElementById("subCalc").onclick=calcSubnet;
 document.getElementById("subRange").addEventListener("input",function(e){document.getElementById("subPrefix").value=e.target.value;calcSubnet();});
 document.getElementById("subPrefix").addEventListener("change",function(e){document.getElementById("subRange").value=e.target.value;});
 document.getElementById("subIp").addEventListener("keydown",function(e){if(e.key==="Enter")calcSubnet();});
 el.querySelectorAll("[data-preset]").forEach(function(b){b.onclick=function(){
  document.getElementById("subPrefix").value=b.getAttribute("data-preset");
  document.getElementById("subRange").value=b.getAttribute("data-preset");
  calcSubnet();
 };});
 document.getElementById("trainerStart").onclick=startTrainer;
 calcSubnet();
}
function ipToInt(ip){
 var parts=String(ip||"").trim().split(".");
 if(parts.length!==4)return null;
 var n=0;
 for(var i=0;i<4;i++){
  if(!/^\\d+$/.test(parts[i]))return null;
  var v=parseInt(parts[i],10);
  if(v<0||v>255)return null;
  n=n*256+v;
 }
 return n>>>0;
}
function intToIp(n){
 return [24,16,8,0].map(function(s){return (n>>>s)&255;}).join(".");
}
function calcSubnet(){
 var out=document.getElementById("subOut");if(!out)return;
 var ipStr=document.getElementById("subIp").value;
 var prefix=parseInt(document.getElementById("subPrefix").value,10);
 var ip=ipToInt(ipStr);
 if(ip===null||isNaN(prefix)||prefix<0||prefix>32){
  out.innerHTML='<div class="feedback bad" style="margin-top:12px">'+esc(t("invalid_ip"))+'</div>';
  return;
 }
 var mask=prefix===0?0:(0xFFFFFFFF<<(32-prefix))>>>0;
 var network=(ip&mask)>>>0;
 var broadcast=(network|(~mask>>>0))>>>0;
 var total=Math.pow(2,32-prefix);
 var usable=prefix>=31?total:total-2;
 var first=prefix>=31?network:(network+1)>>>0;
 var last=prefix>=31?broadcast:(broadcast-1)>>>0;
 var wildcard=(~mask)>>>0;
 var isPrivate=(network>>>24)===10||((network>>>24)===172&&((network>>>16)&255)>=16&&((network>>>16)&255)<=31)||((network>>>24)===192&&((network>>>16)&255)===168);
 var bits="";
 for(var o=0;o<4;o++){
  bits+='<div class="bitrow"><span class="oct">'+((network>>>(24-o*8))&255)+'</span>';
  for(var b=0;b<8;b++){
   var pos=o*8+b;
   var bit=(network>>>(31-pos))&1;
   bits+='<span class="bit'+(pos<prefix?" net":"")+'">'+bit+'</span>';
  }
  bits+='</div>';
 }
 var rows=[
  [t("net_addr"),intToIp(network)+"/"+prefix],[t("broadcast"),intToIp(broadcast)],
  [t("first_host"),intToIp(first)],[t("last_host"),intToIp(last)],
  [t("total_addr"),total.toLocaleString()],[t("usable_hosts"),usable.toLocaleString()],
  [t("netmask"),intToIp(mask)],[t("wildcard"),intToIp(wildcard)]
 ];
 out.innerHTML='<div class="kvgrid">'+rows.map(function(r){
  return '<div class="kv"><div class="k">'+esc(r[0])+'</div><div class="v">'+esc(r[1])+'</div></div>';
 }).join("")+'</div>'+
 '<div class="small muted" style="margin-top:8px">'+(isPrivate?"Private (RFC 1918)":"Public")+' · <span class="bit net" style="display:inline-flex;width:18px;height:18px;font-size:10px">1</span> '+esc(t("network_bits"))+' · <span class="bit" style="display:inline-flex;width:18px;height:18px;font-size:10px">0</span> '+esc(t("host_bits"))+'</div>'+
 '<div class="bitgrid">'+bits+'</div>'+
 '<button class="btn small ghost" id="subCopy">'+esc(t("copy_result"))+'</button>';
 document.getElementById("subCopy").onclick=function(){
  copyText(rows.map(function(r){return r[0]+": "+r[1];}).join("\\n"));
 };
 S.progress.subnetUses=(S.progress.subnetUses||0)+1;
 saveProgress();markActivity();checkBadges();
}
var LINUX_BANK=[
 {cmd:"pwd",en:"Show the current working directory",id:"Tampilkan direktori kerja saat ini",ee:"pwd prints the full path of the directory you are in.",ei:"pwd mencetak path lengkap direktori tempatmu berada."},
 {cmd:"ls -la",en:"List all files including hidden ones, in long format",id:"Tampilkan semua file termasuk yang tersembunyi, format panjang",ee:"-l is long format, -a shows hidden files (names starting with a dot).",ei:"-l format panjang, -a menampilkan file tersembunyi (nama diawali titik)."},
 {cmd:"cd ..",en:"Move up one directory level",id:"Naik satu tingkat direktori",ee:".. means the parent directory.",ei:".. berarti direktori induk."},
 {cmd:"mkdir",en:"Create a new directory",id:"Buat direktori baru",ee:"mkdir project creates a folder named project.",ei:"mkdir project membuat folder bernama project."},
 {cmd:"cp",en:"Copy a file",id:"Salin file",ee:"cp source dest copies a file; add -r for directories.",ei:"cp sumber tujuan menyalin file; tambahkan -r untuk direktori."},
 {cmd:"mv",en:"Move or rename a file",id:"Pindahkan atau ganti nama file",ee:"mv old.txt new.txt renames; mv file.txt folder/ moves.",ei:"mv lama.txt baru.txt mengganti nama; mv file.txt folder/ memindahkan."},
 {cmd:"rm",en:"Delete a file",id:"Hapus file",ee:"rm deletes files permanently — there is no recycle bin.",ei:"rm menghapus file permanen — tidak ada recycle bin."},
 {cmd:"rm -r",en:"Delete a directory and everything inside it",id:"Hapus direktori beserta seluruh isinya",ee:"-r means recursive. rm -rf is powerful and dangerous.",ei:"-r berarti rekursif. rm -rf sangat kuat dan berbahaya."},
 {cmd:"touch",en:"Create an empty file",id:"Buat file kosong",ee:"touch notes.txt creates an empty file (or updates its timestamp).",ei:"touch catatan.txt membuat file kosong (atau memperbarui timestamp)."},
 {cmd:"cat",en:"Print a file's contents to the terminal",id:"Cetak isi file ke terminal",ee:"cat file.txt shows the whole file at once.",ei:"cat file.txt menampilkan seluruh file sekaligus."},
 {cmd:"less",en:"Read a file page by page",id:"Baca file halaman demi halaman",ee:"less lets you scroll; press q to quit.",ei:"less memungkinkan scroll; tekan q untuk keluar."},
 {cmd:"head",en:"Show the first lines of a file",id:"Tampilkan baris pertama file",ee:"head shows the first 10 lines by default.",ei:"head menampilkan 10 baris pertama secara bawaan."},
 {cmd:"tail -f",en:"Follow a log file as it grows",id:"Ikuti file log yang terus bertambah",ee:"tail -f keeps printing new lines — perfect for logs.",ei:"tail -f terus mencetak baris baru — cocok untuk log."},
 {cmd:"grep",en:"Search for text inside files",id:"Cari teks di dalam file",ee:"grep error app.log finds lines containing 'error'.",ei:"grep error app.log menemukan baris berisi 'error'."},
 {cmd:"chmod +x",en:"Make a script executable",id:"Jadikan skrip bisa dieksekusi",ee:"+x adds execute permission — fixes 'Permission denied' on scripts.",ei:"+x menambah izin eksekusi — mengatasi 'Permission denied' pada skrip."},
 {cmd:"chmod 755",en:"Set permissions to rwxr-xr-x",id:"Atur izin menjadi rwxr-xr-x",ee:"7=rwx for owner, 5=r-x for group and others.",ei:"7=rwx untuk pemilik, 5=r-x untuk grup dan lainnya."},
 {cmd:"chown",en:"Change a file's owner",id:"Ubah pemilik file",ee:"sudo chown user file changes who owns the file.",ei:"sudo chown user file mengubah pemilik file."},
 {cmd:"sudo",en:"Run a command as administrator (root)",id:"Jalankan perintah sebagai administrator (root)",ee:"sudo runs one command with root privileges.",ei:"sudo menjalankan satu perintah dengan hak root."},
 {cmd:"ps aux",en:"List all running processes",id:"Daftar semua proses yang berjalan",ee:"ps aux shows every process with its PID and owner.",ei:"ps aux menampilkan semua proses beserta PID dan pemiliknya."},
 {cmd:"kill",en:"Terminate a process by its PID",id:"Hentikan proses berdasarkan PID",ee:"kill 1234 asks process 1234 to stop; kill -9 forces it.",ei:"kill 1234 meminta proses 1234 berhenti; kill -9 memaksanya."},
 {cmd:"top",en:"Monitor CPU and memory live",id:"Pantau CPU dan memori secara langsung",ee:"top refreshes a live view of the busiest processes.",ei:"top menampilkan proses tersibuk secara langsung."},
 {cmd:"df -h",en:"Show free disk space in human-readable form",id:"Tampilkan ruang disk bebas dalam format mudah dibaca",ee:"df -h reports each filesystem's size and free space.",ei:"df -h melaporkan ukuran dan ruang bebas tiap filesystem."},
 {cmd:"du -sh",en:"Show the total size of a directory",id:"Tampilkan ukuran total direktori",ee:"du -sh folder summarizes the folder's disk usage.",ei:"du -sh folder merangkum pemakaian disk folder itu."},
 {cmd:"free -h",en:"Show memory (RAM) usage",id:"Tampilkan pemakaian memori (RAM)",ee:"free -h shows total, used, and available RAM.",ei:"free -h menampilkan RAM total, terpakai, dan tersedia."},
 {cmd:"ip a",en:"Show IP addresses of network interfaces",id:"Tampilkan alamat IP antarmuka jaringan",ee:"ip a lists interfaces and their IPv4/IPv6 addresses.",ei:"ip a menampilkan antarmuka beserta alamat IPv4/IPv6-nya."},
 {cmd:"ping",en:"Test connectivity to a host",id:"Uji konektivitas ke host",ee:"ping sends ICMP echo requests and measures replies.",ei:"ping mengirim permintaan ICMP dan mengukur balasannya."},
 {cmd:"ssh",en:"Log in to a remote machine securely",id:"Masuk ke mesin jarak jauh dengan aman",ee:"ssh user@host opens an encrypted remote shell.",ei:"ssh user@host membuka shell jarak jauh terenkripsi."},
 {cmd:"scp",en:"Copy files over SSH",id:"Salin file lewat SSH",ee:"scp file user@host:path copies securely over SSH.",ei:"scp file user@host:path menyalin dengan aman lewat SSH."},
 {cmd:"tar -czf",en:"Create a gzip-compressed tar archive",id:"Buat arsip tar terkompresi gzip",ee:"c=create, z=gzip, f=file: tar -czf backup.tgz folder/",ei:"c=buat, z=gzip, f=file: tar -czf backup.tgz folder/"},
 {cmd:"unzip",en:"Extract a zip archive",id:"Ekstrak arsip zip",ee:"unzip file.zip extracts its contents.",ei:"unzip file.zip mengekstrak isinya."},
 {cmd:"apt update",en:"Refresh the package list (Debian/Ubuntu)",id:"Perbarui daftar paket (Debian/Ubuntu)",ee:"Run apt update before apt install to get fresh package lists.",ei:"Jalankan apt update sebelum apt install agar daftar paket segar."},
 {cmd:"apt install",en:"Install a package (Debian/Ubuntu)",id:"Pasang paket (Debian/Ubuntu)",ee:"sudo apt install nginx installs the nginx package.",ei:"sudo apt install nginx memasang paket nginx."},
 {cmd:"systemctl status",en:"Check whether a service is running",id:"Periksa apakah layanan berjalan",ee:"systemctl status nginx shows the service state and recent logs.",ei:"systemctl status nginx menampilkan status layanan dan log terakhir."},
 {cmd:"journalctl",en:"View system and service logs",id:"Lihat log sistem dan layanan",ee:"journalctl -u nginx shows logs for one service.",ei:"journalctl -u nginx menampilkan log satu layanan."},
 {cmd:"echo",en:"Print text to the terminal",id:"Cetak teks ke terminal",ee:"echo hello prints hello; often used with > to write files.",ei:"echo halo mencetak halo; sering dipakai dengan > untuk menulis file."},
 {cmd:"whoami",en:"Show your current username",id:"Tampilkan nama pengguna saat ini",ee:"whoami prints the effective user name.",ei:"whoami mencetak nama pengguna efektif."},
 {cmd:"history",en:"Show previously typed commands",id:"Tampilkan perintah yang pernah diketik",ee:"history lists past commands; !n reruns command n.",ei:"history menampilkan perintah lama; !n menjalankan ulang perintah n."},
 {cmd:"find",en:"Find files by name or properties",id:"Cari file berdasarkan nama atau sifat",ee:"find / -name '*.log' searches the whole filesystem.",ei:"find / -name '*.log' mencari di seluruh filesystem."},
 {cmd:"wc -l",en:"Count lines in a file",id:"Hitung baris dalam file",ee:"wc -l file.txt prints the number of lines.",ei:"wc -l file.txt mencetak jumlah baris."},
 {cmd:"man",en:"Open the manual page for a command",id:"Buka halaman manual perintah",ee:"man ls shows the full documentation for ls.",ei:"man ls menampilkan dokumentasi lengkap ls."},
 {cmd:"ln -s",en:"Create a symbolic link (shortcut)",id:"Buat tautan simbolik (jalan pintas)",ee:"ln -s target link creates a symlink pointing to target.",ei:"ln -s target tautan membuat symlink ke target."},
 {cmd:"uname -a",en:"Show system and kernel information",id:"Tampilkan informasi sistem dan kernel",ee:"uname -a prints kernel name, version, and architecture.",ei:"uname -a mencetak nama kernel, versi, dan arsitektur."},
 {cmd:"clear",en:"Clear the terminal screen",id:"Bersihkan layar terminal",ee:"clear wipes the visible terminal output.",ei:"clear menghapus tampilan terminal."}
];
var trainer=null;
function startTrainer(){
 var bank=LINUX_BANK.slice();
 for(var i=bank.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=bank[i];bank[i]=bank[j];bank[j]=tmp;}
 trainer={items:bank.slice(0,10),idx:0,score:0,answered:false};
 renderTrainerQ();
}
function renderTrainerQ(){
 var out=document.getElementById("trainerOut");if(!out||!trainer)return;
 if(trainer.idx>=trainer.items.length){
  out.innerHTML='<div class="card" style="margin-top:12px"><h3>'+esc(t("trainer_done"))+': '+trainer.score+' / '+trainer.items.length+'</h3>'+
  '<button class="btn" id="trainerAgain">'+esc(t("trainer_start"))+'</button></div>';
  document.getElementById("trainerAgain").onclick=startTrainer;
  if(trainer.score>=8)unlockBadge("linux");
  S.progress.quizzes.push({ts:Date.now(),topic:"Linux Command Trainer",score:trainer.score,total:trainer.items.length});
  markActivity();saveProgress();
  return;
 }
 var item=trainer.items[trainer.idx];
 trainer.answered=false;
 var isFill=trainer.idx%3===2;
 var task=S.lang==="id"?item.id:item.en;
 var html='<div class="card" style="margin-top:12px"><div class="small muted">'+esc(t("question"))+' '+(trainer.idx+1)+' '+esc(t("of"))+' '+trainer.items.length+' · '+esc(t("score"))+' '+trainer.score+'</div>'+
 '<div class="progressbar"><i style="width:'+Math.round(trainer.idx/trainer.items.length*100)+'%"></i></div>'+
 '<div style="font-weight:600;font-size:16.5px;margin:8px 0">'+esc(task)+'</div>';
 if(isFill){
  html+='<div class="row"><input type="text" id="trInput" class="grow" placeholder="command..."><button class="btn" id="trCheck">'+esc(t("check_ans"))+'</button></div>';
 }else{
  var opts=[item.cmd];
  var pool=LINUX_BANK.filter(function(x){return x.cmd!==item.cmd;});
  while(opts.length<4){var cand=pool[Math.floor(Math.random()*pool.length)].cmd;if(opts.indexOf(cand)<0)opts.push(cand);}
  for(var i=opts.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=opts[i];opts[i]=opts[j];opts[j]=tmp;}
  html+=opts.map(function(o){return '<button class="qopt" data-cmd="'+esc(o)+'"><code>'+esc(o)+'</code></button>';}).join("");
 }
 html+='<div id="trFb"></div></div>';
 out.innerHTML=html;
 if(isFill){
  var inp=document.getElementById("trInput");inp.focus();
  var check=function(){
   if(trainer.answered)return;
   var val=inp.value.trim().toLowerCase().replace(/\\s+/g," ");
   answerTrainer(val===item.cmd.toLowerCase(),item,val);
  };
  document.getElementById("trCheck").onclick=check;
  inp.addEventListener("keydown",function(e){if(e.key==="Enter")check();});
 }else{
  out.querySelectorAll("[data-cmd]").forEach(function(b){b.onclick=function(){
   if(trainer.answered)return;
   answerTrainer(b.getAttribute("data-cmd")===item.cmd,item,b.getAttribute("data-cmd"));
  };});
 }
}
function answerTrainer(correct,item,chosen){
 trainer.answered=true;
 if(correct){trainer.score++;awardXP(5);}
 else addMistake("Linux commands",{type:"fill",question:(S.lang==="id"?item.id:item.en),answer:item.cmd,explanation:(S.lang==="id"?item.ei:item.ee)},chosen,item.cmd);
 var out=document.getElementById("trainerOut");
 out.querySelectorAll("[data-cmd]").forEach(function(b){
  b.disabled=true;
  if(b.getAttribute("data-cmd")===item.cmd)b.className+=" correct";
  else if(b.getAttribute("data-cmd")===chosen)b.className+=" wrong";
 });
 var inp=document.getElementById("trInput");if(inp)inp.disabled=true;
 var last=trainer.idx+1>=trainer.items.length;
 document.getElementById("trFb").innerHTML=
  '<div class="feedback '+(correct?"ok":"bad")+'">'+esc(correct?t("correct"):t("wrong")+" "+t("correct_is")+": "+item.cmd)+
  '<div style="margin-top:4px">'+esc(S.lang==="id"?item.ei:item.ee)+'</div></div>'+
  '<div style="margin-top:12px"><button class="btn small" id="trNext">'+esc(last?t("see_result"):t("next_q"))+'</button></div>';
 document.getElementById("trNext").onclick=function(){trainer.idx++;renderTrainerQ();};
 markActivity();
}
/* ============ keyboard + init ============ */
document.addEventListener("keydown",function(e){
 if(e.target&&(e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT"||e.target.tagName==="SELECT"))return;
 if(S.mode==="quiz"&&S.quiz&&!S.quiz.exam&&!S.quiz.answered&&["1","2","3","4"].indexOf(e.key)>=0){
  var q=S.quiz.questions[S.quiz.idx];
  if(q&&(q.type||"mc")==="mc")answerQuiz(parseInt(e.key,10)-1);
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
importDeckFromHash();
if(S.progress.lastMode&&MODES.indexOf(S.progress.lastMode)>=0)setMode(S.progress.lastMode);
if("serviceWorker" in navigator){
 window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){});});
}
</script>
</body>
</html>
`;
