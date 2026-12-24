// Classic Three.js build is loaded before this file; works when index.html is opened locally.
const THREE = window.THREE;
if (!THREE) { console.error('Three.js could not load. Check your internet connection or CDN access.'); }

// A fully procedural, animated 3D Bangladeshi village courtyard.
const root = document.querySelector('.scene');
if (root && THREE) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#d8cbb5');
  scene.fog = new THREE.FogExp2('#c9c0a9', .0125);
  const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, .1, 100);
  camera.position.set(0, 7.35, 21.8); camera.lookAt(0, 2.15, -0.4);
  const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.autoUpdate = true;
  renderer.domElement.className = 'village-canvas'; root.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight('#fff0d8','#66513a',1.35));
  const sun = new THREE.DirectionalLight('#ffd9a0',2.15); sun.position.set(-10,9,5); sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-18; sun.shadow.camera.right=18; sun.shadow.camera.top=18; sun.shadow.camera.bottom=-18; scene.add(sun);
  const mat=(color,roughness=.88)=>new THREE.MeshStandardMaterial({color,roughness});
  const mats={grass:mat('#68794a'),earth:mat('#a17e59'),wall:mat('#d9bd91'),wall2:mat('#c5a477'),roof:mat('#80503a'),roof2:mat('#a96843'),wood:mat('#60402d'),dark:mat('#3b3029'),skin:mat('#a96f50'),skin2:mat('#c98d6b'),white:mat('#f5e8cf'),red:mat('#a94338'),blue:mat('#477c9d'),yellow:mat('#d7ae54'),green:mat('#4d8150'),leaf:mat('#3e6538'),leaf2:mat('#71804a'),clay:mat('#98513a'),metal:mat('#77817e'),rice:mat('#f0d79a')};
  // Fine procedural surface maps add real material detail without external image files.
  function surfaceTexture(base, flecks, count=1800, size=512){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,size,size);for(let i=0;i<count;i++){x.globalAlpha=.05+Math.random()*.16;x.fillStyle=flecks[i%flecks.length];const r=1+Math.random()*5;x.beginPath();x.ellipse(Math.random()*size,Math.random()*size,r,r*(.35+Math.random()),Math.random()*3.14,0,Math.PI*2);x.fill();}x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;}
  const grassTex=surfaceTexture('#7f8f5e',['#b1c875','#526f37','#d0bd75'],6500);grassTex.repeat.set(9,7);mats.grass.map=grassTex;mats.grass.color.set('#ffffff');
  const earthTex=surfaceTexture('#b89465',['#e0c18a','#80613e','#d4b27e'],3800);earthTex.repeat.set(5,3);mats.earth.map=earthTex;mats.earth.color.set('#ffffff');
  const wallTex=surfaceTexture('#d9bd8e',['#f4e3bd','#a9865c','#c8a777'],1800);wallTex.repeat.set(2,1);mats.wall.map=wallTex;mats.wall.color.set('#ffffff');
  const woodTex=surfaceTexture('#67432d',['#a5784c','#3d2a20','#8b6240'],2400);woodTex.repeat.set(2,1);mats.wood.map=woodTex;mats.wood.color.set('#ffffff');
  const roofTex=surfaceTexture('#86513a',['#b77a4e','#57392e','#c18b5b'],3000);roofTex.repeat.set(3,2);mats.roof.map=roofTex;mats.roof.color.set('#ffffff');
  const geo={};
  function mesh(g,m,x,y,z,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function box(x,y,z,sx,sy,sz,m,p=scene){return mesh(new THREE.BoxGeometry(sx,sy,sz),m,x,y,z,p)}
  function ball(x,y,z,sx,sy,sz,m,p=scene){const o=mesh(new THREE.SphereGeometry(1,32,24),m,x,y,z,p);o.scale.set(sx,sy,sz);return o;}
  function cyl(x,y,z,rt,rb,h,m,p=scene,n=16){return mesh(new THREE.CylinderGeometry(rt,rb,h,Math.max(n,24)),m,x,y,z,p)}
  function group(x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);return g;}
  // Yard and winding earthen path
  box(0,-.42,0,42,.65,34,mats.grass);
  const path=mesh(new THREE.BoxGeometry(15,.06,4.2),mats.earth,1,-.06,5); path.rotation.y=-.12;
  for(let i=0;i<16;i++){const x=-9+i*1.25;ball(x,-.035,5+Math.sin(i*.5)*.45,.48,.035,.3,mat(i%2?'#c6a477':'#d1b486'));}
  // distant paddy fields and soft tree line
  for(let i=0;i<13;i++){const x=-19+i*3.2; const trunk=cyl(x,1.05,-10,.18,.25,2.1,mats.wood);ball(x,2.55,-10,1.25,1.25,1.1,i%2?mats.leaf:mats.leaf2);ball(x-.6,2.35,-9.8,.85,.9,.8,mats.leaf);}
  // Traditional tin-and-thatch village home
  const house=group(-7,0,-5);
  box(0,1.55,0,7,3.1,4.8,mats.wall,house);
  // front veranda and posts
  box(0,.2,2.7,8,.3,2.1,mats.wood,house);
  for(const x of [-3.2,0,3.2]) cyl(x,1.7,3.35,.09,.11,3.1,mats.wood,house,10);
  // sloping roof halves
  const roofA=mesh(new THREE.BoxGeometry(4.5,.28,6.3),mats.roof,-1.8,3.45,0,house);roofA.rotation.z=-.36;
  const roofB=mesh(new THREE.BoxGeometry(4.5,.28,6.3),mats.roof,1.8,3.45,0,house);roofB.rotation.z=.36;
  box(0,4.18,0,.22,.25,6.4,mats.wood,house);
  // door and window
  box(-1.25,1.12,2.43,1.15,2.1,.12,mats.wood,house); box(1.45,2,2.47,1.2,1.05,.12,mats.dark,house);
  box(1.45,2,2.55,.08,1.15,.08,mats.white,house);box(1.45,2,2.55,1.28,.08,.08,mats.white,house);
  // banana plants
  function plant(x,z){cyl(x,.55,z,.09,.13,1.1,mats.green);for(let j=0;j<7;j++){const leaf=ball(x+Math.cos(j*.9)*.65,1.25+Math.sin(j*.8)*.22,z+Math.sin(j*.9)*.5,.18,.85,.12,mats.leaf);leaf.rotation.z=(j-3)*.22;leaf.rotation.x=.45;}}
  plant(-12,1);plant(-11,-1);plant(10,-3);
  // Nani: elderly Bengali woman in a cotton saree, sitting on a low wooden stool, facing the pitha stove
  const nani=group(-1.1,0,1.25);
  nani.rotation.x=.07; // slight stoop of age
  const skinN=mat('#a8704f',.7), skinLight=mat('#b98260',.7), skinShade=mat('#8a583b',.8);
  const sareeC=mat('#f4ead6',.92), sareePleat=mat('#e0cfa9',.92), sareeMaroon=mat('#7d2233',.85);
  const pallu=mat('#2f6f63',.88), palluLight=mat('#4f9284',.88);
  const hairW=mat('#e6e3dc',.7), hairShade=mat('#bdb9b0',.75);
  const glassM=mat('#3b3a36',.35), eyeWhite=mat('#f5f2ea',.4), iris=mat('#2e2118',.35), lipM=mat('#9a4a48',.6);
  // stool
  cyl(0,.38,0,.62,.65,.18,mats.wood,nani);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;box(Math.cos(a)*.43,.18,Math.sin(a)*.43,.08,.42,.08,mats.wood,nani).rotation.z=Math.cos(a)*-.12;}
  // lap and folded legs under the saree
  ball(0,.66,.3,.66,.26,.5,sareeC,nani);
  // saree body: lathe with fuller hip and narrower waist
  const torsoPts=[];
  for(let i=0;i<=14;i++){const t=i/14;torsoPts.push(new THREE.Vector2(.34+Math.sin(t*Math.PI)*.12-t*.02,.45+t*1.25));}
  mesh(new THREE.LatheGeometry(torsoPts,32),sareeC,0,0,0,nani);
  // maroon border at the hem
  const hemPts=[new THREE.Vector2(.5,.46),new THREE.Vector2(.5,.62),new THREE.Vector2(.36,.66)];
  mesh(new THREE.LatheGeometry(hemPts,32),sareeMaroon,0,0,0,nani);
  // saree pleats falling from the waist onto the lap
  for(let i=-2;i<=2;i++){box(i*.1,.9,.4,.03,.04,.03,sareePleat,nani).rotation.x=-.9;}
  // teal pallu draped from the left shoulder across the chest and down to the lap, with a fold highlight
  box(-.1,1.42,.37,.36,1.35,.05,pallu,nani).rotation.z=.3;
  box(-.12,1.38,.4,.12,1.3,.02,palluLight,nani).rotation.z=.3;
  box(.26,.85,.38,.32,.5,.05,pallu,nani).rotation.z=-.3;
  // maroon blouse: collar and shoulders
  ball(0,1.95,.2,.36,.1,.22,sareeMaroon,nani);
  ball(-.3,1.84,0,.12,.12,.12,sareeMaroon,nani);ball(.3,1.84,0,.12,.12,.12,sareeMaroon,nani);
  // neck, with a shadow under the chin
  mesh(new THREE.CylinderGeometry(.13,.15,.26,16),skinN,0,2.18,.02,nani);
  ball(0,2.27,.12,.2,.05,.12,skinShade,nani);
  // head: egg-shaped lathe, narrower at the chin
  const headPts=[];
  for(let i=0;i<=18;i++){const a=-Math.PI/2+i*Math.PI/18;const r=.34*Math.cos(a)*(a<0?1-.12*Math.abs(Math.sin(a)):1);headPts.push(new THREE.Vector2(r,2.46+.42*Math.sin(a)));}
  mesh(new THREE.LatheGeometry(headPts,32),skinN,0,0,0,nani);
  // ears and small gold earrings
  ball(-.35,2.45,0,.06,.09,.07,skinN,nani);ball(.35,2.45,0,.06,.09,.07,skinN,nani);
  ball(-.35,2.36,.02,.03,.03,.03,mats.yellow,nani);ball(.35,2.36,.02,.03,.03,.03,mats.yellow,nani);
  // Traditional Bengali ghomta: a soft cotton saree veil covering the crown and falling over both shoulders.
  const ghomtaMat=mat('#e9dfc9',.98), ghomtaShade=mat('#d3c4a6',.98), ghomtaBorder=mat('#9b493b',.82);
  const veilCap=mesh(new THREE.SphereGeometry(.445,40,24,0,Math.PI*2,0,Math.PI*.57),ghomtaMat,0,2.57,-.035,nani);
  veilCap.scale.set(1.02,1.12,1.08);
  // Folded cloth panels frame the cheeks without hiding her face.
  function veilPanel(side){
    const verts=[], indices=[]; const rows=12, cols=8;
    for(let r=0;r<=rows;r++){const v=r/rows;for(let c=0;c<=cols;c++){const u=c/cols;const x=side*(.25+.28*u+.045*Math.sin(v*5+u*2));const y=2.82-v*1.22;const z=.015+.16*Math.sin(u*Math.PI*.85)+.035*Math.sin(v*4+u*3);verts.push(x,y,z);}}
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=r*(cols+1)+c,b=a+cols+1;indices.push(a,b,a+1,b,b+1,a+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();
    const panel=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#e9dfc9',roughness:1,side:THREE.DoubleSide}));panel.position.set(0,0,0);panel.castShadow=true;panel.receiveShadow=true;nani.add(panel);
    const edge=mesh(new THREE.CylinderGeometry(.018,.018,1.18,8),ghomtaBorder,side*.53,2.22,.13,nani);edge.rotation.z=side*.08;
  }
  veilPanel(-1);veilPanel(1);
  // Fine woven folds on the crown and a narrow traditional red selvedge.
  for(let i=-2;i<=2;i++){const fold=mesh(new THREE.TorusGeometry(.31+i*.018,.008,5,40,Math.PI*.78),ghomtaShade,i*.025,2.78,-.03,nani);fold.rotation.x=Math.PI/2;fold.rotation.z=i*.08;}
  const veilBack=ball(0,2.05,-.28,.49,.82,.22,ghomtaMat,nani);veilBack.rotation.x=-.12;
  // white hair: a dome that starts above the forehead, swept back, with a low bun
  const capPts=[];
  for(let i=0;i<=10;i++){const a=.45+i*(Math.PI/2-.45)/10;capPts.push(new THREE.Vector2(.38*Math.cos(a),2.46+.44*Math.sin(a)));}
  mesh(new THREE.LatheGeometry(capPts,32),hairW,0,0,-.03,nani);
  ball(0,2.55,-.38,.24,.22,.22,hairW,nani);
  ball(0,2.5,-.43,.2,.18,.18,hairShade,nani);
  ball(-.2,2.7,.2,.1,.05,.1,hairShade,nani);ball(.2,2.7,.2,.1,.05,.1,hairShade,nani); // hair at the temples
  // face: glasses, eyes with iris, brows, nose, lips, forehead and smile lines, bindi
  for(const sx of [-1,1]){
    mesh(new THREE.TorusGeometry(.09,.013,8,20),glassM,sx*.13,2.5,.36,nani);
    ball(sx*.13,2.5,.34,.05,.035,.02,eyeWhite,nani);
    ball(sx*.13,2.5,.355,.02,.02,.01,iris,nani);
    box(sx*.13,2.61,.35,.11,.018,.02,hairShade,nani);
    box(sx*.12,2.36,.36,.02,.1,.02,skinShade,nani).rotation.z=sx*-.35;
  }
  mesh(new THREE.CylinderGeometry(.012,.012,.1,6),glassM,0,2.5,.37,nani).rotation.z=Math.PI/2;
  ball(0,2.42,.38,.045,.07,.05,skinLight,nani); // nose
  ball(0,2.3,.37,.08,.025,.03,lipM,nani); // lips
  box(0,2.63,.35,.18,.012,.02,skinShade,nani);box(0,2.58,.35,.14,.012,.02,skinShade,nani); // forehead lines
  ball(0,2.66,.36,.035,.035,.02,mats.red,nani); // bindi
  // arms: maroon blouse sleeves, tapered forearms, four fingers, and a bangle on each wrist
  const armL=group(-.5,1.9,.25);const armR=group(.5,1.9,.25);nani.add(armL,armR);
  function arm(g,flip){
    mesh(new THREE.CylinderGeometry(.12,.1,.6,14),sareeMaroon,flip*.12,-.27,.06,g).rotation.z=flip*.42;
    mesh(new THREE.CylinderGeometry(.1,.085,.55,14),skinN,flip*.29,-.66,.37,g).rotation.z=-flip*.45;
    ball(flip*.38,-.93,.56,.15,.11,.13,skinN,g);
    for(let f=0;f<4;f++){mesh(new THREE.CylinderGeometry(.022,.02,.12,6),skinN,flip*(.31+f*.04),-1.02,.62,g);}
    mesh(new THREE.TorusGeometry(.1,.02,6,16),mats.yellow,flip*.31,-.78,.4,g).rotation.x=Math.PI/2;
  }
  arm(armL,-1);arm(armR,1);
  // Chulha (clay stove), fire, pot and pitha plate
  const stove=group(1.55,0,1.15);
  cyl(0,.36,0,.7,.78,.7,mats.clay,stove);cyl(0,.74,0,.58,.62,.16,mats.dark,stove);
  box(0,.3,.66,.62,.36,.12,mats.dark,stove);
  const flameMat=new THREE.MeshBasicMaterial({color:'#ff9b32'});const flame=mesh(new THREE.ConeGeometry(.23,.72,9),flameMat,0,.55,.63,stove);flame.rotation.z=.12;
  const pot=cyl(0,1.18,0,.62,.52,.55,mats.metal,stove,24);ball(0,1.47,0,.62,.09,.62,mats.metal,stove);cyl(0,1.55,0,.12,.12,.12,mats.dark,stove);
  const plate=cyl(1.15,.23,1.2,.62,.62,.12,mats.white,stove);for(let i=0;i<4;i++){const p=ball(.8+(i%2)*.55,.34,1.02+Math.floor(i/2)*.42,.24,.08,.22,mats.rice,stove);p.rotation.y=i*.3;}
  // Kids sitting together on a mat, watching nani make pitha
  const kids=group(4.9,0,2.15);
  function child(x,shirt,legmat,turn=0){const c=group(x,0,0);c.rotation.y=turn;kids.add(c);
    ball(0,.85,0,.53,.65,.42,shirt,c);ball(0,1.78,.02,.38,.4,.36,mats.skin2,c);
    // hair cap and fringe
    ball(0,2.04,-.02,.4,.22,.37,mats.dark,c);ball(-.28,1.91,.18,.17,.2,.19,mats.dark,c);ball(.27,1.91,.18,.17,.2,.19,mats.dark,c);
    ball(-.13,1.8,.34,.035,.045,.02,mats.dark,c);ball(.13,1.8,.34,.035,.045,.02,mats.dark,c);
    ball(0,1.68,.37,.09,.035,.025,mats.red,c);
    ball(-.28,.35,.38,.42,.18,.32,legmat,c);ball(.3,.35,.38,.42,.18,.32,legmat,c);
    // hands resting on knees
    ball(-.43,.68,.35,.13,.14,.13,mats.skin2,c);ball(.43,.68,.35,.13,.14,.13,mats.skin2,c);
    return c;}
  const kid1=child(-.78,mats.blue,mats.yellow,.12),kid2=child(.78,mats.yellow,mats.red,-.12);
  // small gamcha mat under children
  const matKid=box(0,.06,.35,3.6,.1,2.0,mat('#b86b43'),kids);matKid.rotation.y=.05;
  // a curious little dog by the yard
  const dog=group(8.1,0,3.7);ball(0,.48,0,.65,.38,.34,mat('#c38a55'),dog);ball(.5,.68,.05,.28,.3,.28,mat('#c38a55'),dog);ball(.4,.91,.03,.12,.18,.1,mats.dark,dog);ball(.64,.91,.03,.12,.18,.1,mats.dark,dog);ball(.7,.62,.27,.045,.05,.03,mats.dark,dog);const tail=mesh(new THREE.CapsuleGeometry(.07,.48,3,7),mat('#a97548'),-.62,.68,-.02,dog);tail.rotation.z=-.65;
  // Richer village details: bamboo weaving, weathered thatch, field ridges and yard life.
  const bamboo=mat('#b58a55'), bambooDark=mat('#795a37'), thatch=mat('#a9794c'), thatchLight=mat('#c0925e');
  // Woven bamboo lines across the mud wall and veranda railing.
  for(let y=.48;y<2.9;y+=.22) box(-7,y,-2.56,6.65,.035,.035,bamboo,house);
  for(let x=-3.15;x<=3.15;x+=.22) box(x,1.65,-2.57,.025,2.55,.03,bambooDark,house);
  for(const x of [-3.65,3.65]){cyl(x,1.55,3.35,.055,.065,2.9,bamboo,house,12);}
  // Individual overlapping thatch bundles along both roof slopes.
  for(let side of [-1,1]) for(let row=0;row<5;row++) for(let col=0;col<12;col++){
    const strand=mesh(new THREE.CylinderGeometry(.035,.05,1.12,7),col%3?thatch:thatchLight,-1.8+col*.31,3.52-row*.19, -2.65+row*.12,house);
    strand.rotation.z=side*.36; strand.rotation.x=Math.PI/2;
  }
  // Mud plaster patches and a shaded earthen threshold.
  for(let i=0;i<18;i++){const patch=ball(-3.1+(i%6)*1.18,.45+Math.floor(i/6)*.72,-2.59,.24,.12,.018,i%2?mats.wall2:mats.earth,house);patch.scale.x=.65+Math.random()*.6;}
  // A bamboo fence receding into the paddy field.
  for(let i=0;i<18;i++){const x=-14+i*1.55;cyl(x,.55,-6.7,.045,.055,1.1,bambooDark,scene,8);}
  for(let y of [.35,.78]){const rail=box(-.8,y,-6.7,27,.055,.055,bamboo,scene);}
  // Paddy rows catch the light behind the house.
  const paddy=mat('#788b4d');
  for(let row=0;row<8;row++){const ridge=box(1,.025,-13+row*.55,38,.045,.12,row%2?paddy:mats.leaf2);ridge.rotation.y=.015;}
  // Banana leaves get a central rib and subtle curved silhouette.
  function detailedBanana(x,z){const stem=cyl(x,.8,z,.12,.16,1.6,mats.green);for(let j=0;j<8;j++){const a=j*Math.PI/4;const leaf=mesh(new THREE.SphereGeometry(1,24,12),j%2?mats.leaf:mats.leaf2,x+Math.cos(a)*.9,1.65+Math.sin(j*.7)*.18,z+Math.sin(a)*.7);leaf.scale.set(.24,.95,.055);leaf.rotation.z=-Math.cos(a)*.72;leaf.rotation.x=Math.sin(a)*.7;const rib=mesh(new THREE.CylinderGeometry(.018,.025,1.55,7),bamboo,x+Math.cos(a)*.45,1.65,z+Math.sin(a)*.35);rib.rotation.z=-Math.cos(a)*.55;rib.rotation.x=Math.sin(a)*.5;}}
  detailedBanana(-13,3.2);detailedBanana(11,-1.5);
  // Clay water pitcher, small wooden stool and scattered firewood beside the chulha.
  const pitcher=group(-.25,0,3.6);cyl(0,.48,0,.34,.25,.78,mats.clay,pitcher,24);cyl(0,.91,0,.17,.2,.12,mats.clay,pitcher,24);cyl(0,1.02,0,.11,.12,.12,mats.dark,pitcher,20);
  const woodLog=mat('#523624');for(let i=0;i<3;i++){const log=cyl(1.3,.17,.1+i*.19,.09,.09,1.0,woodLog,stove,12);log.rotation.z=Math.PI/2;}
  // Fine woven mat texture under the children.
  for(let i=-7;i<=7;i++){const stripe=box(i*.22,.115,.35,.018,.012,1.85,i%2?bamboo:bambooDark,kids);}
  for(let i=-4;i<=4;i++){const stripe=box(0,.118,.35+i*.2,3.35,.012,.018,bamboo,kids);}
  // Warm bounce from the cooking fire and soft fill from the open sky.
  const fireGlow=new THREE.PointLight('#ff8a35',1.5,6,2);fireGlow.position.set(1.55,1.0,1.9);scene.add(fireGlow);
  const fillLight=new THREE.DirectionalLight('#f5dfb9',.42);fillLight.position.set(5,5,7);scene.add(fillLight);
  // Grass blades in the foreground make the yard feel grounded.
  const grassBlade=mat('#547c3d');for(let i=0;i<260;i++){const x=-17+Math.random()*34,z=2+Math.random()*10,h=.12+Math.random()*.26;const blade=mesh(new THREE.ConeGeometry(.035,h,5),grassBlade,x,h/2-.02,z);blade.rotation.z=(Math.random()-.5)*.35;blade.rotation.x=(Math.random()-.5)*.35;blade.castShadow=false;}
  // Smoke puffs drift upward from the pot
  const smokeMat=new THREE.MeshStandardMaterial({color:'#f4eee0',transparent:true,opacity:.3,roughness:1});
  const smoke=[];for(let i=0;i<7;i++){const s=ball(1.55+(Math.random()-.5)*.28,2.1+i*.38,1.15,.12+i*.018,.16+i*.025,.12+i*.018,smokeMat);smoke.push(s);}
  // floating leaves in foreground
  const leafBits=[];for(let i=0;i<12;i++){const l=ball(-10+Math.random()*20,1+Math.random()*5,5+Math.random()*3,.08,.025,.14,i%2?mats.leaf:mats.yellow);leafBits.push({o:l,phase:Math.random()*6});}
  // soft clouds as 3D forms
  const cloudMat=new THREE.MeshStandardMaterial({color:'#fff8e8',roughness:1,transparent:true,opacity:.8});
  const clouds=[];for(let i=0;i<3;i++){const c=group(-12+i*12,8.5,-13);for(let j=0;j<4;j++)ball((j-1.5)*.7,(j%2)*.28,0,.95,.42,.55,cloudMat,c);clouds.push(c);}
  // A more layered rural Bangladesh landscape: reflective pond edge, distant palms, bamboo and humid morning atmosphere.
  const pondMat=new THREE.MeshStandardMaterial({color:'#638f8b',roughness:.22,metalness:.12,transparent:true,opacity:.88});
  const pond=mesh(new THREE.CircleGeometry(5.2,64),pondMat,12,-.075,-8);pond.rotation.x=-Math.PI/2;pond.scale.set(1.65,.58,1);
  const bankMat=mat('#8b9b58');
  for(let i=0;i<26;i++){const x=7+Math.sin(i*1.7)*5,z=-11+Math.cos(i*1.2)*3;const reed=cyl(x,.28,z,.025,.035,.55,bankMat,scene,7);reed.rotation.z=Math.sin(i)*.18;}
  // distant palm silhouettes break the flat tree line.
  for(const x of [-17,-12,13,17]){cyl(x,3.1,-13,.12,.2,6.2,bambooDark,scene,10);for(let j=0;j<7;j++){const a=j*Math.PI*2/7;const frond=mesh(new THREE.SphereGeometry(1,16,10),j%2?mats.leaf:mats.leaf2,x+Math.cos(a)*1.15,5.8+Math.sin(j*1.3)*.18,-13+Math.sin(a)*.7);frond.scale.set(.16,.95,.12);frond.rotation.z=-Math.cos(a)*.9;frond.rotation.x=Math.sin(a)*.65;}}
  // Small earthen yard details: worn stepping stones and scattered dry leaves.
  for(let i=0;i<22;i++){const x=-8+Math.random()*16,z=3+Math.random()*5;const stone=mesh(new THREE.CylinderGeometry(.12+Math.random()*.1,.15,.045,7),i%2?mats.wall2:mats.earth,x,-.055,z);stone.rotation.y=Math.random()*2;}
  // --- Winter morning homestead environment: layered depth, lived-in details and softer natural colour ---
  // A warm, hazy winter sky gradient behind the distant tree line.
  const skyCanvas=document.createElement('canvas'); skyCanvas.width=16; skyCanvas.height=512;
  const skyCtx=skyCanvas.getContext('2d'); const skyGrad=skyCtx.createLinearGradient(0,0,0,512);
  skyGrad.addColorStop(0,'#aebfbd'); skyGrad.addColorStop(.42,'#d9d2bd'); skyGrad.addColorStop(.78,'#e9d9b9'); skyGrad.addColorStop(1,'#c7b99d');
  skyCtx.fillStyle=skyGrad; skyCtx.fillRect(0,0,16,512);
  const skyTex=new THREE.CanvasTexture(skyCanvas); skyTex.colorSpace=THREE.SRGBColorSpace;
  const skyDome=mesh(new THREE.SphereGeometry(85,32,24),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}),0,0,0);
  skyDome.position.y=0; skyDome.renderOrder=-10; skyDome.castShadow=false; skyDome.receiveShadow=false;

  // Distant low village homesteads, softened by winter haze rather than a flat empty horizon.
  const farMud=mat('#9d8a6d'), farRoof=mat('#75634e'), farTin=mat('#77786b');
  function distantHome(x,z,w=3.8,h=1.8){
    const g=group(x,0,z);
    box(0,h*.48,0,w,h,w*.72,farMud,g);
    const roof=mesh(new THREE.ConeGeometry(w*.72,.75,4),farRoof,0,h+.25,0,g); roof.rotation.y=Math.PI/4;
    box(-.55,.62,w*.365,.45,1.05,.035,farRoof,g);
    box(.72,.95,w*.37,.65,.55,.04,farTin,g);
    return g;
  }
  distantHome(-17,-15,4.2,1.7); distantHome(-7,-17,3.4,1.5); distantHome(8,-17,4.6,1.8); distantHome(18,-14,3.8,1.6);

  // A narrow village pond embankment with natural muddy banks, water glints and water plants.
  const bankEarth=mat('#796b4d'), wetMud=mat('#665c46');
  for(let i=0;i<18;i++){
    const a=(i/18)*Math.PI*2; const x=12+Math.cos(a)*7.4, z=-8+Math.sin(a)*3.9;
    const clump=ball(x,-.015,z,.65,.09,.42,i%3?bankEarth:wetMud); clump.rotation.y=-a;
  }
  const rippleMat=new THREE.MeshBasicMaterial({color:'#b9c5ad',transparent:true,opacity:.32});
  for(let i=0;i<24;i++){
    const x=8.5+(i%6)*1.05, z=-10+Math.floor(i/6)*.82;
    const ripple=mesh(new THREE.RingGeometry(.12,.19,24),rippleMat,x,-.035,z); ripple.rotation.x=-Math.PI/2; ripple.scale.set(1.8,.55,1);
  }
  const waterLily=mat('#587b4b'); const lilyFlower=mat('#e8d9b8');
  for(let i=0;i<8;i++){
    const x=8+Math.random()*7,z=-11+Math.random()*5;
    const pad=mesh(new THREE.CircleGeometry(.22,20),waterLily,x,-.025,z); pad.rotation.x=-Math.PI/2; pad.scale.set(1.35,.8,1);
    if(i%3===0) ball(x,-.005,z,.055,.025,.055,lilyFlower);
  }

  // Winter vegetable patch and straw bundles near the homestead.
  const furrow=mat('#786747'), mustard=mat('#8c9a4e'), mustardFlower=mat('#d7c56e');
  for(let r=0;r<5;r++){
    const z=6.7+r*.52;
    const row=box(-10,.015,z,5.2,.035,.13,furrow); row.rotation.y=-.08;
    for(let j=0;j<13;j++){
      const x=-12.4+j*.4;
      const stem=cyl(x,.22,z,.018,.025,.42,mustard,scene,7);
      for(let k=0;k<3;k++){const leaf=ball(x+(k-1)*.09,.22+k*.045,z+.06,.11,.035,.045,mustard);leaf.rotation.z=(k-1)*.5;}
      if((j+r)%4===0) ball(x,.46,z,.055,.055,.055,mustardFlower);
    }
  }
  const straw=mat('#b69a62'), strawDark=mat('#8c754d');
  for(let i=0;i<3;i++){
    const hay=mesh(new THREE.SphereGeometry(1,24,16),straw,10+i*.85,.42,4.4); hay.scale.set(.72,.55,.62);
    for(let j=0;j<10;j++){const strand=mesh(new THREE.CylinderGeometry(.018,.025,.9,6),j%2?straw:strawDark,10+i*.85+(Math.random()-.5)*.5,.42+Math.random()*.25,4.4+(Math.random()-.5)*.5);strand.rotation.z=(Math.random()-.5)*1.2;}
  }

  // A handwoven bamboo fence with uneven posts, weathering and a simple clothesline.
  const fencePost=mat('#80613e'), fadedCloth=mat('#d8c9a9');
  for(let i=0;i<12;i++){
    const x=-17+i*1.05; const z=7.8+Math.sin(i*.45)*.22;
    const post=cyl(x,.55,z,.045,.065,1.12,fencePost,scene,9); post.rotation.z=Math.sin(i)*.035;
    for(const y of [.36,.76]){const rail=box(x+.48,y,z,1.05,.045,.045,bambooDark);rail.rotation.y=Math.sin(i*.4)*.035;}
  }
  const line=mesh(new THREE.CylinderGeometry(.012,.012,5.4,6),woodLog,-13,2.45,7.3); line.rotation.z=Math.PI/2;
  const cloth1=box(-14.25,1.95,7.3,.78,.95,.035,mat('#e8e0ce'));
  const cloth2=box(-13.25,1.98,7.3,.72,.9,.035,mat('#9e6652'));
  cloth1.rotation.z=.035; cloth2.rotation.z=-.025;

  // Firewood stack, woven baskets and an old hand-pump give the yard a used, lived-in feel.
  const basketMat=mat('#9a7448'), basketRim=mat('#c19b62');
  function basket(x,z,scale=1){
    const b=group(x,0,z); const body=mesh(new THREE.CylinderGeometry(.38*scale,.28*scale,.48*scale,16,1,true),basketMat,0,.25*scale,0,b);
    const rim=mesh(new THREE.TorusGeometry(.36*scale,.045*scale,8,24),basketRim,0,.49*scale,0,b); rim.rotation.x=Math.PI/2;
    for(let i=0;i<8;i++){const a=i*Math.PI/4;const rib=mesh(new THREE.CylinderGeometry(.012*scale,.012*scale,.43*scale,5),basketRim,Math.cos(a)*.29*scale,.25*scale,Math.sin(a)*.29*scale,b);rib.rotation.z=Math.cos(a)*.08;}
    return b;
  }
  basket(-3.8,3.8,1); basket(3.1,4.1,.82); basket(2.8,3.6,.58);
  for(let i=0;i<7;i++){const log=cyl(-4.6+i*.18,.16,2.9,.075,.075,.9,woodLog);log.rotation.x=Math.PI/2;log.rotation.z=.15;}
  const pump=group(-11,0,2.7); const pumpMetal=mat('#68716b',.55);
  cyl(0,.72,0,.09,.12,1.35,pumpMetal,pump,12); cyl(0,1.42,0,.17,.18,.12,pumpMetal,pump,12);
  const handle=box(.28,1.55,0,.72,.055,.06,woodLog,pump); handle.rotation.z=-.22;
  cyl(0,.13,0,.22,.25,.18,wetMud,pump,16);

  // Soft ground contact shadows and a thin winter-morning sun haze.
  const hazeMat=new THREE.MeshBasicMaterial({color:'#f3e5c9',transparent:true,opacity:.055,depthWrite:false});
  const haze=mesh(new THREE.PlaneGeometry(50,15),hazeMat,0,5,-20); haze.rotation.y=0; haze.renderOrder=-2;

  const clock=new THREE.Clock();
  function resize(){camera.aspect=innerWidth/innerHeight;camera.position.z=innerWidth<700?25.5:21.8;camera.position.y=innerWidth<700?10.6:7.35;camera.lookAt(0,2.15,-.4);camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);}
  addEventListener('resize',resize);
  let raf;function animate(){raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();
    fireGlow.intensity=1.25+.35*Math.sin(t*11)+.15*Math.sin(t*19);
    if(!reducedMotion){armL.rotation.z=Math.sin(t*1.7)*.16-.12;armR.rotation.z=-Math.sin(t*1.7)*.18+.12;}
    if(!reducedMotion){nani.position.y=Math.sin(t*1.5)*.025;kid1.position.y=.025+Math.max(0,Math.sin(t*1.8))*.045;kid2.position.y=.025+Math.max(0,Math.sin(t*1.8+1.3))*.035;}
    if(!reducedMotion){flame.scale.set(1+.12*Math.sin(t*13),.85+.2*Math.sin(t*17),1);flame.rotation.z=.12+.12*Math.sin(t*8);}
    smoke.forEach((s,i)=>{const phase=reducedMotion?0:(t*.34+i*.19)%1;s.position.y=2.0+phase*2.3;s.position.x=1.55+Math.sin(t*1.3+i)*(.15+phase*.2);s.scale.setScalar(.55+phase*.9);s.material=smokeMat;s.material.opacity=.25*(1-phase);});
    if(!reducedMotion)clouds.forEach((c,i)=>{c.position.x=-12+i*12+Math.sin(t*.09+i)*1.1;});
    if(!reducedMotion)leafBits.forEach(({o,phase})=>{o.position.x+=Math.sin(t+phase)*.0018;o.position.y=1.2+((t*.16+phase)%4);o.rotation.z=t*.35+phase;});
    if(!reducedMotion)dog.rotation.z=Math.sin(t*2)*.025;
    renderer.render(scene,camera);
  }
  animate();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else animate();});
  window.addEventListener('beforeunload',()=>{cancelAnimationFrame(raf);renderer.dispose();});
}
