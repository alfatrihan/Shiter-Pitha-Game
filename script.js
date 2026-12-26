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
  play:     SVG('<path d="M7 5l12 7-12 7z"/>'),
  close:    SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
  help:     SVG('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".8" fill="currentColor"/>'),
  info:     SVG('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor"/>'),
  chev:     SVG('<path d="M9 6l6 6-6 6"/>'),
  appIc:    SVG('<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 12.5h4M9.5 10.5v4"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="14" r="1" fill="currentColor"/>'),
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
  grandchild:'নাতি-নাতনি', kidnapper:'ছেলেধরা'
};
const ROLE_ICON = { nani:'nani', police:'police', doctor:'doctor', grandchild:'child', kidnapper:'kidnap' };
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
  tagline: 'শীতের গোয়েন্দা গল্প',
  version: 'v1.0',
  developer: 'ডেভেলপারের নাম',
  url: 'https://shiter-pitha.vercel.app/',
  urlText: 'shiter-pitha.vercel.app',
  appUrl: 'https://drive.google.com/drive/folders/1NAFaYthvBWDKcgr3eHUkq3-VzRBppgYG', // সব গেমের ফোল্ডার; না দিলে বাটন লুকাবে
  devName: 'আলফাত রিহান',
  devEdu: 'বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (সিএসই),<br>নর্থ সাউথ বিশ্ববিদ্যালয়',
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

function freshState(){ return { screen:'welcome', total:4, kCount:0, hasDoctor:false, invMin:1, players:[], retired:[], round:1 }; }
let state = freshState();
let menuIdx = 0;
const app = document.getElementById('app');

function panel(html, extra=''){ return `<section class="panel ${extra}">${html}</section>`; }

const ROUND_SCREENS = ['shuffle','roundRoles','investigation','doctorTreat','character','policeLedger','distribution','results'];
function updateRoundTag(){
  const on = ROUND_SCREENS.includes(state.screen);
  document.body.classList.toggle('has-round-tag', on);
  document.body.style.setProperty('--round-label', `"রাউন্ড ${bn(state.round)}"`);
}

let menuOpen = false;
function render(){
  menuOpen = false;
  stopInvestigation();
  if(state.screen !== 'help') stopRuleAudio();   // leaving the rules screen by any route stops its narration
  stopShuffle();
  const map = {
    welcome:renderWelcome, help:renderHelp, settings:renderSettings, bye:renderBye, noSave:renderSaves, saves:renderSaves,
    saveName:renderSaveName, exitConfirm:renderExitConfirm,
    setupCount:renderSetupCount, setupRoles:renderSetupRoles, setupNames:renderSetupNames, setupReady:renderSetupReady,
    doctorTreat:renderDoctorTreat, character:renderCharacter, policeLedger:renderPoliceLedger,
    shuffle:renderShuffle, roundRoles:renderRoundRoles, investigation:renderInvestigation, distribution:renderDistribution, results:renderResults, scoreboard:renderScoreboard, transfer:renderTransfer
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
  ['total','kCount','hasDoctor','players','retired','round','introRound','doneSnap'].forEach(k=>{ snap[k] = state[k]; });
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
const GAME_SCREENS = ['shuffle','roundRoles','investigation','doctorTreat','character','policeLedger','distribution','results'];
let savesTab = 'saved';
let importDraft = null;   // a code the user pasted on the import tab, after it was read

function snapshotState(screen){
  const snap = { screen };
  ['total','kCount','hasDoctor','players','retired','round','introRound','invMin','doneSnap'].forEach(k=>{ snap[k] = state[k]; });
  return snap;
}
function autoSave(){
  if(!GAME_SCREENS.includes(state.screen)) return;   // only while a round is in progress
  try{ localStorage.setItem(AUTO_KEY, JSON.stringify({ savedAt: Date.now(), round: state.round, state: snapshotState(state.screen) })); }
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
    ...state.players.map(p=>({name:p.name, total:p.total||0, joined:!!p.joined})),
    ...(state.retired||[]).map(r=>({name:r.name, total:r.total||0, left:true, joined:!!r.joined}))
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
    state.screen = state.afterSave || 'welcome';
    render();
  };
  wireBack();
}

function renderExitConfirm(){
  app.innerHTML = roundCard(`
    <h2>${icon('exit')} বের হতে চান?</h2>
    <p class="muted" style="text-align:center">সেভ না করলে এই খেলা হারিয়ে যাবে।</p>
  `, `
    <div class="exit-actions">
      <button class="btn ghost" id="xNo">সেভ না করে বের হই</button>
      <button class="btn" id="xSave">সেভ করে বের হই</button>
    </div>
  `, state.returnTo);
  document.getElementById('xSave').onclick = ()=>{ state.afterSave='bye'; state.screen='saveName'; render(); };
  document.getElementById('xNo').onclick = ()=>{ state.screen='bye'; render(); };
  wireBack();
}

/* ---------- Game menu (three dots, top-right, inside the card) ---------- */
function wireGameMenu(){
  document.querySelectorAll('.game-menu-btn, .game-menu').forEach(e=>e.remove());
  if(!ROUND_SCREENS.includes(state.screen)) return;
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
    m.innerHTML = `
      <button type="button" class="game-menu-item" data-k="transfer">${icon('transfer')} ফোনে ট্রান্সফার</button>
      <button type="button" class="game-menu-item" data-k="exit">${icon('exit')} বের হই</button>
      <button type="button" class="game-menu-item" data-k="settings">${icon('settings')} সেটিং চেঞ্জ</button>`;
    m.querySelectorAll('button').forEach(x=>{
      x.onclick = ()=>{
        menuOpen = false;
        if(x.dataset.k === 'transfer'){ state.returnTo = state.screen; state.screen = 'transfer'; render(); }
        else if(x.dataset.k === 'exit') openOverlay('exitConfirm');
        else if(x.dataset.k === 'settings'){ wireGameMenu(); openSettingsChange(); }
        else wireGameMenu();
      };
    });
    sec.appendChild(m);
  }
}

/* ---------- Menu ---------- */
// Welcome reveal: hidden while the camera orbit runs, then title and menu appear in order.
let welcomeRevealed = false;
function revealWelcome(){
  welcomeRevealed = true;
  const w = document.querySelector('.welcome-intro');
  if(w){ w.classList.remove('await-camera'); w.classList.add('revealed'); }
}
document.addEventListener('camera-intro-done', revealWelcome);

function renderWelcome(){
  const waiting = !welcomeRevealed;
  app.innerHTML = `
    <div class="welcome welcome-intro ${waiting?'await-camera':'revealed'}" style="width:100%;max-width:440px">
      <div class="logo intro-title">
        <span class="l1">শীতের</span>
        <span class="l2">পিঠা ${icon('pitha')}</span>
        <span class="sub">শীতের গোয়েন্দা গল্প</span>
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
  b.className = 'about-fab';
  b.innerHTML = `${icon('info')} গেম সম্পর্কে`;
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
  const BTN = 'btn-main'; // সব বাটনের একই রং
  const actions = links.map(([ic,label,href])=>`<a class="about-action ${BTN}" href="${href}" target="_blank" rel="noopener">${icon(ic)} ${label}</a>`).join('');
  ov.innerHTML = `
    <section class="about-modal" role="dialog" aria-modal="true" aria-labelledby="aboutTitle">
      <button type="button" class="about-close" aria-label="বন্ধ করুন">${icon('close')}</button>
      <h2 id="aboutTitle" class="about-brand">${ABOUT.gameName}</h2>
      <p class="about-desc">${ABOUT.description}</p>
      <div class="about-actions">${actions}</div>
      <p class="about-label about-label-center">ডেভেলপার তথ্য</p>
      <div class="dev-card">
        <img class="dev-photo" src="${ABOUT.devPhoto}" alt="${ABOUT.devName}">
        <p class="dev-name">${ABOUT.devName}</p>
        <p class="dev-edu">${ABOUT.devEdu}</p>
        ${socials.length ? `<div class="dev-links">${socials.map(([ic,label,href])=>`<a class="dev-link ${BTN}" href="${href}" target="_blank" rel="noopener">${icon(ic)} ${label}</a>`).join('')}</div>` : ''}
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
        '<b>৪. ঘুষ:</b> দাদি বা ছেলেধরা পুলিশকে ঘুষ দিতে পারে।',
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
        ])}
        ${ptBlock('ছেলেধরা', [
          ['পিঠা পেয়ে ধরা না পড়ে পালালে','+৩০০','pos'],
          ['বিষ পেলে বা ধরা পড়লে','−১০০','neg'],
          ['বিষ পেয়ে ডাক্তারের ওষুধ পেলে','+১০০','pos'],
          ['পুলিশকে ঘুষ দিলে','ঘুষের পরিমাণ বাদ','neg'],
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
          ['ছেলেধরাকে ওষুধ দিলে','−১০০','neg'],
          ['কাউকে ওষুধ না দিলে','০','zero'],
        ])}
      `)}

${sec('siren','বাকি নিয়ম',li([
        'নিজের আসল পরিচয় গোপন রাখুন। প্রকাশের নির্ধারিত ধাপের আগে কেউ পরিচয় বলবেন না।',
        'পুলিশের তথ্য ভুল হতে পারে, তাই দাদি নিজেও যাচাই করবেন।',
        'সব রাউন্ডের পয়েন্ট জমা হয়ে মোট স্কোর হয়। সর্বোচ্চ মোট স্কোর যাঁর, তিনি বিজয়ী।',
      ]))}

    </div>
    <div class="help-foot">
      <button class="btn help-back" id="back">${icon('home')} মেনুতে ফিরুন</button>
      <button type="button" class="help-sound" id="helpSound" aria-pressed="false" aria-label="অডিও চালু করুন">${icon('speakerOff')}</button>
    </div>
  `, 'help-panel');
  document.getElementById('back').onclick=()=>{ stopRuleAudio(); state.screen='welcome'; render(); };
  wireRuleSound();
}

/* Rules-screen narration: media/rules-audio.mp3. The button turns off by itself when the audio ends. */
const RULE_AUDIO_SRC = 'media/rules-audio.mp3';
let ruleAudio = null;
function stopRuleAudio(){
  if(ruleAudio){ ruleAudio.pause(); ruleAudio.currentTime = 0; }
}
function setRuleSound(on){
  const b = document.getElementById('helpSound');
  if(!b) return;
  b.classList.toggle('on', on);
  b.setAttribute('aria-pressed', on ? 'true' : 'false');
  b.setAttribute('aria-label', on ? 'অডিও বন্ধ করুন' : 'অডিও চালু করুন');
  b.innerHTML = icon(on ? 'speakerOn' : 'speakerOff');
}
function wireRuleSound(){
  const b = document.getElementById('helpSound');
  if(!b) return;
  if(!ruleAudio){
    try{
      ruleAudio = new Audio(RULE_AUDIO_SRC);
      ruleAudio.preload = 'auto';
      ruleAudio.onended = ()=> setRuleSound(false);
      ruleAudio.onerror = ()=> setRuleSound(false);
    }catch(e){ ruleAudio = null; }
  }
  b.onclick = ()=>{
    if(!ruleAudio) return;
    if(!ruleAudio.paused){ stopRuleAudio(); setRuleSound(false); return; }
    ruleAudio.play().then(()=> setRuleSound(true)).catch(()=> setRuleSound(false));
  };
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

function renderBye(){
  app.innerHTML = panel(`
    <h2>${icon('pitha')} আবার এসো!</h2>
    <p style="text-align:center">দাদির বাড়ির পিঠা তোমার জন্য তোলা রইল। ধন্যবাদ!</p>
    <button class="btn" id="back">${icon('home')} মেনুতে ফিরে যাই</button>
  `);
  document.getElementById('back').onclick=()=>{ state.screen='welcome'; render(); };
}

/* ---------- Game setup ---------- */
// Setup flow: count -> roles -> names -> ready -> round 1.
// Dadi and Police are always 1 each. Doctor is optional. Kidnappers are chosen; grandchildren are automatic.
const MIN_PLAYERS = 4;
const FIXED_ROLES = 2;                       // দাদি + পুলিশ, সবসময় ১ জন করে
const doctorCount = () => state.hasDoctor ? 1 : 0;
const canHaveDoctor = () => state.total >= MIN_PLAYERS + 1;
const grandchildCount = () => state.total - FIXED_ROLES - doctorCount() - state.kCount;
const kidnapperMax = () => state.total - FIXED_ROLES - doctorCount() - 1; // অন্তত ১ জন নাতি-নাতনি থাকবে
const DEFAULT_NAME = i => `খেলোয়াড় ${bn(i+1)}`;

// Keep the role numbers valid whenever the total or the doctor option changes.
function clampRoles(){
  if(!canHaveDoctor()) state.hasDoctor = false;
  const pool = state.total - FIXED_ROLES - doctorCount();
  if(!state.kCount) state.kCount = Math.max(1, Math.floor(pool/3));
  state.kCount = Math.min(Math.max(1, state.kCount), Math.max(1, kidnapperMax()));
  state.invMin = Math.min(INV_MAX, Math.max(INV_MIN, state.invMin || INV_MIN));
}
const INV_MIN = 1, INV_MAX = Infinity;   // তদন্তের সময় (মিনিট), কোনো উপরের সীমা নেই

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
function wireBack(){
  removeBackFab();
  const sec = app.querySelector('section[data-back]');
  const to = sec && sec.dataset.back;
  if(!to) return;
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

function renderSetupRoles(){
  clampRoles();
  const g = grandchildCount();
  const docOk = canHaveDoctor();
  const minusOff = state.kCount <= 1;
  const plusOff = state.kCount >= kidnapperMax();
  const badge = name => `<span class="rbadge">${icon(name)}</span>`;
  app.innerHTML = setupCard(2, `
    <div class="role-stack">

      <div class="rgroup-title">বিশেষ চরিত্র</div>

      <div class="rcard fixed">
        ${badge('nani')}
        <div class="rtext"><div class="rtitle">দাদি</div><div class="rsub">গেমের বিচারক</div></div>
        <div class="rright"><span class="rfixed">${bn(1)} জন</span></div>
      </div>

      <div class="rcard fixed police">
        <div class="rmain">
          ${badge('police')}
          <div class="rtext"><div class="rtitle">পুলিশ</div><div class="rsub">আসল-নকল খুঁজে দাদিকে জানায়</div></div>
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
      </div>

      <div class="rcard ${state.hasDoctor?'on':''} ${docOk?'':'disabled'}">
        ${badge('doctor')}
        <label class="rtext rlabel">
          <div class="rtitle">হাতুড়ে ডাক্তার</div>
          <div class="rsub">ঐচ্ছিক চরিত্র</div>
        </label>
        <div class="rright">
          <input type="checkbox" id="docToggle" class="rcheck" ${state.hasDoctor?'checked':''} ${docOk?'':'disabled'} aria-label="হাতুড়ে ডাক্তার">
        </div>
      </div>

      <div class="rgroup-title">বাকি খেলোয়াড়</div>

      <div class="rcard">
        ${badge('kidnap')}
        <div class="rtext"><div class="rtitle">ছেলেধরা</div><div class="rsub">নাতি-নাতনির ছদ্মবেশে লুকিয়ে থাকে</div></div>
        <div class="rright rstep">
          <button type="button" id="kMinus" ${minusOff?'disabled':''} aria-label="কমান">${icon('minus')}</button>
          <span class="rval">${bn(state.kCount)} জন</span>
          <button type="button" id="kPlus" ${plusOff?'disabled':''} aria-label="বাড়ান">${icon('plus')}</button>
        </div>
      </div>

      <div class="rcard auto">
        ${badge('child')}
        <div class="rtext"><div class="rtitle">নাতি-নাতনি</div><div class="rsub">নিরীহ, দাদির আসল নাতি-নাতনি</div></div>
        <div class="rright"><span class="rval">${bn(g)} জন</span></div>
      </div>

    </div>
    ${docOk ? '' : `<p class="rnote">হাতুড়ে ডাক্তার রাখতে কমপক্ষে ${bn(MIN_PLAYERS+1)} জন লাগবে।</p>`}
  `, `
    <button class="btn" id="next">${icon('play')} পরবর্তী</button>
  `, 'setupCount');

  const dt = document.getElementById('docToggle');
  if(dt) dt.onchange = e=>{ state.hasDoctor = e.target.checked; rerender(renderSetupRoles); };
  document.getElementById('kMinus').onclick = ()=>{ state.kCount--; rerender(renderSetupRoles); };
  document.getElementById('kPlus').onclick  = ()=>{ state.kCount++; rerender(renderSetupRoles); };
  document.getElementById('invMinus').onclick = ()=>{ state.invMin--; rerender(renderSetupRoles); };
  document.getElementById('invPlus').onclick  = ()=>{ state.invMin++; rerender(renderSetupRoles); };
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
  'স্বর্গ','মহিয়া','সিফাত','আয়শা','নাঈমা','তুবা','আব্দুর রহমান','নবন্ন','নাবিল','নাফি',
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
  const own = state.players[id].name;
  const free = NAME_SUGGESTIONS.filter(n=>!taken.has(n) && n!==own);

  const menu = document.createElement('div');
  menu.className = 'sug-menu';
  menu.innerHTML = free.length
    ? free.map(n=>`<button type="button" class="sug-item" data-name="${esc(n)}">${esc(n)}</button>`).join('')
    : `<div class="sug-empty">আর কোনো নাম বাকি নেই</div>`;
  document.body.appendChild(menu);
  sugMenuEl = menu;

  const r = btn.getBoundingClientRect();
  menu.style.top = (r.bottom + 8) + 'px';
  menu.style.right = Math.max(12, window.innerWidth - r.right) + 'px';

  menu.querySelectorAll('.sug-item').forEach(item=>{
    item.onclick = ()=>{
      state.players[id].name = item.dataset.name;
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
      state.players[id].name = e.target.value.trim() || DEFAULT_NAME(id);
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
  const tile = (ic, label, value, cls='') =>
    `<div class="ready-tile ${cls}">
       <span class="rt-ico">${icon(ic)}</span>
       <span class="rt-label">${label}</span>
       <span class="rt-value">${value}</span>
     </div>`;
  // police and its investigation time sit side by side; every tile has the same colour
  const tiles = [
    tile('police', 'পুলিশ', bn(1) + ' জন'),
    tile('magnify', 'তদন্তের সময়', bn(state.invMin) + ' মিনিট'),
    tile('nani', 'দাদি', bn(1) + ' জন'),
    tile('doctor', 'হাতুড়ে ডাক্তার', state.hasDoctor ? bn(1) + ' জন' : 'নেই', state.hasDoctor ? '' : 'off'),
    tile('kidnap', 'ছেলেধরা', bn(state.kCount) + ' জন'),
    tile('child', 'নাতি-নাতনি', bn(grandchildCount()) + ' জন')
  ].join('');
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="setupNames">
    <div class="setup-scroll">
      <div class="ready-hero">
        <span class="rh-label">${icon('safe')} সেটআপ প্রস্তুত</span>
        <span class="rh-count">${bn(state.total)}</span>
        <span class="rh-sub">জন খেলোয়াড়</span>
      </div>
      <div class="ready-grid">${tiles}</div>
    </div>
    <div class="setup-foot">
      <button class="btn" id="startR">${icon('play')} রাউন্ড ১ শুরু করুন</button>
    </div>
  </section>`;
  document.getElementById('startR').onclick = ()=>{ state.round = 1; state.pick = null; state.screen='shuffle'; render(); };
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
const PICK_ROLES = ()=> ['nani','police', ...(state.hasDoctor ? ['doctor'] : [])];
const holderOf = role => state.players.find(p=>p.role===role);
const countRole = role => state.players.filter(p=>p.role===role).length;
const targetKidnap = () => state.kCount;
const targetGrand = () => grandchildCount();
// Players who are not Dadi, Police or Doctor: they get a choice and, later, a real character.
const restPlayers = () => state.players.filter(p=>!PICK_ROLES().includes(p.role));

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
  state.players.forEach(p=>{ if(SPLIT_ROLES.includes(p.role)) p.role = null; });
  const LABEL = {nani:['দাদি','nani'], police:['পুলিশ','police'], doctor:['হাতুড়ে ডাক্তার','doctor']};
  const cards = PICK_ROLES().map(r=>{
    const h = holderOf(r);
    return `<button type="button" class="pick-card ${state.pick===r?'open':''} ${h?'done':''}" data-role="${r}">
      <span class="rname">${icon(LABEL[r][1])} ${LABEL[r][0]}</span>
      <span class="rval">${h ? esc(h.name) : 'বাছুন'}</span>
    </button>`;
  }).join('');
  let list = '';
  if(state.pick){
    const cands = state.players.filter(p=>!p.role || p.role===state.pick);
    list = `<div class="cand-list">${cands.map(p=>`<button type="button" class="cand ${p.role===state.pick?'on':''}" data-id="${p.id}">${esc(p.name)}</button>`).join('')}</div>`;
  }
  const ready = PICK_ROLES().every(r=>holderOf(r));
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
      const p = state.players[+b.dataset.id];
      p.role = (p.role===state.pick) ? null : state.pick;
      state.players.forEach(x=>{ if(!PICK_ROLES().includes(x.role)) x.coin = null; });
      state.pick = null;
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
    state.screen = 'distribution'; render();
  };
  wireBack();
}

/* Auto-fill: once one coin type reaches its target, every remaining player gets the other type.
   Auto-filled picks are flagged with autoCoin so they can be recalculated when the player changes something. */
function autoFillCoins(){
  const target = restPlayers();
  target.forEach(p=>{ if(p.autoCoin){ p.coin = null; p.autoCoin = false; } });
  const G = targetGrand(), K = targetKidnap();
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
  const G = targetGrand(), K = targetKidnap();
  const pitha = target.filter(p=>p.coin==='pitha').length;
  const poison = target.filter(p=>p.coin==='poison').length;
  const rows = target.map(p=>{
    const hasP = p.coin==='pitha', hasB = p.coin==='poison';
    return `
    <div class="coin-row">
      <span style="font-weight:600">${esc(p.name)}</span>
      <div class="coin-btns">
        <button type="button" class="coin-btn pitha ${hasP?'selected':''}" data-id="${p.id}" data-coin="pitha"
          ${hasB || (!hasP && pitha>=G) ? 'disabled' : ''}>${icon('pitha')} পিঠা</button>
        <button type="button" class="coin-btn poison ${hasB?'selected':''}" data-id="${p.id}" data-coin="poison"
          ${hasP || (!hasB && poison>=K) ? 'disabled' : ''}>${icon('poison')} বিষ</button>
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
        const cap = want==='pitha' ? targetGrand() : targetKidnap();
        const used = restPlayers().filter(x=>x.coin===want).length;
        if(used < cap) p.coin = want;
      }
      autoFillCoins();
      rerender(renderDistribution);
    };
  });
  document.getElementById('next2').onclick = ()=>{ if(allSet){ state.screen = state.hasDoctor ? 'doctorTreat' : 'character'; render(); } };
  wireBack();
}

/* Doctor's treatment: after Dadi's choice, the doctor may give medicine to ONE poisoned player, or to nobody.
   Points are decided in computeResults, once the real characters are known. */
function renderDoctorTreat(){
  saveGame();
  const doc = holderOf('doctor');
  // A medicine pick is valid only while that player still has poison.
  state.players.forEach(p=>{ if(p.medicine && p.coin!=='poison') p.medicine = false; });
  const poisoned = restPlayers().filter(p=>p.coin==='poison');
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
  const target = restPlayers();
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
  const target = restPlayers();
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
      const p = state.players[+b.dataset.id];
      const r = b.dataset.role;
      const wasSame = p.role===r;
      const wasAuto = p.autoRole;
      // Drop earlier auto-fills first; they are recalculated below.
      restPlayers().forEach(x=>{ if(x.autoRole){ x.role = null; x.autoRole = false; } });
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
  document.getElementById('next3').onclick = ()=>{ if(allSet){ state.screen='policeLedger'; render(); } };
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
  const kidTotal = state.players.filter(p=>p.role==='kidnapper').length;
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
}
function renderPoliceLedger(){
  saveGame();
  const nani = holderOf('nani');
  const police = holderOf('police');
  const grandchildren = state.players.filter(p=>p.role==='grandchild');
  const kidnappers = state.players.filter(p=>p.role==='kidnapper');
  const kidTotal = kidnappers.length;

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
        <div class="lg-label">ধরিয়ে দেওয়া ছেলেধরা</div>
        <div class="rstep" role="group" aria-label="ধরিয়ে দেওয়া ছেলেধরার সংখ্যা">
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

  app.innerHTML = roundCard(`
    <div class="lg-top">
      <h2>পুলিশের হিসাব খাতা</h2>
      <p class="lg-police">পুলিশ: <b>${police ? esc(police.name) : '-'}</b></p>
      <p class="lg-intro">সবার সাথে পুলিশের হিসাব-নিকাশ এখানে লিখুন। প্রতিটি লাইনের নিচে পয়েন্টের হিসাব দেখানো হবে।</p>
    </div>
    ${naniPart}
    ${cardPart}
    ${kidPart}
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
      addPt(doctor,'ছেলেধরাকে ওষুধ দিয়েছেন',-100,treated.name);
      doctor.verdict = {ic:'siren', t:'ছেলেধরাকে ওষুধ দিয়েছেন', tone:'bad'};
    } else {
      addPt(doctor,'নাতি-নাতনিকে ওষুধ দিয়েছেন',100,treated.name);
      addPt(treated,'ডাক্তারের ওষুধ পেয়েছে',0,`ডাক্তার: ${doctor.name}`);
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
  // Police earns points for each kidnapper handed over on Dadi's ledger; a count of 0 costs the police.
  const handover = nani ? (nani.handover||0) : 0;
  const kidnapperTotal = state.players.filter(p=>p.role==='kidnapper').length;
  if(handover) policeLog.push({label:'দাদির হিসাব খাতা', pts:handover*HANDOVER_POINTS, detail:`${bn(handover)} জন ছেলেধরা ধরিয়ে দিয়েছেন`});
  if(kidnapperTotal>0 && handover===0) policeLog.push({label:'দাদির হিসাব খাতা', pts:HANDOVER_ZERO_POINTS, detail:'কাউকে ধরিয়ে দেননি'});
  if(police) policeLog.forEach(e=>addPt(police,e.label,e.pts,e.detail));

  // Default points for each role, added to the role holder's score every round.
  state.players.forEach(p=>{ if(ROLE_BASE_POINTS[p.role]) addPt(p,'ভূমিকার পয়েন্ট', ROLE_BASE_POINTS[p.role]); });

  // Dadi earns a bonus for each kidnapper she correctly poisons.
  if(nani){
    const correct = state.players.filter(p=>p.role==='kidnapper' && p.coin==='poison');
    if(correct.length) addPt(nani, `ছেলেধরাকে সঠিকভাবে বিষ দিয়েছেন (${bn(correct.length)}জন)`, correct.length*POISON_KIDNAPPER_POINTS, correct.map(p=>p.name).join(', '));
  }

  state.players.forEach(p=>{ p.total = p.baseTotal + (p.roundScore||0); });
}

function renderResults(){
  // Round results: name, role, and the running total so far (3 columns only).
  const rows = state.players.map(p=>`
    <tr class="res-row" data-pid="${p.id}" tabindex="0">
      <td>${esc(p.name)}</td><td>${roleHTML(p.role)}</td><td>${bn(p.total||0)}</td>
    </tr>`).join('');
  app.innerHTML = `<section class="panel game-panel" data-back="policeLedger">
    <h2>রাউন্ড ${bn(state.round)} ফলাফল</h2>
    <table><tr><th>নাম</th><th>চরিত্র</th><th>পয়েন্ট</th></tr>${rows}</table>
    <div class="exit-actions">
      <button class="btn ghost" id="endGame">${icon('trophy')} খেলা শেষ করুন</button>
      <button class="btn" id="b7">${icon('play')} পরবর্তী রাউন্ড</button>
    </div>
    <div class="res-change">
      <p class="res-change-title">পরবর্তী রাউন্ড থেকে খেলোয়াড় পরিবর্তন</p>
      <div class="exit-actions">
        <button class="btn ghost" id="resJoin">${icon('userPlus')} কেউ যোগ হবে</button>
        <button class="btn ghost" id="resLeave">${icon('userMinus')} কেউ বের হবে</button>
      </div>
      <p class="res-change-note">এই পরিবর্তন শুধু পরবর্তী রাউন্ড থেকে কার্যকর হবে।</p>
    </div>
  </section>`;
  document.getElementById('b7').onclick=()=>{
    startNextRound();
  };
  document.getElementById('resJoin').onclick=()=>openPlayerChange('join');
  document.getElementById('resLeave').onclick=()=>openPlayerChange('leave');
  document.querySelectorAll('.res-row').forEach(tr=>{
    tr.onclick=()=>openRoundDetail(+tr.dataset.pid);
    tr.onkeydown=e=>{ if(e.key==='Enter') openRoundDetail(+tr.dataset.pid); };
  });
  document.getElementById('endGame').onclick=()=>{ finishGame(); state.screen='scoreboard'; render(); };
  wireBack();
}

function startNextRound(){
  state.doneSnap = snapOf(state);   // the game as it stood when this round was finished
  state.players.forEach(p=>{ p.role=null; p.coin=null; p.medicine=false; p.policeNote=null; p.cardSeen=null; p.handover=0; p.payToPolice=0; p.roundScore=0; p.baseTotal=undefined; p.verdict=null; });
  state.round++; state.pick = null; state.screen='shuffle'; render();
}

const GAME_TITLE_JPG = 'শীতের পিঠা';
const GAME_ICON_DATA = 'data:image/png;base64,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';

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
    if(e){ e.total += (p.total||0); e.left = e.left && !!p.left; e.joined = e.joined || !!p.joined; }
    else byName.set(k, { name:p.name, total:p.total||0, left:!!p.left, joined:!!p.joined });
  });
  const sorted = [...byName.values()].sort((a,b)=>(b.total||0)-(a.total||0));
  let lastTotal=null, lastRank=0;
  return sorted.map(p=>{
    const t = p.total||0;
    if(lastTotal===null || t!==lastTotal){ lastRank+=1; lastTotal=t; }
    return {name:p.name, total:t, rank:lastRank, left:!!p.left, joined:!!p.joined};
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
function scoreboardTable(list){
  const rows = rankBoard(list).map(({name,total,rank,left,joined})=>{
    const cls = rank<=3 ? ` class="rank-${rank}"` : '';
    const crown = rank===1 ? ` <span class="crown" title="প্রথম">${icon('crown')}</span>` : '';
    const out = left ? ` <span class="chg chg-out" title="বের হয়েছে">${icon('userMinus')}</span>` : '';
    const inn = joined ? ` <span class="chg chg-in" title="যোগ হয়েছে">${icon('userPlus')}</span>` : '';
    return `<tr${cls}><td class="rank-cell">${bn(rank)}</td><td class="name-cell">${esc(name)}${crown}${out}${inn}</td><td>${bn(total)}</td></tr>`;
  }).join('');
  return `<table><tr><th>ক্রম</th><th>নাম</th><th>মোট স্কোর</th></tr>${rows}</table>`;
}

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
const PC_LABEL = { grand:'নাতি-নাতনি', kidnapper:'ছেলেধরা', doctor:'হাতুড়ে ডাক্তার' };
const PC_ICON  = { grand:'child', kidnapper:'kidnap', doctor:'doctor' };
let pcState = null;
function pcKey(e){ if(e.key==='Escape') closePlayerChange(); }
function closePlayerChange(){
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
const pcGrand  = () => state.total - FIXED_ROLES - pcDoctor() - state.kCount;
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
  const eligible = state.players.filter(p=>!['nani','police'].includes(p.role));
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
  const docOption = state.hasDoctor
    ? pcOpt('doctor', 'হাতুড়ে ডাক্তার কমবে', 'এখন ১ জন', false)
    : '';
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
  state.retired = [...(state.retired||[]), { name:p.name, total:p.total||0, left:true, joined:!!p.joined, leftRound:state.round }];
  state.players = state.players.filter(x=>x!==p);
  state.total -= 1;
  if(pcState.kind==='kidnapper') state.kCount -= 1;
  if(pcState.kind==='doctor') state.hasDoctor = false;
  closePlayerChange();
  render();
}

/* সেটিং চেঞ্জ (3-dot menu): change the investigation time in minutes.
   The new time applies from the next investigation. A running countdown is never restarted here:
   on the investigation screen the change is saved without re-rendering. */
function openSettingsChange(){
  let mins = Math.max(INV_MIN, state.invMin || INV_MIN);
  const onInvestigation = state.screen === 'investigation';
  const note = onInvestigation
    ? 'এখন যে তদন্ত চলছে তার সময় বদলাবে না। নতুন সময় পরের তদন্ত থেকে কার্যকর হবে।'
    : 'নতুন সময় পরের তদন্ত থেকে কার্যকর হবে।';
  const wrap = pcShell('সেটিং চেঞ্জ', `
    <div class="pc-list">
      <div class="pc-opt pc-static">
        ${icon('magnify')}
        <span><span class="pc-label">তদন্তের সময়</span><span class="pc-sub" id="sInvVal">${bn(mins)} মিনিট</span></span>
      </div>
    </div>
    <div class="pc-actions pc-stepper">
      <button type="button" class="btn ghost" id="sMinus" aria-label="কমান">${icon('minus')}</button>
      <button type="button" class="btn ghost" id="sPlus" aria-label="বাড়ান">${icon('plus')}</button>
    </div>
    <p class="pc-note">${note}</p>
    <div class="pc-actions">
      <button type="button" class="btn ghost" id="sBack">${icon('back')} বাতিল</button>
      <button type="button" class="btn" id="sYes">${icon('safe')} সেভ করুন</button>
    </div>`);

  const refresh = ()=>{
    wrap.querySelector('#sInvVal').textContent = bn(mins) + ' মিনিট';
    wrap.querySelector('#sMinus').disabled = mins <= INV_MIN;
    wrap.querySelector('#sPlus').disabled  = mins >= INV_MAX;
  };
  refresh();
  wrap.querySelector('#sMinus').onclick = ()=>{ mins = Math.max(INV_MIN, mins - 1); refresh(); };
  wrap.querySelector('#sPlus').onclick  = ()=>{ mins = Math.min(INV_MAX, mins + 1); refresh(); };
  wrap.querySelector('#sBack').onclick  = closePlayerChange;
  wrap.querySelector('#sYes').onclick   = ()=>{
    state.invMin = mins;
    closePlayerChange();
    if(!onInvestigation) render();   // never re-render the investigation screen: it restarts the countdown
  };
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
  const wrap = pcShell('কে যোগ হবে?', `
    <div class="pc-list">
      ${pcOpt('grand', 'নাতি-নাতনি যোগ হবে', `এখন ${bn(grand)} জন → ${bn(grand+1)} জন`, false)}
      ${pcOpt('kidnapper', 'ছেলেধরা যোগ হবে', `এখন ${bn(kid)} জন → ${bn(kid+1)} জন`, false)}
      ${doctorOption}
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
        `${esc(name)} নামে আগে যে খেলোয়াড় বের হয়েছে, নতুন খেলোয়াড় সেই নামের স্কোর থেকেই শুরু হবে (${bn(left.total||0)})।`,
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
  if(left) state.retired = (state.retired||[]).filter(r=>r!==left);
  state.players.push({ id:nextId, name, role:null, coin:null, total:startTotal, verdict:null, roundScore:0,
                       medicine:false, cardSeen:false, payToPolice:0, handover:0, joined:true, joinedRound:state.round });
  state.total += 1;
  if(pcState.kind==='kidnapper') state.kCount += 1;
  if(pcState.kind==='doctor') state.hasDoctor = true;
  closePlayerChange();
  render();
}


/* ===================== ফোনে ট্রান্সফার (export) ও ইম্পোর্ট ===================== */
const TRANSFER_PREFIX = 'SHP1.';

// Copy of the game at a given moment (roles included), so nothing is shared with the live state.
function snapOf(src){
  return JSON.parse(JSON.stringify({
    round: src.round, total: src.total, kCount: src.kCount, hasDoctor: !!src.hasDoctor, invMin: src.invMin,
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
  base.hasDoctor = !!state.hasDoctor;
  base.invMin = state.invMin;
  base.total = base.players.length;
  return base;
}

function buildPayload(base){
  return {
    v: 1,
    round: base.round,
    createdAt: Date.now(),
    settings: { total: base.players.length, kCount: base.kCount || 0, hasDoctor: !!base.hasDoctor, invMin: base.invMin || INV_MIN },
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
      settings: { total:+p.settings.total||0, kCount:+p.settings.kCount||0, hasDoctor:!!p.settings.hasDoctor, invMin:+p.settings.invMin||INV_MIN },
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
  const grand = Math.max(0, n - FIXED_ROLES - (settings.hasDoctor ? 1 : 0) - settings.kCount);
  return `
    <div class="tr-card">
      <h3>খেলার সেটিং</h3>
      <div class="tr-kv"><span>তদন্তের সময়</span><b>${bn(settings.invMin)} মিনিট</b></div>
      <div class="tr-kv"><span>দাদি · পুলিশ</span><b>${bn(1)} জন · ${bn(1)} জন</b></div>
      <div class="tr-kv"><span>ছেলেধরা</span><b>${bn(settings.kCount)} জন</b></div>
      <div class="tr-kv"><span>নাতি-নাতনি</span><b>${bn(grand)} জন</b></div>
      <div class="tr-kv"><span>হাতুড়ে ডাক্তার</span><b>${settings.hasDoctor ? 'আছে' : 'নেই'}</b></div>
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
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="${esc(state.returnTo || 'roundRoles')}">
    <div class="setup-scroll tr-wrap">
      <h2>${icon('transfer')} ফোনে ট্রান্সফার</h2>
      <p class="muted" style="text-align:center">অন্য ফোনের <b>আগের খেলা → ইম্পোর্ট</b> থেকে <b>QR স্ক্যান</b> করুন। সব তথ্য সেখানে চলে যাবে।</p>
      <p class="muted" style="text-align:center">শেষ হওয়া রাউন্ড পর্যন্ত স্কোর নেওয়া হয়েছে।</p>
      <div class="tr-card tr-qr-card">
        <div id="trQR" class="tr-qr"><span class="muted">QR তৈরি হচ্ছে…</span></div>
      </div>
      <div class="tr-card tr-copy">
        <button type="button" class="btn ghost" id="trShowCode"><span id="trShowLbl">কোড দেখুন (QR স্ক্যান না হলে)</span></button>
        <div id="trCodeWrap" hidden>
          <textarea class="tr-code" id="trCode" readonly rows="4" placeholder="কোড তৈরি হচ্ছে…"></textarea>
          <div class="tr-actions"><button type="button" class="btn ghost" id="trCopy">কপি করুন</button></div>
          <p class="muted tr-msg" id="trCopyMsg"></p>
        </div>
      </div>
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
  const codeBox = document.getElementById('trCode');
  if(codeBox) codeBox.value = code;
  const showBtn = document.getElementById('trShowCode');
  if(showBtn) showBtn.onclick = ()=>{
    const wrap = document.getElementById('trCodeWrap');
    const lbl = document.getElementById('trShowLbl');
    if(!wrap) return;
    wrap.hidden = !wrap.hidden;
    if(lbl) lbl.textContent = wrap.hidden ? 'কোড দেখুন (QR স্ক্যান না হলে)' : 'কোড লুকান';
  };
  const copyBtn = document.getElementById('trCopy');
  if(copyBtn) copyBtn.onclick = async ()=>{
    const box = document.getElementById('trCode');
    const msgEl = document.getElementById('trCopyMsg');
    if(!box || !box.value) return;
    try{
      await navigator.clipboard.writeText(box.value);
      if(msgEl) msgEl.textContent = 'কপি হয়েছে। এখন অন্য ফোনের ইম্পোর্ট পাতায় পেস্ট করুন।';
    }catch(e){
      box.focus(); box.select();
      if(msgEl) msgEl.textContent = 'লেখাটি সিলেক্ট করা হয়েছে, এখন কপি করুন।';
    }
  };
}

/* ---------- Import tab (in আগের খেলা) ---------- */
function importBodyHTML(){
  const head = `
    <p class="muted" style="text-align:center">অন্য ফোনের "ফোনে ট্রান্সফার" স্ক্রিন থেকে কোড নিন।</p>
    <div class="tr-card imp-opt">
      <h3>${icon('magnify')} ক্যামেরা দিয়ে স্ক্যান</h3>
      <p class="muted">অন্য ফোনের QR কোডটি ক্যামেরার সামনে ধরুন।</p>
      <div class="tr-actions">
        <button type="button" class="btn" id="impScan">${icon('magnify')} ক্যামেরা চালু করুন</button>
        <button type="button" class="btn ghost" id="impPhoto">${icon('download')} QR-এর ছবি থেকে</button>
      </div>
    </div>
    <div class="tr-card imp-opt">
      <button type="button" class="btn ghost" id="impShowPaste"><span id="impShowLbl">কোড পেস্ট করুন</span></button>
      <div id="impPasteWrap" hidden>
        <p class="muted">ক্যামেরায় স্ক্যান না হলে, "কোড কপি করুন" দিয়ে নেওয়া লেখাটি এখানে পেস্ট করুন।</p>
        <textarea class="tr-code" id="impCode" rows="4" placeholder="এখানে কোড পেস্ট করুন"></textarea>
        <div class="tr-actions">
          <button type="button" class="btn" id="impPasteGo">${icon('play')} কোড ইম্পোর্ট করুন</button>
        </div>
      </div>
    </div>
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
    const lbl = document.getElementById('impShowLbl');
    if(!wrap) return;
    wrap.hidden = !wrap.hidden;
    if(lbl) lbl.textContent = wrap.hidden ? 'কোড পেস্ট করুন' : 'বন্ধ করুন';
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
  ns.kCount = Math.max(0, p.settings.kCount - leftNew.filter(x=>x.role==='kidnapper').length);
  ns.hasDoctor = p.settings.hasDoctor && !leftNew.some(x=>x.role==='doctor');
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
