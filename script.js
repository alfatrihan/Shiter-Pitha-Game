/* ============================================================
   ICON SET — the only icon source in this app. No emoji.
   24x24 viewBox, stroke = currentColor, stroke-width 2.
   ============================================================ */
const SVG = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  pitha:    SVG('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'),
  nani:     SVG('<circle cx="12" cy="9" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/><path d="M9 4.5a3 3 0 0 1 6 0"/>'),
  police:   SVG('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  doctor:   SVG('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'),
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
  leaf:     SVG('<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19L13 11"/>'),
  enter:    SVG('<path d="M20 6v6H6"/><path d="M10 9l-4 3 4 3"/>'),
  settings: SVG('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'),
  play:     SVG('<path d="M7 5l12 7-12 7z"/>'),
  help:     SVG('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".8" fill="currentColor"/>'),
  exit:     SVG('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),
  home:     SVG('<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>'),
  back:     SVG('<path d="M15 6l-6 6 6 6"/>')
};
const icon = (name, cls='') => `<span class="ico ${cls}">${ICON[name]||''}</span>`;

/* ---------- Bengali numerals ---------- */
const BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
const bn = v => String(v).replace(/[0-9]/g, d=>BN_DIGITS[+d]).replace(/-/g,'−');
const toEn = s => String(s).replace(/[০-৯]/g, d=>BN_DIGITS.indexOf(d)).replace(/[^0-9]/g,'');
const readNum = id => parseInt(toEn(document.getElementById(id).value),10);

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

let state = { screen:'welcome', total:0, kCount:0, gCount:0, players:[], round:1 };
let menuIdx = 0;
const app = document.getElementById('app');

function panel(html, extra=''){ return `<section class="panel ${extra}">${html}</section>`; }

function render(){
  const map = {
    welcome:renderWelcome, help:renderHelp, settings:renderSettings, bye:renderBye, noSave:renderNoSave,
    setupCount:renderSetupCount, setupRoles:renderSetupRoles, setupNames:renderSetupNames,
    roundRoles:renderRoundRoles, distribution:renderDistribution, results:renderResults
  };
  (map[state.screen]||renderWelcome)();
  saveGame();
  syncHomeButton();
}

/* ---------- Saved game (so "আগের খেলা" can resume) ---------- */
const SAVE_KEY = 'shiterPithaSave';
const IN_GAME = ['setupCount','setupRoles','setupNames','roundRoles','distribution','results'];
function saveGame(){
  try{
    if(IN_GAME.includes(state.screen) && state.players.length){
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    }
  }catch(e){ /* storage blocked: game still works, just can't resume */ }
}
function loadGame(){
  try{
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY)||'null');
    if(saved && saved.players && saved.players.length){
      state = saved; state.screen = IN_GAME.includes(saved.screen) ? saved.screen : 'roundRoles';
      render(); return true;
    }
  }catch(e){}
  return false;
}
function renderNoSave(){
  app.innerHTML = panel(`
    <h2>${icon('trophy')} আগের খেলা</h2>
    <p style="text-align:center">এখনো কোনো খেলা সেভ হয়নি। নতুন খেলা শুরু করুন।</p>
    <button class="btn" id="back">${icon('home')} মেনুতে ফিরে যাই</button>
  `);
  document.getElementById('back').onclick=()=>{ state.screen='welcome'; render(); };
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
  if(key==='play') state.screen='setupCount';
  else if(key==='help') state.screen='help';
  else if(key==='resume'){ if(loadGame()) return; state.screen='noSave'; }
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
function renderSetupCount(){
  app.innerHTML = panel(`
    <h2>কতজন খেলবেন?</h2>
    <label>মোট খেলোয়াড় সংখ্যা</label>
    <input type="text" inputmode="numeric" id="totalInput" value="${state.total?bn(state.total):''}" placeholder="যেমনঃ ১২">
    <p class="muted" style="margin-top:6px">দাদি, পুলিশ ও হাতুড়ে ডাক্তার — এই ৩ জন সবসময় আলাদা থাকবে।</p>
    <div id="err" class="error"></div>
    <button class="btn" id="b2">${icon('play')} পরবর্তী</button>
    <button class="btn ghost" id="home">${icon('home')} মূল মেনুতে</button>
  `, 'game-panel');
  document.getElementById('b2').onclick=()=>{
    const v = readNum('totalInput');
    if(!v || v<4){ document.getElementById('err').textContent='কমপক্ষে ৪ জন খেলোয়াড় দরকার।'; return; }
    state.total=v; state.screen='setupRoles'; render();
  };
  document.getElementById('home').onclick=()=>{ state.screen='welcome'; render(); };
}

// A fixed "মেনুতে ফিরুন" button, always visible on top of every game screen (phone and PC).
// Any older in-panel home buttons are removed so there is only one.
// The floating back button has been removed; screens keep their own buttons.
function addHomeButton(){ removeHomeButton(); }
function removeHomeButton(){ const b=document.getElementById('home-fab'); if(b) b.remove(); }
function syncHomeButton(){ removeHomeButton(); }

function renderSetupRoles(){
  saveGame();
  const remaining = state.total-3;
  app.innerHTML = panel(`
    <h2>বাকি ${bn(remaining)} জনকে ভাগ করুন</h2>
    <div class="badges">
      <span class="badge">${icon('nani')} দাদি: ১</span>
      <span class="badge">${icon('police')} পুলিশ: ১</span>
      <span class="badge">${icon('doctor')} ডাক্তার: ১</span>
    </div>
    <label>কতজন ছেলেধরা (লুকানো)</label>
    <input type="text" inputmode="numeric" id="kInput" value="${state.kCount?bn(state.kCount):''}">
    <label>কতজন নাতি-নাতনি (আসল)</label>
    <input type="text" inputmode="numeric" id="gInput" value="${state.gCount?bn(state.gCount):''}">
    <div id="err2" class="error"></div>
    <button class="btn" id="b3">${icon('play')} পরবর্তী</button>
  `, 'game-panel');
  document.getElementById('b3').onclick=()=>{
    const k = readNum('kInput')||0;
    const g = readNum('gInput')||0;
    if(k+g !== remaining){
      document.getElementById('err2').textContent = `যোগফল ${bn(remaining)} হতে হবে (এখন হয়েছে ${bn(k+g)})।`;
      return;
    }
    state.kCount=k; state.gCount=g;
    state.players = Array.from({length:state.total},(_,i)=>({id:i,name:`খেলোয়াড় ${bn(i+1)}`,role:null,coin:null,total:0,verdict:null,roundScore:0}));
    state.screen='setupNames'; render();
  };
  addHomeButton();
}

function renderSetupNames(){
  saveGame();
  const rows = state.players.map(p=>`
    <div class="player-row">
      <input type="text" data-id="${p.id}" class="nameInput" value="${p.name}">
    </div>`).join('');
  app.innerHTML = panel(`
    <h2>খেলোয়াড়দের নাম দিন</h2>
    ${rows}
    <button class="btn" id="b4">${icon('play')} টস শুরু করুন (রাউন্ড ১)</button>
  `, 'game-panel');
  document.querySelectorAll('.nameInput').forEach(inp=>{
    inp.oninput = e=>{
      const id = parseInt(e.target.dataset.id,10);
      state.players.find(p=>p.id===id).name = e.target.value || `খেলোয়াড় ${bn(id+1)}`;
    };
  });
  document.getElementById('b4').onclick=()=>{ state.screen='roundRoles'; render(); };
  addHomeButton();
}

/* ---------- Game rounds ---------- */
function roleCounts(){
  const c={nani:0,police:0,doctor:0,grandchild:0,kidnapper:0};
  state.players.forEach(p=>{ if(p.role) c[p.role]++; });
  return c;
}
function requiredCounts(){
  return {nani:1,police:1,doctor:1,grandchild:state.gCount,kidnapper:state.kCount};
}

function renderRoundRoles(){
  saveGame();
  const req = requiredCounts(), cur = roleCounts();
  const rows = state.players.map(p=>`
    <div class="player-row">
      <span>${p.name}</span>
      <select data-id="${p.id}" class="roleSelect">
        <option value="">— বেছে নিন —</option>
        ${Object.keys(ROLE_LABEL).map(r=>`<option value="${r}" ${p.role===r?'selected':''}>${ROLE_LABEL[r]}</option>`).join('')}
      </select>
    </div>`).join('');
  const matchText = Object.keys(req).map(r=>`${ROLE_LABEL[r].split(' ')[0]}: ${bn(cur[r])}/${bn(req[r])}`).join(' · ');
  const allMatch = Object.keys(req).every(r=>cur[r]===req[r]);
  app.innerHTML = panel(`
    <h2>রাউন্ড ${bn(state.round)} — আসল ভূমিকা</h2>
    <p class="muted" style="text-align:center">কাগজে টস করার পর কে কী পেয়েছে এখানে বসান।</p>
    ${rows}
    <p class="muted" style="text-align:center">${matchText}</p>
    <button class="btn" id="b5" ${allMatch?'':'disabled'}>${icon('pitha')} পরবর্তী: পিঠা/বিষ বণ্টন</button>
  `, 'game-panel');
  document.querySelectorAll('.roleSelect').forEach(sel=>{
    sel.onchange = e=>{
      const id=parseInt(e.target.dataset.id,10);
      state.players.find(p=>p.id===id).role = e.target.value || null;
      renderRoundRoles();
    };
  });
  const b5 = document.getElementById('b5');
  if(b5) b5.onclick=()=>{ if(allMatch){ state.screen='distribution'; render(); } };
  addHomeButton();
}

function renderDistribution(){
  saveGame();
  const target = state.players.filter(p=>p.role==='grandchild'||p.role==='kidnapper');
  // Mobile portrait: camera sweeps in first, then names reveal, then coin options appear. Runs once per round.
  const firstShow = state.introRound !== state.round;
  const introCls = firstShow ? ' intro-on' : '';
  // Names and options stay hidden until the camera has finished its arc (or immediately if there is no camera motion).
  const revealIntro = ()=>{ const el=document.querySelector('.panel.intro-on'); if(el) el.classList.add('intro-done'); };
  if(firstShow){
    state.introRound = state.round;
    if(window.playCameraIntro) window.playCameraIntro(5200).then(revealIntro);
    else Promise.resolve().then(revealIntro);
  }
  const rows = target.map(p=>`
    <div class="coin-row">
      <span style="font-weight:600">${p.name}</span>
      <div class="coin-btns">
        <button type="button" class="coin-btn pitha ${p.coin==='pitha'?'selected':''}" data-id="${p.id}" data-coin="pitha">${icon('pitha')} পিঠা</button>
        <button type="button" class="coin-btn poison ${p.coin==='poison'?'selected':''}" data-id="${p.id}" data-coin="poison">${icon('poison')} বিষ</button>
      </div>
    </div>`).join('');
  const allSet = target.length>0 && target.every(p=>p.coin);
  app.innerHTML = panel(`
    <h2>দাদির বণ্টন</h2>
    <p class="muted" style="text-align:center">পুলিশের কথা শুনে দাদি ঠিক করুন কাকে পিঠা, কাকে বিষ দেবেন। মনে রাখবেন, পুলিশ মিথ্যাও বলতে পারে।</p>
    ${rows}
    <button class="btn" id="b6" ${allSet?'':'disabled'}>${icon('target')} ফলাফল দেখুন</button>
  `, 'game-panel'+introCls);
  document.querySelectorAll('.coin-btn').forEach(btn=>{
    btn.onclick = e=>{
      const id=parseInt(e.currentTarget.dataset.id,10);
      state.players.find(p=>p.id===id).coin = e.currentTarget.dataset.coin;
      renderDistribution();
    };
  });
  const b6 = document.getElementById('b6');
  if(b6) b6.onclick=()=>{ if(allSet){ computeResults(); state.screen='results'; render(); } };
  addHomeButton();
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
      <td>${p.name}</td><td>${roleHTML(p.role)}</td>
      <td>${p.coin==='pitha'?icon('pitha'):p.coin==='poison'?icon('poison'):'-'}</td>
      <td>${verdictHTML(p.verdict)}</td><td>${p.roundScore>0?'+':''}${bn(p.roundScore||0)}</td>
    </tr>`).join('');
  const board = sorted.map((p,i)=>`<tr><td>${bn(i+1)}</td><td>${p.name}</td><td>${roleHTML(p.role)}</td><td>${bn(p.total)}</td></tr>`).join('');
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
    state.round++; state.screen='roundRoles'; render();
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
