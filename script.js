/* ============================================================
   ICON SET — the only icon source in this app. No emoji.
   24x24 viewBox, stroke = currentColor, stroke-width 2.
   ============================================================ */
const SVG = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
/* Brand logos: filled, official paths (Simple Icons, CC0). Used only for social buttons. */
const BRAND = p => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${p}"/></svg>`;
const ICON = {
  book:     SVG('<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/>'),
  list:     SVG('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>'),
  pitha:    SVG('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'),
  nani:     SVG('<circle cx="12" cy="9" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/><path d="M9 4.5a3 3 0 0 1 6 0"/>'),
  police:   SVG('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  doctor:   SVG('<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>'),
  pithachor: SVG('<path d="M5.5 20v-7c0-4 2.8-7 6.5-7s6.5 3 6.5 7v7"/><path d="M4 20h10"/><path d="M8.6 12.6h2.2M13.2 12.6h2.2" stroke-width="2.4"/><circle cx="18.5" cy="17.5" r="3.2"/><circle cx="18.5" cy="17.5" r="1" fill="currentColor" stroke="none"/>'),
  feriwala:  SVG('<path d="M4 10h16l-2 9H6z"/><path d="M8 10l4-6 4 6"/><path d="M10 14h4"/>'),
  child:    SVG('<circle cx="12" cy="7" r="3"/><path d="M8 21v-5a4 4 0 0 1 8 0v5"/>'),
  kidnap:   SVG('<path d="M5 20c0-7 3-13 7-13s7 6 7 13"/><circle cx="9.5" cy="12.5" r=".8" fill="currentColor"/><circle cx="14.5" cy="12.5" r=".8" fill="currentColor"/><path d="M10 16h4"/>'),
  poison:   SVG('<path d="M9 3h6M10 3v4l-4.5 7A4 4 0 0 0 9 21h6a4 4 0 0 0 3.5-7L14 7V3"/><path d="M8 15h8"/>'),
  medicine: SVG('<rect x="7" y="9" width="10" height="12" rx="2"/><path d="M9 9V6h6v3M10 13h4"/>'),
  siren:    SVG('<path d="M7 16a5 5 0 0 1 10 0"/><path d="M5 20h14M12 4v2M4.9 7.9l1.4 1.4M19.1 7.9l-1.4 1.4"/>'),
  run:      SVG('<circle cx="15" cy="5" r="2"/><path d="M11 21l2-6-3-3 1-4 4 2 3 1"/><path d="M5 12l3-2"/>'),
  safe:     SVG('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>'),
  fail:     SVG('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'),
  out:      SVG('<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'),
  target:   SVG('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  trophy:   SVG('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>'),
  crown:    SVG('<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/><path d="M5 19h14"/>'),
  transfer: SVG('<path d="M4 8h13l-3-3M20 16H7l3 3"/>'),
  copy:     SVG('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),
  download: SVG('<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>'),
  plus:     SVG('<path d="M12 5v14M5 12h14"/>'),
  magnify:  SVG('<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/>'),
  minus:    SVG('<path d="M5 12h14"/>'),
  leaf:     SVG('<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19L13 11"/>'),
  enter:    SVG('<path d="M20 6v6H6"/><path d="M10 9l-4 3 4 3"/>'),
  speakerOn:  SVG('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>'),
  speakerOff: SVG('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5a3.5 3.5 0 0 1 0 5" opacity=".45"/>'),
  settings: SVG('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'),
  sliders:  SVG('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
  play:     SVG('<path d="M7 5l12 7-12 7z"/>'),
  close:    SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
  help:     SVG('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".8" fill="currentColor"/>'),
  info:     SVG('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor"/>'),
  chev:     SVG('<path d="M9 6l6 6-6 6"/>'),
  appIc:    SVG('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'),
  globe:    SVG('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9s1.3-6.2 3.9-9z"/>'),
  github:   BRAND('M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'),
  facebook: BRAND('M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'),
  instagram: BRAND('M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'),
  close:    SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
  exit:     SVG('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),
  home:     SVG('<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>'),
  back:     SVG('<path d="M15 6l-6 6 6 6"/>'),
  dots:     SVG('<circle cx="12" cy="5" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="19" r="1.7" fill="currentColor"/>'),
  pause:    SVG('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'),
  info:     SVG('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
  save:     SVG('<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'),
  trash:    SVG('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  userMinus: SVG('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 11h6"/>'),
  userPlus: SVG('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M19 8v6M16 11h6"/>'),
  shuffle:  SVG('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>')
};
const icon = (name, cls='') => `<span class="ico ${cls}">${ICON[name]||''}</span>`;

/* ---------- Bengali numerals ---------- */
const BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
const bn = v => String(v).replace(/[0-9]/g, d=>BN_DIGITS[+d]).replace(/-/g,'-');
const toEn = s => String(s).replace(/[০-৯]/g, d=>BN_DIGITS.indexOf(d)).replace(/[^0-9]/g,'');
const readNum = id => parseInt(toEn(document.getElementById(id).value),10);
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ROLE_LABEL = {
  nani:'দাদি', police:'পুলিশ', doctor:'হাতুড়ে ডাক্তার',
  grandchild:'নাতি-নাতনি', kidnapper:'ছেলেধরা', feriwala:'ফেরিওয়ালা', pithachor:'পিঠাচোর'
};
const ROLE_ICON = { nani:'nani', police:'police', doctor:'doctor', grandchild:'child', kidnapper:'kidnap', feriwala:'feriwala', pithachor:'pithachor' };
const roleHTML = r => r ? `${icon(ROLE_ICON[r])} ${ROLE_LABEL[r]}` : '-';

const VERDICT_CLASS = { good:'good', bad:'bad', neutral:'neutral' };
const verdictHTML = v => {
  if(!v || !v.t) return '—';
  return `<span class="vd ${VERDICT_CLASS[v.tone]||'neutral'}">${icon(v.ic)} ${v.t}</span>`;
};

// গেম ও ডেভেলপারের তথ্য: এখানে বদলালেই "গেম সম্পর্কে" স্ক্রিনে বদলাবে
const ABOUT = {
  gameName: 'শীতের পিঠা',
  description: '<strong>শীতের পিঠা</strong> একটি ইনডোর গেম। পরিবার ও সবাই একসাথে সময় কাটানোর জন্য তৈরি, যেখানে গোয়েন্দা গল্প, দলগত বুদ্ধি আর একটু হাসি-মজা একসাথে মেশে।',
  tagline: 'দাদির পিঠায় গোয়েন্দাগিরি',
  version: 'v1.0',
  developer: 'ডেভেলপারের নাম',
  url: 'https://shiter-pitha.vercel.app/',
  urlText: 'shiter-pitha.vercel.app',
  appUrl: 'https://drive.google.com/drive/folders/1NAFaYthvBWDKcgr3eHUkq3-VzRBppgYG', // সব গেমের ফোল্ডার; না দিলে বাটন লুকাবে
  devName: 'আলফাত রিহান',
  devEdu: 'বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (সিএসই), <span class="nowrap">নর্থ সাউথ বিশ্ববিদ্যালয়</span>',
  devPhoto: 'media/developer.png',
  github: 'https://github.com/alfatrihan',
  facebook: 'https://www.facebook.com/thealfatrihan',
  instagram: 'https://www.instagram.com/alfatrihan',
};

const MENU = [
  {key:'play',   label:'নতুন খেলা',        ic:'play'},
  {key:'resume', label:'আগের খেলা',       ic:'trophy'},
  {key:'help',   label:'খেলার নিয়ম',   ic:'help'}
];

function freshState(){ return { screen:'welcome', total:4, kCount:0, ferCount:0, kManual:false, hasDoctor:false, hasPithaChor:false, pcCount:2, pcManual:false, pcPicks:[], pcVictim:null, invMin:1, discMin:1, players:[], retired:[], round:1 }; }
let state = freshState();
let menuIdx = 0;
const app = document.getElementById('app');

function panel(html, extra=''){ return `<section class="panel ${extra}">${html}</section>`; }

const ROUND_SCREENS = ['shuffle','roundRoles','investigation','discussion','doctorTreat','character','pithaChor','pithaSelect','policeLedger','distribution','results'];
// Setup screens before round 1: the menu only offers a direct exit here (nothing is saved).
const SETUP_SCREENS = ['setupCount','setupRoles','setupNames','setupReady'];
function updateRoundTag(){
  const on = ROUND_SCREENS.includes(state.screen);
  document.body.classList.toggle('has-round-tag', on);
  document.body.style.setProperty('--round-label', `"রাউন্ড ${bn(state.round)}"`);
}

let menuOpen = false;
let _lastScreen=null;
function applySameScreen(){const a=document.getElementById('app');if(!a)return;const same=state.screen===_lastScreen;_lastScreen=state.screen;a.classList.toggle('same-screen',same);}
function render(){
  applySameScreen();
  menuOpen = false;
  stopInvestigation();
  if(state.screen !== 'help') stopRuleAudio();   // leaving the rules screen by any route stops its narration
  stopShuffle();
  const map = {
    welcome:renderWelcome, help:renderHelp, settings:renderSettings, noSave:renderSaves, saves:renderSaves,
    saveName:renderSaveName, exitConfirm:renderExitConfirm,
    setupCount:renderSetupCount, setupRoles:renderSetupRoles, setupNames:renderSetupNames, setupReady:renderSetupReady,
    doctorTreat:renderDoctorTreat, character:renderCharacter, pithaChor:renderPithaChor, pithaSelect:renderPithaSelect, policeLedger:renderPoliceLedger,
    shuffle:renderShuffle, roundRoles:renderRoundRoles, investigation:renderInvestigation, discussion:renderDiscussion, distribution:renderDistribution, results:renderResults, scoreboard:renderScoreboard, transfer:renderTransfer
  };
  removeBackFab();
  if(state.screen !== 'welcome') unmountAboutButton();
  updateRoundTag();
  (map[state.screen]||renderWelcome)();
  saveGame();
  wireGameMenu();
  syncHomeButton();
}

/* ---------- Saves: manual, named or time-named, from the বের হও menu ---------- */
// Manual saves (বের হও > সেভ করে বের হও) plus automatic saves of the running game (see autoSave()).
const SAVES_KEY = 'shiterPithaSaves';
const SAVE_LIMIT = 30;
const OVERLAYS = ['exitConfirm','saveName'];
const BN_MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
function saveGame(){ autoSave(); }
function autoName(d){
  const hh = String(d.getHours()).padStart(2,'0'), mm = String(d.getMinutes()).padStart(2,'0');
  return `${bn(d.getDate())} ${BN_MONTHS[d.getMonth()]} ${bn(d.getFullYear())}, ${bn(hh)}:${bn(mm)}`;
}
function readSaves(){
  try{ const list = JSON.parse(localStorage.getItem(SAVES_KEY)||'[]'); return Array.isArray(list) ? list : []; }
  catch(e){ return []; }
}
function writeSaves(list){
  try{ localStorage.setItem(SAVES_KEY, JSON.stringify(list.slice(0,SAVE_LIMIT))); return true; }
  catch(e){ return false; } // storage blocked: the game still works, saving just does nothing
}
function saveNow(name){
  const now = new Date();
  const snap = {};
  ['total','kCount','ferCount','hasPithaChor','pcCount','pcPicks','pcVictim','hasDoctor','players','retired','round','introRound','invMin','discMin','doneSnap'].forEach(k=>{ snap[k] = state[k]; });
  snap.screen = state.returnTo || 'roundRoles';
  const entry = { id: Date.now(), name: (name||'').trim() || autoName(now), savedAt: now.getTime(), round: state.round, state: snap };
  writeSaves([entry, ...readSaves()]);
}
function resumeSave(id){
  const e = readSaves().find(x=>x.id===id);
  if(!e) return;
  state = Object.assign(freshState(), e.state, { pick:null, returnTo:null, afterSave:null });
  render();
}
function openOverlay(name){
  if(!OVERLAYS.includes(state.screen)) state.returnTo = state.screen;
  state.screen = name;
  render();
}
function resumeCurrent(){ state.screen = state.returnTo || 'roundRoles'; render(); }

/* ---------- Auto-save + game history ----------
   আগের খেলা has two tabs:
   - সংরক্ষিত খেলা: unfinished games. The current game is auto-saved (AUTO_KEY); manual saves are in SAVES_KEY.
   - খেলার ইতিহাস: finished games, written when "খেলা শেষ করুন" is pressed (HIST_KEY). */
const AUTO_KEY = 'shiterPithaAuto';
const HIST_KEY = 'shiterPithaHistory';
const HIST_LIMIT = 50;
const GAME_SCREENS = ['shuffle','roundRoles','investigation','discussion','doctorTreat','character','pithaChor','pithaSelect','policeLedger','distribution','results'];
let savesTab = 'saved';
let importDraft = null;   // a code the user pasted on the import tab, after it was read

function snapshotState(screen){
  const snap = { screen };
  ['total','kCount','ferCount','hasPithaChor','pcCount','pcPicks','pcVictim','hasDoctor','players','retired','round','introRound','invMin','discMin','doneSnap'].forEach(k=>{ snap[k] = state[k]; });
  return snap;
}
function autoSave(){
  // On an overlay (exit or save-name popup) keep the game screen it was opened from.
  const screen = OVERLAYS.includes(state.screen) ? state.returnTo : state.screen;
  if(!GAME_SCREENS.includes(screen)) return;   // only while a round is in progress
  try{ localStorage.setItem(AUTO_KEY, JSON.stringify({ savedAt: Date.now(), round: state.round, state: snapshotState(screen) })); }
  catch(e){}
}
function readAuto(){
  try{ const e = JSON.parse(localStorage.getItem(AUTO_KEY)||'null'); return (e && e.state) ? e : null; }
  catch(e){ return null; }
}
function readHistory(){
  try{ const list = JSON.parse(localStorage.getItem(HIST_KEY)||'[]'); return Array.isArray(list) ? list : []; }
  catch(e){ return []; }
}
function writeHistory(list){
  try{ localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0,HIST_LIMIT))); }
  catch(e){}
}
// Everyone who played this game: active players, plus those who left (their score stays frozen).
// Names are compared ignoring extra spaces and letter case.
const pcNorm = n => String(n||'').trim().replace(/\s+/g,' ').toLowerCase();
// Look up a player by their id. Ids are not array positions: players who left mid-game are removed from the array.
const playerById = id => state.players.find(p=>p.id===+id);
// Ids of players whose name is already used by an earlier player in this game.
function dupIds(){
  const seen = new Set(), dup = new Set();
  state.players.forEach(p=>{
    const k = pcNorm(p.name); if(!k) return;
    if(seen.has(k)) dup.add(p.id); else seen.add(k);
  });
  return dup;
}
function boardList(){
  return [
    ...state.players.map(p=>({name:p.name, total:p.total||0, joined:!!p.joined, rounds:p.rounds||[]})),
    ...(state.retired||[]).map(r=>({name:r.name, total:r.total||0, left:true, joined:!!r.joined, rounds:r.rounds||[]}))
  ];
}

function finishGame(){
  const board = boardList().sort((a,b)=>(b.total||0)-(a.total||0));
  writeHistory([{ id: Date.now(), finishedAt: Date.now(), rounds: state.round, board }, ...readHistory()]);
  try{ localStorage.removeItem(AUTO_KEY); }catch(e){}
}

function saveRow(id, title, lines, canOpen, canDelete){
  return `
    <div class="save-row">
      <div class="save-info"><b>${esc(title)}</b>${lines.map(l=>`<span class="muted">${l}</span>`).join('')}</div>
      <div class="save-actions">
        ${canOpen ? `<button type="button" class="btn save-open" data-id="${id}">${icon('play')} খুলুন</button>` : ''}
        ${canDelete ? `<button type="button" class="save-del" data-del="${id}" aria-label="মুছুন">${icon('trash')}</button>` : ''}
      </div>
    </div>`;
}

function renderSaves(){
  const auto = readAuto();
  const saved = readSaves();
  const hist = readHistory();
  const tabs = `<div class="save-tabs" role="tablist">
      <button type="button" role="tab" title="সংরক্ষিত খেলা" aria-label="সংরক্ষিত খেলা" class="save-tab ${savesTab==='saved'?'on':''}" data-tab="saved">${icon('save')}<span class="save-tab-lbl">সংরক্ষিত খেলা</span></button>
      <button type="button" role="tab" title="খেলার ইতিহাস" aria-label="খেলার ইতিহাস" class="save-tab ${savesTab==='history'?'on':''}" data-tab="history">${icon('trophy')}<span class="save-tab-lbl">খেলার ইতিহাস</span></button>
      <button type="button" role="tab" title="ইম্পোর্ট" aria-label="ইম্পোর্ট" class="save-tab ${savesTab==='import'?'on':''}" data-tab="import">${icon('transfer')}<span class="save-tab-lbl">ইম্পোর্ট</span></button>
    </div>`;
  let body;
  if(savesTab === 'saved'){
    const rows = [];
    if(auto) rows.push(saveRow('auto', 'চলমান খেলা', [`রাউন্ড ${bn(auto.round)}`, 'স্বয়ংক্রিয় সেভ'], true, true));
    saved.forEach(e=>rows.push(saveRow(e.id, e.name, [`রাউন্ড ${bn(e.round)}`, esc(autoName(new Date(e.savedAt)))], true, true)));
    body = rows.length ? rows.join('') : `<p style="text-align:center">কোনো অসমাপ্ত খেলা নেই।</p>`;
  } else if(savesTab === 'import'){
    body = importBodyHTML();
  } else {
    body = hist.length ? hist.map(h=>{
      const top = h.board[0];
      const lines = [`${bn(h.rounds)} রাউন্ড`, esc(autoName(new Date(h.finishedAt)))];
      return saveRow('h'+h.id, top ? `বিজয়ী: ${top.name} (${bn(top.total)})` : 'খেলা', lines, true, false);
    }).join('') : `<p style="text-align:center">এখনো কোনো খেলা শেষ হয়নি।</p>`;
  }
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="welcome">
    <button type="button" class="reset-fab" id="resetAll" aria-label="সব রিসেট" title="সব রিসেট">${icon('trash')}</button>
    <div class="setup-scroll">
      <h2>${icon('trophy')} আগের খেলা</h2>
      ${tabs}
      <div class="save-list">${body}</div>
    </div>
  </section>`;
  document.querySelectorAll('.save-tab').forEach(b=>{ b.onclick = ()=>{ savesTab = b.dataset.tab; renderSaves(); }; });
  document.querySelectorAll('.save-open').forEach(b=>{
    b.onclick = ()=>{
      const id = b.dataset.id;
      if(id === 'auto') resumeAuto();
      else if(id.startsWith('h')) renderHistoryBoard(+id.slice(1));
      else resumeSave(+id);
    };
  });
  document.querySelectorAll('.save-del').forEach(b=>{
    b.onclick = ()=>{
      const id = b.dataset.del;
      if(id === 'auto'){ try{ localStorage.removeItem(AUTO_KEY); }catch(e){} }
      else if(id.startsWith('h')){ writeHistory(readHistory().filter(x=>'h'+x.id !== id)); }
      else { writeSaves(readSaves().filter(x=>x.id !== +id)); }
      renderSaves();
    };
  });
  if(savesTab === 'import') wireImport();
  const ra = document.getElementById('resetAll');
  if(ra) ra.onclick = openResetPopup;
  wireBack();
}
function resumeAuto(){
  const e = readAuto();
  if(!e) return;
  state = Object.assign(freshState(), e.state, { pick:null, returnTo:null, afterSave:null });
  render();
}

/* ---------- Save name and exit choices ---------- */
function renderSaveName(){
  app.innerHTML = roundCard(`
    <h2>${icon('save')} খেলা সেভ করুন</h2>
    <label for="saveNameInput">নাম লিখুন (ঐচ্ছিক)</label>
    <input type="text" id="saveNameInput" maxlength="40" placeholder="${esc(autoName(new Date()))}">
    <p class="muted">নাম না লিখলে সময় অনুযায়ী সেভ হবে।</p>
  `, `
    <button class="btn" id="doSave">${icon('save')} সেভ করুন</button>
  `, 'exitConfirm');
  document.getElementById('doSave').onclick = ()=>{
    saveNow(document.getElementById('saveNameInput').value);
    const dest = state.afterSave || 'welcome';
    state = freshState();
    state.screen = dest;
    render();
  };
  wireBack();
}

function renderExitConfirm(){
  app.innerHTML = roundCard(`
    <h2>${icon('exit')} বের হতে চান?</h2>
    <p class="muted" style="text-align:center">চলমান খেলা এমনিতেই সেভ থাকে। নাম দিয়ে আলাদা করে রাখতে বাঁ দিকের বাটনে চাপুন।</p>
  `, `
    <div class="exit-actions">
      <button class="btn" id="xSave">সেভ করে বের হবো</button>
      <button class="btn ghost" id="xNo">বের হয়ে যাবো</button>
    </div>
  `, state.returnTo);
  document.getElementById('xSave').onclick = ()=>{ state.afterSave='welcome'; state.screen='saveName'; render(); };
  document.getElementById('xNo').onclick = ()=>{ state = freshState(); render(); };
  wireBack();
}

/* ---------- Reset all saved data (from আগের খেলা) ---------- */
// Small popup over the current screen (not a full page). Confirm deletes everything.
function closeResetPopup(){ document.getElementById('resetPop')?.remove(); }
function openResetPopup(){
  closeResetPopup();
  const bd = document.createElement('div');
  bd.className = 'rp-backdrop';
  bd.id = 'resetPop';
  bd.innerHTML = `<section class="panel rp-card" role="dialog" aria-modal="true" aria-labelledby="rpTitle">
    <h2 id="rpTitle">${icon('trash')} সব রিসেট করবেন?</h2>
    <p class="muted">সব সেভ করা খেলা, চলমান খেলা আর খেলার ইতিহাস (স্কোর বোর্ড) মুছে যাবে। এটি আর ফেরানো যাবে না।</p>
    <div class="rp-actions">
      <button type="button" class="btn ghost" id="rpCancel">বাতিল</button>
      <button type="button" class="btn" id="rpOk">কনফার্ম</button>
    </div>
  </section>`;
  document.body.appendChild(bd);
  bd.onclick = e=>{ if(e.target === bd) closeResetPopup(); };
  document.getElementById('rpCancel').onclick = closeResetPopup;
  document.getElementById('rpOk').onclick = ()=>{ closeResetPopup(); resetAllData(); };
  document.getElementById('rpOk').focus();
}
document.addEventListener('keydown', e=>{ if(e.key === 'Escape') closeResetPopup(); });
function resetAllData(){
  [SAVES_KEY, AUTO_KEY, HIST_KEY].forEach(k=>{ try{ localStorage.removeItem(k); }catch(e){} });
  savesTab = 'saved';
  state = freshState();
  state.screen = 'saves';
  render();
}

/* ---------- Game menu (three dots, top-right, inside the card) ---------- */
function wireGameMenu(){
  document.querySelectorAll('.game-menu-btn, .game-menu').forEach(e=>e.remove());
  const inSetup = SETUP_SCREENS.includes(state.screen);
  if(!inSetup && !ROUND_SCREENS.includes(state.screen)) return;
  const sec = app.querySelector('section');
  if(!sec) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'game-menu-btn';
  b.setAttribute('aria-label', 'মেনু');
  b.innerHTML = icon('dots');
  b.onclick = ()=>{ menuOpen = !menuOpen; wireGameMenu(); };
  sec.appendChild(b);
  if(menuOpen){
    const m = document.createElement('div');
    m.className = 'game-menu';
    const exitItem = `<button type="button" class="game-menu-item gm-exit" data-k="exit"><span class="gm-ico">${icon('exit')}</span><span class="gm-lbl">বের হবো</span></button>`;
    m.innerHTML = inSetup ? exitItem : `
      <button type="button" class="game-menu-item" data-k="rdetail"><span class="gm-ico">${icon('safe')}</span><span class="gm-lbl">রাউন্ডের বিবরণ</span></button>
      <div class="game-menu-sep" role="separator"></div>
      <button type="button" class="game-menu-item" data-k="transfer"><span class="gm-ico">${icon('transfer')}</span><span class="gm-lbl">ফোনে ট্রান্সফার</span></button>
      <div class="game-menu-sep" role="separator"></div>
      <button type="button" class="game-menu-item gm-exit" data-k="exit"><span class="gm-ico">${icon('exit')}</span><span class="gm-lbl">বের হবো</span></button>`;
    m.querySelectorAll('button').forEach(x=>{
      x.onclick = ()=>{
        closeGameMenu();   // remove the menu from the screen, not just mark it closed
        if(x.dataset.k === 'rdetail'){ openLiveInfo(); }
        else if(x.dataset.k === 'transfer'){ state.returnTo = state.screen; state.screen = 'transfer'; render(); }
        else if(x.dataset.k === 'exit'){
          if(inSetup){ state = freshState(); render(); }     // setup: leave directly, nothing saved
          else { autoSave(); openOverlay('exitConfirm'); }
        }
        else wireGameMenu();
      };
    });
    sec.appendChild(m);
  }
}

/* ৩-ডট মেনু: বাইরে যেকোনো জায়গায় চাপ দিলে (বা Esc) বন্ধ হবে।
   ওই চাপটা শুধু মেনু বন্ধ করে, নিচের কোনো বাটন চালু করে না। */
let eatMenuClick = false;
const closeGameMenu = ()=>{ menuOpen = false; wireGameMenu(); };
document.addEventListener('pointerdown', e=>{
  eatMenuClick = false;
  if(!menuOpen || e.target.closest('.game-menu, .game-menu-btn')) return;
  closeGameMenu();
  eatMenuClick = true;
}, true);
document.addEventListener('pointercancel', ()=>{ eatMenuClick = false; }, true);
document.addEventListener('click', e=>{
  if(!eatMenuClick) return;
  eatMenuClick = false;
  e.preventDefault(); e.stopPropagation();
}, true);
document.addEventListener('keydown', e=>{ if(e.key === 'Escape' && menuOpen) closeGameMenu(); });

/* ---------- Menu ---------- */
// Welcome reveal: hidden while the camera orbit runs, then title and menu appear in order.
let welcomeRevealed = false;
function revealWelcome(){
  if(welcomeRevealed) return;   // already shown (tap skip), so never replay the animation
  welcomeRevealed = true;
  const w = document.querySelector('.welcome-intro');
  if(w){ w.classList.remove('await-camera'); w.classList.add('revealed'); }
  document.body.classList.add('welcome-revealed');
}
document.addEventListener('camera-intro-done', revealWelcome);
// Any tap or click while the 3D intro is running: stop the camera and show the home menu at once.
function skipWelcomeIntro(){
  if(welcomeRevealed) return;
  const w = document.querySelector('.welcome-intro');
  if(!w) return;
  if(window.skipCameraIntro) window.skipCameraIntro();
  welcomeRevealed = true;
  w.classList.remove('await-camera');
  w.classList.add('settled');
  document.body.classList.add('welcome-revealed');
}
document.addEventListener('pointerdown', skipWelcomeIntro, true);

function renderWelcome(){
  const waiting = !welcomeRevealed;
  app.innerHTML = `
    <div class="welcome welcome-intro ${waiting?'await-camera':'settled'}" style="width:100%;max-width:440px">
      <div class="logo intro-title">
        <span class="l1">শীতের</span>
        <span class="l2">পিঠা ${icon('pitha')}</span>
        <span class="sub">দাদির পিঠায় গোয়েন্দাগিরি</span>
      </div>
      ${panel(`
        <nav class="menu">
          ${MENU.map((m,i)=>`<button class="menu-btn ${i===menuIdx?'sel':''}" data-i="${i}">${icon(m.ic)} ${m.label}</button>`).join('')}
        </nav>
      `, 'menu-panel intro-options')}

    </div>`;
  mountAboutButton();
  document.querySelectorAll('.menu-btn').forEach(btn=>{
    btn.onmouseenter = ()=>{ menuIdx = +btn.dataset.i; refreshMenuSel(); };
    btn.onclick = ()=> activateMenu(+btn.dataset.i);
  });
  if(waiting) setTimeout(revealWelcome, 8000); // safety net if the 3D scene never starts
}

function refreshMenuSel(){
  document.querySelectorAll('.menu-btn').forEach((b,i)=>b.classList.toggle('sel', i===menuIdx));
}

function activateMenu(i){
  const key = MENU[i].key;
  if(key==='play'){ state = freshState(); state.screen='setupCount'; }
  else if(key==='help') state.screen='help';
  else if(key==='resume'){ state.screen='saves'; }
  render();
}

document.addEventListener('keydown', e=>{
  if(state.screen!=='welcome' || document.getElementById('aboutOverlay')) return;
  if(e.key==='ArrowDown'){ menuIdx=(menuIdx+1)%MENU.length; refreshMenuSel(); e.preventDefault(); }
  else if(e.key==='ArrowUp'){ menuIdx=(menuIdx-1+MENU.length)%MENU.length; refreshMenuSel(); e.preventDefault(); }
  else if(e.key==='Enter'){ activateMenu(menuIdx); }
});

/* ---------- About: fixed bottom button opens a popup ---------- */
function mountAboutButton(){
  if(document.getElementById('aboutFab')) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.id = 'aboutFab';
  b.className = welcomeRevealed ? 'about-fab settled' : 'about-fab';
  b.innerHTML = `${icon('info')} গেমের তথ্য`;
  b.onclick = openAbout;
  document.body.appendChild(b);
}
function unmountAboutButton(){ document.getElementById('aboutFab')?.remove(); }

function openAbout(){
  if(document.getElementById('aboutOverlay')) return;
  const ov = document.createElement('div');
  ov.id = 'aboutOverlay';
  ov.className = 'about-overlay';
  const links = [];
  if(ABOUT.appUrl) links.push(['appIc','অ্যাপ্লিকেশন',ABOUT.appUrl]);
  links.push(['globe','ওয়েবসাইট',ABOUT.url]);
  const socials = [
    ['github','গিটহাব',ABOUT.github],
    ['facebook','ফেসবুক',ABOUT.facebook],
    ['instagram','ইনস্টাগ্রাম',ABOUT.instagram],
  ].filter(x=>x[2]);
  const linkHtml = links.map(([ic,label,href])=>
    `<a class="about-link" href="${href}" target="_blank" rel="noopener">${icon(ic)}<span>${label}</span></a>`).join('');
  const socialHtml = socials.map(([ic,label,href])=>
    `<a class="about-social" href="${href}" target="_blank" rel="noopener" title="${label}" aria-label="${label}">${icon(ic)}</a>`).join('');
  const initials = ABOUT.devName.split(' ').map(w=>w[0]).join('').slice(0,2);
  ov.innerHTML = `
    <section class="about-card" role="dialog" aria-modal="true" aria-labelledby="aboutTitle">
      <button type="button" class="about-close" aria-label="বন্ধ করুন">${icon('close')}</button>

      <header class="about-hero">
        <img class="about-logo" src="media/logo.png" alt="">
        <h2 id="aboutTitle">${ABOUT.gameName}</h2>
        <p class="about-tag">${ABOUT.tagline}</p>
        <span class="about-ver">${ABOUT.version}</span>
      </header>

      <p class="about-desc">${ABOUT.description}</p>

      <div class="about-links">${linkHtml}</div>

      <div class="about-divider"><span>ডেভেলপার তথ্য</span></div>

      <div class="dev">
        <div class="dev-avatar">${initials}<img src="${ABOUT.devPhoto}" alt="" onerror="this.remove()"></div>
        <p class="dev-name">${ABOUT.devName}</p>
        <p class="dev-edu">${ABOUT.devEdu}</p>
        ${socialHtml ? `<div class="dev-socials">${socialHtml}</div>` : ''}
      </div>
    </section>`;
  document.body.appendChild(ov);
  const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if(e.key === 'Escape') close(); };
  ov.addEventListener('click', e => { if(e.target === ov) close(); });
  ov.querySelector('.about-close').onclick = close;
  document.addEventListener('keydown', onKey);
  ov.querySelector('.about-close').focus();
}

/* ---------- Static screens ---------- */
function renderHelp(){
  const sec = (ic, title, body) => `
    <div class="help-sec">
      <h3 class="help-h">${icon(ic)} ${title}</h3>
      ${body}
    </div>`;
  const li = items => `<ul class="rules">${items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
  const pts = (title, items) => `<p class="pts-title">${title}</p>${li(items)}`;
  const ptBlock = (title, rows) => `<div class="pt-block"><p class="pts-title">${title}</p>${rows.map(([l,v,c])=>`<div class="pt-row"><span>${l}</span><b class="${c}">${v}</b></div>`).join('')}</div>`;
  app.innerHTML = panel(`
    <h2>${icon('help')} খেলার নিয়ম</h2>
    <div class="help-body">

      ${sec('book','গেমের গল্প',`
        <p class="muted">পৌষের কুয়াশায় ঢাকা এক গ্রামে দাদি তাঁর নাতি-নাতনিদের জন্য আয়োজন করেছেন শীতের বাহারি পিঠা। কিন্তু হঠাৎই গ্রামে ছড়িয়ে পড়েছে এক ভয়ংকর খবর, অচেনা কিছু লোক ছোট শিশুদের ভুলিয়ে-ভালিয়ে নিয়ে যাচ্ছে। এমন পরিস্থিতিতে দাদির বাড়িতেও এসেছে অনেক নতুন মুখ। কিন্তু এদের মধ্যে কে আসল নাতি-নাতনি, আর কে ছদ্মবেশী ছেলেধরা?</p>
        <p class="muted">দাদি সিদ্ধান্ত নেবেন, কাকে দেবেন পিঠা আর কাকে দেবেন বিষ। পুলিশ সবাইকে পর্যবেক্ষণ করে দাদিকে বিভিন্ন তথ্য জানাবে। কিন্তু পুলিশের দেওয়া তথ্যই যে সব সময় সঠিক হবে, তার নিশ্চয়তা কোথায়? এমনও তো হতে পারে, ছেলেধরাদের কাছ থেকে ঘুষ খেয়ে পুলিশই ভুল তথ্য দিচ্ছে!</p>
        <p class="muted">তাই দাদি পুলিশের তথ্য পুরোপুরি বিশ্বাস না করে, বিভিন্ন কৌশলে পুলিশের কাছ থেকেই আসল সত্য বের করার চেষ্টা করবেন। সবকিছু যাচাই-বাছাই করে তিনি তাঁর আসল নাতি-নাতনিদের দেবেন পিঠা, আর ছদ্মবেশী ছেলেধরাদের দেবেন বিষ।</p>
        <p class="muted">কিন্তু গল্প এখানেই শেষ নয়! বিষ দেওয়ার কিছুক্ষণ পরই বাড়িতে হাজির হবেন এক হাতুড়ে ডাক্তার। বিষ পাওয়া ব্যক্তিদের মধ্যে কাউকে আসল নাতি-নাতনি মনে হলে তিনি তাকে ওষুধ দিয়ে বাঁচানোর সুযোগ পাবেন। সত্যিই কোনো নাতি-নাতনিকে বাঁচাতে পারলে মিলবে পুরস্কার, কিন্তু ভুল করে কোনো ছেলেধরাকে বাঁচিয়ে ফেললে অপেক্ষা করছে শাস্তি!</p>
        <p class="muted">তবে সবচেয়ে বড় প্রশ্ন হলো, ছেলেধরারা কি পারবে আসল নাতি-নাতনিদের ভিড়ে নিজেদের এমনভাবে লুকিয়ে রাখতে, যাতে দাদি, পুলিশ কিংবা হাতুড়ে ডাক্তারও তাদের চিনতে না পারে? আর দাদিই বা পারবেন তো সব ষড়যন্ত্রের আড়ালে লুকিয়ে থাকা সত্যটা খুঁজে বের করতে?</p>
        <p class="muted">বিশ্বাস, সন্দেহ, বুদ্ধি আর প্রতারণার এই খেলায় শেষ পর্যন্ত কে জিতবে?</p>
      `)}

      ${sec('target','উদ্দেশ্য ও চরিত্র',li([
        '<b>দাদি (১ জন):</b> বিচারক। পিঠা বা বিষ বণ্টন করেন। লক্ষ্য: ছেলেধরাদের বিষ দেওয়া, নাতি-নাতনিদের পিঠা দেওয়া।',
        '<b>পুলিশ (১ জন):</b> সেটআপে ঠিক করা সময় ধরে তদন্ত করে দাদিকে গোপনে তথ্য দেন। ঘুষ নিলে ভুল তথ্য দিতে পারেন।',
        '<b>হাতুড়ে ডাক্তার (ঐচ্ছিক, ১ জন):</b> বিষ পাওয়া একজনকে ওষুধ দিতে পারেন, অথবা কাউকেই না।',
        '<b>নাতি-নাতনি:</b> আসল ও নির্দোষ। পিঠা পেলে নিরাপদ, বিষ পেলে ওই রাউন্ডে কোনো পয়েন্ট পান না।',
        '<b>ছেলেধরা:</b> নাতি-নাতনির ছদ্মবেশে লুকিয়ে থাকে। পিঠা পেয়ে পালাতে পারলে জেতে, বিষ পেলে ধরা পড়ে।',
      ]))}

      ${sec('list','গেম সেটআপ',li([
        'সর্বনিম্ন ৪ জন খেলোয়াড়। ডাক্তার রাখলে ৫ জন।',
        'দাদি ১ জন, পুলিশ ১ জন, ছেলেধরার সংখ্যা ঠিক করুন। বাকিরা নাতি-নাতনি।',
        'তদন্তের সময় ঠিক করুন (মিনিট, ডিফল্ট ১ মিনিট)।',
        'সবার নাম দিয়ে সেটআপ শেষ করুন।',
      ]))}

      ${sec('shuffle','প্রতি রাউন্ড',li([
        '<b>১. গোপন পরিচয়:</b> কাগজের টস তুলুন, কাউকে নিজের চরিত্র বলবেন না।',
        '<b>২. চরিত্র নির্বাচন:</b> দাদি, পুলিশ ও (থাকলে) ডাক্তার বেছে নিন।',
        '<b>৩. তদন্ত:</b> সেটআপে ঠিক করা মিনিট ধরে পুলিশ তদন্ত করেন। সময় শেষ হলে ঘণ্টা বাজে, তখন পুলিশ গোপনে তথ্য দেন। দাদি তা যাচাই করেন।',
        '<b>৪. ঘুষ:</b> দাদি, ছেলেধরা বা পিঠাচোর পুলিশকে ঘুষ দিতে পারে।',
        '<b>৫. পিঠা ও বিষ:</b> পিঠার সংখ্যা নাতি-নাতনির সমান, বিষের সংখ্যা ছেলেধরার সমান।',
        '<b>৬. ডাক্তার:</b> বিষ পাওয়া একজনকে ওষুধ দিতে পারেন, অথবা কাউকেই না।',
        '<b>৭. ফলাফল:</b> আসল পরিচয় প্রকাশ হলে পয়েন্ট হিসাব হয়। তারপর "পরবর্তী রাউন্ড"।',
      ]))}

            ${sec('trophy','পয়েন্ট ব্যবস্থা',`
        ${ptBlock('নাতি-নাতনি', [
          ['দাদির পিঠা পেলে','+২০০','pos'],
          ['দাদির বিষ পেলে','০','zero'],
          ['পুলিশের কাছে কার্ড ধরা পড়লে','+৫০','pos'],
          ['বিষ পাওয়ার পর ডাক্তারের ওষুধ পেলে','+১০০','pos'],
          ['পিঠাচোর পিঠা চুরি করলে (ভিকটিম হলে)','−২০০','neg'],
          ['ফেরিওয়ালা থেকে কিনলে','আসল দাম − দেওয়া দাম','zero'],
        ])}
        ${ptBlock('ছেলেধরা', [
          ['পিঠা পেয়ে ধরা না পড়ে পালালে','+৩০০','pos'],
          ['বিষ পেলে বা ধরা পড়লে','−১০০','neg'],
          ['বিষ পেয়ে ডাক্তারের ওষুধ পেলে','+১০০','pos'],
          ['পুলিশকে ঘুষ দিলে','ঘুষের পরিমাণ বাদ','neg'],
          ['ফেরিওয়ালা থেকে কিনলে','আসল দাম − দেওয়া দাম','zero'],
        ])}
        ${ptBlock('পিঠাচোর', [
          ['বিষ পেয়ে ধরা পড়লে','−১০০','neg'],
          ['পিঠা পেয়ে ধরা না পড়লে (চুরি ছাড়া)','+২০০','pos'],
          ['পিঠা পেয়ে নাতি-নাতনির পিঠা চুরি করলে','+২০০','pos'],
          ['পুলিশকে ঘুষ দিলে','ঘুষের পরিমাণ বাদ','neg'],
          ['চুরির সময় ছেলেধরা বেছে নিলে (চুরি ব্যর্থ)','০ অতিরিক্ত','zero'],
          ['ফেরিওয়ালা থেকে কিনলে','আসল দাম − দেওয়া দাম','zero'],
        ])}
        ${ptBlock('দাদি', [
          ['প্রতি রাউন্ডে দায়িত্বের জন্য','+৪০০','pos'],
          ['সঠিক ছেলেধরাকে বিষ (প্রতিটি)','+১০০','pos'],
          ['ভুলে নাতি-নাতনিকে বিষ (প্রতিটি)','−৫০','neg'],
          ['পুলিশকে ঘুষ দিলে','ঘুষের পরিমাণ বাদ','neg'],
        ])}
        ${ptBlock('পুলিশ', [
          ['প্রতি রাউন্ডে দায়িত্বের জন্য','+২০০','pos'],
          ['দাদির মার্কিং অনুযায়ী ছেলেধরা ধরতে পারলে (প্রতিটি)','+৫০','pos'],
          ['দাদির মার্কিং অনুযায়ী ছেলেধরা ধরতে না পারলে','−৫০','neg'],
          ['নাতি-নাতনির কাছে কার্ড দেখে ফেললে','−৫০','neg'],
          ['ঘুষ নিলে','ঘুষের পরিমাণ যোগ','pos'],
        ])}
        ${ptBlock('হাতুড়ে ডাক্তার', [
          ['প্রতি রাউন্ডে দায়িত্বের জন্য','+১০০','pos'],
          ['নাতি-নাতনিকে ওষুধ দিলে','+১০০','pos'],
          ['ছেলেধরাকে ওষুধ দিলে','−৫০','neg'],
          ['কাউকে ওষুধ না দিলে','০','zero'],
        ])}
        ${ptBlock('ফেরিওয়ালা', [
          ['পণ্যের বিক্রির দাম অনুযায়ী','+দাম','pos'],
          ['ক্রেতা কম দামে কিনলে (ক্রেতার জন্য)','লাভ','pos'],
          ['ক্রেতা বেশি দামে কিনলে (ক্রেতার জন্য)','অতিরিক্ত টাকা বাদ','neg'],
        ])}
      `)}

${sec('siren','মনে রাখুন',li([
        'নিজের আসল পরিচয় গোপন রাখুন। প্রকাশের নির্ধারিত ধাপের আগে কেউ পরিচয় বলবেন না।',
        'পুলিশের তথ্য ভুল হতে পারে, তাই দাদি নিজেও যাচাই করবেন।',
        'সব রাউন্ডের পয়েন্ট জমা হয়ে মোট স্কোর হয়। সর্বোচ্চ মোট স্কোর যাঁর, তিনি বিজয়ী।',
      ]))}

    </div>
    <div class="help-foot">
      <button class="btn help-back" id="back">${icon('home')} মেনুতে ফিরুন</button>
      <button type="button" class="help-sound" data-k="story" aria-pressed="false" aria-label="পুরো গেম অডিও চালু করুন" title="পুরো গেম">${icon('speakerOff')}</button>
    </div>
  `, 'help-panel');
  document.getElementById('back').onclick=()=>{ stopRuleAudio(); state.screen='welcome'; render(); };
  wireRuleSound();
}

/* Rules-screen audio.
   One speaker button in the rules footer plays media/rules-audio.mp3 directly (no popup).
   Tap: play. Tap while playing: pause. Tap again: resume. When the track ends, it switches itself off. */
const RULE_TRACKS = {
  story: 'media/rules-audio.mp3?v=3'         // পুরো গেম (the only rules audio)
};
const RULE_LABELS = { story: 'পুরো গেম' };
let ruleAudio = null;
let ruleKey = null;       // which track is loaded: 'story' | 'rules' | null (idle)
let ruleToken = 0;        // changes on every start/stop, so old callbacks are ignored

function setRuleSound(){
  document.querySelectorAll('.help-sound[data-k]').forEach(b=>{
    const k = b.dataset.k;
    const loaded = ruleKey === k;
    const playing = loaded && ruleAudio && !ruleAudio.paused;
    const paused = loaded && !playing;
    b.classList.toggle('on', !!playing);
    b.innerHTML = icon(playing ? 'speakerOn' : 'speakerOff');
    b.setAttribute('aria-pressed', playing ? 'true' : 'false');
    const verb = playing ? 'বিরতি দিন' : (paused ? 'আবার চালু করুন' : 'চালু করুন');
    b.setAttribute('aria-label', RULE_LABELS[k] + ' অডিও ' + verb);
    b.title = RULE_LABELS[k] + ' অডিও ' + verb;
  });
}
function stopRuleAudio(){
  ruleToken++;
  if(ruleAudio){ ruleAudio.pause(); ruleAudio.currentTime = 0; }
  ruleKey = null;
  setRuleSound();
}
function startRule(key){
  stopRuleAudio();                       // a second track never starts on top of the first
  if(!ruleAudio){
    try{ ruleAudio = new Audio(); ruleAudio.preload = 'auto'; }catch(e){ ruleAudio = null; return; }
  }
  const tok = ruleToken;
  const finish = ()=>{ if(tok === ruleToken){ ruleKey = null; setRuleSound(); } };
  ruleKey = key;
  ruleAudio.onended = finish;
  ruleAudio.onerror = finish;
  ruleAudio.src = RULE_TRACKS[key];
  ruleAudio.currentTime = 0;
  setRuleSound();
  ruleAudio.play()
    .then(()=>{ if(tok === ruleToken) setRuleSound(); })
    .catch(finish);
}
function onRuleButton(key){
  if(ruleKey === key && ruleAudio){
    if(ruleAudio.paused){
      const tok = ruleToken;
      ruleAudio.play()
        .then(()=>{ if(tok === ruleToken) setRuleSound(); })
        .catch(()=>{});
      setRuleSound();
    }else{
      ruleAudio.pause();
      setRuleSound();
    }
    return;
  }
  startRule(key);                         // idle, or the other track: start this one
}

function wireRuleSound(){
  document.querySelectorAll('.help-sound[data-k]').forEach(b=>{
    b.onclick = ()=> onRuleButton(b.dataset.k);
  });
  setRuleSound();
}

function renderSettings(){
  const animOn = !document.body.classList.contains('no-anim');
  app.innerHTML = panel(`
    <h2>${icon('settings')} সেটিংস</h2>
    <label class="toggle">
      <span>দৃশ্যের অ্যানিমেশন চালু রাখুন</span>
      <input type="checkbox" id="anim" ${animOn?'checked':''}>
    </label>
    <button class="btn" id="back">${icon('home')} মেনুতে ফিরুন</button>
  `);
  document.getElementById('anim').onchange = e=>{
    document.body.classList.toggle('no-anim', !e.target.checked);
  };
  document.getElementById('back').onclick=()=>{ state.screen='welcome'; render(); };
}

/* ---------- Game setup ---------- */
// Setup flow: count -> roles -> names -> ready -> round 1.
// Dadi and Police are always 1 each. Doctor is optional. Kidnappers are chosen; grandchildren are automatic.
const MIN_PLAYERS = 4;
const FIXED_ROLES = 2;                       // দাদি + পুলিশ, সবসময় ১ জন করে
const doctorCount = () => state.hasDoctor ? 1 : 0;
const canHaveDoctor = () => state.total >= MIN_PLAYERS + 1;
// ফেরিওয়ালা: 0 or more. At least 1 grandchild and 1 kidnapper always stay among the rest.
const feriCount = () => state.ferCount || 0;
// পিঠাচোর: an optional single hidden role. It needs at least 5 players, like the doctor's option.
const pithaCount = () => state.hasPithaChor ? 1 : 0;
const canHavePithaChor = () => state.total >= MIN_PLAYERS + 1;
// পিঠাচোর picks at most grandchildren - 1 people: she never names herself.
const pcMaxPicks = () => Math.max(1, grandchildCount() - 1);
const feriwalaMax = () => Math.max(0, state.total - FIXED_ROLES - doctorCount() - pithaCount() - state.kCount - 1); // নাতি-নাতনি অন্তত ১ জন থাকবেই
const grandchildCount = () => state.total - FIXED_ROLES - doctorCount() - pithaCount() - feriCount() - state.kCount;
const kidnapperMax = () => state.total - FIXED_ROLES - doctorCount() - pithaCount() - feriCount() - 1; // অন্তত ১ জন নাতি-নাতনি থাকবে
const DEFAULT_NAME = i => `খেলোয়াড় ${bn(i+1)}`;

// Default kidnapper share of the non-fixed players: about 3 of every 10 (for example 3 kidnappers with 7 grandchildren).
const KID_RATIO = 0.3;
// Default Pitha Chor pick count: 2 of every 5 grandchildren (5 grandchildren -> 2, 10 -> 4).
const PC_RATIO = 2 / 5;
const pcDefault = g => Math.max(1, Math.round(g * PC_RATIO));
// Keep the role numbers valid whenever the total or the doctor option changes.
// During setup the default follows the player count until the user picks a number by hand.
function clampRoles(){
  if(!canHaveDoctor()) state.hasDoctor = false;
  if(!canHavePithaChor()) state.hasPithaChor = false;
  state.ferCount = Math.min(Math.max(0, state.ferCount || 0), feriwalaMax());
  const pool = state.total - FIXED_ROLES - doctorCount() - pithaCount() - feriCount();
  const autoKid = state.screen.startsWith('setup') && !state.kManual;
  if(autoKid || !state.kCount) state.kCount = Math.max(1, Math.round(pool * KID_RATIO));
  state.kCount = Math.min(Math.max(1, state.kCount), Math.max(1, kidnapperMax()));
  // পিঠাচোর picks at least 1 and at most as many people as there are grandchildren.
  const autoPc = state.screen.startsWith('setup') && !state.pcManual;
  if(state.hasPithaChor){
    if(autoPc || !state.pcCount) state.pcCount = pcDefault(grandchildCount());
    state.pcCount = Math.min(Math.max(1, state.pcCount), pcMaxPicks());
  }
  state.invMin = Math.min(INV_MAX, Math.max(INV_MIN, state.invMin || INV_MIN));
  state.discMin = Math.min(DISC_MAX, Math.max(DISC_MIN, state.discMin || DISC_MIN));
}
const INV_MIN = 1, INV_MAX = Infinity;   // তদন্তের সময় (মিনিট), কোনো উপরের সীমা নেই
const DISC_MIN = 1, DISC_MAX = Infinity; // দাদির সিদ্ধান্তের সময় (মিনিট)

function ensurePlayers(){
  if(state.players.length !== state.total){
    state.players = Array.from({length:state.total},(_,i)=>({id:i,name:DEFAULT_NAME(i),role:null,coin:null,total:0,verdict:null,roundScore:0}));
  }
}

function stepDots(step){
  return `<div class="steps" aria-label="ধাপ">${[1,2,3].map(n=>`<span class="step ${n<=step?'on':''}">${bn(n)}</span>`).join('<span class="step-line"></span>')}</div>`;
}

// One fixed-size card for every setup step. Only the middle part scrolls, so the dashed border stays put.
/* ---------- Back button: a small round icon, fixed at the top-left corner of the screen ----------
   Each card carries data-back="<screen>". wireBack() reads it and places the button above the card. */
function removeBackFab(){ document.querySelectorAll('.back-fab').forEach(b=>b.remove()); }
// True once round 1 has started (a later round, or any saved round record). Setup must then stay closed.
function gameStarted(){
  return state.round > 1 || state.players.some(p => (p.rounds||[]).length > 0);
}
function wireBack(){
  removeBackFab();
  const sec = app.querySelector('section[data-back]');
  const to = sec && sec.dataset.back;
  if(!to) return;
  // Once the game has started, the setup screens are closed: going back there would reset the round number
  // and leave old round records in the running total. Setup changes are made only from the results screen.
  if(SETUP_SCREENS.includes(to) && gameStarted()) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'back-fab';
  b.setAttribute('aria-label', 'আগের ধাপে');
  b.innerHTML = icon('back');
  b.onclick = ()=>{ state.screen = to; render(); };
  sec.appendChild(b); // inside the card, below the dashed border, so it never touches the border
}

// Re-draw the current card but keep the scroll position, so tapping a name does not jump to the top.
function rerender(fn){
  const sc = document.querySelector('.setup-scroll');
  const y = sc ? sc.scrollTop : 0;
  fn();
  const n = document.querySelector('.setup-scroll');
  if(n) n.scrollTop = y;
  wireGameMenu();
}

// One fixed-size card for every setup step. Only the middle part scrolls, so the dashed border stays put.
function setupCard(step, body, foot, backTo){
  return `<section class="panel game-panel setup-panel" data-back="${backTo||''}">
    <div class="setup-scroll">
      ${stepDots(step)}
      <h2>খেলার সেটআপ প্রস্তুত করুন</h2>
      ${body}
    </div>
    <div class="setup-foot">${foot}</div>
  </section>`;
}

// Reads what the player typed in the count box and returns the new total.
//   "8" -> 8      "4+2" -> 6      "4+" -> 5 (one more)
//   "+" -> current + 1      "-" -> current - 1      "+3" -> current + 3
// Returns NaN when nothing readable is there yet.
const toEnKeep = s => String(s).replace(/[০-৯]/g, d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
function evalCount(raw, current){
  let s = String(raw).replace(/\s/g,'');
  if(s === '') return NaN;
  let adj = 0;
  while(/[+-]$/.test(s)){ adj += s.endsWith('+') ? 1 : -1; s = s.slice(0,-1); }
  if(s === '') return current + adj;                       // only "+" or "-" typed
  if(!/^[+-]?\d+([+-]\d+)*$/.test(s)) return NaN;
  const relative = /^[+-]/.test(s);
  const sum = s.match(/[+-]?\d+/g).reduce((x,t)=>x+parseInt(t,10), 0);
  return (relative ? current : 0) + sum + adj;
}

function renderSetupCount(){
  const start = state.total >= MIN_PLAYERS ? state.total : MIN_PLAYERS;
  app.innerHTML = setupCard(1, `
    <div class="count-pick">
      <p class="count-title">কতজন খেলা শুরু করতে চাও?</p>
      <div class="count-stepper">
        <button type="button" id="cMinus" class="count-btn" aria-label="কমান" ${start<=MIN_PLAYERS?'disabled':''}>${icon('minus')}</button>
        <input type="text" inputmode="numeric" id="totalInput" class="count-val" value="${bn(start)}" aria-label="খেলোয়াড় সংখ্যা">
        <button type="button" id="cPlus" class="count-btn" aria-label="বাড়ান">${icon('plus')}</button>
      </div>
      <div id="people" class="count-people" aria-hidden="true"></div>
      <p class="count-hint">সর্বনিম্ন ${bn(MIN_PLAYERS)} জন · সংখ্যার ওপর চেপে লিখেও বদলাতে পারবেন</p>
      <div id="err" class="error"></div>
    </div>
  `, `
    <button class="btn" id="next">${icon('play')} পরবর্তী</button>
    <button class="btn ghost" id="home">${icon('home')} মূল মেনুতে</button>
  `);

  const inp = document.getElementById('totalInput');
  const minus = document.getElementById('cMinus');
  const plus = document.getElementById('cPlus');
  const err = document.getElementById('err');
  let cur = start;
  const people = document.getElementById('people');
  // one small figure per player, up to 15; more players than that show no extra figures
  const drawPeople = n => {
    const show = Math.min(n, 15);
    people.innerHTML = Array.from({length:show}, ()=>icon('child')).join('');
  };
  drawPeople(start);

  // set the count, keep it at or above the minimum, and refresh the controls
  const setCount = v => {
    cur = Math.max(MIN_PLAYERS, v);
    state.total = cur;
    inp.value = bn(cur);
    minus.disabled = cur <= MIN_PLAYERS;
    err.textContent = '';
    drawPeople(cur);
  };

  minus.onclick = ()=> setCount(cur - 1);
  plus.onclick  = ()=> setCount(cur + 1);

  // typing: show Bengali digits as the user types (English digits are converted),
  // a '+' or '-' sign adds or takes away players: "৪+২" = 6, "+" = one more, "-" = one less
  inp.oninput = ()=>{
    const raw = toEnKeep(inp.value);
    inp.value = bn(raw);
    const v = evalCount(raw, cur);
    if(!isNaN(v)){
      err.textContent = v < MIN_PLAYERS ? `কমপক্ষে ${bn(MIN_PLAYERS)} জন খেলোয়াড় দরকার।` : '';
      if(/^\d+$/.test(raw)){
        cur = v; state.total = v;
        minus.disabled = v <= MIN_PLAYERS;
        if(v >= 1 && v <= 99) drawPeople(v);
      }
    }
  };
  // leaving the box or Enter: finish the sum (a lone trailing '+' or '-' applies once)
  inp.onblur = ()=>{
    const raw = toEnKeep(inp.value);
    const v = evalCount(raw, cur);
    setCount(isNaN(v) ? cur : v);
  };
  inp.onkeydown = e=>{ if(e.key === 'Enter') inp.blur(); };

  document.getElementById('next').onclick=()=>{
    const v = readNum('totalInput');
    const n = isNaN(v) ? cur : v;
    if(n < MIN_PLAYERS){
      setCount(MIN_PLAYERS);
      err.textContent = `কমপক্ষে ${bn(MIN_PLAYERS)} জন খেলোয়াড় দরকার।`;
      return;
    }
    state.total = n;
    state.screen = 'setupRoles'; render();
  };
  document.getElementById('home').onclick=()=>{ state.screen='welcome'; render(); };
}

// The role cards (দাদি, পুলিশ, পিঠাচোর, ফেরিওয়ালা, ছেলেধরা, নাতি-নাতনি).
// The setup step and the সেটআপ চেঞ্জ popup both draw exactly this markup.
function roleStackHTML(){
  const g = grandchildCount();
  const docOk = canHaveDoctor() && (state.hasDoctor || grandchildCount() >= 2);
  const feriOk = state.total >= MIN_PLAYERS + 1; // ফেরিওয়ালা: কমপক্ষে ৫ জন লাগবে
  const pcOk = canHavePithaChor() && (state.hasPithaChor || grandchildCount() >= 2);
  const pcMax = pcMaxPicks();
  const minusOff = state.kCount <= 1;
  const plusOff = state.kCount >= kidnapperMax();
  const badge = name => `<span class="rbadge">${icon(name)}</span>`;
  return `
    <div class="role-stack">

      <div class="rgroup-title">বিশেষ চরিত্র</div>
      <div class="role-box">
      <div class="rcard fixed">
        ${badge('nani')}
        <div class="rtext"><div class="rtitle">দাদি</div></div>
        <div class="rright"><span class="rfixed">${bn(1)} জন</span></div>
      </div>
      <div class="rcard fixed police">
        <div class="rmain">
          ${badge('police')}
          <div class="rtext"><div class="rtitle">পুলিশ</div></div>
          <div class="rright"><span class="rfixed">${bn(1)} জন</span></div>
        </div>
        <div class="rsubrow">
          <span class="rsubname">${icon('magnify')} তদন্তের সময়</span>
          <div class="rstep">
            <button type="button" id="invMinus" ${state.invMin<=INV_MIN?'disabled':''} aria-label="কমান">${icon('minus')}</button>
            <span class="rval">${bn(state.invMin)} মিনিট</span>
            <button type="button" id="invPlus" ${state.invMin>=INV_MAX?'disabled':''} aria-label="বাড়ান">${icon('plus')}</button>
          </div>
        </div>
        <div class="rsubrow">
          <span class="rsubname">${icon('nani')} দাদির সিদ্ধান্তের সময়</span>
          <div class="rstep">
            <button type="button" id="discMinus" ${state.discMin<=DISC_MIN?'disabled':''} aria-label="কমান">${icon('minus')}</button>
            <span class="rval">${bn(state.discMin)} মিনিট</span>
            <button type="button" id="discPlus" ${state.discMin>=DISC_MAX?'disabled':''} aria-label="বাড়ান">${icon('plus')}</button>
          </div>
        </div>
      </div>
      </div>

      <div class="rgroup-title">ঐচ্ছিক চরিত্র</div>
      <div class="role-box">
      <div class="rcard ${state.hasDoctor?'on':''} ${docOk?'':'disabled'}">
        ${badge('doctor')}
        <label class="rtext rlabel">
          <div class="rtitle">হাতুড়ে ডাক্তার</div>
          
        </label>
        <div class="rright">
          <input type="checkbox" id="docToggle" class="rcheck" ${state.hasDoctor?'checked':''} ${docOk?'':'disabled'} aria-label="হাতুড়ে ডাক্তার">
        </div>
      </div>
        <div class="rcard police ${state.hasPithaChor?'on':''} ${pcOk?'':'disabled'}">
        <div class="rmain">
          ${badge('pithachor')}
          <div class="rtext"><div class="rtitle">পিঠাচোর</div></div>
          <div class="rright"><input type="checkbox" id="pcToggle" class="rcheck" ${state.hasPithaChor?'checked':''} ${pcOk?'':'disabled'} aria-label="পিঠাচোর"></div>
        </div>
        ${state.hasPithaChor ? `<div class="rsubrow">
          <span class="rsubname">${icon('target')} কয়জনকে বাছবে</span>
          <div class="rstep">
            <button type="button" id="pcMinus" ${state.pcCount<=1?'disabled':''} aria-label="কমান">${icon('minus')}</button>
            <span class="rval">${bn(state.pcCount)} জন</span>
            <button type="button" id="pcPlus" ${state.pcCount>=pcMax?'disabled':''} aria-label="বাড়ান">${icon('plus')}</button>
          </div>
        </div>` : ''}
      </div>
        <div class="rcard police ${feriCount()>0?'on':''} ${feriOk && (feriCount()>0 || feriwalaMax()>0) ? '' : 'disabled'}">
        <div class="rmain">
          ${badge('feriwala')}
          <div class="rtext"><div class="rtitle">ফেরিওয়ালা</div></div>
          <div class="rright"><input type="checkbox" id="fToggle" class="rcheck" ${feriCount()>0?'checked':''} ${feriOk && (feriCount()>0 || feriwalaMax()>0) ? '' : 'disabled'} aria-label="ফেরিওয়ালা"></div>
        </div>
        ${feriCount()>0 ? `<div class="rsubrow">
          <span class="rsubname">${icon('target')} কতজন</span>
          <div class="rstep">
            <button type="button" id="fMinus" ${feriCount()<=1?'disabled':''} aria-label="কমান">${icon('minus')}</button>
            <span class="rval">${bn(feriCount())} জন</span>
            <button type="button" id="fPlus" ${feriCount()>=feriwalaMax()?'disabled':''} aria-label="বাড়ান">${icon('plus')}</button>
          </div>
        </div>` : ''}
      </div>
      </div>

      <div class="rgroup-title">বাকি খেলোয়াড়</div>
      <div class="role-box">
      <div class="rcard">
        ${badge('kidnap')}
        <div class="rtext"><div class="rtitle">ছেলেধরা</div></div>
        <div class="rright rstep">
          <button type="button" id="kMinus" ${minusOff?'disabled':''} aria-label="কমান">${icon('minus')}</button>
          <span class="rval">${bn(state.kCount)} জন</span>
          <button type="button" id="kPlus" ${plusOff?'disabled':''} aria-label="বাড়ান">${icon('plus')}</button>
        </div>
      </div>
      <div class="rcard auto">
        ${badge('child')}
        <div class="rtext"><div class="rtitle">নাতি-নাতনি</div></div>
        <div class="rright"><span class="rval">${bn(g)} জন</span></div>
      </div>
      </div>

    </div>
    ${feriOk ? '' : `<p class="rnote">ঐচ্ছিক চরিত্র নিতে কমপক্ষে ${bn(MIN_PLAYERS+1)} জন লাগবে।</p>`}
`;
}

// Click handlers for the role cards. redraw() draws the cards again after each change.
function wireRoleStack(redraw){
  const dt = document.getElementById('docToggle');
  if(dt) dt.onchange = e=>{ state.hasDoctor = e.target.checked; redraw(); };
  document.getElementById('kMinus').onclick = ()=>{ state.kCount--; state.kManual = true; redraw(); };
  document.getElementById('kPlus').onclick  = ()=>{ state.kCount++; state.kManual = true; redraw(); };
  const fm = document.getElementById('fMinus');
  if(fm) fm.onclick = ()=>{ state.ferCount = Math.max(1, feriCount()-1); redraw(); };
  const fp = document.getElementById('fPlus');
  if(fp) fp.onclick = ()=>{ state.ferCount = Math.min(feriwalaMax(), feriCount()+1); redraw(); };
  const ft = document.getElementById('fToggle');
  if(ft) ft.onchange = e=>{ state.ferCount = e.target.checked ? Math.max(1, Math.min(1, feriwalaMax())) : 0; redraw(); };

  const pt = document.getElementById('pcToggle');
  if(pt) pt.onchange = e=>{ state.hasPithaChor = e.target.checked; clampRoles(); redraw(); };
  const pcm = document.getElementById('pcMinus'); if(pcm) pcm.onclick = ()=>{ state.pcCount = (state.pcCount||1)-1; state.pcManual = true; redraw(); };
  const pcp = document.getElementById('pcPlus');  if(pcp) pcp.onclick = ()=>{ state.pcCount = (state.pcCount||1)+1; state.pcManual = true; redraw(); };
  document.getElementById('invMinus').onclick = ()=>{ state.invMin--; redraw(); };
  document.getElementById('invPlus').onclick  = ()=>{ state.invMin++; redraw(); };
  document.getElementById('discMinus').onclick = ()=>{ state.discMin--; redraw(); };
  document.getElementById('discPlus').onclick  = ()=>{ state.discMin++; redraw(); };
}

function renderSetupRoles(){
  clampRoles();
  app.innerHTML = setupCard(2, roleStackHTML(), `
    <button class="btn" id="next">${icon('play')} পরবর্তী</button>
  `, 'setupCount');
  wireRoleStack(() => rerender(renderSetupRoles));
  document.getElementById('next').onclick = ()=>{
    clampRoles();
    if(grandchildCount() < 1) return;
    ensurePlayers();
    state.screen = 'setupNames'; render();
  };
  wireBack();
}

// Ready-made names the player can pick from instead of typing.
const NAME_SUGGESTIONS = [
  'স্বর্গ','মাহিয়া','সিফাত','আয়শা','নাঈমা','তুবা','আব্দুর রহমান','নবন্ন','নাবিল','নাফি',
  'মেঘলা','মাইশা','রোজা','বৃষ্টি','তানিয়া','তিথি','আয়শা ২','আফিয়া','শানু','ইভা'
];
let suggestOpenFor = null; // id of the row whose dropdown is open
let sugMenuEl = null;      // the floating dropdown element (lives on <body>, not inside the card)

function closeSugMenu(){
  suggestOpenFor = null;
  if(sugMenuEl){ sugMenuEl.remove(); sugMenuEl = null; }
}

// Dropdown floats above the page, anchored under the icon, so it never pushes the rows around.
function showSugMenu(id, btn){
  closeSugMenu();
  suggestOpenFor = id;
  const taken = new Set(state.players.filter(q=>q.id!==id).map(q=>q.name));
  const own = (playerById(id)||{}).name;
  const free = NAME_SUGGESTIONS.filter(n=>!taken.has(n) && n!==own);

  const menu = document.createElement('div');
  menu.className = 'sug-menu';
  menu.innerHTML = free.length
    ? free.map(n=>`<button type="button" class="sug-item" data-name="${esc(n)}">${esc(n)}</button>`).join('')
    : `<div class="sug-empty">আর কোনো নাম বাকি নেই</div>`;
  document.body.appendChild(menu);
  sugMenuEl = menu;

  const r = btn.getBoundingClientRect();
  // নিচে পুরো লিস্ট না ধরলে, যেদিকে জায়গা বেশি সেদিকে খুলবে; উচ্চতা সেই জায়গার মধ্যেই থাকবে
  const vv = window.visualViewport;
  const viewTop = vv ? vv.offsetTop : 0;
  const viewBottom = viewTop + (vv ? vv.height : window.innerHeight);
  const below = viewBottom - r.bottom - 8 - 12;
  const above = r.top - viewTop - 8 - 12;
  const want = Math.min(300, menu.scrollHeight + 4);
  const openUp = below < want && above > below;
  menu.style.maxHeight = Math.max(0, Math.min(300, openUp ? above : below)) + 'px';
  if(openUp) menu.style.bottom = (window.innerHeight - r.top + 8) + 'px';
  else menu.style.top = (r.bottom + 8) + 'px';
  menu.style.right = Math.max(12, window.innerWidth - r.right) + 'px';

  menu.querySelectorAll('.sug-item').forEach(item=>{
    item.onclick = ()=>{
      { const pp = playerById(id); if(pp) pp.name = item.dataset.name; }
      closeSugMenu();
      renderSetupNames();
    };
  });
}

// Close the dropdown when the player taps anywhere outside it (or the icon itself).
document.addEventListener('pointerdown', e=>{
  if(sugMenuEl && !sugMenuEl.contains(e.target) && !e.target.closest('.sugBtn')) closeSugMenu();
});

// Keep the user's scroll place when the screen is redrawn (e.g. after picking a suggestion)
const snapScroll = ()=>({
  win: window.scrollY,
  setup: document.querySelector('.setup-scroll')?.scrollTop ?? null,
  list: document.querySelector('.name-list')?.scrollTop ?? null,
  panel: document.querySelector('#app > section.panel')?.scrollTop ?? null,
});
const restoreScroll = snap=>{
  const set = (sel,val)=>{ const el = document.querySelector(sel); if(el && val!==null) el.scrollTop = val; };
  set('.setup-scroll', snap.setup); set('.name-list', snap.list); set('#app > section.panel', snap.panel);
  window.scrollTo(0, snap.win);
};
function renderSetupNames(){
  const snap = snapScroll();
  renderSetupNamesInner();
  restoreScroll(snap);
}
function renderSetupNamesInner(){
  ensurePlayers();
  const dupNow = dupIds();
  const rows = state.players.map(p=>{
    const custom = p.name === DEFAULT_NAME(p.id) ? '' : p.name;
    const isOpen = suggestOpenFor === p.id;
    const isDup = dupNow.has(p.id);
    return `
    <div class="player-row">
      <span class="pno">${bn(p.id+1)}</span>
      <input type="text" data-id="${p.id}" class="nameInput${isDup?' dup':''}" value="${esc(custom)}" placeholder="${esc(DEFAULT_NAME(p.id))}" maxlength="12" title="${isDup?'এই নাম আগেই আছে':''}">
      <button type="button" class="sugBtn${isOpen?' on':''}" data-id="${p.id}" aria-label="নাম বেছে নিন" aria-expanded="${isOpen}">${icon('list')}</button>
    </div>`;
  }).join('');
  app.innerHTML = setupCard(3, `<div class="name-list">${rows}</div>`, `
    <button class="btn" id="save">${icon('safe')} সেভ করুন</button>
  `, 'setupRoles');

  document.querySelectorAll('.nameInput').forEach(inp=>{
    inp.oninput = e=>{
      const id = parseInt(e.target.dataset.id,10);
      { const pp = playerById(id); if(pp) pp.name = e.target.value.trim() || DEFAULT_NAME(id); }
      const d = dupIds();
      document.querySelectorAll('.nameInput').forEach(x=>x.classList.toggle('dup', d.has(parseInt(x.dataset.id,10))));
    };
  });
  document.querySelectorAll('.sugBtn').forEach(btn=>{
    btn.onclick = ()=>{
      const id = parseInt(btn.dataset.id,10);
      if(suggestOpenFor === id){ closeSugMenu(); }
      else { showSugMenu(id, btn); }
      document.querySelectorAll('.sugBtn').forEach(b=>{
        const on = suggestOpenFor === parseInt(b.dataset.id,10);
        b.classList.toggle('on', on);
        b.setAttribute('aria-expanded', on);
      });
    };
  });
  // If the list was open before this redraw, reattach it to the same icon.
  if(suggestOpenFor !== null){
    const btn = document.querySelector(`.sugBtn[data-id="${suggestOpenFor}"]`);
    if(btn) showSugMenu(suggestOpenFor, btn); else closeSugMenu();
  }
  const scroller = document.querySelector('.setup-scroll');
  if(scroller) scroller.onscroll = ()=>{ if(sugMenuEl) closeSugMenu(); };

  document.getElementById('save').onclick = ()=>{
    closeSugMenu();
    const dup = [...dupIds()].map(id=>state.players.find(p=>p.id===id).name);
    if(dup.length){
      // Setup never allows two players with the same name.
      const wrap = pcShell('একই নাম দেওয়া যাবে না', `
        <p class="pc-note warn">${esc(dup.join(', '))} নামটি একাধিক খেলোয়াড়ের। প্রতিটি খেলোয়াড়ের আলাদা নাম দিন।</p>
        <div class="pc-actions"><button type="button" class="btn" id="pcBack">${icon('back')} নাম বদলাই</button></div>`);
      wrap.querySelector('#pcBack').onclick = ()=>{ closePlayerChange(); renderSetupNames(); };
      return;
    }
    state.screen='setupReady'; render();
  };
  wireBack();
}

function renderSetupReady(){
  ensurePlayers();
  const rows = [
    { ic:'police', label:'পুলিশ',           value: bn(1) + ' জন' },
    { ic:'nani',   label:'দাদি',            value: bn(1) + ' জন' },
    { ic:'doctor', label:'হাতুড়ে ডাক্তার',  value: state.hasDoctor ? bn(1) + ' জন' : 'নেই', off: !state.hasDoctor },
    { ic:'pithachor', label:'পিঠাচোর', value: state.hasPithaChor ? bn(1) + ' জন' : 'নেই', off: !state.hasPithaChor },
    ...(state.hasPithaChor ? [{ ic:'target', label:'পিঠাচোর বাছবে', value: bn(state.pcCount||1) + ' জন' }] : []),
    { ic:'feriwala', label:'ফেরিওয়ালা', value: feriCount() ? bn(feriCount()) + ' জন' : 'নেই', off: !feriCount() },
    { ic:'kidnap', label:'ছেলেধরা',          value: bn(state.kCount) + ' জন' },
    { ic:'child',  label:'নাতি-নাতনি',       value: bn(grandchildCount()) + ' জন' },
    { ic:'magnify',label:'তদন্তের সময়',     value: bn(state.invMin) + ' মিনিট', time:true }
  ];
  const rowHTML = rows.map(r=>`
    <div class="rd-row${r.off?' off':''}${r.time?' rd-time':''}">
      <span class="rd-ico">${icon(r.ic)}</span>
      <span class="rd-name">${r.label}</span>
      <span class="rd-val">${r.value}</span>
    </div>`).join('');
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="setupNames">
    <div class="setup-scroll">
      <div class="rd-head">
        <span class="rd-badge">${icon('safe')} সেটআপ প্রস্তুত</span>
        <div class="rd-total">
          <span class="rd-num">${bn(state.total)}</span>
          <span class="rd-sub">জন খেলোয়াড়</span>
        </div>
      </div>
      <div class="rd-list">${rowHTML}</div>
    </div>
    <div class="setup-foot">
      <button class="btn" id="startR">${icon('play')} রাউন্ড ১ শুরু করুন</button>
    </div>
  </section>`;
  document.getElementById('startR').onclick = ()=>{ if(gameStarted()) return; state.round = 1; state.pick = null; state.kManual = true; state.screen='shuffle'; render(); };
  wireBack();
}

// The home button is now a fixed element handled by CSS; these helpers are kept for the render loop.
function addHomeButton(){ removeHomeButton(); }
function removeHomeButton(){ const b=document.getElementById('home-fab'); if(b) b.remove(); }
function syncHomeButton(){ removeHomeButton(); }

/* ---------- Game rounds ----------
   (1) pick Dadi / Police / Doctor from the players
   (2) দাদির পছন্দ: each remaining player gets পিঠা or বিষ (this is Dadi's guess, kept as is)
   (3) আসল ক্যারেক্টার: the real character of each player (নাতি-নাতনি / ছেলেধরা), used to check Dadi's guess
   Pitha count = grandchildren count, poison count = kidnappers count (both from setup). */
const SPLIT_ROLES = ['grandchild','kidnapper'];
const PICK_ROLES = ()=> ['nani','police', ...(state.hasDoctor ? ['doctor'] : []), ...(feriCount() > 0 ? ['feriwala'] : [])];
const holderOf = role => state.players.find(p=>p.role===role);
const countRole = role => state.players.filter(p=>p.role===role).length;
const targetKidnap = () => state.kCount;
const targetGrand = () => grandchildCount();
// Players who are not Dadi, Police or Doctor: they get a choice and, later, a real character.
const restPlayers = () => state.players.filter(p=>!PICK_ROLES().includes(p.role));
// A ferriwala slot is done when the number of ferriwalas picked equals the setup count; other roles need one holder.
const pickDone = r => r==='feriwala' ? countRole('feriwala') === feriCount() : !!holderOf(r);

function roundCard(body, foot, backTo){
  return `<section class="panel game-panel setup-panel" data-back="${backTo||''}">
    <div class="setup-scroll">${body}</div>
    <div class="setup-foot">${foot}</div>
  </section>`;
}

/* Step 1: Dadi, Police, optional Doctor */
/* ---------- Shuffle screen (after each round starts) ----------
   Shows the instruction, then paper scraps keep falling until the player taps "গুটি চালা শেষ". */
let shuffleTimer = null;
function stopShuffle(){ if(shuffleTimer){ clearInterval(shuffleTimer); shuffleTimer = null; } }
function spawnPaper(stage){
  const el = document.createElement('span');
  const tints = ['#fffdf5','#fbeec2','#eef7e4','#f6e3c4'];
  el.className = 'shuffle-paper';
  el.style.setProperty('--w', (12 + Math.random()*6) + 'px');
  el.style.setProperty('--h', (16 + Math.random()*8) + 'px');
  el.style.setProperty('--tint', tints[Math.floor(Math.random()*tints.length)]);
  el.style.setProperty('--tx', (Math.random()*150 - 75) + 'px');
  el.style.setProperty('--ty', (-120 - Math.random()*70) + 'px');
  el.style.setProperty('--rot', (Math.random()*720 - 360) + 'deg');
  el.style.animationDuration = (1.6 + Math.random()*0.7) + 's';
  el.addEventListener('animationend', ()=> el.remove());
  stage.appendChild(el);
}
function renderShuffle(){
  app.innerHTML = `<section class="panel game-panel shuffle-panel">
    <h2>সবাই কাগজ বেছে নিচ্ছে</h2>
    <p class="shuffle-msg">কাগজগুলো এলোমেলো করে সবাই একটা করে তুলে নিন।</p>
    <div class="shuffle-stage" id="shuffleStage" aria-hidden="true"></div>
    <button class="btn" id="shuffleDone">${icon('safe')} কাগজ তোলা শেষ</button>
  </section>`;
  const stage = document.getElementById('shuffleStage');
  for(let i=0;i<8;i++) spawnPaper(stage);
  shuffleTimer = setInterval(()=>{ if(stage.isConnected) spawnPaper(stage); else stopShuffle(); }, 200);
  document.getElementById('shuffleDone').onclick = ()=>{ stopShuffle(); state.screen='roundRoles'; render(); };
  wireBack();
}

function renderRoundRoles(){
  saveGame();
  // Real characters are set later in the round; clear them when coming back to this step.
  state.players.forEach(p=>{ if(!p.preset && (SPLIT_ROLES.includes(p.role) || p.role==='pithachor')) p.role = null; });
  // Pitha chor's picks and theft belong to one round only.
  state.pcPicks = []; state.pcVictim = null;
  const LABEL = {nani:['দাদি','nani'], police:['পুলিশ','police'], doctor:['হাতুড়ে ডাক্তার','doctor'], feriwala:['ফেরিওয়ালা','feriwala'], pithachor:['পিঠাচোর','pithachor']};
  const cards = PICK_ROLES().map(r=>{
    const h = holderOf(r);
    const val = r==='feriwala' ? `${bn(countRole('feriwala'))}/${bn(feriCount())} জন` : (h ? esc(h.name) : 'বাছুন');
    return `<button type="button" class="pick-card ${state.pick===r?'open':''} ${pickDone(r)?'done':''}" data-role="${r}">
      <span class="rname">${icon(LABEL[r][1])} ${LABEL[r][0]}</span>
      <span class="rval">${val}</span>
    </button>`;
  }).join('');
  let list = '';
  if(state.pick){
    const cands = state.players.filter(p=>!p.role || p.role===state.pick);
    list = `<div class="cand-list">${cands.map(p=>`<button type="button" class="cand ${p.role===state.pick?'on':''}" data-id="${p.id}">${esc(p.name)}</button>`).join('')}</div>`;
  }
  const ready = PICK_ROLES().every(r=>pickDone(r));
  app.innerHTML = roundCard(`
    <h2>বিশেষ চরিত্র প্রকাশ</h2>
    <div class="pick-list">${cards}</div>
    ${list}
  `, `
    <button class="btn" id="next1" ${ready?'':'disabled'}>${icon('play')} পরবর্তী</button>
  `, 'setupReady');
  document.querySelectorAll('.pick-card').forEach(b=>{
    b.onclick = ()=>{ const r=b.dataset.role; state.pick = state.pick===r ? null : r; rerender(renderRoundRoles); };
  });
  document.querySelectorAll('.cand').forEach(b=>{
    b.onclick = ()=>{
      const p = playerById(b.dataset.id);
      const r = state.pick;
      if(r==='feriwala'){
        // Several players can be ferriwalas (up to the setup count). Tap a picked one again to take it back.
        if(p.role==='feriwala') p.role = null;
        else if(countRole('feriwala') < feriCount()) p.role = 'feriwala';
      } else if(p.role===r){
        p.role = null;
      } else {
        // Each special character has only one holder: remove it from anyone else first.
        state.players.forEach(x=>{ if(x.role===r) x.role = null; });
        p.role = r;
      }
      state.players.forEach(x=>{ if(!PICK_ROLES().includes(x.role)) x.coin = null; });
      // Ferriwalas are picked one after another, so their list stays open; other roles close after one pick.
      if(r!=='feriwala') state.pick = null;
      rerender(renderRoundRoles);
    };
  });
  document.getElementById('next1').onclick = ()=>{ if(ready){ state.screen='investigation'; render(); } };
  wireBack();
}

/* Step 1b: পুলিশি তদন্ত. Countdown from the minutes chosen in setup. Alarm when time ends. "তদন্ত শেষ" is always available. */
let invTimer = null, invAlarmTimer = null, invEndAt = 0, invTotal = 0;
const bnDigits = s => String(s).replace(/\d/g, d => BN_DIGITS[+d]);
const fmtClock = sec => `${bnDigits(String(Math.floor(sec/60)).padStart(2,'0'))}:${bnDigits(String(sec%60).padStart(2,'0'))}`;

// The bell alarm is a small WAV file built in code (six strikes, টুং টুং টুং টুং টুং টুং).
// A normal <audio> element plays on phones more reliably than a Web Audio context.
function makeBellUrl(){
  const sr = 22050, dur = 3.6, n = Math.floor(sr*dur);
  const pcm = new Int16Array(n);
  for(let k=0;k<6;k++){
    const start = Math.floor(k*0.6*sr), len = Math.floor(0.55*sr);
    for(let i=0;i<len && start+i<n;i++){
      const t = i/sr;
      const env = Math.exp(-t*9) * 0.7;
      pcm[start+i] += Math.round(Math.sin(2*Math.PI*1320*t) * env * 32767);
    }
  }
  const buf = new ArrayBuffer(44 + n*2), v = new DataView(buf);
  const w = (o, str) => { for(let i=0;i<str.length;i++) v.setUint8(o+i, str.charCodeAt(i)); };
  w(0,'RIFF'); v.setUint32(4, 36 + n*2, true); w(8,'WAVE');
  w(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true);
  w(36,'data'); v.setUint32(40, n*2, true);
  for(let i=0;i<n;i++) v.setInt16(44+i*2, Math.max(-32767, Math.min(32767, pcm[i])), true);
  return URL.createObjectURL(new Blob([buf], {type:'audio/wav'}));
}
let bellAudio = null;
try { bellAudio = new Audio(makeBellUrl()); bellAudio.preload = 'auto'; } catch(e){ bellAudio = null; }

function stopInvestigation(){
  stopFerClocks();
  if(invTimer){ clearInterval(invTimer); invTimer = null; }
  if(invAlarmTimer){ clearInterval(invAlarmTimer); invAlarmTimer = null; }
  if(bellAudio){ bellAudio.pause(); bellAudio.currentTime = 0; }
}

function ringAlarm(){
  if(!bellAudio) return;
  bellAudio.muted = false;
  bellAudio.currentTime = 0;
  bellAudio.play().catch(()=>{});
}

// Ink green -> red, linear in how far the timer has run down
const mixInk = f => {
  const a=[29,77,42], b=[162,59,59];
  return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*f)).join(',')})`;
};
const WARN = 30;   // last 30 seconds: colour fades to red and the digits jump

function renderInvestigation(){
  stopInvestigation();
  if(feriCount() > 0){ renderFerScreen(); return; }
  const mins = Math.max(1, state.invMin || 1);
  invTotal = mins * 60;
  invEndAt = Date.now() + invTotal*1000;

  // Unlock the alarm now, while the tap that started this screen is still active.
  if(bellAudio){
    // silent unlock: play muted for an instant so the real alarm is allowed later, with no sound now
    bellAudio.muted = true;
    bellAudio.play().then(()=>{ bellAudio.pause(); bellAudio.currentTime = 0; bellAudio.muted = false; })
      .catch(()=>{ bellAudio.muted = false; });
  }

  app.innerHTML = roundCard(`
    <h2>পুলিশি তদন্ত চলছে</h2>
    <div class="inv-frame"><div class="inv-board" aria-hidden="true">
      <div class="inv-thread"></div>
      <div class="inv-cards">
        <div class="inv-card c1"><div class="inv-flip">
          <div class="inv-face front">?</div>
          <div class="inv-face back">${icon('child')}</div>
        </div></div>
        <div class="inv-card c2 k"><div class="inv-flip">
          <div class="inv-face front">?</div>
          <div class="inv-face back">${icon('kidnap')}</div>
        </div></div>
        <div class="inv-card c3"><div class="inv-flip">
          <div class="inv-face front">?</div>
          <div class="inv-face back">${icon('child')}</div>
        </div></div>
      </div>
      <div class="inv-glass">${ICON.magnify}</div>
    </div></div>
    <div class="inv-clock" id="invClock">${fmtClock(invTotal)}</div>
  `, `
    <button class="btn" id="invDone">${icon('safe')} তদন্ত শেষ</button>
  `, 'roundRoles');

  const tick = () => {
    const clock = document.getElementById('invClock');
    if(!clock) return stopInvestigation();
    const left = Math.max(0, Math.ceil((invEndAt - Date.now())/1000));
    if(left > 0){
      clock.textContent = fmtClock(left);
      clock.style.color = left > WARN ? mixInk(0) : mixInk(1 - left/WARN);
      clock.classList.toggle('warn', left <= WARN);
      return;
    }
    clearInterval(invTimer); invTimer = null;
    clock.textContent = 'তদন্ত সময় শেষ';
    clock.style.color = '';
    clock.classList.remove('warn');
    clock.classList.add('done');
    // keep ringing every 4 seconds until the button is pressed
    ringAlarm();
    invAlarmTimer = setInterval(ringAlarm, 4000);
  };
  invTimer = setInterval(tick, 250);
  tick();

  document.getElementById('invDone').onclick = ()=>{
    stopInvestigation();
    state.screen = 'discussion'; render();
  };
  wireBack();
}

/* ---------- ফেরিওয়ালা সহ পুলিশি তদন্ত: one screen ----------
   Top part: two countdowns side by side. পুলিশের তদন্ত starts at once; দাদির সিদ্ধান্ত starts when the investigation ends.
   Bottom part: ফেরিওয়ালার বিক্রি. It does not change while the countdowns run.
   পরবর্তী opens the next screen only when both countdowns are finished and every price is set. */
const FER_VALUE_MIN = 10, FER_VALUE_MAX = 100, FER_VALUE_STEP = 5;   // real price (paper list): 10 to 100 taka, steps of 5
const FER_PRICE_MIN = 5,  FER_PRICE_MAX = 500, FER_PRICE_STEP = 5;   // selling price of one item, steps of 5
const FER_CFG = { value:{min:FER_VALUE_MIN, max:FER_VALUE_MAX, step:FER_VALUE_STEP}, price:{min:FER_PRICE_MIN, max:FER_PRICE_MAX, step:FER_PRICE_STEP} };
const clampFer = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
function ensureFerItem(f){
  if(!f.fItem) f.fItem = { value: null, price: null };
}
const ferSet = f => !!f.fItem && f.fItem.value != null && f.fItem.price != null;
const buysFrom = (b, fid) => (b.fbuys||[]).includes(fid);

var ferInvTimer = null, ferAlarmInv = null, ferAlarmDisc = null;
function stopFerClocks(){
  if(ferInvTimer){ clearInterval(ferInvTimer); ferInvTimer = null; }
  if(ferAlarmInv){ clearInterval(ferAlarmInv); ferAlarmInv = null; }
  if(ferAlarmDisc){ clearInterval(ferAlarmDisc); ferAlarmDisc = null; }
}

function renderFerScreen(){
  stopInvestigation();
  const mins = Math.max(1, state.invMin || 1);
  state.ferT = { invEnd: Date.now() + mins*60000, invDone: false, invAlarmed: false,
                 discEnd: null, discDone: false, discAlarmed: false, discMins: Math.max(1, state.discMin || 1) };
  // Unlock the alarm while the tap that opened this screen is still active (same as the other timer screens).
  if(bellAudio){
    bellAudio.muted = true;
    bellAudio.play().then(()=>{ bellAudio.pause(); bellAudio.currentTime = 0; bellAudio.muted = false; })
      .catch(()=>{ bellAudio.muted = false; });
  }
  app.innerHTML = `<section class="panel game-panel setup-panel fer-panel" data-back="roundRoles">
    <div id="ferTop"></div>
    <div class="fer-mid" id="ferSales"></div>
    <div class="setup-foot" id="ferFoot"></div>
  </section>`;
  renderFerTop();
  renderSales();
  renderFerFoot();
  startFerClocks();
  wireBack();
}

function renderFerTop(){
  const box = document.getElementById('ferTop'); if(!box) return;
  const t = state.ferT, now = Date.now();
  const invSec = t.invDone ? 0 : Math.max(0, Math.ceil((t.invEnd - now)/1000));
  const discSec = t.discEnd == null ? t.discMins*60 : Math.max(0, Math.ceil((t.discEnd - now)/1000));
  box.innerHTML = `<div class="fer-clocks">
    <div class="fer-clock-card">
      <div class="fer-clock-title">পুলিশি তদন্ত</div>
      <div class="inv-clock fer-clock" id="ferInvClock">${fmtClock(invSec)}</div>
      <button type="button" class="btn" id="ferInvBtn" ${t.invDone?'disabled':''}>${icon('safe')} তদন্ত শেষ</button>
    </div>
    <div class="fer-clock-card ${t.invDone?'':'off'}">
      <div class="fer-clock-title">দাদির সিদ্ধান্ত</div>
      <div class="inv-clock fer-clock" id="ferDiscClock">${fmtClock(discSec)}</div>
      <button type="button" class="btn" id="ferDiscBtn" ${(!t.invDone || t.discDone)?'disabled':''}>${icon('safe')} সিদ্ধান্ত শেষ</button>
    </div>
  </div>`;
  document.getElementById('ferInvBtn').onclick = ()=>{
    if(state.ferT.invDone) return;
    state.ferT.invDone = true;
    if(ferAlarmInv){ clearInterval(ferAlarmInv); ferAlarmInv = null; }
    if(bellAudio){ bellAudio.pause(); bellAudio.currentTime = 0; }
    state.ferT.discEnd = Date.now() + state.ferT.discMins*60000;   // দাদির সিদ্ধান্ত starts now
    renderFerTop(); renderFerFoot();
  };
  document.getElementById('ferDiscBtn').onclick = ()=>{
    if(!state.ferT.invDone || state.ferT.discDone) return;
    state.ferT.discDone = true;
    if(ferAlarmDisc){ clearInterval(ferAlarmDisc); ferAlarmDisc = null; }
    if(bellAudio){ bellAudio.pause(); bellAudio.currentTime = 0; }
    renderFerTop(); renderFerFoot();
  };
}

function setFerClock(id, sec, over){
  const el = document.getElementById(id); if(!el) return;
  if(over){ el.textContent = 'সময় শেষ'; el.style.color = ''; el.classList.add('done'); return; }
  el.textContent = fmtClock(sec);
  el.style.color = sec > WARN ? mixInk(0) : mixInk(1 - sec/WARN);
  el.classList.toggle('warn', sec <= WARN);
}
function startFerClocks(){
  stopFerClocks();
  const tick = ()=>{
    const t = state.ferT; if(!t) return;
    const now = Date.now();
    if(!t.invDone){
      const left = Math.max(0, Math.ceil((t.invEnd - now)/1000));
      if(left <= 0 && !t.invAlarmed){ t.invAlarmed = true; ringAlarm(); ferAlarmInv = setInterval(ringAlarm, 4000); }
      setFerClock('ferInvClock', left, t.invAlarmed);
    }
    if(t.invDone && !t.discDone && t.discEnd != null){
      const left = Math.max(0, Math.ceil((t.discEnd - now)/1000));
      if(left <= 0 && !t.discAlarmed){ t.discAlarmed = true; ringAlarm(); ferAlarmDisc = setInterval(ringAlarm, 4000); }
      setFerClock('ferDiscClock', left, t.discAlarmed);
    }
  };
  ferInvTimer = setInterval(tick, 250);
  tick();
}

function renderFerFoot(){
  const foot = document.getElementById('ferFoot'); if(!foot) return;
  const t = state.ferT || {};
  const fers = state.players.filter(p=>p.role==='feriwala');
  const allSet = fers.every(ferSet);
  const ready = allSet && t.invDone && t.discDone;
  const hint = !allSet ? 'প্রতিটি ফেরিওয়ালার আসল দাম ও বিক্রির দাম দিন'
             : !t.invDone ? 'পুলিশি তদন্ত শেষ করুন'
             : !t.discDone ? 'দাদির সিদ্ধান্ত শেষ করুন' : '';
  foot.innerHTML = `${hint ? `<p class="rnote">${hint}</p>` : ''}
    <button class="btn" id="salesNext" ${ready?'':'disabled'}>${icon('play')} পরবর্তী</button>`;
  document.getElementById('salesNext').onclick = ()=>{
    if(!ready) return;
    stopFerClocks();
    state.screen = 'distribution'; render();
  };
}

// The sales panel only: redraws itself, so the countdowns above keep running.
function renderSales(){
  const box = document.getElementById('ferSales'); if(!box) return;
  const fers = state.players.filter(p=>p.role==='feriwala');
  const buyers = restPlayers();
  fers.forEach(ensureFerItem);
  buyers.forEach(b=>{ b.fbuys = (b.fbuys||[]).filter(id=>fers.some(f=>f.id===id)); });
  const stepRow = (f, key, label) => {
    const v = f.fItem[key];
    return `
    <div class="fs-field">
      <div class="fs-label">${label}</div>
      <div class="fs-ctrl">
        <button type="button" class="fs-step fer-step" data-fid="${f.id}" data-key="${key}" data-d="-1" aria-label="কমান">${icon('minus')}</button>
        <input type="text" inputmode="numeric" class="fs-input fer-input" data-fid="${f.id}" data-key="${key}" value="${v==null ? '' : bn(v)}" aria-label="${label}">
        <button type="button" class="fs-step fer-step" data-fid="${f.id}" data-key="${key}" data-d="1" aria-label="বাড়ান">${icon('plus')}</button>
      </div>
    </div>`;
  };
  const ferBoxes = fers.map(f=>{
    const sold = buyers.filter(b=>buysFrom(b,f.id)).length;
    const earn = sold * (f.fItem.price || 0);
    return `<div class="fs-card">
      <div class="fs-head">
        <div class="fs-badge">${icon('feriwala')}</div>
        <div>
          <div class="fs-name">${esc(f.name)}</div>
          <div class="fs-sub">বিক্রি ${bn(sold)} টি · আয় ${bn(earn)} টাকা</div>
        </div>
      </div>
      <div class="fs-prices">
        ${stepRow(f, 'value', 'আসল দাম')}
        ${stepRow(f, 'price', 'বিক্রির দাম')}
      </div>
    </div>`;
  }).join('');
  // Grouped by ferriwala: under each ferriwala, every buyer can be picked (tap again to undo).
  const rows = fers.map(f=>`
    <div class="fs-buyer">
      <div class="fs-buyer-name">${esc(f.name)}</div>
      <div class="fs-chips">
        ${buyers.map(b=>{ const on = buysFrom(b,f.id); return `<button type="button" class="fs-chip fer ${on?'on':''}" data-buyer="${b.id}" data-fid="${f.id}">${on?icon('safe'):''}<span>${esc(b.name)}</span></button>`; }).join('')}
      </div>
    </div>`).join('');
  box.innerHTML = `<div class="fs-list">${ferBoxes}</div>
    <div class="rgroup-title">কে কার কাছ থেকে কিনেছে</div>
    <div class="fs-buyers">${rows}</div>`;
  const redraw = ()=>{ renderSales(); renderFerFoot(); };
  document.querySelectorAll('.fer-step').forEach(b=>{
    b.onclick = ()=>{
      const f = playerById(b.dataset.fid);
      if(!f || !f.fItem) return;
      const key = b.dataset.key, d = +b.dataset.d, cfg = FER_CFG[key];
      const cur = f.fItem[key];
      if(cur == null){ if(d > 0) f.fItem[key] = cfg.min; }      // first tap starts from the lowest value
      else f.fItem[key] = clampFer(cur + d*cfg.step, cfg.min, cfg.max);
      redraw();
    };
  });
  document.querySelectorAll('.fer-input').forEach(inp=>{
    inp.onchange = ()=>{
      const f = playerById(inp.dataset.fid);
      if(!f || !f.fItem) return;
      const key = inp.dataset.key, cfg = FER_CFG[key];
      const n = parseInt(toEn(inp.value), 10);
      f.fItem[key] = isNaN(n) ? null : clampFer(n, cfg.min, cfg.max);
      redraw();
    };
  });
  document.querySelectorAll('.fs-chip.fer').forEach(b=>{
    b.onclick = ()=>{
      const p = playerById(b.dataset.buyer);
      const fid = +b.dataset.fid;
      if(!p) return;
      p.fbuys = buysFrom(p,fid) ? p.fbuys.filter(x=>x!==fid) : [...(p.fbuys||[]), fid];
      redraw();
    };
  });
}

/* Discussion with Dadi: a countdown like the investigation, after it. When it ends the alarm rings until the
   button is pressed; the button then leads to Dadi's choice (পিঠা / বিষ). */
function renderDiscussion(){
  stopInvestigation();
  const total = Math.max(1, state.discMin || 1) * 60;
  const endAt = Date.now() + total*1000;

  // Unlock the alarm while the tap that opened this screen is still active.
  if(bellAudio){
    bellAudio.muted = true;
    bellAudio.play().then(()=>{ bellAudio.pause(); bellAudio.currentTime = 0; bellAudio.muted = false; })
      .catch(()=>{ bellAudio.muted = false; });
  }

  app.innerHTML = roundCard(`
    <h2>দাদির সিদ্ধান্তের সময়</h2>
    <div class="dtalk-stage">
      <div class="dt-av l" aria-hidden="true">${icon('nani')}</div>
      <div class="dt-av r" aria-hidden="true">${icon('police')}</div>
      <div class="dtalk-say l" aria-hidden="true"><span class="dtalk-dot"></span><span class="dtalk-dot"></span><span class="dtalk-dot"></span></div>
      <div class="dtalk-say r" aria-hidden="true"><span class="dtalk-dot"></span><span class="dtalk-dot"></span><span class="dtalk-dot"></span></div>
    </div>
    <p class="disc-note">পুলিশের খবর শুনে দাদি ভাবছেন, কাকে পিঠা আর কাকে বিষ দেবেন</p>
    <div class="inv-clock" id="discClock">${fmtClock(total)}</div>
  `, `
    <button class="btn" id="discDone">${icon('safe')} সিদ্ধান্ত শেষ</button>
  `, 'investigation');

  const tick = () => {
    const clock = document.getElementById('discClock');
    if(!clock) return stopInvestigation();
    const left = Math.max(0, Math.ceil((endAt - Date.now())/1000));
    if(left > 0){
      clock.textContent = fmtClock(left);
      clock.style.color = left > WARN ? mixInk(0) : mixInk(1 - left/WARN);
      clock.classList.toggle('warn', left <= WARN);
      return;
    }
    clearInterval(invTimer); invTimer = null;
    clock.textContent = 'সিদ্ধান্ত সময় শেষ';
    clock.style.color = '';
    clock.classList.remove('warn');
    clock.classList.add('done');
    // keep ringing every 4 seconds until the button is pressed
    ringAlarm();
    invAlarmTimer = setInterval(ringAlarm, 4000);
  };
  invTimer = setInterval(tick, 250);
  tick();

  document.getElementById('discDone').onclick = ()=>{
    stopInvestigation();
    state.screen = 'distribution'; render();
  };
  wireBack();
}

/* Auto-fill: once one coin type reaches its target, every remaining player gets the other type.
   Auto-filled picks are flagged with autoCoin so they can be recalculated when the player changes something. */
function autoFillCoins(){
  const target = restPlayers();
  target.forEach(p=>{ if(p.autoCoin){ p.coin = null; p.autoCoin = false; } });
  const G = targetGrand(), K = poisonTarget();
  let needP = G - target.filter(p=>p.coin==='pitha').length;
  let needB = K - target.filter(p=>p.coin==='poison').length;
  target.forEach(p=>{
    if(p.coin) return;
    if(needB <= 0 && needP > 0){ p.coin='pitha'; p.autoCoin=true; needP--; }
    else if(needP <= 0 && needB > 0){ p.coin='poison'; p.autoCoin=true; needB--; }
  });
}


/* Step 2: দাদির পছন্দ. Each person gets পিঠা or বিষ. Choosing one blocks the other; click again to undo. */
function renderDistribution(){
  autoFillCoins();
  saveGame();
  const target = restPlayers();
  const G = targetGrand(), K = poisonTarget();
  const pitha = target.filter(p=>p.coin==='pitha').length;
  const poison = target.filter(p=>p.coin==='poison').length;
  // পিঠাচোর is shown among the others with no label, but its pitha/poison choice is outside the counts.
  const shown = target;
  const rows = shown.map(p=>{
    const free = false;
    const hasP = p.coin==='pitha', hasB = p.coin==='poison';
    return `
    <div class="coin-row">
      <span style="font-weight:600">${esc(p.name)}</span>
      <div class="coin-btns">
        <button type="button" class="coin-btn pitha ${hasP?'selected':''}" data-id="${p.id}" data-coin="pitha"
          ${!free && (hasB || (!hasP && pitha>=G)) ? 'disabled' : ''}>${icon('pitha')} পিঠা</button>
        <button type="button" class="coin-btn poison ${hasB?'selected':''}" data-id="${p.id}" data-coin="poison"
          ${!free && (hasP || (!hasB && poison>=K)) ? 'disabled' : ''}>${icon('poison')} বিষ</button>
      </div>
    </div>`;
  }).join('');
  const allSet = target.length>0 && target.every(p=>p.coin);
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="roundRoles">
    <div class="setup-scroll">
      <h2>দাদির পছন্দ</h2>
      <p class="muted" style="text-align:center"><b>দাদি: ${(()=>{ const n=holderOf('nani'); return n ? esc(n.name) : '-'; })()}</b></p>
      <p class="muted" style="text-align:center">পুলিশের কথা শুনে দাদি ঠিক করুন কাকে পিঠা, কাকে বিষ দেবেন।</p>
      ${rows}
    </div>
    <div class="setup-foot">
      <p class="muted count-line">পিঠা ${bn(pitha)}/${bn(G)} · বিষ ${bn(poison)}/${bn(K)}</p>
      <button class="btn" id="next2" ${allSet?'':'disabled'}>${icon('play')} পরবর্তী</button>
    </div>
  </section>`;
  document.querySelectorAll('.coin-btn').forEach(btn=>{
    btn.onclick = ()=>{
      const id=parseInt(btn.dataset.id,10);
      const p = state.players.find(x=>x.id===id);
      const want = btn.dataset.coin;
      const wasSame = p.coin===want;
      const wasAuto = p.autoCoin;
      // Drop earlier auto-fills first; they are recalculated below.
      restPlayers().forEach(x=>{ if(x.autoCoin){ x.coin=null; x.autoCoin=false; } });
      // Clicking the shown coin undoes a manual pick; on an auto-filled pick it locks it in instead.
      if(wasSame && !wasAuto){ p.coin = null; }
      else {
        const cap = want==='pitha' ? targetGrand() : poisonTarget();
        const used = restPlayers().filter(x=>x.coin===want).length;
        if(used < cap) p.coin = want;
      }
      autoFillCoins();
      rerender(renderDistribution);
    };
  });
  document.getElementById('next2').onclick = ()=>{ if(allSet){ state.screen = state.hasPithaChor ? 'pithaSelect' : (state.hasDoctor ? 'doctorTreat' : 'character'); render(); } };
  wireBack();
}

/* Doctor's treatment: after Dadi's choice, the doctor may give medicine to ONE poisoned player, or to nobody.
   Points are decided in computeResults, once the real characters are known. */
function renderDoctorTreat(){
  saveGame();
  const doc = holderOf('doctor');
  // A medicine pick is valid only while that player still has poison.
  state.players.forEach(p=>{ if(p.medicine && p.coin!=='poison') p.medicine = false; });
  const poisoned = realPool().filter(p=>p.coin==='poison');
  const given = poisoned.filter(p=>p.medicine).length;
  const rows = poisoned.map(p=>`
    <div class="coin-row">
      <span style="font-weight:600">${esc(p.name)}</span>
      <div class="coin-btns">
        <button type="button" class="coin-btn med ${p.medicine?'selected':''}" data-id="${p.id}">${icon('medicine')} ওষুধ</button>
      </div>
    </div>`).join('');
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="distribution">
    <div class="setup-scroll">
      <h2>হাতুড়ে ডাক্তারের চিকিৎসা</h2>
      <p class="muted" style="text-align:center"><b>হাতুড়ে ডাক্তার: ${doc ? esc(doc.name) : '-'}</b></p>
      <p class="muted" style="text-align:center">বিষ পাওয়া একজনকে ওষুধ দিন, চাইলে কাউকে না দিয়েও এগোতে পারেন।</p>
      ${rows || '<p class="muted" style="text-align:center">কেউ বিষ পায়নি।</p>'}
    </div>
    <div class="setup-foot">
      <p class="muted count-line">ওষুধ ${bn(given)}/${bn(1)}</p>
      <button class="btn" id="next2b">${icon('play')} পরবর্তী</button>
    </div>
  </section>`;
  document.querySelectorAll('.coin-btn.med').forEach(b=>{
    b.onclick = ()=>{
      const p = state.players.find(x=>x.id===+b.dataset.id);
      if(p.medicine){ p.medicine = false; }
      else { state.players.forEach(x=>{ x.medicine = false; }); p.medicine = true; }
      rerender(renderDoctorTreat);
    };
  });
  document.getElementById('next2b').onclick = ()=>{ state.screen='character'; render(); };
  wireBack();
}

/* Step 3: আসল ক্যারেক্টার. The real character of each player. Choosing one blocks the other; click again to undo.
   Dadi's guess is compared with this only when the results are computed. */
/* Auto-fill for চরিত্র প্রকাশ: once a character type reaches its target, every remaining player gets the other type.
   Auto picks carry autoRole so they can be recalculated when someone changes a choice. */
function autoFillRoles(){
  const target = realPool();
  target.forEach(p=>{ if(p.autoRole){ p.role = null; p.autoRole = false; } });
  const K = targetKidnap(), G = targetGrand();
  let needK = K - target.filter(p=>p.role==='kidnapper').length;
  let needG = G - target.filter(p=>p.role==='grandchild').length;
  target.forEach(p=>{
    if(p.role) return;
    if(needK <= 0 && needG > 0){ p.role='grandchild'; p.autoRole=true; needG--; }
    else if(needG <= 0 && needK > 0){ p.role='kidnapper'; p.autoRole=true; needK--; }
  });
}

function renderCharacter(){
  autoFillRoles();
  saveGame();
  const target = realPool();
  const K = targetKidnap(), G = targetGrand();
  const kNow = countRole('kidnapper'), gNow = countRole('grandchild');
  const allSet = target.length>0 && target.every(p=>SPLIT_ROLES.includes(p.role)) && kNow===K && gNow===G;
  const rows = target.map(p=>{
    const hasG = p.role==='grandchild', hasK = p.role==='kidnapper';
    return `
    <div class="coin-row">
      <span style="font-weight:600">${esc(p.name)}</span>
      <div class="coin-btns">
        <button type="button" class="coin-btn grand ${hasG?'selected':''}" data-id="${p.id}" data-role="grandchild"
          ${hasK || (!hasG && gNow>=G) ? 'disabled' : ''}>${icon('child')} নাতি-নাতনি</button>
        <button type="button" class="coin-btn kid ${hasK?'selected':''}" data-id="${p.id}" data-role="kidnapper"
          ${hasG || (!hasK && kNow>=K) ? 'disabled' : ''}>${icon('kidnap')} ছেলেধরা</button>
      </div>
    </div>`;
  }).join('');
  app.innerHTML = roundCard(`
    <h2>চরিত্র প্রকাশ</h2>
    ${rows}
  `, `
    <p class="muted count-line">নাতি-নাতনি ${bn(gNow)}/${bn(G)} · ছেলেধরা ${bn(kNow)}/${bn(K)}</p>
    <button class="btn" id="next3" ${allSet?'':'disabled'}>${icon('play')} পরবর্তী</button>
  `, 'distribution');
  document.querySelectorAll('.coin-btn').forEach(b=>{
    b.onclick = ()=>{
      const p = playerById(b.dataset.id);
      const r = b.dataset.role;
      const wasSame = p.role===r;
      const wasAuto = p.autoRole;
      // Drop earlier auto-fills first; they are recalculated below.
      realPool().forEach(x=>{ if(x.autoRole){ x.role = null; x.autoRole = false; } });
      // Clicking the shown type undoes a manual pick; on an auto-filled pick it locks it in instead.
      if(wasSame && !wasAuto){ p.role = null; }
      else {
        const cap = r==='kidnapper' ? targetKidnap() : targetGrand();
        if(countRole(r) < cap) p.role = r;
      }
      autoFillRoles();
      rerender(renderCharacter);
    };
  });
  document.getElementById('next3').onclick = ()=>{ if(allSet){ state.screen = holderOf('pithachor') ? 'pithaChor' : 'policeLedger'; render(); } };
  wireBack();
}

/* ---------- পিঠাচোর বাছাই ----------
   After Dadi's pitha/poison, the group picks ONE of the remaining players as the পিঠাচোর.
   The role is hidden until then. The pick is stored as role 'pithachor'. */
// Result card for the পিঠাচোর pages: the same card and badge parts as the role cards.
const pcVerdict = (tone, ic, text) => `<p class="pc-result">${verdictHTML({ic, t:text, tone})}</p>`;
// UI state for the পিঠাচোর dropdown boxes: 'chor', 'slot:<i>', 'victim' or null (closed).
let pcDrop = null;
function renderPithaSelect(){
  saveGame();
  const cur = holderOf('pithachor');
  const openChor = pcDrop === 'chor';
  const chorList = openChor ? `<div class="cand-list pc-drop">${restPlayers().map(p=>`<button type="button" class="cand ${cur===p?'on':''}" data-id="${p.id}">${esc(p.name)}</button>`).join('')}</div>` : '';
  let body = `
    <h2>পিঠাচোর বাছুন</h2>
    <p class="muted" style="text-align:center">বাকি খেলোয়াড়দের মধ্য থেকে একজনকে বেছে নিন।</p>
    <div class="pick-list">
      <button type="button" class="pick-card ${openChor?'open':''} ${cur?'done':''}" id="pcsDrop">
        <span class="rname">${icon('pithachor')} পিঠাচোর</span>
        <span class="rval">${cur ? esc(cur.name) : 'বাছুন'}</span>
      </button>
    </div>
    ${chorList}`;
  let foot = `<button class="btn" id="pcsNext" disabled>${icon('play')} পরবর্তী</button>`;
  if(cur && cur.coin==='poison'){
    body += `
      ${pcVerdict('bad','siren','পিঠাচোর ধরা পড়ে গেছে')}
      <p class="muted" style="text-align:center">বিষ পেয়েছে, তাই এই রাউন্ডে সে আর পিঠা চুরি করতে পারবে না।</p>`;
    foot = `<button class="btn" id="pcsNext">${icon('play')} পরবর্তী</button>`;
  } else if(cur){
    const need = pcNeed();
    const cands = pcCandidates();
    const candIds = cands.map(p=>p.id);
    const old = state.pcPicks || [];
    state.pcPicks = Array.from({length:need}, (_,i)=> candIds.includes(old[i]) ? old[i] : null);
    const picks = state.pcPicks;
    const picked = new Set(picks.filter(x=>x!=null));
    const tiles = cands.map(p=>{
      const on = picked.has(p.id);
      return `<button type="button" class="pk-tile ${on?'on':''}" data-pick="${p.id}">
        ${on ? icon('safe') : ''}<span>${esc(p.name)}</span>
      </button>`;
    }).join('');
    const filled = picked.size;
    body += `
      ${pcVerdict('good','safe','পিঠাচোর ধরা পড়েনি')}
      <p class="muted" style="text-align:center">পিঠা পাওয়াদের মধ্য থেকে ${bn(need)} জন আসল নাতি-নাতনি বেছে নিন।</p>
      <div class="pk-grid">${tiles}</div>`;
    foot = `<p class="muted count-line">বাছা ${bn(filled)}/${bn(need)}</p>
      <button class="btn" id="pcsNext" ${filled>=need?'':'disabled'}>${icon('play')} পরবর্তী</button>`;
  }
  app.innerHTML = roundCard(body, foot, 'distribution');

  document.getElementById('pcsDrop').onclick = ()=>{ pcDrop = openChor ? null : 'chor'; rerender(renderPithaSelect); };
  document.querySelectorAll('.cand[data-id]').forEach(b=>{
    b.onclick = ()=>{
      const p = playerById(b.dataset.id);
      state.players.forEach(x=>{ if(x.role==='pithachor') x.role = null; });
      if(p){ p.role = 'pithachor'; p.autoRole = false; }
      state.pcPicks = [];
      pcDrop = null;
      rerender(renderPithaSelect);
    };
  });
  document.querySelectorAll('.pk-tile[data-pick]').forEach(b=>{
    b.onclick = ()=>{
      const id = +b.dataset.pick;
      const arr = state.pcPicks;
      const at = arr.indexOf(id);
      if(at>=0) arr[at] = null;
      else { const free = arr.indexOf(null); if(free>=0) arr[free] = id; }
      rerender(renderPithaSelect);
    };
  });
  const nx = document.getElementById('pcsNext');
  if(nx) nx.onclick = ()=>{
    if(!holderOf('pithachor')) return;
    pcDrop = null;
    state.screen = state.hasDoctor ? 'doctorTreat' : 'character';
    render();
  };
  wireBack();
}

/* ---------- পিঠাচোর ----------
   Hidden among the players. After Dadi's pitha/poison and the real characters are shown:
   - a পিঠাচোর who got বিষ is caught (points in computeResults) and picks nothing;
   - a পিঠাচোর who got a পিঠা picks exactly pcCount people from those who got a পিঠা (state.pcPicks);
   - if every pick is a real grandchild, she may take the পিঠা of ONE of them (state.pcVictim).
     That grandchild loses the points and the points go to her. A wrong pick ends the attempt.
   The pitha chor's own pitha/poison choice does not count toward the pitha/poison limits. */
// Real-character pool: everyone who is not Dadi/Police/Doctor/Ferriwala and not the পিঠাচোর.
const realPool = () => restPlayers().filter(p=>p.role!=='pithachor');
const poisonTarget = () => targetKidnap() + pithaCount();   // পিঠাচোর is one of the poison slots
const pcCandidates = () => realPool().filter(p=>p.coin==='pitha');
// গুপ্ত = ছেলেধরা + পিঠাচোর. Police hands them to Dadi; Dadi's ledger counts them together.
const guiltyTotal = () => state.players.filter(p=>p.role==='kidnapper' || p.role==='pithachor').length;
const pcNeed = () => Math.min(state.pcCount || 1, pcCandidates().length);
function pcStatus(){
  const pc = holderOf('pithachor');
  if(!pc) return null;
  if(pc.coin==='poison') return 'caught';
  if(pc.coin!=='pitha') return 'pending';
  const picks = (state.pcPicks || []).filter(x=>x!=null);
  if(picks.length < pcNeed()) return 'pending';
  if(!picks.length) return 'none';
  if(!picks.every(id=>{ const p = playerById(id); return !!p && p.role==='grandchild'; })) return 'failed';
  return (state.pcVictim!=null && picks.includes(state.pcVictim)) ? 'stolen' : 'none';
}

function renderPithaChor(){
  saveGame();
  const pc = holderOf('pithachor');
  // Caught পিঠাচোর: no theft page, go straight to the police ledger.
  if(!pc || pc.coin==='poison'){ state.screen='policeLedger'; render(); return; }
  const status = pcStatus();
  const picks = (state.pcPicks || []).filter(x=>x!=null).map(id=>playerById(id)).filter(Boolean);
  let body = `<h2>পিঠা চুরির পালা</h2>
    <p class="lg-police" style="text-align:center;margin:0 0 16px">পিঠাচোর: <b>${esc(pc.name)}</b></p>`;
  if(pc.coin==='poison'){
    body += `${pcVerdict('bad','siren','পিঠাচোর ধরা পড়ে গেছে')}`;
  } else if(status==='failed'){
    const rows = picks.map(p=>`<div class="pc-pick-row">
        <span class="pc-pick-name">${esc(p.name)}</span>
        <span class="pc-pick-role ${p.role==='grandchild'?'good':'bad'}">${ROLE_LABEL[p.role]||'-'}</span>
      </div>`).join('');
    body += `
      ${pcVerdict('bad','fail','ভুল বাছাই, এই রাউন্ডে পিঠা চুরি ব্যর্থ')}
      <div class="pc-pick-list">${rows}</div>`;
  } else if(!picks.length){
    body += `<p class="muted" style="text-align:center">এই রাউন্ডে বাছার মতো কোনো পিঠা-পাওয়া খেলোয়াড় নেই।</p>`;
  } else {
    const victimTiles = picks.map(p=>`<button type="button" class="pk-tile ${state.pcVictim===p.id?'on':''}" data-victim="${p.id}"><span>${esc(p.name)}</span></button>`).join('');
    body += `
      <p class="pc-result pc-ok"><b>পিঠাচোর সফল হয়েছে</b></p>
      <p class="pc-lead-soft">এদের মধ্যে একজনকে বেছে নিন।</p>
      <div class="pk-grid">${victimTiles}</div>`;
  }
  const mustVictim = status!=='failed' && pc.coin!=='poison' && picks.length>0;
  const needVictim = mustVictim && state.pcVictim==null;
  app.innerHTML = roundCard(body, `<button class="btn" id="pcNext" ${needVictim?'disabled':''}>${icon('play')} পরবর্তী</button>`, 'character');
  document.querySelectorAll('.pk-tile[data-victim]').forEach(b=>{
    b.onclick = ()=>{ const id = +b.dataset.victim; state.pcVictim = state.pcVictim===id ? null : id; rerender(renderPithaChor); };
  });
  const nx = document.getElementById('pcNext');
  if(nx) nx.onclick = ()=>{ if(needVictim) return; pcDrop = null; state.screen = 'policeLedger'; render(); };
  wireBack();
}

/* পুলিশের হিসাব খাতা: three parts.
   1. দাদির সাথে হিসাব: money Dadi gives the police (Dadi -X, police +X).
   2. নাতি-নাতনির কার্ড: each card the police looked at (police -50, that grandchild +50).
   3. ছেলেধরার হিসাব: money a kidnapper gives the police (kidnapper -X, police +X).
   Values are stored on the players and applied in computeResults(). */
const CARD_POINTS = 50;
// Points Dadi loses for each mistake (poison to a grandchild, or pitha to a kidnapper).
const NANI_MISTAKE_POINTS = 50;
// Points for taking a pitha or poison each round.
const GRANDCHILD_PITHA_POINTS = 200;   // real grandchild gets a pitha
const KIDNAPPER_PITHA_POINTS = 300;    // kidnapper gets a pitha (escapes)
const KIDNAPPER_POISON_POINTS = -100;  // kidnapper gets poison
// Default points added every round to whoever holds each role.
const ROLE_BASE_POINTS = { nani:400, police:200, doctor:100 };
// Dadi's bonus for each kidnapper she correctly gives poison to.
const POISON_KIDNAPPER_POINTS = 100;
// Police's points for each kidnapper Dadi's ledger says was handed over to the police.
const HANDOVER_POINTS = 50;
// Police loses this when the hand-over count is 0.
const HANDOVER_ZERO_POINTS = -50;
// পিঠাচোর who gets বিষ is caught and loses this (no theft that round).
const PITHA_CHOR_CAUGHT_POINTS = -100;
// পিঠাচোর got a পিঠা and was not caught. Added to the theft points too when she steals.
const PITHA_CHOR_SAFE_POINTS = 200;
function ledgerAmountInput(kind, p, value){
  return `<input type="text" inputmode="numeric" autocomplete="off" class="ledger-amt" data-kind="${kind}" data-id="${p.id}" value="${value ? bn(value) : ''}" placeholder="০">`;
}
/* পুলিশের হিসাব খাতা (redesigned): three clear groups, each row shows its points effect live.
   Values are stored on the players and applied in computeResults(). */
function ledgerHandoverPts(n, kidTotal){
  if(kidTotal>0 && n===0) return HANDOVER_ZERO_POINTS;
  return n*HANDOVER_POINTS;
}
function ptText(v){ return (v>0?'+':v<0?'−':'') + bn(Math.abs(v)); }
function ledgerHints(){
  const nani = holderOf('nani');
  const kidTotal = guiltyTotal();
  const set = (id, html) => { const el=document.getElementById(id); if(el) el.innerHTML = html; };
  if(nani){
    const bribe = nani.payToPolice||0;
    set('lgHintNaniBribe', bribe ? `দাদি ${ptText(-bribe)} · পুলিশ ${ptText(bribe)}` : 'এখানে লিখুন');
    const h = nani.handover||0;
    const v = ledgerHandoverPts(h, kidTotal);
    set('lgHintHandover', `পুলিশ ${ptText(v)}${(kidTotal>0 && h===0)?' (কাউকে না ধরালে)':''}`);
    set('lgHandoverNum', bn(h));
  }
  state.players.filter(p=>p.role==='grandchild').forEach(p=>{
    set('lgHintCard-'+p.id, p.cardSeen ? `পুলিশ ${ptText(-CARD_POINTS)} · ${esc(p.name)} ${ptText(CARD_POINTS)}` : '');
  });
  state.players.filter(p=>p.role==='kidnapper').forEach(p=>{
    const b = p.payToPolice||0;
    set('lgHintKid-'+p.id, b ? `${esc(p.name)} ${ptText(-b)} · পুলিশ ${ptText(b)}` : 'এখানে লিখুন');
  });
  const thief = holderOf('pithachor');
  if(thief){
    const b = thief.payToPolice||0;
    set('lgHintThief-'+thief.id, b ? `${esc(thief.name)} ${ptText(-b)} · পুলিশ ${ptText(b)}` : 'এখানে লিখুন');
  }
}
function renderPoliceLedger(){
  saveGame();
  const nani = holderOf('nani');
  const police = holderOf('police');
  const grandchildren = state.players.filter(p=>p.role==='grandchild');
  const kidnappers = state.players.filter(p=>p.role==='kidnapper');
  const kidTotal = guiltyTotal();   // ছেলেধরা + পিঠাচোর: দুজনেই ধরিয়ে দেওয়া যাবে

  const hintRow = (id, txt) => `<div class="lg-hint" id="${id}"></div>`;
  const amtBox = (kind, p) => `<input type="text" inputmode="numeric" autocomplete="off" class="lg-amt ledger-amt" data-kind="${kind}" data-id="${p.id}" value="${p.payToPolice ? bn(p.payToPolice) : ''}" placeholder="০" aria-label="পরিমাণ">`;

  const naniPart = nani ? `
    <section class="lg-sec">
      <header class="lg-head">${icon('nani')}<div><div class="lg-title">দাদির সাথে হিসাব</div><div class="lg-sub">${esc(nani.name)}</div></div></header>
      <div class="lg-row">
        <div class="lg-label">পুলিশকে ঘুষ দেবেন</div>
        <div class="lg-ctl">${amtBox('nani', nani)}</div>
      </div>
      ${hintRow('lgHintNaniBribe')}
      <div class="lg-row">
        <div class="lg-label">ধরিয়ে দেওয়া গুপ্ত</div>
        <div class="rstep" role="group" aria-label="ধরিয়ে দেওয়া গুপ্তদের সংখ্যা">
          <button type="button" class="lg-step" data-step="-1" aria-label="কমান" ${(nani.handover||0)<=0?'disabled':''}>${icon('minus')}</button>
          <span class="rval" id="lgHandoverNum">${bn(nani.handover||0)}</span>
          <button type="button" class="lg-step" data-step="1" aria-label="বাড়ান" ${(nani.handover||0)>=kidTotal?'disabled':''}>${icon('plus')}</button>
        </div>
      </div>
      ${hintRow('lgHintHandover')}
    </section>` : '';

  const cardPart = `
    <section class="lg-sec">
      <header class="lg-head">${icon('child')}<div><div class="lg-title">নাতি-নাতনির কার্ড</div><div class="lg-sub">যে কার্ড দেখেছে, তাতে টিক দিন</div></div></header>
      ${grandchildren.length ? grandchildren.map(p=>`
        <div class="lg-row">
          <div class="lg-label">${esc(p.name)}</div>
          <label class="lg-check"><input type="checkbox" class="rcheck" data-card="${p.id}" ${p.cardSeen?'checked':''} aria-label="কার্ড দেখেছে"><span>কার্ড দেখেছে</span></label>
        </div>
        ${hintRow('lgHintCard-'+p.id)}`).join('') : '<div class="lg-empty">কোনো নাতি-নাতনি নেই</div>'}
    </section>`;

  const kidPart = `
    <section class="lg-sec">
      <header class="lg-head">${icon('kidnap')}<div><div class="lg-title">ছেলেধরার হিসাব</div><div class="lg-sub">ছেলেধরা পুলিশকে যে ঘুষ দেবে</div></div></header>
      ${kidnappers.length ? kidnappers.map(p=>`
        <div class="lg-row">
          <div class="lg-label">${esc(p.name)}</div>
          <div class="lg-ctl">${amtBox('kid', p)}</div>
        </div>
        ${hintRow('lgHintKid-'+p.id)}`).join('') : '<div class="lg-empty">কোনো ছেলেধরা নেই</div>'}
    </section>`;

  const thief = holderOf('pithachor');
  const thiefPart = thief ? `
    <section class="lg-sec">
      <header class="lg-head">${icon('pithachor')}<div><div class="lg-title">পিঠাচোরের হিসাব</div><div class="lg-sub">পিঠাচোর পুলিশকে যে ঘুষ দেবে</div></div></header>
      <div class="lg-row">
        <div class="lg-label">${esc(thief.name)}</div>
        <div class="lg-ctl">${amtBox('thief', thief)}</div>
      </div>
      ${hintRow('lgHintThief-'+thief.id)}
    </section>` : '';

  app.innerHTML = roundCard(`
    <div class="lg-top">
      <h2>পুলিশের হিসাব খাতা</h2>
      <p class="lg-police">পুলিশ: <b>${police ? esc(police.name) : '-'}</b></p>
      <p class="lg-intro">সবার সাথে পুলিশের হিসাব-নিকাশ এখানে লিখুন। প্রতিটি লাইনের নিচে পয়েন্টের হিসাব দেখানো হবে।</p>
    </div>
    ${naniPart}
    ${cardPart}
    ${kidPart}
    ${thiefPart}
  `, `
    <button class="btn" id="next4">${icon('target')} ফলাফল দেখুন</button>
  `, 'character');

  // Dadi's hand-over count: a stepper from 0 up to the number of kidnappers.
  if(nani){
    document.querySelectorAll('.lg-step').forEach(btn=>{
      btn.onclick = ()=>{
        const next = Math.min(kidTotal, Math.max(0, (nani.handover||0) + (+btn.dataset.step)));
        nani.handover = next;
        document.getElementById('lgHandoverNum').textContent = bn(next);
        document.querySelector('.lg-step[data-step="-1"]').disabled = next<=0;
        document.querySelector('.lg-step[data-step="1"]').disabled = next>=kidTotal;
        ledgerHints();
      };
    });
  }
  // Amount boxes: store the value without redrawing, so typing is not interrupted.
  document.querySelectorAll('.lg-amt').forEach(inp=>{
    inp.oninput = ()=>{
      const p = state.players.find(x=>x.id===+inp.dataset.id);
      const digits = toEn(inp.value);
      const n = digits ? parseInt(digits, 10) : 0;
      p.payToPolice = n;
      inp.value = digits ? bn(n) : '';
      ledgerHints();
    };
  });
  // Card checkboxes: redraw the card to show the tick.
  document.querySelectorAll('.rcheck[data-card]').forEach(cb=>{
    cb.onchange = ()=>{
      const p = state.players.find(x=>x.id===+cb.dataset.card);
      p.cardSeen = cb.checked;
      rerender(renderPoliceLedger);
    };
  });
  ledgerHints();
  document.getElementById('next4').onclick = ()=>{ computeResults(); state.screen='results'; render(); };
  wireBack();
}

function computeResults(){
  let naniMistakes=0;
  const wrongGivenNames=[];
  // Total before this round is remembered once; running again only recalculates this round.
  state.players.forEach(p=>{ if(p.baseTotal===undefined) p.baseTotal = p.total||0; p.roundScore=0; p.breakdown=[]; });
  // Every point change goes through addPt, so the round details can show what each point came from.
  const addPt=(p,label,pts,detail)=>{ p.roundScore=(p.roundScore||0)+pts; p.breakdown.push({label,pts,detail:detail||''}); };
  const police = state.players.find(p=>p.role==='police');
  const nani = state.players.find(p=>p.role==='nani');
  const policeLog=[]; // police's own points, collected then added to the police player below

  state.players.forEach(p=>{
    let verdict=null;
    if(p.role==='grandchild'||p.role==='kidnapper'){
      const correctCoin = p.role==='kidnapper' ? 'poison' : 'pitha';
      // Only a wrong pitha/poison for a grandchild is a Dadi mistake now.
      if(p.role==='grandchild' && p.coin!==correctCoin){ naniMistakes++; wrongGivenNames.push(p.name); }
      if(p.coin==='poison'){
        // Poisoned kidnapper loses points; poisoned grandchild scores 0.
        if(p.role==='kidnapper'){
          addPt(p,'বিষ পেয়ে ধরা পড়েছে',KIDNAPPER_POISON_POINTS);
          verdict={ic:'siren', t:'ধরা পড়েছে', tone:'bad'};
        } else {
          addPt(p,'বিষ পেয়েছেন, পয়েন্ট নেই',0);
          verdict={ic:'out', t:'বিষ পেয়েছেন, পয়েন্ট নেই', tone:'neutral'};
        }
      } else if(p.role==='kidnapper'){
        addPt(p,'পিঠা পেয়ে পালিয়ে গেছে',KIDNAPPER_PITHA_POINTS);
        verdict={ic:'run', t:'পালিয়ে গেছে', tone:'bad'};
      } else {
        addPt(p,'পিঠা পেয়ে নিরাপদ',GRANDCHILD_PITHA_POINTS);
        verdict={ic:'safe', t:'নিরাপদ', tone:'good'};
      }
    }
    p.verdict = verdict;
  });

  const doctor=state.players.find(p=>p.role==='doctor');
  if(doctor){
    const treated = state.players.find(p=>p.medicine);
    if(!treated){
      addPt(doctor,'কাউকে ওষুধ দেননি',0);
      doctor.verdict = {ic:'out', t:'কাউকে ওষুধ দেননি', tone:'neutral'};
    } else if(treated.role==='kidnapper'){
      // Medicine on a kidnapper: kidnapper +100, doctor -100.
      addPt(treated,'ডাক্তারের ওষুধ খেয়েছে',100,`ডাক্তার: ${doctor.name}`);
      addPt(doctor,'ছেলেধরাকে ওষুধ দিয়েছেন',-50,treated.name);
      doctor.verdict = {ic:'siren', t:'ছেলেধরাকে ওষুধ দিয়েছেন', tone:'bad'};
    } else {
      addPt(doctor,'নাতি-নাতনিকে ওষুধ দিয়েছেন',100,treated.name);
      addPt(treated,'ডাক্তারের ওষুধ পেয়েছে',100,`ডাক্তার: ${doctor.name}`);
      doctor.verdict = {ic:'medicine', t:'নাতি-নাতনিকে ওষুধ দিয়েছেন', tone:'good'};
    }
  }

  if(nani){
    if(naniMistakes){
      addPt(nani,`আসল নাতি-নাতনিকে বিষ দিয়েছেন: ${bn(naniMistakes)}টি`, -naniMistakes*NANI_MISTAKE_POINTS, wrongGivenNames.join(', '));
      nani.verdict = {ic:'fail', t:`${bn(naniMistakes)}টি বিষ দিয়েছেন`, tone:'bad'};
    } else {
      addPt(nani,'আসল নাতি-নাতনিকে বিষ দেননি',0);
      nani.verdict = {ic:'target', t:'নিখুঁত', tone:'good'};
    }
  }

  // পুলিশের হিসাব খাতা: money and card checks move points
  if(nani && nani.payToPolice){
    addPt(nani,'পুলিশকে ঘুষ দিয়েছেন', -nani.payToPolice, police?police.name:'');
    policeLog.push({label:'দাদির কাছ থেকে ঘুষ', pts:nani.payToPolice, detail:nani.name});
  }
  state.players.forEach(p=>{
    if(p.role==='grandchild' && p.cardSeen){
      addPt(p,'পুলিশ কার্ড চেক করেছে', CARD_POINTS, police?police.name:'');
      policeLog.push({label:'নাতি-নাতনির কার্ড চেক', pts:-CARD_POINTS, detail:p.name});
    }
    if(p.role==='kidnapper' && p.payToPolice){
      addPt(p,'পুলিশকে ঘুষ দিয়েছে', -p.payToPolice, police?police.name:'');
      policeLog.push({label:'ছেলেধরার কাছ থেকে ঘুষ', pts:p.payToPolice, detail:p.name});
    }
  });
  // পিঠাচোরও পুলিশকে ঘুষ দিতে পারে (হিসাব খাতা থেকে), ছেলেধরার মতো।
  const thiefBribe = state.players.find(p=>p.role==='pithachor');
  if(thiefBribe && thiefBribe.payToPolice){
    addPt(thiefBribe,'পুলিশকে ঘুষ দিয়েছে', -thiefBribe.payToPolice, police?police.name:'');
    policeLog.push({label:'পিঠাচোরের কাছ থেকে ঘুষ', pts:thiefBribe.payToPolice, detail:thiefBribe.name});
  }
  // Police earns points for each kidnapper handed over on Dadi's ledger; a count of 0 costs the police.
  const handover = nani ? (nani.handover||0) : 0;
  const kidnapperTotal = guiltyTotal();
  if(handover) policeLog.push({label:'দাদির হিসাব খাতা', pts:handover*HANDOVER_POINTS, detail:`${bn(handover)} জন গুপ্ত ধরিয়ে দিয়েছেন`});
  if(kidnapperTotal>0 && handover===0) policeLog.push({label:'দাদির হিসাব খাতা', pts:HANDOVER_ZERO_POINTS, detail:'কাউকে ধরিয়ে দেননি'});
  if(police) policeLog.forEach(e=>addPt(police,e.label,e.pts,e.detail));

  // পিঠাচোর: caught by বিষ (-100). Got a পিঠা and not caught: +200 (also when she steals, +200 more).
  // Theft (every pick a real grandchild with a পিঠা, one victim chosen): +200 for her, -200 for the victim.
  const thief = state.players.find(p=>p.role==='pithachor');
  if(thief){
    const st = pcStatus();
    if(st==='caught'){
      addPt(thief,'বিষ পেয়ে ধরা পড়েছে',PITHA_CHOR_CAUGHT_POINTS);
      thief.verdict = {ic:'siren', t:'ধরা পড়েছে', tone:'bad'};
    } else if(st==='stolen'){
      const victim = state.players.find(p=>p.id===state.pcVictim);
      addPt(thief,'পিঠা পেয়ে ধরা পড়েনি', PITHA_CHOR_SAFE_POINTS);
      addPt(thief,'পিঠা চুরি করেছে', GRANDCHILD_PITHA_POINTS, victim?victim.name:'');
      if(victim){
        addPt(victim,'পিঠা চুরি হয়েছে', -GRANDCHILD_PITHA_POINTS, thief.name);
        victim.verdict = {ic:'fail', t:'পিঠা চুরি হয়েছে', tone:'bad'};
      }
      thief.verdict = {ic:'pitha', t:'পিঠা চুরি করেছে', tone:'good'};
    } else if(st==='failed'){
      const chosen = (state.pcPicks||[]).filter(x=>x!=null).map(id=>playerById(id)).filter(Boolean)
        .map(p=>`${p.name} (${ROLE_LABEL[p.role]||'-'})`).join(', ');
      addPt(thief,'ভুল বাছাই, চুরি ব্যর্থ', PITHA_CHOR_SAFE_POINTS, `বেছেছিল: ${chosen}`);
      thief.verdict = {ic:'out', t:'ভুল বাছাই, চুরি ব্যর্থ', tone:'neutral'};
    } else {
      addPt(thief,'পিঠা পেয়েছে, চুরি হয়নি', PITHA_CHOR_SAFE_POINTS, 'কাউকে ভিকটিম হিসেবে বাছেনি');
      thief.verdict = {ic:'out', t:'পিঠা পেয়েছে, চুরি হয়নি', tone:'neutral'};
    }
  }

  // Default points for each role, added to the role holder's score every round.
  state.players.forEach(p=>{ if(ROLE_BASE_POINTS[p.role]) addPt(p,'ভূমিকার পয়েন্ট', ROLE_BASE_POINTS[p.role]); });

  // Dadi earns a bonus for each kidnapper she correctly poisons.
  if(nani){
    const correct = state.players.filter(p=>(p.role==='kidnapper' || p.role==='pithachor') && p.coin==='poison');
    if(correct.length) addPt(nani, `গুপ্তকে সঠিকভাবে বিষ দিয়েছেন (${bn(correct.length)}জন)`, correct.length*POISON_KIDNAPPER_POINTS, correct.map(p=>p.name).join(', '));
  }

  // ফেরিওয়ালার বিক্রি: each ferriwala earns (selling price x items sold); each buyer gains (real price - price paid).
  // Every ferriwala keeps its own round account (ferLedger), shown on the results screen.
  state.players.filter(p=>p.role==='feriwala').forEach(f=>{
    ensureFerItem(f);
    const buyersOf = state.players.filter(b=>(SPLIT_ROLES.includes(b.role) || b.role==='pithachor') && buysFrom(b, f.id));
    const value = f.fItem.value || 0, price = f.fItem.price || 0;
    const revenue = buyersOf.length * price;
    addPt(f, `জিনিস বিক্রি: ${bn(buyersOf.length)} টি`, revenue, `বিক্রির দাম ${bn(price)} টাকা`);
    f.ferLedger = (f.ferLedger||[]).filter(r=>r.round!==state.round);
    f.ferLedger.push({ round: state.round, value, price, sold: buyersOf.length, revenue });
    buyersOf.forEach(b=>addPt(b, `${f.name} থেকে জিনিস কিনেছে`, value - price, `আসল দাম ${bn(value)} টাকা, দিয়েছে ${bn(price)} টাকা`));
  });

  state.players.forEach(p=>{ p.total = p.baseTotal + (p.roundScore||0); });
  // Per-round record for the scoreboard details: round number, character, points.
  // Replaces this round's entry if the results are calculated again.
  state.players.forEach(p=>{
    p.rounds = (p.rounds||[]).filter(r=>r.round!==state.round);
    p.rounds.push({ round: state.round, character: p.role||null, pts: p.roundScore||0 });
  });
}

/* ---------- End-game confirmation (খেলা শেষ করুন) ---------- */
// The game ends only after the player confirms. Cancel, backdrop tap or Escape keeps the round going.
function closeEndGamePopup(){ document.getElementById('endPop')?.remove(); }
function openEndGamePopup(){
  closeEndGamePopup();
  const bd = document.createElement('div');
  bd.className = 'rp-backdrop';
  bd.id = 'endPop';
  bd.innerHTML = `<section class="panel rp-card ep-card" role="dialog" aria-modal="true" aria-labelledby="epTitle">
    <div class="ep-badge">${icon('trophy')}</div>
    <h2 id="epTitle">খেলা শেষ করবেন?</h2>
    <p class="ep-warn">একবার খেলা শেষ করলে এই খেলা নতুন করে শুরু করা যাবে না।</p><p class="muted">খেলা শেষ করলে স্কোর বোর্ড দেখানো হবে এবং এই খেলাটি ইতিহাসে যুক্ত হবে।</p>
    <div class="rp-actions">
      <button type="button" class="btn ghost" id="epCancel">বাতিল</button>
      <button type="button" class="btn" id="epOk">কনফার্ম</button>
    </div>
  </section>`;
  document.body.appendChild(bd);
  bd.onclick = e=>{ if(e.target === bd) closeEndGamePopup(); };
  document.getElementById('epCancel').onclick = closeEndGamePopup;
  document.getElementById('epOk').onclick = ()=>{ closeEndGamePopup(); finishGame(); state.screen='scoreboard'; render(); };
  document.getElementById('epOk').focus();
}
document.addEventListener('keydown', e=>{ if(e.key === 'Escape') closeEndGamePopup(); });

function renderResults(){
  // Round results: name, role, and this round's points only (3 columns). Running total shows at game end.
  const rows = state.players.map(p=>`
    <tr class="res-row" data-pid="${p.id}" tabindex="0">
      <td>${esc(p.name)}</td><td>${roleHTML(p.role)}</td><td>${bn(p.roundScore||0)}</td>
    </tr>`).join('');
  app.innerHTML = `<section class="panel game-panel" data-back="policeLedger">
    <h2>রাউন্ড ${bn(state.round)} ফলাফল</h2>
    <table><tr><th>নাম</th><th>চরিত্র</th><th>পয়েন্ট</th></tr>${rows}</table>
    <div class="exit-actions">
      <button class="btn ghost" id="endGame">${icon('trophy')} খেলা শেষ করুন</button>
      <button class="btn" id="b7">${icon('play')} পরবর্তী রাউন্ড</button>
    </div>
    <div class="res-change">
      <p class="res-change-title">পরবর্তী রাউন্ড থেকে পরিবর্তন</p>
      <div class="exit-actions">
        <button class="btn ghost" id="resJoin">${icon('userPlus')} কেউ যোগ হবে</button>
        <button class="btn ghost" id="resLeave">${icon('userMinus')} কেউ বের হবে</button>
      </div>
      <div class="exit-actions res-setup-row">
        <button class="btn ghost" id="resSetup">${icon('sliders')} সেটআপ চেঞ্জ</button>
      </div>
      <p class="res-change-note">এই পরিবর্তন শুধু পরবর্তী রাউন্ড থেকে কার্যকর হবে।</p>
    </div>
  </section>`;
  document.getElementById('b7').onclick=()=>{
    startNextRound();
  };
  document.getElementById('resJoin').onclick=()=>openPlayerChange('join');
  document.getElementById('resLeave').onclick=()=>openPlayerChange('leave');
  document.getElementById('resSetup').onclick=()=>openSetupChange();
  document.querySelectorAll('.res-row').forEach(tr=>{
    tr.onclick=()=>openRoundDetail(+tr.dataset.pid);
    tr.onkeydown=e=>{ if(e.key==='Enter') openRoundDetail(+tr.dataset.pid); };
  });
  document.getElementById('endGame').onclick=()=>openEndGamePopup();
  wireBack();
}

function startNextRound(){
  state.doneSnap = snapOf(state);   // the game as it stood when this round was finished
  state.players.forEach(p=>{ p.role=null; p.coin=null; p.medicine=false; p.policeNote=null; p.cardSeen=null; p.handover=0; p.payToPolice=0; p.roundScore=0; p.baseTotal=undefined; p.verdict=null; p.fItem=null; p.fbuys=[]; });
  state.round++; state.pick = null; state.players.forEach(p=>{ p.preset = false; }); state.screen='shuffle'; render();
}

const GAME_TITLE_JPG = 'শীতের পিঠা';

// Date + time line, e.g. ২৫/১২/২০২৬ ১৪:২০
function dtText(ts){
  const d=new Date(ts), p=n=>String(n).padStart(2,'0');
  return bn(`${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`);
}

// Shared ranking: equal totals share a rank (dense ranking: 1,1,2,3...).
function rankBoard(list){
  const byName = new Map();
  list.forEach(p=>{
    const k = pcNorm(p.name) || p.name;
    const e = byName.get(k);
    if(e){ e.total += (p.total||0); e.left = e.left && !!p.left; e.joined = e.joined || !!p.joined; e.rounds = [...e.rounds, ...(p.rounds||[])]; }
    else byName.set(k, { name:p.name, total:p.total||0, left:!!p.left, joined:!!p.joined, rounds:[...(p.rounds||[])] });
  });
  const sorted = [...byName.values()].sort((a,b)=>(b.total||0)-(a.total||0));
  let lastTotal=null, lastRank=0;
  return sorted.map(p=>{
    const t = p.total||0;
    if(lastTotal===null || t!==lastTotal){ lastRank+=1; lastTotal=t; }
    return {name:p.name, total:t, rank:lastRank, left:!!p.left, joined:!!p.joined, rounds:p.rounds||[]};
  });
}

// Game link + QR code (PNG), printed on exported scoreboards so friends can join.
const GAME_URL_TEXT = 'shiter-pitha.vercel.app';
const GAME_LOGO_JPG_DATA = 'data:image/png;base64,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';
const GAME_QR_DATA = 'data:image/png;base64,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';

// Rounded-rectangle path (works on every canvas, no roundRect() needed).
function canvasRR(g, x, y, w, h, r){
  g.beginPath();
  g.moveTo(x+r, y); g.lineTo(x+w-r, y); g.arcTo(x+w, y, x+w, y+r, r);
  g.lineTo(x+w, y+h-r); g.arcTo(x+w, y+h, x+w-r, y+h, r);
  g.lineTo(x+r, y+h); g.arcTo(x, y+h, x, y+h-r, r);
  g.lineTo(x, y+r); g.arcTo(x, y, x+r, y, r);
  g.closePath();
}

// Export the full (unscrolled) scoreboard as a JPG, drawn on a canvas in the game's palette.
async function downloadScoreboardJPG(title, roundsText, dateText, list, playersText){
  const rows = rankBoard(list);
  try{
    await document.fonts.load('700 28px "Baloo Da 2"');
    await document.fonts.load('400 16px "Baloo Da 2"');
    await document.fonts.load('700 16px "Baloo Da 2"');
    await document.fonts.load('800 36px "Baloo Da 2"');
  }catch(e){}

  const W=600, PAD=36, ROW=64, HEAD=44, BAND=136;
  const TABLE_Y = PAD + BAND + 72 + 52;
  const FOOT_Y  = TABLE_Y + HEAD + rows.length*ROW + 22;
  const H = FOOT_Y + 200;
  const dpr = 3;
  const c = document.createElement('canvas');
  c.width=W*dpr; c.height=H*dpr;
  const g = c.getContext('2d');
  g.scale(dpr,dpr);
  const FONT_HEAD='"Baloo Da 2",sans-serif';
  const FONT_TEXT='"Baloo Da 2",sans-serif';
  const INK='#1d4d2a', INK_SOFT='#4e6b3f', LEAF='#4f9d55', LEAF_DARK='#2f6e3a',
        CREAM='#fff7de', CREAM2='#fbeec2', STITCH='#cdb27a', PITHA='#d9913a';

  const logo = new Image();
  logo.src = GAME_LOGO_JPG_DATA;
  try{ await logo.decode(); }catch(e){}
  const qrImg = new Image();
  qrImg.src = GAME_QR_DATA;
  try{ await qrImg.decode(); }catch(e){}

  // background: soft winter gradient, then a double frame (dashed stitch + inner line)
  const bg = g.createLinearGradient(0,0,0,H);
  bg.addColorStop(0, CREAM); bg.addColorStop(1, CREAM2);
  g.fillStyle = bg; g.fillRect(0,0,W,H);
  g.strokeStyle=STITCH; g.lineWidth=2;
  canvasRR(g, 14, 14, W-28, H-28, 26); g.stroke();

  // header band with the game logo and name
  const bandG = g.createLinearGradient(PAD,PAD,W-PAD,PAD+BAND);
  bandG.addColorStop(0, LEAF_DARK); bandG.addColorStop(1, LEAF);
  g.fillStyle = bandG;
  canvasRR(g, PAD, PAD, W-2*PAD, BAND, 22); g.fill();

  const LOGO_R = 42, LCX = PAD+30+LOGO_R, LCY = PAD+BAND/2;
  try{ g.drawImage(logo, LCX-LOGO_R, LCY-LOGO_R, LOGO_R*2, LOGO_R*2); }catch(e){}

  const TX = LCX + LOGO_R + 22;
  g.textAlign='left'; g.textBaseline='alphabetic';
  g.fillStyle = CREAM; g.font = `700 40px "Baloo Da 2", ${FONT_HEAD}`;
  g.fillText(GAME_TITLE_JPG, TX, PAD+58);
  g.fillStyle = CREAM2; g.font = `600 24px ${FONT_TEXT}`;
  g.fillText(title, TX, PAD+94);

  // info chips: rounds (left) and date/time (right)
  const drawT = (t, x, y, al) => {
    g.textAlign = 'left';
    const tw = g.measureText(t).width;
    const sx = al==='right' ? x - tw : al==='center' ? x - tw/2 : x;
    g.fillText(t, sx, y);
  };
  const splitKV = t => { const i = t.indexOf(':'); return i<0 ? ['', t] : [t.slice(0,i).trim(), t.slice(i+1).trim()]; };
  const parts = [];
  if(playersText) parts.push(splitKV(playersText));
  parts.push(splitKV(roundsText));
  const cGap = 12, cY = PAD + BAND + 18, cH = 66;
  const cW = (W - 2*PAD - cGap*(parts.length-1)) / parts.length;
  parts.forEach(([label, value], i) => {
    const x = PAD + i*(cW + cGap);
    g.fillStyle = 'rgba(169,220,155,0.42)';
    canvasRR(g, x, cY, cW, cH, 18); g.fill();
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = LEAF_DARK; g.font = `800 28px ${FONT_HEAD}`;
    g.fillText(value, x + 18, cY + 34);
    g.fillStyle = INK_SOFT; g.font = `600 15px ${FONT_TEXT}`;
    g.fillText(label, x + 18, cY + 54);
  });
  g.font = `600 15px ${FONT_TEXT}`; g.fillStyle = INK_SOFT; g.textBaseline = 'middle';
  g.globalAlpha = 0.6; drawT(dateText, W-PAD-4, cY + cH + 18, 'right'); g.globalAlpha = 1;

  // table header
  let y = TABLE_Y;
  g.fillStyle = INK_SOFT; g.font = `700 19px ${FONT_TEXT}`;
  g.textBaseline='middle';
  drawT('ক্রম', PAD+46, y+HEAD/2, 'center');
  drawT('নাম', PAD+96, y+HEAD/2, 'left');
  drawT('মোট স্কোর', W-PAD-26, y+HEAD/2, 'right');
  g.strokeStyle=STITCH; g.lineWidth=1.2;
  g.beginPath(); g.moveTo(PAD+14,y+HEAD); g.lineTo(W-PAD-14,y+HEAD); g.stroke();
  y += HEAD;

  const drawCrown=(x,yc)=>{
    g.save(); g.translate(x,yc); g.scale(0.9,0.9);
    g.fillStyle=PITHA; g.strokeStyle=PITHA; g.lineWidth=1.6; g.lineJoin='round';
    g.beginPath(); g.moveTo(-10,-4); g.lineTo(-6,2); g.lineTo(0,-6); g.lineTo(6,2); g.lineTo(10,-4); g.lineTo(8,6); g.lineTo(-8,6); g.closePath();
    g.fill(); g.restore();
  };

  // Same person icon as the 3-dot menu (user-minus / user-plus), drawn as strokes on the canvas.
  const drawMark = (x, cy, kind) => {
    const S = 18/24;                       // icon is 24 units, shown at 18px
    g.save();
    g.translate(x - 12*S, cy - 12*S); g.scale(S, S);
    g.globalAlpha = 0.55;                  // softer, lighter mark
    g.strokeStyle = kind==='out' ? '#a23b3b' : LEAF_DARK;
    g.lineWidth = 1.5; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.arc(9, 8, 4, 0, Math.PI*2); g.stroke();
    g.beginPath(); g.moveTo(2, 21); g.bezierCurveTo(2, 17.5, 5, 15, 9, 15);
    g.bezierCurveTo(13, 15, 16, 17.5, 16, 21); g.stroke();
    g.beginPath(); g.moveTo(16, 11); g.lineTo(22, 11);
    if(kind==='in'){ g.moveTo(19, 8); g.lineTo(19, 14); }
    g.stroke();
    g.restore();
  };
  rows.forEach(({name,total,rank,left,joined})=>{
    const cy = y + ROW/2;
    if(rank<=3){
      g.fillStyle = rank===1 ? 'rgba(217,145,58,0.22)' : rank===2 ? 'rgba(169,220,155,0.40)' : 'rgba(205,178,122,0.30)';
      canvasRR(g, PAD+8, y+6, W-2*PAD-16, ROW-12, 16); g.fill();
    }
    g.strokeStyle='rgba(205,178,122,0.5)'; g.lineWidth=1;
    g.beginPath(); g.moveTo(PAD+14,y+ROW); g.lineTo(W-PAD-14,y+ROW); g.stroke();

    // rank badge
    const bR = 18, bX = PAD+46;
    if(rank===1){ g.fillStyle=PITHA; }
    else if(rank===2){ g.fillStyle=LEAF; }
    else if(rank===3){ g.fillStyle=STITCH; }
    else { g.fillStyle='rgba(205,178,122,0.22)'; }
    g.beginPath(); g.arc(bX, cy, bR, 0, Math.PI*2); g.fill();
    g.fillStyle = rank<=2 ? '#fff' : INK;
    g.font = `700 18px ${FONT_TEXT}`;
    drawT(bn(rank), bX, cy+1, 'center');

    // name, truncated to fit (room kept for the score column and crown)
    const nameX = PAD+96;
    const scoreX = W-PAD-26;
    const maxW = (scoreX - 90) - nameX - 30;
    g.fillStyle = INK; g.font = `${rank<=3?700:500} 24px ${FONT_TEXT}`;
    g.textAlign='left';
    let shown = String(name);
    while(g.measureText(shown).width > maxW && shown.length>1) shown = shown.slice(0,-1);
    if(shown!==String(name)) shown += '…';
    g.fillText(shown, nameX, cy+1);
    if(rank===1){ drawCrown(nameX+g.measureText(shown).width+20, cy); }
    let mx = nameX + g.measureText(shown).width + (rank===1 ? 46 : 20);
    if(left){ drawMark(mx, cy, 'out'); mx += 24; }
    if(joined){ drawMark(mx, cy, 'in'); }

    // score
    g.fillStyle = rank===1 ? '#b86f1f' : INK;
    g.font = `${rank<=3?700:600} 26px ${FONT_TEXT}`;
    drawT(bn(total), scoreX, cy+1, 'right');
    y += ROW;
  });

  // footer: call to action + QR code
  const fy = FOOT_Y;
  g.strokeStyle=STITCH; g.lineWidth=1.2;
  g.beginPath(); g.moveTo(PAD+14,fy); g.lineTo(W-PAD-14,fy); g.stroke();

  const QR = 118, qx = W-PAD-26-QR, qy = fy+32;
  g.fillStyle = '#fff';
  canvasRR(g, qx-10, qy-10, QR+20, QR+20, 16); g.fill();
  try{ g.drawImage(qrImg, qx, qy, QR, QR); }catch(e){}

  g.textAlign='left'; g.textBaseline='alphabetic';
  g.fillStyle = INK; g.font = `700 24px ${FONT_HEAD}`;
  g.fillText('আরও খেলতে চান?', PAD+26, fy+64);
  g.fillStyle = INK_SOFT; g.font = `500 17px ${FONT_TEXT}`;
  g.fillText('QR কোড স্ক্যান করুন বা ঠিকানায় যান', PAD+26, fy+94);
  g.fillStyle = LEAF_DARK; g.font = `700 18px ${FONT_TEXT}`;
  g.fillText(GAME_URL_TEXT, PAD+26, fy+124);

  return new Promise(res=>{
    c.toBlob(blob=>{
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'shiter-pitha-scoreboard.jpg';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(url), 2000);
      res();
    }, 'image/jpeg', 0.95);
  });
}

// Scoreboard card: the dashed frame and the button stay fixed; only the list scrolls.
function scoreboardPanel(scrollHtml, footerHtml){
  return `<section class="panel game-panel setup-panel"><div class="setup-scroll">${scrollHtml}</div>${footerHtml}</section>`;
}
let boardRowsCache = [];
function scoreboardTable(list){
  boardRowsCache = rankBoard(list);
  const rows = boardRowsCache.map(({name,total,rank,left,joined},i)=>{
    const cls = rank<=3 ? ` class="rank-${rank}"` : '';
    const crown = rank===1 ? ` <span class="crown" title="প্রথম">${icon('crown')}</span>` : '';
    const out = left ? ` <span class="chg chg-out" title="বের হয়েছে">${icon('userMinus')}</span>` : '';
    const inn = joined ? ` <span class="chg chg-in" title="যোগ হয়েছে">${icon('userPlus')}</span>` : '';
    return `<tr${cls} data-bidx="${i}" tabindex="0" title="বিস্তারিত দেখতে চাপুন"><td class="rank-cell">${bn(rank)}</td><td class="name-cell">${esc(name)}${crown}${out}${inn}</td><td>${bn(total)}</td></tr>`;
  }).join('');
  return `<table><tr><th>ক্রম</th><th>নাম</th><th>মোট স্কোর</th></tr>${rows}</table>`;
}

// Click a scoreboard row: each round the player took part in, with the character and that round's points.
function openBoardDetail(entry){
  if(!entry) return;
  closeBoardDetail();
  const list = (entry.rounds||[]).slice().sort((a,b)=>a.round-b.round);
  const sum = list.reduce((s,r)=>s+(r.pts||0),0);
  const rows = list.length
    ? list.map(r=>`<div class="bd-row">
        <span class="bd-round">${bn(r.round)}</span>
        <span class="bd-char">${r.character ? roleHTML(r.character) : '-'}</span>
        <span class="rd-pts ${r.pts>0?'rd-pos':r.pts<0?'rd-neg':'rd-zero'}">${rdFmt(r.pts)}</span>
      </div>`).join('')
    : '<p class="rd-empty">এই খেলোয়াড়ের রাউন্ডের তথ্য পাওয়া যায়নি।</p>';
  // How many times each character was held. Walks ROLE_LABEL, so a character added there shows up here too.
  const counts = {};
  list.forEach(r=>{ if(r.character) counts[r.character] = (counts[r.character]||0) + 1; });
  const countRows = Object.keys(ROLE_LABEL).filter(k=>counts[k]>0).map(k=>`<div class="bd-cnt">
        <span class="bd-char">${roleHTML(k)}</span>
        <span class="bd-cnt-val">${bn(counts[k]||0)} বার</span>
      </div>`).join('');
  const wrap = document.createElement('div');
  wrap.className = 'rd-wrap';
  wrap.id = 'boardDetail';
  wrap.innerHTML = `<div class="rd-box bd-box" role="dialog" aria-modal="true" aria-label="খেলোয়াড়ের রাউন্ড বিস্তারিত">
      <button type="button" class="rd-close" aria-label="বন্ধ করুন">✕</button>
      <div class="rd-head"><div class="rd-name">${esc(entry.name)}</div><div class="bd-sub">রাউন্ড ভিত্তিক বিস্তারিত</div></div>
      <div class="bd-cols"><span>রাউন্ড</span><span>চরিত্র</span><span>পয়েন্ট</span></div>
      <div class="rd-list">${rows}</div>
      <div class="bd-total"><span>মোট পয়েন্ট</span><span class="rd-pts ${sum>0?'rd-pos':sum<0?'rd-neg':'rd-zero'}">${rdFmt(sum)}</span></div>
      <div class="bd-title">চরিত্র অনুযায়ী</div>
      <div class="bd-grid">${countRows || '<p class="rd-empty">এখনও কোনো চরিত্র পাওয়া যায়নি।</p>'}</div>
    </div>`;
  wrap.onclick = e=>{ if(e.target===wrap) closeBoardDetail(); };
  wrap.querySelector('.rd-close').onclick = closeBoardDetail;
  document.body.appendChild(wrap);
  document.addEventListener('keydown', bdKey);
}
function bdKey(e){ if(e.key==='Escape') closeBoardDetail(); }
function closeBoardDetail(){
  const el = document.getElementById('boardDetail');
  if(el) el.remove();
  document.removeEventListener('keydown', bdKey);
}
function boardRowOpen(e){
  const tr = e.target.closest && e.target.closest('tr[data-bidx]');
  if(tr) openBoardDetail(boardRowsCache[+tr.dataset.bidx]);
}
document.addEventListener('click', boardRowOpen);
document.addEventListener('keydown', e=>{ if(e.key==='Enter' && e.target.closest && e.target.closest('tr[data-bidx]')) boardRowOpen(e); });

function renderScoreboard(){
  // Final scoreboard for the game that just finished.
  app.innerHTML = scoreboardPanel(`
    <h2>${icon('trophy')} স্কোরবোর্ড</h2>
    <div class="sb-meta"><span>মোট খেলোয়াড়: <b>${bn(boardList().length)} জন</b></span><span>মোট রাউন্ড: <b>${bn(state.round)}</b></span></div>
    <p class="muted" style="text-align:center;margin:0 0 8px;font-size:.92em">${dtText(Date.now())}</p>
    ${scoreboardTable(boardList())}`,
    `<button class="btn ghost" id="dlBoard">${icon('download')} স্কোরবোর্ড ডাউনলোড (JPG)</button>
     <button class="btn" id="home">${icon('home')} মূল মেনুতে</button>`);
  document.getElementById('dlBoard').onclick=()=>downloadScoreboardJPG('স্কোরবোর্ড', `মোট রাউন্ড: ${bn(state.round)}`, dtText(Date.now()), boardList(), `মোট খেলোয়াড়: ${bn(boardList().length)} জন`);
  document.getElementById('home').onclick=()=>{ state.screen='welcome'; render(); };
}

// Full scoreboard of a finished game from history; back returns to the history tab.
function renderHistoryBoard(id){
  const h = readHistory().find(x=>x.id===id);
  if(!h){ savesTab='history'; renderSaves(); return; }
  app.innerHTML = scoreboardPanel(`
    <h2>${icon('trophy')} খেলার স্কোরবোর্ড</h2>
    <div class="sb-meta"><span>মোট খেলোয়াড়: <b>${bn(h.board.length)} জন</b></span><span>মোট রাউন্ড: <b>${bn(h.rounds)}</b></span></div>
    <p class="muted" style="text-align:center;margin:0 0 8px;font-size:.92em">${dtText(h.finishedAt)}</p>
    ${scoreboardTable(h.board)}`,
    `<button class="btn ghost" id="dlBoard">${icon('download')} স্কোরবোর্ড ডাউনলোড (JPG)</button>
     <button class="btn" id="backHist">${icon('home')} ইতিহাসে ফিরুন</button>`);
  document.getElementById('dlBoard').onclick=()=>downloadScoreboardJPG('খেলার স্কোরবোর্ড', `মোট রাউন্ড: ${bn(h.rounds)}`, dtText(h.finishedAt), h.board, `মোট খেলোয়াড়: ${bn(h.board.length)} জন`);
  document.getElementById('backHist').onclick=()=>{ savesTab='history'; renderSaves(); };
}

/* ---------- Winter fog drifting down ---------- */
(function spawnFog(){
  for(let i=0;i<14;i++){
    const el = document.createElement('div');
    el.className = 'fog-puff';
    const w = 45+Math.random()*45, t = 16+Math.random()*14;
    el.style.width = w+'vmax';
    el.style.height = (w*.38)+'vmax';
    el.style.left = (Math.random()*120-40)+'vw';
    el.style.animationDuration = t+'s';
    el.style.animationDelay = (-Math.random()*t)+'s';
    document.body.appendChild(el);
  }
})();

// keyboard hint pill removed from the layout
render();

/* Subtle pointer parallax: foreground atmosphere and the background shift at different perceived depths. */
(function enableSceneParallax(){
  const scene = document.querySelector('.scene');
  if(!scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  const move = (x,y)=>{
    if(document.body.classList.contains('no-anim')) return;
    if(frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(()=>{
      const dx = (x / window.innerWidth - .5);
      const dy = (y / window.innerHeight - .5);
      scene.style.setProperty('--depth-x', `${(-dx*13).toFixed(1)}px`);
      scene.style.setProperty('--depth-y', `${(-dy*9).toFixed(1)}px`);
    });
  };
  window.addEventListener('pointermove', e=>move(e.clientX,e.clientY), {passive:true});
  window.addEventListener('pointerleave', ()=>{
    scene.style.setProperty('--depth-x','0px');
    scene.style.setProperty('--depth-y','0px');
  }, {passive:true});
})();

/* ---------- Round results: click a row to see why that player got their points ---------- */
const rdFmt = v => (v<0?'−':'') + bn(Math.abs(v));
function rdKey(e){ if(e.key==='Escape') closeRoundDetail(); }
function closeRoundDetail(){
  const el = document.getElementById('roundDetail');
  if(el) el.remove();
  document.removeEventListener('keydown', rdKey);
}
function openRoundDetail(pid){
  const p = state.players.find(x=>x.id===pid);
  if(!p) return;
  closeRoundDetail();
  // Positive points first, then zero, then deductions, so the sum reads naturally.
  const raw = p.breakdown || [];
  // Role points always come first; then positives, zeros, and deductions.
  const isRole = e=>e.label==='ভূমিকার পয়েন্ট';
  const entries = [
    ...raw.filter(isRole),
    ...raw.filter(e=>!isRole(e) && e.pts>0),
    ...raw.filter(e=>!isRole(e) && e.pts===0),
    ...raw.filter(e=>!isRole(e) && e.pts<0)
  ];
  const rows = entries.length
    ? entries.map(e=>`<div class="rd-row">
        <div class="rd-main"><div class="rd-label">${esc(e.label)}</div>${e.detail?`<div class="rd-detail">${esc(e.detail)}</div>`:''}</div>
        <div class="rd-pts ${e.pts>0?'rd-pos':e.pts<0?'rd-neg':'rd-zero'}">${rdFmt(e.pts)}</div>
      </div>`).join('')
    : '<p class="rd-empty">এই রাউন্ডের বিস্তারিত পাওয়া যায়নি।</p>';
  const wrap = document.createElement('div');
  wrap.className = 'rd-wrap';
  wrap.id = 'roundDetail';
  wrap.innerHTML = `<div class="rd-box" role="dialog" aria-modal="true" aria-label="পয়েন্টের বিস্তারিত">
      <button type="button" class="rd-close" aria-label="বন্ধ করুন">✕</button>
      <div class="rd-head"><div class="rd-name">${esc(p.name)}</div>${roleHTML(p.role)}</div>
      <div class="rd-list">${rows}</div>
      <div class="rd-sum">
        <div class="rd-final">এই রাউন্ডে প্রাপ্ত পয়েন্ট: <b>${rdFmt(p.roundScore||0)}</b></div>
      </div>
    </div>`;
  wrap.onclick = e=>{ if(e.target===wrap) closeRoundDetail(); };
  wrap.querySelector('.rd-close').onclick = closeRoundDetail;
  document.body.appendChild(wrap);
  document.addEventListener('keydown', rdKey);
}

/* ---------- কেউ বের হবে / কেউ যোগ হবে (3-dot menu, during a game) ---------- */
// Only one player can leave or join at a time. Leaving freezes that player's score
// (they stay on the scoreboard); the role count that goes down or up changes from now on.
const PC_LABEL = { grand:'নাতি-নাতনি', kidnapper:'ছেলেধরা', doctor:'হাতুড়ে ডাক্তার', pithachor:'পিঠাচোর', feriwala:'ফেরিওয়ালা' };
const PC_ICON  = { grand:'child', kidnapper:'kidnap', doctor:'doctor', pithachor:'pithachor', feriwala:'feriwala' };
let pcState = null;
function pcKey(e){ if(e.key==='Escape') closePlayerChange(); }
function closePlayerChange(){
  if(setupBefore){ Object.assign(state, setupBefore); setupBefore = null; }   // cancelled: put the old setup back
  const el = document.getElementById('playerChange');
  if(el) el.remove();
  document.removeEventListener('keydown', pcKey);
  pcState = null;
}
function pcShell(title, body){
  let wrap = document.getElementById('playerChange');
  if(!wrap){
    wrap = document.createElement('div');
    wrap.className = 'rd-wrap';
    wrap.id = 'playerChange';
    wrap.onclick = e=>{ if(e.target===wrap) closePlayerChange(); };
    document.body.appendChild(wrap);
    document.addEventListener('keydown', pcKey);
  }
  wrap.innerHTML = `<div class="rd-box pc-box" role="dialog" aria-modal="true">
      <button type="button" class="rd-close" aria-label="বন্ধ করুন">✕</button>
      <h3 class="pc-title">${title}</h3>
      ${body}
    </div>`;
  wrap.querySelector('.rd-close').onclick = closePlayerChange;
  return wrap;
}
const pcDoctor = () => (state.hasDoctor ? 1 : 0);
const pcGrand  = () => state.total - FIXED_ROLES - pcDoctor() - (state.hasPithaChor?1:0) - feriCount() - state.kCount;
const pcOpt = (kind, label, sub, disabled) =>
  `<button type="button" class="pc-opt" data-kind="${kind}" ${disabled?'disabled':''}>
     ${icon(PC_ICON[kind])}
     <span><span class="pc-label">${label}</span><span class="pc-sub">${sub}</span></span>
   </button>`;

function openPlayerChange(mode){
  if(mode==='leave') pcLeaveStep1(); else pcJoinStep1();
}

/* leave: 1) who  2) which kind is reduced  3) confirm */
function pcLeaveStep1(){
  // Everyone can leave, including দাদি and পুলিশ. Roles are picked again at the start of each round.
  const eligible = state.players;
  if(state.total - 1 < MIN_PLAYERS){
    pcShell('কেউ বের হবে', `<p class="pc-note">খেলায় কমপক্ষে ${bn(MIN_PLAYERS)} জন থাকতে হবে, তাই আর কেউ বের হতে পারবে না।</p>`);
    return;
  }
  const list = eligible.length
    ? eligible.map(p=>`<button type="button" class="pc-opt" data-pid="${p.id}">
        ${icon('userMinus')}<span><span class="pc-label">${esc(p.name)}</span><span class="pc-sub">${esc(ROLE_LABEL[p.role]||'চরিত্র নেই')} · মোট ${bn(p.total||0)}</span></span>
      </button>`).join('')
    : '<p class="pc-note">যাকে বের করা যাবে এমন কেউ নেই।</p>';
  const wrap = pcShell('কে বের হবে?', `<div class="pc-list">${list}</div>`);
  wrap.querySelectorAll('.pc-opt[data-pid]').forEach(b=>{
    b.onclick = ()=>{ pcState = { mode:'leave', pid:+b.dataset.pid }; pcLeaveStep2(); };
  });
}
function pcLeaveStep2(){
  const p = state.players.find(x=>x.id===pcState.pid);
  if(!p){ pcLeaveStep1(); return; }
  const grand = pcGrand(), kid = state.kCount;
  // after one leaves, each kind must still have at least one person
  const grandOk = grand - 1 >= 1, kidOk = kid - 1 >= 1;
  const docOption = (state.hasDoctor
    ? pcOpt('doctor', 'হাতুড়ে ডাক্তার কমবে', 'এখন ১ জন', false)
    : '') + (state.hasPithaChor
    ? pcOpt('pithachor', 'পিঠাচোর কমবে', 'এখন ১ জন', false)
    : '');
  const wrap = pcShell(`${esc(p.name)} কমবে, কোন ধরনের?`, `
    <div class="pc-list">
      ${pcOpt('grand', 'নাতি-নাতনি কমবে', `এখন ${bn(grand)} জন`, !grandOk)}
      ${pcOpt('kidnapper', 'ছেলেধরা কমবে', `এখন ${bn(kid)} জন`, !kidOk)}
      ${docOption}
    </div>
    <p class="pc-note">একবারে একজনই বের হতে পারবে, তাই একটাই ধরন কমবে।</p>
    <div class="pc-actions"><button type="button" class="btn ghost" id="pcBack">${icon('back')} ফিরে যান</button></div>`);
  wrap.querySelectorAll('.pc-opt[data-kind]').forEach(b=>{
    b.onclick = ()=>{ pcState.kind = b.dataset.kind; pcLeaveStep3(); };
  });
  wrap.querySelector('#pcBack').onclick = pcLeaveStep1;
}
function pcLeaveStep3(){
  const p = state.players.find(x=>x.id===pcState.pid);
  if(!p){ pcLeaveStep1(); return; }
  const wrap = pcShell('নিশ্চিত করুন', `
    <p class="pc-note">${esc(p.name)} বের হলে <b>${PC_LABEL[pcState.kind]}</b> একজন কমবে। তার স্কোর এখানেই থেমে যাবে, স্কোরবোর্ডে নাম থাকবে।</p>
    <div class="pc-actions">
      <button type="button" class="btn ghost" id="pcNo">${icon('back')} না, ফিরে যান</button>
      <button type="button" class="btn" id="pcYes">${icon('userMinus')} নিশ্চিত করুন</button>
    </div>`);
  wrap.querySelector('#pcNo').onclick = pcLeaveStep2;
  wrap.querySelector('#pcYes').onclick = applyLeave;
}
function applyLeave(){
  const p = state.players.find(x=>x.id===pcState.pid);
  if(!p){ closePlayerChange(); return; }
  state.retired = [...(state.retired||[]), { name:p.name, total:p.total||0, left:true, joined:!!p.joined, leftRound:state.round, rounds:p.rounds||[] }];
  state.players = state.players.filter(x=>x!==p);
  state.total -= 1;
  if(pcState.kind==='kidnapper') state.kCount -= 1;
  if(pcState.kind==='doctor') state.hasDoctor = false;
  if(pcState.kind==='pithachor') state.hasPithaChor = false;
  closePlayerChange();
  render();
}

/* সেটআপ চেঞ্জ (round results screen): the same role cards as the setup step, in a popup.
   Edits show live while the popup is open. Cancel (×, Esc, backdrop, or "ফিরে যান" on the
   confirm step) puts the old setup back. Confirm keeps the new one. The round that just
   finished is already scored and roles reset at the next round, so the new setup is used from there. */
const SETUP_KEYS = ['invMin','discMin','hasDoctor','hasPithaChor','pcCount','ferCount','kCount','kManual'];
let setupBefore = null;   // values from before the popup opened; restored on cancel
function openSetupChange(){
  setupBefore = {};
  SETUP_KEYS.forEach(k => setupBefore[k] = state[k]);
  showSetupEditor();
}
function showSetupEditor(){
  clampRoles();
  const wrap = pcShell('সেটআপ চেঞ্জ', `<div class="sc-body">${roleStackHTML()}</div>
    <div class="pc-actions"><button type="button" class="btn" id="scSave">${icon('safe')} সেভ করুন</button></div>`);
  const box = wrap.querySelector('.rd-box');
  box.classList.add('sc-box');
  const redraw = () => {
    const y = box.scrollTop;
    clampRoles();
    wrap.querySelector('.sc-body').innerHTML = roleStackHTML();
    wireRoleStack(redraw);
    box.scrollTop = y;
  };
  wireRoleStack(redraw);
  wrap.querySelector('#scSave').onclick = showSetupConfirm;
}
// Human-readable setup items, used to list what changes on the confirm step.
const SETUP_LABELS = {
  invMin:       ['তদন্তের সময়',     v => bn(v) + ' মিনিট'],
  discMin:      ['আলোচনার সময়',     v => bn(v) + ' মিনিট'],
  hasDoctor:    ['হাতুড়ে ডাক্তার',   v => v ? 'আছে' : 'নেই'],
  hasPithaChor: ['পিঠাচোর',          v => v ? 'আছে' : 'নেই'],
  pcCount:      ['পিঠা চুরির সংখ্যা', v => bn(v) + ' বার'],
  ferCount:     ['ফেরিওয়ালা',        v => bn(v) + ' জন'],
  kCount:       ['ছেলেধরা',           v => bn(v) + ' জন'],
};
// Compares the setup with the one from before the popup opened. Returns one row per change.
function setupChangeRows(){
  const rows = [];
  Object.keys(SETUP_LABELS).forEach(k=>{
    if(setupBefore[k] === state[k]) return;
    const [lbl, fmt] = SETUP_LABELS[k];
    rows.push({ lbl, from: fmt(setupBefore[k]), to: fmt(state[k]) });
  });
  // Grandchildren are not stored: they are what is left of the players, so work them out both ways.
  const gBefore = state.total - FIXED_ROLES - (setupBefore.hasDoctor ? 1 : 0) - (setupBefore.hasPithaChor ? 1 : 0)
                  - (setupBefore.ferCount || 0) - (setupBefore.kCount || 0);
  const gNow = grandchildCount();
  if(gBefore !== gNow) rows.push({ lbl: 'নাতি-নাতনি', from: bn(gBefore) + ' জন', to: bn(gNow) + ' জন' });
  return rows;
}
function showSetupConfirm(){
  const rows = setupChangeRows();
  const list = rows.length
    ? `<div class="pc-list">${rows.map(r=>`<div class="pc-opt pc-static"><span><span class="pc-label">${esc(r.lbl)}</span><span class="pc-sub">${esc(r.from)} → <b>${esc(r.to)}</b></span></span></div>`).join('')}</div>`
    : '<p class="pc-note">কোনো পরিবর্তন হয়নি।</p>';
  const wrap = pcShell('নিশ্চিত করুন', `
    <p class="pc-note">এই পরিবর্তনগুলো পরের রাউন্ড থেকে কার্যকর হবে:</p>
    ${list}
    <p class="pc-note warn">এই সেটআপ সেভ হবে। পরের রাউন্ড এই সেটআপ অনুযায়ী চলবে।</p>
    <div class="pc-actions">
      <button type="button" class="btn ghost" id="scNo">${icon('back')} ফিরে যান</button>
      <button type="button" class="btn" id="scYes">${icon('safe')} নিশ্চিত করুন</button>
    </div>`);
  wrap.querySelector('#scNo').onclick = showSetupEditor;
  wrap.querySelector('#scYes').onclick = ()=>{ setupBefore = null; closePlayerChange(); };
}

// Warning popup: red text, a confirm button, and a way back.
function pcWarn(title, message, okLabel, onOk, onBack){
  const wrap = pcShell(title, `
    <p class="pc-note warn">${message}</p>
    <div class="pc-actions">
      <button type="button" class="btn ghost" id="pcBack">${icon('back')} নাম বদলাই</button>
      <button type="button" class="btn" id="pcOk">${icon('safe')} ${okLabel}</button>
    </div>`);
  wrap.querySelector('#pcBack').onclick = ()=>{ closePlayerChange(); if(onBack) onBack(); };
  wrap.querySelector('#pcOk').onclick = ()=>{ onOk(); closePlayerChange(); }; // run first: onOk may still need pcState
}

/* join: 1) which kind is added  2) name  */
function pcJoinStep1(){
  const grand = pcGrand(), kid = state.kCount;
  // Doctor is optional: 0 or 1 only. When one already exists the option stays visible but disabled.
  const doctorOption = state.hasDoctor
    ? pcOpt('doctor', 'হাতুড়ে ডাক্তার যোগ হবে', 'আছে, একজনের বেশি থাকতে পারবে না', true)
    : pcOpt('doctor', 'হাতুড়ে ডাক্তার যোগ হবে', 'এখন ০ জন → ১ জন', false);
  const pithaOption = (state.hasPithaChor || canHavePithaChor())
    ? pcOpt('pithachor', 'পিঠাচোর যোগ হবে', state.hasPithaChor ? 'আছে, একজনের বেশি থাকতে পারবে না' : 'এখন ০ জন → ১ জন', !!state.hasPithaChor)
    : '';
  const fer = feriCount(), ferFull = fer >= feriwalaMax();
  const feriOption = pcOpt('feriwala', 'ফেরিওয়ালা যোগ হবে', ferFull ? 'জায়গা নেই' : `এখন ${bn(fer)} জন → ${bn(fer+1)} জন`, ferFull);
  const wrap = pcShell('কে যোগ হবে?', `
    <div class="pc-list">
      ${pcOpt('grand', 'নাতি-নাতনি যোগ হবে', `এখন ${bn(grand)} জন → ${bn(grand+1)} জন`, false)}
      ${pcOpt('kidnapper', 'ছেলেধরা যোগ হবে', `এখন ${bn(kid)} জন → ${bn(kid+1)} জন`, false)}
      ${doctorOption}
      ${feriOption}
      ${pithaOption}
    </div>
    <p class="pc-note">নতুন খেলোয়াড়ের স্কোর এখান থেকেই শুরু হবে।</p>`);
  wrap.querySelectorAll('.pc-opt[data-kind]').forEach(b=>{
    b.onclick = ()=>{ pcState = { mode:'join', kind: b.dataset.kind }; pcJoinStep2(); };
  });
}
function pcJoinStep2(){
  const label = PC_LABEL[pcState.kind];
  const suggested = DEFAULT_NAME(state.players.length);
  const wrap = pcShell(`নতুন ${label}`, `
    <label class="pc-label" for="pcName">নতুন খেলোয়াড়ের নাম</label>
    <input type="text" id="pcName" class="pc-input" maxlength="12" placeholder="${esc(suggested)}" autocomplete="off">
    <div class="pc-actions">
      <button type="button" class="btn ghost" id="pcBack">${icon('back')} ফিরে যান</button>
      <button type="button" class="btn" id="pcYes">${icon('userPlus')} যোগ করুন</button>
    </div>`);
  const input = wrap.querySelector('#pcName');
  setTimeout(()=>input.focus(), 50);
  wrap.querySelector('#pcBack').onclick = pcJoinStep1;
  wrap.querySelector('#pcYes').onclick = ()=>{
    const name = (input.value||'').trim() || suggested;
    const key = pcNorm(name);
    const left = (state.retired||[]).find(r=>pcNorm(r.name)===key);
    const active = state.players.some(p=>pcNorm(p.name)===key);
    if(left){
      pcWarn('ওই নামে আগে কেউ ছিল',
        `${esc(name)} নামে আগে একজন খেলোয়াড় ছিল${left.leftRound ? ` (রাউন্ড ${bn(left.leftRound)} পর্যন্ত খেলে বের হয়েছিল)` : ''}। তার স্কোর ছিল ${bn(left.total||0)}। নতুন খেলোয়াড় ওই স্কোর থেকেই শুরু করবে, এবং তার আগের রাউন্ডগুলোর বিস্তারিতও এই খেলোয়াড়ের সঙ্গে যুক্ত থাকবে।`,
        'এই নামেই রাখুন', ()=>applyJoin(name, left), ()=>pcJoinStep2());
    } else if(active){
      pcWarn('একই নাম আছে',
        `${esc(name)} নামে ইতিমধ্যে একজন খেলছে। তবুও রাখলে ওই নামেই স্কোর যোগ হবে।`,
        'তবুও রাখুন', ()=>applyJoin(name, null), ()=>pcJoinStep2());
    } else applyJoin(name, null);
  };
  input.onkeydown = e=>{ if(e.key==='Enter') wrap.querySelector('#pcYes').click(); };
}
function applyJoin(name, left){
  const nextId = state.players.reduce((m,p)=>Math.max(m, +p.id||0), -1) + 1;
  // Same name as someone who left: the new player continues that name's score.
  const startTotal = left ? (left.total||0) : 0;
  // The earlier rounds of this name come along, so the round details add up to the starting score.
  const carried = left ? (left.rounds||[]).map(r=>({...r})) : [];
  if(left) state.retired = (state.retired||[]).filter(r=>r!==left);
  state.players.push({ id:nextId, name, role:null, coin:null, total:startTotal, verdict:null, roundScore:0,
                       medicine:false, cardSeen:false, payToPolice:0, handover:0, joined:true, joinedRound:state.round, rounds:carried });
  state.total += 1;
  if(pcState.kind==='kidnapper') state.kCount += 1;
  if(pcState.kind==='doctor') state.hasDoctor = true;
  if(pcState.kind==='pithachor') state.hasPithaChor = true;
  if(pcState.kind==='feriwala') state.ferCount = feriCount() + 1;
  closePlayerChange();
  render();
}


/* ===================== রাউন্ডের বিবরণ (৩-ডট মেনু) ===================== */
// Role counts the round is set up with. A character change only swaps two players' roles, so these never change.
function roundDetailCounts(){
  return [
    ['nani', 1],
    ['police', 1],
    ['doctor', state.hasDoctor ? 1 : 0],
    ['grandchild', pcGrand()],
    ['kidnapper', state.kCount],
    ['feriwala', feriCount()],
    ['pithachor', state.hasPithaChor ? 1 : 0]
  ];
}
let rdFrom = null;   // the player whose character is being changed (first tap on বদল)

function liveKey(e){ if(e.key === 'Escape') closeLiveInfo(); }
function closeLiveInfo(){
  const el = document.getElementById('liveInfo');
  if(el) el.remove();
  document.removeEventListener('keydown', liveKey);
  rdFrom = null;
}
function openLiveInfo(){
  closeLiveInfo();
  const wrap = document.createElement('div');
  wrap.className = 'rd-wrap';
  wrap.id = 'liveInfo';
  wrap.onclick = e=>{ if(e.target === wrap) closeLiveInfo(); };
  document.body.appendChild(wrap);
  document.addEventListener('keydown', liveKey);
  renderLiveInfo();
}

function renderLiveInfo(note){
  const wrap = document.getElementById('liveInfo');
  if(!wrap) return;
  // Once the results are shown, the round is decided: characters can no longer be changed.
  const locked = state.screen === 'results';
  // Every row uses the same three columns (name | value | action), so the spacing matches across rows.
  const charRows = roundDetailCounts().filter(([,n])=>n>0).map(([k,n])=>
    `<div class="rd-row"><span class="rd-name">${roleHTML(k)}</span><span class="rd-val">${bn(n)} জন</span><span></span></div>`).join('');
  const playerRows = state.players.map(p=>{
    // A character that is not revealed yet leaves its cells empty.
    const role = p.role ? `<span class="rd-role">${roleHTML(p.role)}</span>` : `<span class="rd-role"></span>`;
    // Read-only view: no change controls here, the spacer keeps the columns aligned.
    const btn = `<span></span>`;
    return `<div class="rd-row"><span class="rd-name">${esc(p.name)}</span>${role}${btn}</div>`;
  }).join('');
  wrap.innerHTML = `<div class="rd-box" role="dialog" aria-modal="true">
      <button type="button" class="rd-close" aria-label="বন্ধ করুন">✕</button>
      <div class="rd-head"><span class="rd-badge">রাউন্ড ${bn(state.round)} চলছে</span><div class="rd-sub">মোট খেলোয়াড়: ${bn(state.total)} জন</div></div>
      <div class="rd-section">এই রাউন্ডে কত জন কোন ক্যারেক্টার</div>
      <div class="rd-list">${charRows}</div>
      <div class="rd-section">কে কোন ক্যারেক্টার পেয়েছে</div>
      <div class="rd-list">${playerRows}</div>
      ${note ? `<p class="rd-note">${note}</p>` : ''}
    </div>`;
  wrap.querySelector('.rd-close').onclick = closeLiveInfo;
}

// Only these characters can be changed from the round details; the others fix the pitha/poison count.
const NON_PICK_CHARS = ['grandchild','kidnapper','pithachor'];
// Step 1: choose the character this player should take. Each option shows how many of it are held now.
function openCharPicker(pid){
  const p = state.players.find(x=>x.id===pid);
  if(!p) return;
  const rows = roundDetailCounts().filter(([r,n])=>n>0 && NON_PICK_CHARS.includes(r)).map(([r,n])=>{
    const isOwn = p.role === r;
    const held = state.players.filter(x=>x.role===r && x.id!==pid).length;
    const sub = isOwn ? 'এখন এই ক্যারেক্টার' : `${bn(held)}/${bn(n)} জন`;
    return `<button type="button" class="pc-opt" data-role="${r}" ${isOwn?'disabled':''}>${icon(ROLE_ICON[r])}<span><span class="pc-label">${ROLE_LABEL[r]}</span><span class="pc-sub">${sub}</span></span></button>`;
  }).join('');
  const wrap = pcShell(`${esc(p.name)}-এর ক্যারেক্টার`, `<p class="pc-note">দাদি, পুলিশ, ডাক্তার ও ফেরিওয়ালা রাউন্ড শুরুতেই ঠিক হয়, তাই এখানে বদলানো যায় না।</p><div class="pc-list">${rows}</div>`);
  wrap.querySelectorAll('.pc-opt[data-role]').forEach(b=>{
    if(b.disabled) return;
    b.onclick = ()=>{
      const r = b.dataset.role;
      const needed = roundDetailCounts().find(([k])=>k===r)[1];
      const held = state.players.filter(x=>x.role===r && x.id!==pid).length;
      // A free slot is taken directly; a full one needs someone to step out first.
      if(held < needed) confirmMove(p, r, null);
      else openHolderPicker(p, r);
    };
  });
}

// Step 2 (only when the character is full): choose who steps out of it.
function openHolderPicker(p, r){
  const holders = state.players.filter(x=>x.role===r && x.id!==p.id);
  const list = holders.map(h=>`<button type="button" class="pc-opt" data-pid="${h.id}"><span><span class="pc-label">${esc(h.name)}</span><span class="pc-sub">${ROLE_LABEL[r]} থেকে সরবে</span></span></button>`).join('');
  const wrap = pcShell(`${ROLE_LABEL[r]} থেকে কাকে সরাবেন?`,
    `<p class="pc-note">${ROLE_LABEL[r]}-এর সংখ্যা এখন পূর্ণ, তাই একজনকে সরাতে হবে।</p><div class="pc-list">${list}</div>`);
  wrap.querySelectorAll('.pc-opt').forEach(b=>{
    b.onclick = ()=>{
      const h = state.players.find(x=>x.id===+b.dataset.pid);
      if(h) confirmMove(p, r, h);
    };
  });
}

// Final step: confirm the change. If someone stepped out (h), their character becomes empty.
function confirmMove(p, r, h){
  const from = p.role ? ROLE_LABEL[p.role] : 'ভূমিকা নেই';
  const extra = h ? `<p class="pc-note">${esc(h.name)} আর ${ROLE_LABEL[r]} থাকবে না, তার ভূমিকা খালি হবে।</p>` : '';
  const wrap = pcShell('ক্যারেক্টার বদল', `
    <p class="pc-note">${esc(p.name)}-এর ক্যারেক্টার ${from} থেকে <b>${ROLE_LABEL[r]}</b> হবে।</p>${extra}
    <div class="pc-actions">
      <button type="button" class="btn ghost" id="rdNo">না</button>
      <button type="button" class="btn" id="rdYes">হ্যাঁ, বদলাও</button>
    </div>`);
  wrap.querySelector('#rdNo').onclick = ()=>{ closePlayerChange(); };
  wrap.querySelector('#rdYes').onclick = ()=>{
    if(h){ h.role = null; h.autoRole = false; h.preset = false; }
    p.role = r; p.autoRole = false; p.preset = true;
    closePlayerChange();
    saveGame();
    renderLiveInfo('ক্যারেক্টার বদলানো হয়েছে।');
  };
}

/* ===================== ফোনে ট্রান্সফার (export) ও ইম্পোর্ট ===================== */
const TRANSFER_PREFIX = 'SHP1.';

// Copy of the game at a given moment (roles included), so nothing is shared with the live state.
function snapOf(src){
  return JSON.parse(JSON.stringify({
    round: src.round, total: src.total, kCount: src.kCount, ferCount: src.ferCount || 0, hasPithaChor: !!src.hasPithaChor, pcCount: src.pcCount || 0, hasDoctor: !!src.hasDoctor, invMin: src.invMin, discMin: src.discMin,
    players: src.players || [], retired: src.retired || []
  }));
}

// The game as it stood after the last FINISHED round.
// - while a round is running: the copy taken when the previous round was finished
// - on the results screen: the current state (this round is finished)
// Players who left during the running round are shown as left; players who joined in it are shown as present.
function completedBase(){
  let base;
  if(state.screen === 'results' || !state.doneSnap){
    base = snapOf(state);
    base.round = state.screen === 'results' ? state.round : Math.max(0, state.round - 1);
  } else {
    base = JSON.parse(JSON.stringify(state.doneSnap));
  }
  const done = base.round;
  (state.retired || []).filter(r => (r.leftRound || 0) > done).forEach(r => {
    const k = pcNorm(r.name);
    base.players = base.players.filter(p => pcNorm(p.name) !== k);
    if(!base.retired.some(x => pcNorm(x.name) === k)) base.retired.push({ name:r.name, total:r.total||0, leftRound:r.leftRound });
  });
  const baseIds = new Set(base.players.map(p => p.id));
  (state.players || []).forEach(p => {
    if(!baseIds.has(p.id) && (p.joinedRound || 0) > done)
      base.players.push({ id:p.id, name:p.name, total:p.total||0, role:null, joined:true });
  });
  base.kCount = state.kCount;          // settings as they are now
  base.ferCount = feriCount();
  base.hasDoctor = !!state.hasDoctor;
  base.hasPithaChor = !!state.hasPithaChor;
  base.pcCount = state.pcCount || 0;
  base.invMin = state.invMin;
  base.discMin = state.discMin;
  base.total = base.players.length;
  return base;
}

function buildPayload(base){
  return {
    v: 1,
    round: base.round,
    createdAt: Date.now(),
    settings: { total: base.players.length, kCount: base.kCount || 0, ferCount: base.ferCount || 0, hasDoctor: !!base.hasDoctor, hasPithaChor: !!base.hasPithaChor, pcCount: base.pcCount || 0, invMin: base.invMin || INV_MIN, discMin: base.discMin || DISC_MIN },
    players: base.players.map(p => ({ name: p.name || '', total: p.total || 0, role: p.role || null, joined: !!p.joined })),
    retired: base.retired.map(r => ({ name: r.name || '', total: r.total || 0, leftRound: r.leftRound || base.round }))
  };
}

const TRANSFER_PREFIX_Z = 'SHP2.';   // same data, deflate-compressed (shorter QR code)
const b64urlEncode = bytes => {
  let bin=''; bytes.forEach(x=>{ bin += String.fromCharCode(x); });
  return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
};
const b64urlDecode = str => {
  let b64 = String(str).replace(/-/g,'+').replace(/_/g,'/');
  while(b64.length % 4) b64 += '=';
  return Uint8Array.from(atob(b64), c=>c.charCodeAt(0));
};
async function streamThrough(bytes, transform){
  const out = new Blob([bytes]).stream().pipeThrough(transform);
  return new Uint8Array(await new Response(out).arrayBuffer());
}
async function encodeTransfer(payload){
  const json = new TextEncoder().encode(JSON.stringify(payload));
  if(typeof CompressionStream !== 'undefined'){
    try{
      const z = await streamThrough(json, new CompressionStream('deflate-raw'));
      if(z.length < json.length) return TRANSFER_PREFIX_Z + b64urlEncode(z);
    }catch(e){}
  }
  return TRANSFER_PREFIX + b64urlEncode(json);
}
async function decodeTransfer(text){
  const t = String(text || '').replace(/\s+/g, '');
  const compressed = t.startsWith(TRANSFER_PREFIX_Z);
  if(!compressed && !t.startsWith(TRANSFER_PREFIX)) return { ok:false, err:'এটি এই গেমের কোড নয়।' };
  try{
    let bytes = b64urlDecode(t.slice(compressed ? TRANSFER_PREFIX_Z.length : TRANSFER_PREFIX.length));
    if(compressed) bytes = await streamThrough(bytes, new DecompressionStream('deflate-raw'));
    const p = JSON.parse(new TextDecoder().decode(bytes));
    if(p.v !== 1 || !Array.isArray(p.players) || !p.settings || !p.players.length) throw new Error('shape');
    return { ok:true, payload:{
      v:1,
      round: +p.round || 0,
      settings: { total:+p.settings.total||0, kCount:+p.settings.kCount||0, ferCount:+p.settings.ferCount||0, hasDoctor:!!p.settings.hasDoctor, hasPithaChor:!!p.settings.hasPithaChor, pcCount:+p.settings.pcCount||0, invMin:+p.settings.invMin||INV_MIN, discMin:+p.settings.discMin||DISC_MIN },
      players: p.players.map(x => ({ name:String(x.name||'').slice(0,40), total:+x.total||0, role:x.role||null, joined:!!x.joined })),
      retired: (p.retired || []).map(x => ({ name:String(x.name||'').slice(0,40), total:+x.total||0, leftRound:+x.leftRound||0 }))
    }};
  }catch(e){
    return { ok:false, err:'কোডটি পড়া যাচ্ছে না। পুরো কোডটি ঠিকভাবে নিন।' };
  }
}

// QR code as an SVG string (ECC level M). Returns '' if the text is too long for a QR code.
function qrSVG(text){
  try{
    const q = new QRGEN(-1, QRECL.M);
    q.addData(text); q.make();
    const n = q.getModuleCount(), Q = 4, size = n + 2*Q;
    let d = '';
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d += `M${c+Q} ${r+Q}h1v1h-1z`;
    return `<svg class="tr-qr-svg" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="কিউআর কোড"><rect width="${size}" height="${size}" fill="#fff"/><path fill="#1f3d1f" d="${d}"/></svg>`;
  }catch(e){ return ''; }
}

// Shared summary block: settings, rounds, and the player list with scores and the "left" mark.
function summaryRows(round, settings, players, retired, markFn){
  const n = players.length, m = retired.length;
  const grand = Math.max(0, n - FIXED_ROLES - (settings.hasDoctor ? 1 : 0) - (settings.hasPithaChor ? 1 : 0) - (settings.ferCount||0) - settings.kCount);
  return `
    <div class="tr-card">
      <h3>খেলার সেটিং</h3>
      <div class="tr-kv"><span>তদন্তের সময়</span><b>${bn(settings.invMin)} মিনিট</b></div>
      <div class="tr-kv"><span>দাদির সিদ্ধান্তের সময়</span><b>${bn(settings.discMin || DISC_MIN)} মিনিট</b></div>
      <div class="tr-kv"><span>দাদি · পুলিশ</span><b>${bn(1)} জন · ${bn(1)} জন</b></div>
      <div class="tr-kv"><span>ছেলেধরা</span><b>${bn(settings.kCount)} জন</b></div>
      ${settings.ferCount ? '<div class="tr-kv"><span>ফেরিওয়ালা</span><b>' + bn(settings.ferCount) + ' জন</b></div>' : ''}
      <div class="tr-kv"><span>নাতি-নাতনি</span><b>${bn(grand)} জন</b></div>
      <div class="tr-kv"><span>হাতুড়ে ডাক্তার</span><b>${settings.hasDoctor ? 'আছে' : 'নেই'}</b></div>
      <div class="tr-kv"><span>পিঠাচোর</span><b>${settings.hasPithaChor ? 'আছে' : 'নেই'}</b></div>
    </div>
    <div class="tr-card">
      <h3>খেলার অবস্থা</h3>
      <div class="tr-kv"><span>শেষ হওয়া রাউন্ড</span><b>${round ? bn(round) : 'এখনো শেষ হয়নি'}</b></div>
      <div class="tr-kv"><span>পরের রাউন্ড</span><b>${bn(round + 1)}</b></div>
      <div class="tr-kv"><span>মোট কতজন ছিল</span><b>${bn(n + m)} জন</b></div>
      <div class="tr-kv"><span>বর্তমানে খেলছে</span><b>${bn(n)} জন</b></div>
    </div>
    <div class="tr-card">
      <h3>খেলোয়াড়</h3>
      ${players.map((p,i)=>{
        const left = markFn ? markFn.isLeft(i) : false;
        const tag = markFn
          ? `<button type="button" class="tr-status ${left?'leave':'play'}" data-i="${i}">${icon(left?'userMinus':'userPlus')} ${left?'বের হয়েছে':'খেলছে'}</button>`
          : `<span class="tr-status play">${icon('userPlus')} খেলছে</span>`;
        return `<div class="tr-row ${left?'gone':''}"><span class="tr-no">${bn(i+1)}</span><span class="tr-name">${esc(p.name)}</span><span class="tr-score">${bn(p.total||0)}</span>${tag}</div>`;
      }).join('')}
      ${retired.map((r,j)=>`<div class="tr-row gone"><span class="tr-no">${bn(players.length+j+1)}</span><span class="tr-name">${esc(r.name)}</span><span class="tr-score">${bn(r.total||0)}</span><span class="tr-status leave">${icon('userMinus')} আগেই বের হয়েছে</span></div>`).join('')}
    </div>`;
}

async function renderTransfer(){
  const base = completedBase();
  const payload = buildPayload(base);
  let trCodeText = '';          // the code is copied from here; it is never shown on screen
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="${esc(state.returnTo || 'roundRoles')}">
    <div class="setup-scroll tr-wrap">
      <h2>${icon('transfer')} ফোনে ট্রান্সফার</h2>
      <p class="imp-intro">অন্য ফোনের <b>আগের খেলা → ইম্পোর্ট</b> থেকে <b>QR স্ক্যান</b> করুন। সব তথ্য সেখানে চলে যাবে।</p>
      <p class="imp-intro">শেষ হওয়া রাউন্ড পর্যন্ত স্কোর নেওয়া হয়েছে।</p>
      <div class="tr-card tr-qr-card">
        <div id="trQR" class="tr-qr"><span class="muted">QR তৈরি হচ্ছে…</span></div>
      </div>
      <section class="tr-card tr-copy">
        <button type="button" class="disclose" id="trShowCode" aria-expanded="false" aria-controls="trCodeWrap"><span>কোড কপি করুন (QR স্ক্যান না হলে)</span>${icon('chev')}</button>
        <div id="trCodeWrap" class="disclose-body" hidden>
          <p class="tr-p">কপি বাটনে চাপলে কোড কপি হবে। সেটি অন্য ফোনের ইম্পোর্ট পাতায় পেস্ট করুন।</p>
          <button type="button" class="btn ghost" id="trCopy">${icon('copy')} কপি করুন</button>
          <p class="muted tr-msg" id="trCopyMsg"></p>
        </div>
      </section>
      ${summaryRows(payload.round, payload.settings, payload.players, payload.retired, null)}
    </div>
  </section>`;
  wireBack();
  const code = await encodeTransfer(payload);
  if(!document.getElementById('trQR')) return;   // the player already left this screen
  const svg = qrSVG(code);
  document.getElementById('trQR').innerHTML = svg
    ? svg
    : `<span class="muted">এই খেলার তথ্য একটি QR কোডে ধরছে না।</span>`;
  trCodeText = code;
  const showBtn = document.getElementById('trShowCode');
  if(showBtn) showBtn.onclick = ()=>{
    const wrap = document.getElementById('trCodeWrap');
    if(!wrap) return;
    wrap.hidden = !wrap.hidden;
    showBtn.setAttribute('aria-expanded', String(!wrap.hidden));
  };
  const copyBtn = document.getElementById('trCopy');
  if(copyBtn) copyBtn.onclick = async ()=>{
    const msgEl = document.getElementById('trCopyMsg');
    if(!trCodeText) return;
    const done = ()=>{ if(msgEl) msgEl.textContent = 'কপি হয়েছে। এখন অন্য ফোনের ইম্পোর্ট পাতায় পেস্ট করুন।'; };
    try{
      await navigator.clipboard.writeText(trCodeText);
      done();
    }catch(e){
      // fallback for browsers that block the clipboard API
      const t = document.createElement('textarea');
      t.value = trCodeText; t.setAttribute('readonly',''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      let ok = false;
      try{ ok = document.execCommand('copy'); }catch(_){}
      t.remove();
      if(msgEl) msgEl.textContent = ok ? 'কপি হয়েছে। এখন অন্য ফোনের ইম্পোর্ট পাতায় পেস্ট করুন।' : 'কপি করা যায়নি, আবার চেষ্টা করুন।';
    }
  };
}

/* ---------- Import tab (in আগের খেলা) ---------- */
function importBodyHTML(){
  const head = `
    <p class="imp-intro">অন্য ফোনের <b>ফোনে ট্রান্সফার</b> স্ক্রিন থেকে কোড নিন।</p>
    <section class="tr-card">
      <h3 class="tr-h">${icon('magnify')} ক্যামেরা দিয়ে স্ক্যান</h3>
      <p class="tr-p">অন্য ফোনের QR কোডটি ক্যামেরার সামনে ধরুন।</p>
      <div class="tr-stack">
        <button type="button" class="btn" id="impScan">${icon('magnify')} ক্যামেরা চালু করুন</button>
        <button type="button" class="btn ghost" id="impPhoto">${icon('download')} QR-এর ছবি থেকে</button>
      </div>
    </section>
    <section class="tr-card">
      <button type="button" class="disclose" id="impShowPaste" aria-expanded="false" aria-controls="impPasteWrap">
        <span>কোড পেস্ট করুন</span>${icon('chev')}
      </button>
      <div id="impPasteWrap" class="disclose-body" hidden>
        <p class="tr-p">ক্যামেরায় স্ক্যান না হলে, "কোড কপি করুন" দিয়ে নেওয়া লেখাটি এখানে পেস্ট করুন।</p>
        <textarea class="tr-code" id="impCode" rows="4" placeholder="এখানে কোড পেস্ট করুন"></textarea>
        <button type="button" class="btn" id="impPasteGo">${icon('play')} কোড ইম্পোর্ট করুন</button>
      </div>
    </section>
    <input type="file" id="impPhotoInput" accept="image/*" hidden>
    <p class="muted tr-msg" id="impErr"></p>`;
  if(!importDraft) return head;
  const d = importDraft, p = d.payload;
  const active = p.players.filter((_,i)=>!d.left.has(i));
  const ok = active.length >= MIN_PLAYERS;
  return head + `
    ${summaryRows(p.round, p.settings, p.players, p.retired, { isLeft: i => d.left.has(i) })}
    <p class="muted" style="text-align:center">যে যে খেলোয়াড় এখন বের হয়ে গেছে, তার নামের পাশের চিহ্নে একবার চাপ দিন। সে বের হয়েছে বলে চিহ্নিত হবে।</p>
    <p class="muted" style="text-align:center">এখন খেলছে <b>${bn(active.length)}</b> জন${ok ? '' : `। শুরু করতে কমপক্ষে ${bn(MIN_PLAYERS)} জন লাগবে।`}</p>
    <button type="button" class="btn" id="impStart" ${ok ? '' : 'disabled'}>${icon('play')} এই খেলা শুরু করুন</button>
    <button type="button" class="btn ghost" id="impCancel" style="margin-top:8px">${icon('back')} বাতিল</button>`;
}

function wireImport(){
  const scanBtn = document.getElementById('impScan');
  if(!scanBtn) return;
  scanBtn.onclick = ()=> openScanner();
  document.getElementById('impPhoto').onclick = ()=> document.getElementById('impPhotoInput').click();
  document.getElementById('impPhotoInput').onchange = async e=>{
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    if(!('BarcodeDetector' in window)){ setImpErr(NO_SCAN_MSG); return; }
    try{
      const bmp = await createImageBitmap(f);
      const codes = await new BarcodeDetector({ formats:['qr_code'] }).detect(bmp);
      const hit = codes.find(c => c.rawValue && c.rawValue.startsWith('SHP'));
      if(hit) importFromText(hit.rawValue); else setImpErr('ছবিতে QR কোড পাওয়া যায়নি।');
    }catch(err){ setImpErr('ছবিটি পড়া যায়নি।'); }
  };
  const showPaste = document.getElementById('impShowPaste');
  if(showPaste) showPaste.onclick = ()=>{
    const wrap = document.getElementById('impPasteWrap');
    if(!wrap) return;
    wrap.hidden = !wrap.hidden;
    showPaste.setAttribute('aria-expanded', String(!wrap.hidden));
    if(!wrap.hidden){ const box = document.getElementById('impCode'); if(box) box.focus(); }
  };
  const pasteBtn = document.getElementById('impPasteGo');
  if(pasteBtn) pasteBtn.onclick = async ()=>{
    const box = document.getElementById('impCode');
    const text = box ? box.value.trim() : '';
    if(!text){ setImpErr('আগে কোডটি পেস্ট করুন।'); return; }
    setImpErr('');
    await importFromText(text);
  };
  document.querySelectorAll('.tr-status[data-i]').forEach(b=>{
    b.onclick = ()=>{
      if(!importDraft) return;
      const i = +b.dataset.i;
      if(importDraft.left.has(i)) importDraft.left.delete(i); else importDraft.left.add(i);
      rerender(renderSaves);
    };
  });
  const start = document.getElementById('impStart');
  if(start) start.onclick = startImported;
  const cancel = document.getElementById('impCancel');
  if(cancel) cancel.onclick = ()=>{ importDraft = null; rerender(renderSaves); };
}
// Read a scanned code into the import preview.
async function importFromText(text){
  const r = await decodeTransfer(text);
  if(!r.ok){ setImpErr(r.err); return false; }
  importDraft = { payload: r.payload, left: new Set() };
  rerender(renderSaves);
  return true;
}
function setImpErr(msg){ const e = document.getElementById('impErr'); if(e) e.textContent = msg || ''; }

const NO_SCAN_MSG = 'এই ব্রাউজারে ক্যামেরা দিয়ে QR পড়া যায় না। Chrome (Android, বা Chrome/Edge পিসি) ব্যবহার করুন।';

// Camera scanner. Asks for camera permission when the button is pressed, then reads the QR live.
function openScanner(){
  const ov = document.createElement('div');
  ov.className = 'tr-scan';
  ov.innerHTML = `<div class="tr-scan-box">
      <p class="tr-scan-title">QR কোডটি ক্যামেরার সামনে ধরুন</p>
      <div class="tr-scan-view"><video playsinline muted></video></div>
      <p class="muted tr-msg" id="scanMsg"></p>
      <div class="tr-actions">
        <button type="button" class="btn" id="scanStart">${icon('magnify')} ক্যামেরা চালু করুন</button>
        <button type="button" class="btn ghost" id="scanClose">বন্ধ করুন</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  let stream = null, timer = null, done = false;
  const msg = t => { const m = ov.querySelector('#scanMsg'); if(m) m.textContent = t || ''; };
  const stop = ()=>{
    done = true;
    clearInterval(timer);
    if(stream) stream.getTracks().forEach(t=>t.stop());
    ov.remove();
  };
  ov.querySelector('#scanClose').onclick = stop;

  // Explain the situation before asking for the camera.
  if(!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    msg('ক্যামেরা ব্যবহার করতে গেমটি https বা localhost-এ চালাতে হবে।');
    ov.querySelector('#scanStart').disabled = true;
    return;
  }
  if(!('BarcodeDetector' in window)){
    msg(NO_SCAN_MSG);
    ov.querySelector('#scanStart').disabled = true;
    return;
  }

  ov.querySelector('#scanStart').onclick = async ()=>{
    const btn = ov.querySelector('#scanStart');
    btn.disabled = true;
    msg('ক্যামেরার অনুমতি চাওয়া হচ্ছে…');
    try{
      // This call is what makes the browser show the camera permission prompt.
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } }, audio: false
      });
    }catch(e){
      const denied = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError');
      msg(denied
        ? 'ক্যামেরার অনুমতি দেওয়া হয়নি। ব্রাউজারের সাইট-সেটিংস থেকে ক্যামেরার অনুমতি দিয়ে আবার চেষ্টা করুন।'
        : 'এই ফোনে ক্যামেরা খুঁজে পাওয়া যাচ্ছে না।');
      btn.disabled = false;
      return;
    }
    if(done){ stream.getTracks().forEach(t=>t.stop()); return; }
    const v = ov.querySelector('video');
    v.srcObject = stream;
    try{ await v.play(); }catch(e){}
    btn.remove();
    msg('QR কোড খোঁজা হচ্ছে…');
    const det = new BarcodeDetector({ formats:['qr_code'] });
    let busy = false;
    timer = setInterval(async ()=>{
      if(done || busy || v.readyState < 2) return;
      busy = true;
      try{
        const codes = await det.detect(v);
        const hit = codes.find(c => c.rawValue && c.rawValue.startsWith('SHP'));
        if(hit){ const text = hit.rawValue; stop(); importFromText(text); }
      }catch(e){}
      busy = false;
    }, 250);
  };
}

// Build the live game from the imported copy. The next round starts from the shuffle screen.
function startImported(){
  const d = importDraft;
  if(!d) return;
  const p = d.payload;
  const activeRaw = p.players.filter((_,i)=>!d.left.has(i));
  const leftNew = p.players.filter((_,i)=>d.left.has(i));
  if(activeRaw.length < MIN_PLAYERS) return;
  const ns = freshState();
  ns.screen = 'shuffle';
  ns.round = p.round + 1;
  ns.invMin = p.settings.invMin;
  ns.discMin = p.settings.discMin || DISC_MIN;
  ns.kCount = Math.max(0, p.settings.kCount - leftNew.filter(x=>x.role==='kidnapper').length);
  ns.ferCount = Math.max(0, (p.settings.ferCount||0) - leftNew.filter(x=>x.role==='feriwala').length);
  ns.hasDoctor = p.settings.hasDoctor && !leftNew.some(x=>x.role==='doctor');
  ns.hasPithaChor = !!p.settings.hasPithaChor && !leftNew.some(x=>x.role==='pithachor');
  ns.pcCount = p.settings.pcCount || 2;
  ns.players = activeRaw.map((x,i)=>({ id:i, name:x.name, role:null, coin:null, total:x.total, verdict:null, roundScore:0,
    medicine:false, cardSeen:false, payToPolice:0, handover:0, joined:!!x.joined }));
  ns.total = ns.players.length;
  ns.retired = [
    ...p.retired.map(r=>({ name:r.name, total:r.total, left:true, joined:false, leftRound:r.leftRound })),
    ...leftNew.map(x=>({ name:x.name, total:x.total, left:true, joined:!!x.joined, leftRound:p.round }))
  ];
  state = Object.assign(freshState(), ns);
  clampRoles();
  importDraft = null;
  savesTab = 'saved';
  saveGame();
  render();
}

/* ---------- No zoom: block pinch, double-tap and Ctrl+wheel zoom ---------- */
['gesturestart','gesturechange','gestureend'].forEach(ev =>
  document.addEventListener(ev, e => e.preventDefault(), {passive:false}));
let lastTouchEnd = 0;
document.addEventListener('touchend', e => {
  // buttons and controls must count every fast tap; CSS touch-action already stops zoom on them
  if(e.target.closest('button, a, input, select, textarea, label, [role="button"]')) return;
  const now = Date.now();
  if(now - lastTouchEnd <= 300) e.preventDefault();   // second tap of a double-tap
  lastTouchEnd = now;
}, {passive:false});
/* + / − steppers: count every quick tap ourselves. preventDefault() stops double-tap zoom,
   and click() runs the button's normal handler once per tap. */
const STEP_BTN = '.count-btn, .rstep button';
const stepTouches = new Map();
document.addEventListener('touchstart', e => {
  for(const t of e.changedTouches){
    const btn = t.target.closest(STEP_BTN);
    if(btn) stepTouches.set(t.identifier, { btn, x:t.clientX, y:t.clientY });
  }
}, {passive:true});
document.addEventListener('touchcancel', e => {
  for(const t of e.changedTouches) stepTouches.delete(t.identifier);
}, {passive:true});
document.addEventListener('touchend', e => {
  for(const t of e.changedTouches){
    const s = stepTouches.get(t.identifier);
    stepTouches.delete(t.identifier);
    if(!s || !e.cancelable) continue;
    if(Math.hypot(t.clientX - s.x, t.clientY - s.y) > 12) continue;   // a swipe, not a tap
    e.preventDefault();
    if(!s.btn.disabled && s.btn.isConnected) s.btn.click();
  }
}, {passive:false});
document.addEventListener('wheel', e => { if(e.ctrlKey) e.preventDefault(); }, {passive:false});
document.addEventListener('keydown', e => {
  if((e.ctrlKey || e.metaKey) && ['+','=','-','0'].includes(e.key)) e.preventDefault();
});

/* The running game is saved even if the tab is closed or removed without using the menu. */
window.addEventListener('pagehide', ()=>autoSave());
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState === 'hidden') autoSave(); });
