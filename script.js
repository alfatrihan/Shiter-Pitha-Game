/* ============================================================
   ICON SET — the only icon source in this app. No emoji.
   24x24 viewBox, stroke = currentColor, stroke-width 2.
   ============================================================ */
const SVG = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  pitha:    SVG('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'),
  nani:     SVG('<circle cx="12" cy="9" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/><path d="M9 4.5a3 3 0 0 1 6 0"/>'),
  police:   SVG('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  doctor:   SVG('<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>'),
  child:    SVG('<circle cx="12" cy="7" r="3"/><path d="M8 21v-5a4 4 0 0 1 8 0v5"/>'),
  kidnap:   SVG('<path d="M5 20c0-7 3-13 7-13s7 6 7 13"/><circle cx="9.5" cy="12.5" r=".8" fill="currentColor"/><circle cx="14.5" cy="12.5" r=".8" fill="currentColor"/><path d="M10 16h4"/>'),
  poison:   SVG('<path d="M9 3h6M10 3v4l-4.5 7A4 4 0 0 0 9 21h6a4 4 0 0 0 3.5-7L14 7V3"/><path d="M8 15h8"/>'),
  siren:    SVG('<path d="M7 16a5 5 0 0 1 10 0"/><path d="M5 20h14M12 4v2M4.9 7.9l1.4 1.4M19.1 7.9l-1.4 1.4"/>'),
  run:      SVG('<circle cx="15" cy="5" r="2"/><path d="M11 21l2-6-3-3 1-4 4 2 3 1"/><path d="M5 12l3-2"/>'),
  safe:     SVG('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>'),
  fail:     SVG('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'),
  out:      SVG('<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'),
  target:   SVG('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  trophy:   SVG('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>'),
  plus:     SVG('<path d="M12 5v14M5 12h14"/>'),
  magnify:  SVG('<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/>'),
  minus:    SVG('<path d="M5 12h14"/>'),
  leaf:     SVG('<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19L13 11"/>'),
  enter:    SVG('<path d="M20 6v6H6"/><path d="M10 9l-4 3 4 3"/>'),
  settings: SVG('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'),
  play:     SVG('<path d="M7 5l12 7-12 7z"/>'),
  help:     SVG('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".8" fill="currentColor"/>'),
  exit:     SVG('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),
  home:     SVG('<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>'),
  back:     SVG('<path d="M15 6l-6 6 6 6"/>'),
  dots:     SVG('<circle cx="12" cy="5" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="19" r="1.7" fill="currentColor"/>'),
  pause:    SVG('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'),
  info:     SVG('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
  save:     SVG('<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'),
  trash:    SVG('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')
};
const icon = (name, cls='') => `<span class="ico ${cls}">${ICON[name]||''}</span>`;

/* ---------- Bengali numerals ---------- */
const BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
const bn = v => String(v).replace(/[0-9]/g, d=>BN_DIGITS[+d]).replace(/-/g,'−');
const toEn = s => String(s).replace(/[০-৯]/g, d=>BN_DIGITS.indexOf(d)).replace(/[^0-9]/g,'');
const readNum = id => parseInt(toEn(document.getElementById(id).value),10);
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ROLE_LABEL = {
  nani:'দাদি', police:'পুলিশ', doctor:'হাতুড়ে ডাক্তার',
  grandchild:'নাতি-নাতনি (আসল)', kidnapper:'ছেলেধরা (লুকানো)'
};
const ROLE_ICON = { nani:'nani', police:'police', doctor:'doctor', grandchild:'child', kidnapper:'kidnap' };
const roleHTML = r => r ? `${icon(ROLE_ICON[r])} ${ROLE_LABEL[r]}` : '-';

const VERDICT_CLASS = { good:'good', bad:'bad', neutral:'neutral' };
const verdictHTML = v => {
  if(!v || !v.t) return '—';
  return `<span class="vd ${VERDICT_CLASS[v.tone]||'neutral'}">${icon(v.ic)} ${v.t}</span>`;
};

const MENU = [
  {key:'play',   label:'নতুন খেলা',        ic:'play'},
  {key:'resume', label:'আগের খেলা',       ic:'trophy'},
  {key:'help',   label:'কীভাবে খেলবেন',   ic:'help'}
];

function freshState(){ return { screen:'welcome', total:4, kCount:0, hasDoctor:false, invMin:1, players:[], round:1 }; }
let state = freshState();
let menuIdx = 0;
const app = document.getElementById('app');

function panel(html, extra=''){ return `<section class="panel ${extra}">${html}</section>`; }

let menuOpen = false;
function render(){
  menuOpen = false;
  stopInvestigation();
  const map = {
    welcome:renderWelcome, help:renderHelp, settings:renderSettings, bye:renderBye, noSave:renderSaves, saves:renderSaves,
    saveName:renderSaveName, exitConfirm:renderExitConfirm,
    setupCount:renderSetupCount, setupRoles:renderSetupRoles, setupNames:renderSetupNames, setupReady:renderSetupReady,
    character:renderCharacter,
    roundRoles:renderRoundRoles, investigation:renderInvestigation, distribution:renderDistribution, results:renderResults
  };
  removeBackFab();
  (map[state.screen]||renderWelcome)();
  saveGame();
  wireGameMenu();
  syncHomeButton();
}

/* ---------- Saves: manual, named or time-named, from the বের হও menu ---------- */
// Nothing is saved automatically. The player saves when leaving with বের হও > সেভ করে বের হও.
const SAVES_KEY = 'shiterPithaSaves';
const SAVE_LIMIT = 30;
const OVERLAYS = ['exitConfirm','saveName'];
const BN_MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
function saveGame(){ /* auto-save is off: see saveNow() */ }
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
  ['total','kCount','hasDoctor','players','round','introRound'].forEach(k=>{ snap[k] = state[k]; });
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

/* ---------- Saves list (আগের খেলা) ---------- */
function renderSaves(){
  const list = readSaves();
  const rows = list.length ? list.map(e=>`
    <div class="save-row">
      <div class="save-info"><b>${esc(e.name)}</b><span class="muted">রাউন্ড ${bn(e.round)} · ${esc(autoName(new Date(e.savedAt)))}</span></div>
      <div class="save-actions">
        <button type="button" class="btn save-open" data-id="${e.id}">${icon('play')} খুলুন</button>
        <button type="button" class="save-del" data-del="${e.id}" aria-label="মুছুন">${icon('trash')}</button>
      </div>
    </div>`).join('') : `<p style="text-align:center">এখনো কোনো খেলা সেভ হয়নি।</p>`;
  app.innerHTML = `<section class="panel game-panel setup-panel" data-back="welcome">
    <div class="setup-scroll">
      <h2>${icon('trophy')} আগের খেলা</h2>
      <div class="save-list">${rows}</div>
    </div>
  </section>`;
  document.querySelectorAll('.save-open').forEach(b=>{ b.onclick = ()=>resumeSave(+b.dataset.id); });
  document.querySelectorAll('.save-del').forEach(b=>{
    b.onclick = ()=>{ writeSaves(readSaves().filter(x=>x.id!==+b.dataset.del)); renderSaves(); };
  });
  wireBack();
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
    <button class="btn" id="xSave">${icon('save')} সেভ করে বের হও</button>
    <button class="btn ghost" id="xNo">সেভ না করে বের হও</button>
    <button class="btn ghost" id="xStay">${icon('play')} না, খেলায় ফিরি</button>
  `, state.returnTo);
  document.getElementById('xSave').onclick = ()=>{ state.afterSave='bye'; state.screen='saveName'; render(); };
  document.getElementById('xNo').onclick = ()=>{ state.screen='bye'; render(); };
  document.getElementById('xStay').onclick = resumeCurrent;
  wireBack();
}

/* ---------- Game menu (three dots, top-right, inside the card) ---------- */
const GAME_SCREENS = ['roundRoles','distribution','character','results'];
function wireGameMenu(){
  document.querySelectorAll('.game-menu-btn, .game-menu').forEach(e=>e.remove());
  if(!GAME_SCREENS.includes(state.screen)) return;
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
      <button type="button" class="game-menu-item" data-k="exit">${icon('exit')} বের হও</button>
      <button type="button" class="game-menu-item" data-k="placeholder">কেউ বের হবে</button>`;
    m.querySelectorAll('button').forEach(x=>{
      x.onclick = ()=>{
        menuOpen = false;
        if(x.dataset.k === 'exit') openOverlay('exitConfirm');
        else wireGameMenu(); // placeholder: closes the menu, no action yet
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
  if(state.screen!=='welcome') return;
  if(e.key==='ArrowDown'){ menuIdx=(menuIdx+1)%MENU.length; refreshMenuSel(); e.preventDefault(); }
  else if(e.key==='ArrowUp'){ menuIdx=(menuIdx-1+MENU.length)%MENU.length; refreshMenuSel(); e.preventDefault(); }
  else if(e.key==='Enter'){ activateMenu(menuIdx); }
});

/* ---------- Static screens ---------- */
function renderHelp(){
  app.innerHTML = panel(`
    <h2>${icon('help')} কীভাবে খেলবেন</h2>
    <ul class="rules">
      <li><b>টস (কাগজে):</b> খাতায় লিখে ভাঁজ করা কাগজ দিয়ে প্রত্যেকে নিজের ভূমিকা জানবে। কেউ কাউকে বলবে না।</li>
      <li><b>সেটআপ:</b> মোট খেলোয়াড়, ছেলেধরা ও নাতি-নাতনির সংখ্যা, আর সবার নাম দিন।</li>
      <li><b>পুলিশ</b> চুপিচুপি দাদিকে জানায় কে আসল, কে ছেলেধরা। (পুলিশ মিথ্যাও বলতে পারে!)</li>
      <li><b>দাদি</b> ঠিক করেন কাকে পিঠা আর কাকে বিষ দেবেন।</li>
      <li><b>পয়েন্ট:</b> পিঠা পেয়ে পালানো ছেলেধরা +১। দাদির প্রতিটা ভুলে দাদির −১।</li>
    </ul>
    <button class="btn" id="back">${icon('home')} মেনুতে ফিরুন</button>
  `);
  document.getElementById('back').onclick=()=>{ state.screen='welcome'; render(); };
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

  // typing: accept any number; a valid number updates the controls straight away
  inp.oninput = ()=>{
    const v = readNum('totalInput');
    if(!isNaN(v)){
      cur = v;
      state.total = v;
      minus.disabled = v <= MIN_PLAYERS;
      err.textContent = v < MIN_PLAYERS ? `কমপক্ষে ${bn(MIN_PLAYERS)} জন খেলোয়াড় দরকার।` : '';
      if(v >= 1 && v <= 99) drawPeople(v);
    }
  };
  // leaving the box: put back a valid number (never below the minimum)
  inp.onblur = ()=>{
    const v = readNum('totalInput');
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

      <div class="rgroup-title">বিশেষ ভূমিকা</div>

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
          <span class="rval">${bn(state.kCount)}</span>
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

function renderSetupNames(){
  ensurePlayers();
  const rows = state.players.map(p=>{
    const custom = p.name === DEFAULT_NAME(p.id) ? '' : p.name;
    return `
    <div class="player-row">
      <span class="pno">${bn(p.id+1)}</span>
      <input type="text" data-id="${p.id}" class="nameInput" value="${esc(custom)}" placeholder="${esc(DEFAULT_NAME(p.id))}" maxlength="30">
    </div>`;
  }).join('');
  app.innerHTML = setupCard(3, `<div class="name-list">${rows}</div>`, `
    <button class="btn" id="save">${icon('safe')} সেভ করুন</button>
  `, 'setupRoles');
  document.querySelectorAll('.nameInput').forEach(inp=>{
    inp.oninput = e=>{
      const id = parseInt(e.target.dataset.id,10);
      state.players[id].name = e.target.value.trim() || DEFAULT_NAME(id);
    };
  });
  document.getElementById('save').onclick = ()=>{ state.screen='setupReady'; render(); };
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
    tile('police', 'পুলিশ', bn(1)),
    tile('magnify', 'তদন্তের সময়', bn(state.invMin) + ' মিনিট'),
    tile('nani', 'দাদি', bn(1)),
    tile('doctor', 'হাতুড়ে ডাক্তার', state.hasDoctor ? bn(1) : 'নেই', state.hasDoctor ? '' : 'off'),
    tile('kidnap', 'ছেলেধরা', bn(state.kCount)),
    tile('child', 'নাতি-নাতনি', bn(grandchildCount()))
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
  document.getElementById('startR').onclick = ()=>{ state.round = 1; state.pick = null; state.screen='roundRoles'; render(); };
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
    <h2>রাউন্ড ${bn(state.round)} — আসল ভূমিকা</h2>
    <div class="pick-list">${cards}</div>
    ${list}
  `, `
    <button class="btn" id="next1" ${ready?'':'disabled'}>${icon('play')} পরবর্তী</button>
  `, null);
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

/* Step 2: দাদির পছন্দ. Each person gets পিঠা or বিষ. Choosing one blocks the other; click again to undo. */
function renderDistribution(){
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
      if(p.coin===want){ p.coin = null; }
      else {
        const cap = want==='pitha' ? targetGrand() : targetKidnap();
        const used = restPlayers().filter(x=>x.coin===want).length;
        if(used >= cap) return;
        p.coin = want;
      }
      rerender(renderDistribution);
    };
  });
  document.getElementById('next2').onclick = ()=>{ if(allSet){ state.screen='character'; render(); } };
  wireBack();
}

/* Step 3: আসল ক্যারেক্টার. The real character of each player. Choosing one blocks the other; click again to undo.
   Dadi's guess is compared with this only when the results are computed. */
function renderCharacter(){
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
    <h2>আসল ক্যারেক্টার</h2>
    ${rows}
  `, `
    <p class="muted count-line">নাতি-নাতনি ${bn(gNow)}/${bn(G)} · ছেলেধরা ${bn(kNow)}/${bn(K)}</p>
    <button class="btn" id="next3" ${allSet?'':'disabled'}>${icon('target')} ফলাফল দেখুন</button>
  `, 'distribution');
  document.querySelectorAll('.coin-btn').forEach(b=>{
    b.onclick = ()=>{
      const p = state.players[+b.dataset.id];
      const r = b.dataset.role;
      if(p.role===r){ p.role = null; }
      else {
        const cap = r==='kidnapper' ? targetKidnap() : targetGrand();
        if(countRole(r) >= cap) return;
        p.role = r;
      }
      rerender(renderCharacter);
    };
  });
  document.getElementById('next3').onclick = ()=>{ if(allSet){ computeResults(); state.screen='results'; render(); } };
  wireBack();
}

function computeResults(){
  let naniMistakes=0;
  state.players.forEach(p=>{
    let roundScore=0, verdict=null;
    if(p.role==='grandchild'||p.role==='kidnapper'){
      const correctCoin = p.role==='kidnapper' ? 'poison' : 'pitha';
      if(p.coin!==correctCoin) naniMistakes++;
      if(p.coin==='poison'){
        roundScore=0;
        verdict = p.role==='kidnapper'
          ? {ic:'siren', t:'ধরা পড়েছে', tone:'good'}
          : {ic:'out',   t:'ভুলে বাদ পড়েছে', tone:'bad'};
      } else if(p.role==='kidnapper'){
        roundScore=1; verdict={ic:'run', t:'পালিয়ে গেছে', tone:'bad'};
      } else {
        roundScore=0; verdict={ic:'safe', t:'নিরাপদ', tone:'good'};
      }
    }
    p.roundScore = roundScore; p.verdict = verdict;
  });
  const nani = state.players.find(p=>p.role==='nani');
  if(nani){
    nani.roundScore = -naniMistakes;
    nani.verdict = naniMistakes
      ? {ic:'fail',   t:`${bn(naniMistakes)}টি ভুল`, tone:'bad'}
      : {ic:'target', t:'নিখুঁত', tone:'good'};
  }
  state.players.forEach(p=>{ p.total += (p.roundScore||0); });
}

function renderResults(){
  const sorted = [...state.players].sort((a,b)=>b.total-a.total);
  const rows = state.players.map(p=>`
    <tr>
      <td>${esc(p.name)}</td><td>${roleHTML(p.role)}</td>
      <td>${p.coin==='pitha'?icon('pitha'):p.coin==='poison'?icon('poison'):'-'}</td>
      <td>${verdictHTML(p.verdict)}</td><td>${p.roundScore>0?'+':''}${bn(p.roundScore||0)}</td>
    </tr>`).join('');
  const board = sorted.map((p,i)=>`<tr><td>${bn(i+1)}</td><td>${esc(p.name)}</td><td>${roleHTML(p.role)}</td><td>${bn(p.total)}</td></tr>`).join('');
  app.innerHTML = panel(`
    <h2>রাউন্ড ${bn(state.round)} ফলাফল</h2>
    <table><tr><th>নাম</th><th>ভূমিকা</th><th>পেলো</th><th>ফল</th><th>পয়েন্ট</th></tr>${rows}</table>
  `, 'game-panel') + panel(`
    <h2>${icon('trophy')} সর্বমোট স্কোরবোর্ড</h2>
    <table><tr><th>#</th><th>নাম</th><th>ভূমিকা</th><th>মোট</th></tr>${board}</table>
    <button class="btn" id="b7">${icon('plus')} পরবর্তী রাউন্ড</button>
    <button class="btn ghost" id="home">${icon('home')} মূল মেনুতে</button>
  `, 'game-panel');
  document.getElementById('b7').onclick=()=>{
    state.players.forEach(p=>{ p.role=null; p.coin=null; p.roundScore=0; p.verdict=null; });
    state.round++; state.pick = null; state.screen='roundRoles'; render();
  };
  document.getElementById('home').onclick=()=>{ state.screen='welcome'; render(); };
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
