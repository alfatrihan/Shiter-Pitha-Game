// Classic Three.js build is loaded before this file; works when index.html is opened locally.
const THREE = window.THREE;
if (!THREE) { console.error('Three.js could not load. Check your internet connection or CDN access.'); }

// A fully procedural, animated 3D Bangladeshi village courtyard.
const root = document.querySelector('.scene');
if (root && THREE) {
  // The OS 'reduce motion' setting is ignored on purpose: it froze the whole village on many desktops.
  // Motion is controlled only by the in-app switch (body.no-anim).
  const reducedMotion = false;
  // Performance tiers: phones and low-RAM devices get a lighter render (same look, fewer GPU/CPU costs).
  const MOBILE = window.matchMedia('(pointer: coarse)').matches || innerWidth < 800;
  const LOW = MOBILE || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const FRAME_MS = LOW ? 1000 / 30 : 0;      // cap at 30 fps on low tier (0 = uncapped)
  const GRASS_N = LOW ? 1200 : 3500;         // grass blades (was fixed 3500)
  const PIXEL_RATIO = LOW ? 1 : Math.min(devicePixelRatio, 1.5);
  const scene = new THREE.Scene();
  const sky=document.createElement('canvas');sky.width=1024;sky.height=512;{const c=sky.getContext('2d'),g=c.createLinearGradient(0,0,0,512);
    [[0,'#93a8b9'],[.05,'#bac7cd'],[.12,'#e0e2de'],[1,'#d6dad6']].forEach(a=>g.addColorStop(...a));c.fillStyle=g;c.fillRect(0,0,1024,512);
    const glow=(x,y,rad,sx,sy,stops)=>{c.save();c.translate(x,y);c.scale(sx,sy);const r=c.createRadialGradient(0,0,0,0,0,rad);stops.forEach(a=>r.addColorStop(...a));c.fillStyle=r;c.beginPath();c.arc(0,0,rad,0,Math.PI*2);c.fill();c.restore();};
    
    [[120,40,90,.3],[430,25,120,.25],[640,70,150,.35],[870,45,110,.3],[980,100,130,.4],[330,105,160,.45]].forEach(([x,y,w,o])=>glow(x,y,w,1.6,.12,[[0,`rgba(244,246,246,${o})`],[1,'rgba(244,246,246,0)']]));}
  scene.background=new THREE.CanvasTexture(sky);scene.background.colorSpace=THREE.SRGBColorSpace;
  scene.fog = new THREE.FogExp2('#d9d8cf', .017);
  const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, .1, 100);
  camera.position.set(0, 7.0, 20.8); camera.lookAt(0, innerWidth<700?2.6:2.3, -0.5);
  const renderer = new THREE.WebGLRenderer({ antialias:!MOBILE, alpha:false, powerPreference:'high-performance' });
  renderer.setPixelRatio(PIXEL_RATIO);
  renderer.physicallyCorrectLights = true; renderer.useLegacyLights = false;
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.14; renderer.sortObjects = true;
  
  renderer.domElement.className = 'village-canvas'; root.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight('#dde8f0','#78705f',1.85));
  const ambientFill = new THREE.AmbientLight('#e7e4d7', .5); scene.add(ambientFill);
  const sun = new THREE.DirectionalLight('#fff0d4',0); /* sun removed: no directional sunlight, lighting comes from sky + ambient */ sun.position.set(-10,9,5); sun.castShadow=false;
  sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-0.00018; sun.shadow.normalBias=.025; sun.shadow.camera.left=-18; sun.shadow.camera.right=18; sun.shadow.camera.top=18; sun.shadow.camera.bottom=-18; scene.add(sun);
  const mat=(color,roughness=.88)=>new THREE.MeshStandardMaterial({color,roughness});
  const mats={grass:mat('#68794a'),earth:mat('#a17e59'),wall:mat('#d9bd91'),wall2:mat('#c5a477'),roof:mat('#80503a'),roof2:mat('#a96843'),wood:mat('#60402d'),dark:mat('#3b3029'),skin:mat('#a96f50'),skin2:mat('#c98d6b'),white:mat('#f5e8cf'),red:mat('#a94338'),blue:mat('#477c9d'),yellow:mat('#d7ae54'),green:mat('#4d8150'),leaf:mat('#3e6538'),leaf2:mat('#71804a'),clay:mat('#98513a'),metal:mat('#77817e'),rice:mat('#f0d79a')};
  // Fine procedural surface maps add real material detail without external image files.
  function surfaceTexture(base, flecks, count=1800, size=512){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,size,size);for(let i=0;i<count;i++){x.globalAlpha=.05+Math.random()*.16;x.fillStyle=flecks[i%flecks.length];const r=1+Math.random()*5;x.beginPath();x.ellipse(Math.random()*size,Math.random()*size,r,r*(.35+Math.random()),Math.random()*3.14,0,Math.PI*2);x.fill();}x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;}
  // Ground painting: layered soil colour, clods, pebbles, hairline cracks and dry straw.
  function paintGround(kind){const S=LOW?512:1024,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),R=Math.random;
    x.fillStyle=kind==='soil'?'#8f7152':'#6e6a43';x.fillRect(0,0,S,S);
    const blotch=(n,cols,r0,r1,al)=>{for(let i=0;i<n;i++){const px=R()*S,py=R()*S,r=r0+R()*(r1-r0),g=x.createRadialGradient(px,py,0,px,py,r),col=cols[i%cols.length];g.addColorStop(0,col+al+')');g.addColorStop(1,col+'0)');x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);}};
    const dots=(n,cols,r0,r1,shade)=>{for(let i=0;i<n;i++){const px=R()*S,py=R()*S,r=r0+R()*R()*(r1-r0),a=R()*3;if(shade){x.fillStyle='rgba(45,28,16,.45)';x.beginPath();x.ellipse(px+r*.35,py+r*.45,r,r*.7,a,0,7);x.fill();}x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(px,py,r,r*.7,a,0,7);x.fill();}};
    const strokes=(n,cols,l0,l1,w)=>{x.lineCap='round';for(let i=0;i<n;i++){const px=R()*S,py=R()*S,a=R()*6.3,l=l0+R()*(l1-l0);x.strokeStyle=cols[i%cols.length];x.lineWidth=.6+R()*w;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+.4)*l*.5,py+Math.sin(a+.4)*l*.5,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke();}};
    if(kind==='soil'){
      blotch(260,['rgba(122,86,58,','rgba(176,140,103,','rgba(105,76,54,'],30,150,.5);
      dots(14000,['#7c5a3e','#a8835f','#b8966f','#6b4c35'],.6,2.6,false);
      dots(650,['#a58463','#8a6a4d','#bfa383'],2,8,true);
      x.strokeStyle='rgba(60,38,22,.35)';for(let i=0;i<70;i++){let px=R()*S,py=R()*S,a=R()*6.3;x.lineWidth=.7+R();x.beginPath();x.moveTo(px,py);for(let j=0;j<6;j++){a+=R()*1.4-.7;px+=Math.cos(a)*11;py+=Math.sin(a)*11;x.lineTo(px,py);}x.stroke();}
      strokes(420,['rgba(214,188,130,.75)','rgba(178,146,92,.7)'],8,30,1.4);
    }else{
      blotch(300,['rgba(134,108,70,','rgba(72,92,40,','rgba(150,142,82,'],20,110,.6);
      strokes(16000,['rgba(104,108,58,.75)','rgba(138,130,72,.7)','rgba(88,88,46,.8)','rgba(190,168,108,.7)','rgba(160,140,86,.6)'],5,18,1.6);
    }
    return c;}
  function asTexture(c,rx,ry){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t;}
  const grassTex=asTexture(paintGround('grass'),16,11);mats.grass.map=grassTex;mats.grass.color.set('#ffffff');mats.grass.bumpMap=grassTex;mats.grass.bumpScale=.08;
  const earthTex=asTexture(paintGround('soil'),2,1);mats.earth.map=earthTex;mats.earth.color.set('#ffffff');mats.earth.bumpMap=earthTex;mats.earth.bumpScale=.09;
  const wallTex=surfaceTexture('#d9bd8e',['#f4e3bd','#a9865c','#c8a777'],1800);wallTex.repeat.set(2,1);mats.wall.map=wallTex;mats.wall.color.set('#ffffff');
  const woodTex=surfaceTexture('#67432d',['#a5784c','#3d2a20','#8b6240'],2400);woodTex.repeat.set(2,1);mats.wood.map=woodTex;mats.wood.color.set('#ffffff');
  const roofTex=surfaceTexture('#86513a',['#b77a4e','#57392e','#c18b5b'],3000);roofTex.repeat.set(3,2);mats.roof.map=roofTex;mats.roof.color.set('#ffffff');
  const geo={};
  function mesh(g,m,x,y,z,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=false;o.receiveShadow=false;parent.add(o);return o;}
  function box(x,y,z,sx,sy,sz,m,p=scene){return mesh(new THREE.BoxGeometry(sx,sy,sz),m,x,y,z,p)}
  function ball(x,y,z,sx,sy,sz,m,p=scene){const o=mesh(new THREE.SphereGeometry(1,32,24),m,x,y,z,p);o.scale.set(sx,sy,sz);return o;}
  function cyl(x,y,z,rt,rb,h,m,p=scene,n=16){return mesh(new THREE.CylinderGeometry(rt,rb,h,Math.max(n,24)),m,x,y,z,p)}
  function group(x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);return g;}
  // Yard and winding earthen path
  box(0,-.42,-33,140,.65,100,mats.grass);
  // distant village tree line, softened by the fog
  {const n=420,far=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,flatShading:true}),n),d=new THREE.Object3D(),col=new THREE.Color();
   for(let i=0;i<n;i++){const r=1+Math.random()*1.5;d.position.set(-55+Math.random()*110,.6+Math.random()*2.6,-27-Math.random()*17);d.scale.set(r,r*(.8+Math.random()*.6),r);d.rotation.set(Math.random()*3,Math.random()*3,0);d.updateMatrix();far.setMatrixAt(i,d.matrix);far.setColorAt(i,col.setHSL(.24+Math.random()*.08,.22,.18+Math.random()*.1));}
   scene.add(far);}
  {const c=paintGround('soil'),x=c.getContext('2d'),m=document.createElement('canvas');m.width=m.height=1024;const k=m.getContext('2d');k.filter='blur(14px)';k.beginPath();
   for(let i=0;i<=90;i++){const a=i/90*Math.PI*2,r=430+Math.sin(a*5)*22+Math.sin(a*11+2)*14+Math.random()*26;k[i?'lineTo':'moveTo'](512+Math.cos(a)*r,512+Math.sin(a)*r);}k.fill();
   x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);
   const yard=mesh(new THREE.PlaneGeometry(20,9.5),new THREE.MeshStandardMaterial({map:asTexture(c,1,1),bumpMap:earthTex,bumpScale:.05,roughness:1,transparent:true,depthWrite:false}),1,-.085,4);
   yard.rotation.x=-Math.PI/2;yard.castShadow=false;}
  // Trees v2: textured bark, branching crowns, pointed leaves, true palm and banana fronds.
  const barkTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#6b5443';x.fillRect(0,0,256,256);
    for(let i=0;i<700;i++){x.fillStyle=i%2?'rgba(30,18,10,.45)':'rgba(190,165,135,.3)';x.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*4,6+Math.random()*30);}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,3);return t;})();
  const bark=new THREE.MeshStandardMaterial({map:barkTex,bumpMap:barkTex,bumpScale:.05,roughness:1});
  const leafShape=new THREE.Shape();leafShape.moveTo(0,-.17);leafShape.quadraticCurveTo(.1,-.03,0,.19);leafShape.quadraticCurveTo(-.1,-.03,0,-.17);
  const leafGeo=new THREE.ShapeGeometry(leafShape,6),blade1=new THREE.ShapeGeometry(leafShape,4);blade1.scale(.45,2.6,1);blade1.translate(0,.44,0);
  const leafMat=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.7,side:THREE.DoubleSide});
  const dm0=new THREE.Object3D(),col=new THREE.Color(),UP=new THREE.Vector3(0,1,0);
  const vec=a=>new THREE.Vector3(...a);
  function swarm(geo,n,place,hue=.25){const im=new THREE.InstancedMesh(geo,leafMat,n);
    for(let i=0;i<n;i++){place(dm0,i);dm0.updateMatrix();im.setMatrixAt(i,dm0.matrix);im.setColorAt(i,col.setHSL(hue+Math.random()*.05,.3,.18+Math.random()*.16,THREE.SRGBColorSpace));}
    im.castShadow=false;scene.add(im);return im;}
  function limbT(a,b,r0,r1){const A=vec(a),d=vec(b).sub(A),o=mesh(new THREE.CylinderGeometry(r1,r0,d.length(),14),bark,...A.clone().addScaledVector(d,.5).toArray());o.quaternion.setFromUnitVectors(UP,d.normalize());return o;}
  function broadTree(x,z,h){limbT([x,0,z],[x,.45,z],.44,.28);limbT([x,.4,z],[x+.1,h,z],.28,.15);
    for(let i=0;i<5;i++){const a=i*1.26;limbT([x,.45,z],[x+Math.cos(a)*.55,0,z+Math.sin(a)*.55],.13,.03);}
    for(let i=0;i<6;i++){const a=i*2.4,r=.7+Math.random()*.8,end=[x+Math.cos(a)*r,h+.5+Math.random()*1.3,z+Math.sin(a)*r*.6];
      limbT([x+.05,h*(.65+i*.06),z],end,.1,.03);
      for(let t=0;t<4;t++){const b=a+t*1.7;limbT(end,[end[0]+Math.cos(b)*.7,end[1]+.25+Math.random()*.4,end[2]+Math.sin(b)*.5],.03,.008);}
      swarm(leafGeo,700,d=>{d.position.set(0,0,0).randomDirection().multiplyScalar(1.05*Math.cbrt(Math.random())).add(vec(end));d.rotation.set(Math.random()*2-1,Math.random()*6,Math.random()*6);d.scale.setScalar(.6+Math.random()*.7);},.13+Math.random()*.07);}}
  // One drooping frond: a curved rib with paired leaflets.
  function frond(o,a,len,rise,droop){const pts=[0,.25,.5,.75,1].map(t=>new THREE.Vector3(o[0]+Math.cos(a)*len*t,o[1]+rise*t-droop*t*t,o[2]+Math.sin(a)*len*t));
    const c=new THREE.CatmullRomCurve3(pts);mesh(new THREE.TubeGeometry(c,20,.025,6,false),mats.green,0,0,0);
    swarm(blade1,80,(d,i)=>{const t=.08+.9*Math.floor(i/2)/40,s=i%2?1:-1,dir=new THREE.Vector3(-Math.sin(a)*s,-.45,Math.cos(a)*s).add(c.getTangent(t).multiplyScalar(.8)).normalize();
      d.position.copy(c.getPoint(t));d.quaternion.setFromUnitVectors(UP,dir);d.scale.setScalar(.95-t*.45);});}
  function palm(x,z,h,date){for(let k=0;k<12;k++)limbT([x+k*k*.002,h*k/12,z],[x+(k+1)*(k+1)*.002,h*(k+1)/12,z],.22-k*.008,.19-k*.008);
    const top=[x+.29,h,z];if(date)for(let i=0;i<90;i++){const a=i*2.4,y=h-1.3+i*.014;limbT([x+.2+Math.cos(a)*.13,y,z+Math.sin(a)*.13],[x+.2+Math.cos(a)*.24,y+.12,z+Math.sin(a)*.24],.035,.012);}
    for(let f=0;f<(date?16:11);f++)frond(top,f*2.4,date?2.3:2.7,date?(f%3)*.6+.5:.7,date?1.6:2);
    for(let i=0;i<(date?40:5);i++)ball(top[0]+Math.random()*.5-.25,h-.25-Math.random()*.3,z+.2+Math.random()*.2,date?.05:.17,date?.08:.2,date?.05:.17,date?mats.yellow:mats.green);}
  // Banana: broad arching blades with a midrib and torn edges.
  const pseudo=new THREE.MeshStandardMaterial({color:'#6d7c3f',roughness:.92});
  function banana(x,z,k=1){limbT([x,0,z],[x,1.5*k,z],.16*k,.09*k).material=pseudo;
    for(let j=0;j<7;j++){const a=j*2.4,L=(1.5+(j%3)*.3)*k,g=new THREE.PlaneGeometry(1,1,10,40),p=g.attributes.position;
      for(let i=0;i<p.count;i++){const t=p.getY(i)+.5,s=p.getX(i)*2,w=.34*k*Math.pow(Math.sin(Math.PI*Math.min(.98,t*.9+.05)),.7)*(Math.abs(s)>.9&&Math.sin(t*37+j)>.6?.55:1),r=L*t;
        p.setXYZ(i,x+Math.cos(a)*r*.75-Math.sin(a)*s*w,1.4*k+r*(1.1-.2*(j%3))-r*r*.42/k+Math.abs(s)*w*.3,z+Math.sin(a)*r*.75+Math.cos(a)*s*w);}
      g.computeVertexNormals();mesh(g,new THREE.MeshStandardMaterial({color:j%3===0?'#8a7a3c':(j%2?'#5a6e34':'#6b7a3a'),roughness:.8,side:THREE.DoubleSide}),0,0,0);
      const rib=[0,.3,.6,.9].map(t=>{const r=L*t;return new THREE.Vector3(x+Math.cos(a)*r*.75,1.4*k+r*(1.1-.2*(j%3))-r*r*.42/k,z+Math.sin(a)*r*.75);});
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rib),20,.02*k,6,false),mats.yellow,0,0,0);}}
  for(let i=0;i<13;i++)broadTree(-19+i*3.2+Math.random()*2-1,-10-Math.random()*6,1.7+Math.random()*2.3);
  for(const [x,z] of [[5.5,-6],[9,-4.5],[-13,-3]]){palm(x,z,5,true);ball(x+.5,4.3,z+.35,.25,.3,.25,mats.clay);}
  const blade=new THREE.ConeGeometry(.025,.3,3),grass=new THREE.InstancedMesh(blade,mat('#8f8a4e'),GRASS_N),dm=new THREE.Object3D();
  for(let i=0;i<GRASS_N;i++){let x=Math.random()*36-18,z=Math.random()*20-9;if(z>2.6&&z<7.4)z+=6;dm.position.set(x,.02,z);dm.rotation.set(Math.random()*.6-.3,Math.random()*6,Math.random()*.6-.3);dm.scale.setScalar(.5+Math.random());dm.updateMatrix();grass.setMatrixAt(i,dm.matrix);}
  grass.receiveShadow=false;scene.add(grass);
  // Traditional tin-and-thatch village home
  // Village homes: mud plinth (ভিটা), plank doors, shuttered windows, corrugated tin gable roof.
  function surf(draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=512;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;
    return new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.04,roughness:.9,side:THREE.DoubleSide});}
  const specks=(x,base,n)=>{x.fillStyle=base;x.fillRect(0,0,512,512);for(let i=0;i<n;i++){x.fillStyle=i%2?'rgba(60,35,15,.18)':'rgba(255,235,200,.14)';x.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*4,1+Math.random()*3);}};
  const mud=surf(x=>{specks(x,'#b9936a',9000);x.strokeStyle='rgba(70,45,25,.35)';for(let i=0;i<25;i++){let a=Math.random()*512,b=Math.random()*512;x.beginPath();x.moveTo(a,b);for(let k=0;k<5;k++){a+=Math.random()*24-12;b+=Math.random()*24;x.lineTo(a,b);}x.stroke();}
    const g=x.createLinearGradient(0,380,0,512);g.addColorStop(0,'rgba(70,40,20,0)');g.addColorStop(1,'rgba(70,40,20,.45)');x.fillStyle=g;x.fillRect(0,380,512,132);});
  // মাটির ভিটা: হাতে লেপা কাদামাটি, সামনে চালের গুঁড়োর আলপনা
  const lepa=(x,alpana)=>{specks(x,'#a57c55',9000);x.lineWidth=7;
    for(let i=0;i<150;i++){const u=Math.random()*512,v=Math.random()*512;x.strokeStyle=i%2?'rgba(80,50,28,.16)':'rgba(225,195,150,.16)';x.beginPath();x.arc(u,v,24+Math.random()*30,3.5,5.6);x.stroke();}
    if(!alpana)return;
    const g=x.createLinearGradient(0,330,0,512);g.addColorStop(0,'rgba(75,45,22,0)');g.addColorStop(1,'rgba(75,45,22,.55)');x.fillStyle=g;x.fillRect(0,330,512,182);
    x.strokeStyle=x.fillStyle='rgba(248,240,222,.8)';x.lineWidth=9;
    for(let u=0;u<512;u+=128){x.beginPath();x.arc(u+64,95,46,.15,Math.PI-.15);x.stroke();x.beginPath();x.arc(u+64,185,11,0,7);x.fill();}
    x.fillRect(0,70,512,14);};
  const bhitaSide=surf(x=>lepa(x,true),5,1),bhitaTop=surf(x=>lepa(x),3,3);
  const bhita=[bhitaSide,bhitaSide,bhitaTop,bhitaTop,bhitaSide,bhitaSide];
  const planks=surf(x=>{specks(x,'#6a472f',5000);x.fillStyle='rgba(30,15,5,.6)';for(let i=0;i<512;i+=64)x.fillRect(i,0,4,512);});
  const tin=surf(x=>{specks(x,'#9aa3a4',4000);for(let i=0;i<512;i+=32){const g=x.createLinearGradient(i,0,i+32,0);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.5,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(i,0,32,512);}
    for(let i=0;i<70;i++){x.fillStyle='rgba(140,70,30,'+(.1+Math.random()*.3)+')';x.fillRect(Math.random()*512,Math.random()*512,4+Math.random()*14,10+Math.random()*60);}},2,1);
  {const x=tin.map.image.getContext('2d');
    for(let i=0;i<110;i++){const u=Math.random()*512,v=Math.random()<.5?360+Math.random()*152:Math.random()*512,r=12+Math.random()*55,g=x.createRadialGradient(u,v,0,u,v,r);g.addColorStop(0,['rgba(135,62,24,.9)','rgba(166,84,32,.75)','rgba(90,44,24,.85)'][i%3]);g.addColorStop(1,'rgba(135,62,24,0)');x.fillStyle=g;x.fillRect(u-r,v-r,2*r,2*r);}
    for(let i=0;i<90;i++){x.fillStyle='rgba(120,55,22,.45)';x.fillRect(Math.random()*512,Math.random()*400,2+Math.random()*4,30+Math.random()*120);}tin.map.needsUpdate=true;}
  tin.metalness=.3;tin.roughness=.68;tin.bumpScale=.09;
  let patiMat;const cane_=()=>patiMat||(patiMat=surf(x=>{specks(x,'#c9ae6c',3000);x.strokeStyle='rgba(95,70,30,.45)';x.lineWidth=4;for(let i=0;i<=512;i+=26){x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.moveTo(0,i);x.lineTo(512,i);x.stroke();}}));
  function home(x,z,k,turn){const h=group(x,0,z);h.scale.setScalar(k);h.rotation.y=turn;
    box(0,.22,1,7.8,.44,7.2,bhita,h);
    // হাতে গড়া গোল কিনারা
    cyl(0,.37,4.6,.09,.09,7.8,bhitaTop,h).rotation.z=Math.PI/2;for(const s of [-1,1])cyl(s*3.9,.37,1,.09,.09,7.2,bhitaTop,h).rotation.x=Math.PI/2;box(0,1.99,0,7,3.1,4.8,mud,h);
    for(const s of [-1,1]){const r=mesh(new THREE.PlaneGeometry(6.3,4.5,1,1),tin,s*1.92,4.3,0,h);r.rotation.order='YXZ';r.rotation.y=s*Math.PI/2;r.rotation.x=-(Math.PI/2-.42);}
    for(const e of [-2.4,2.4]){const sh=new THREE.Shape();sh.moveTo(-3.5,0);sh.lineTo(3.5,0);sh.lineTo(0,1.56);const g=new THREE.ShapeGeometry(sh),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/3);mesh(g,tin,0,3.54,e,h);}
    box(0,5.29,0,.3,.12,6.4,tin,h);
    const v=mesh(new THREE.PlaneGeometry(8,2.3),tin,0,3.14,3.45,h);v.rotation.x=-Math.PI/2+.28;
    for(const px of [-3.6,-1.2,1.2,3.6]){cyl(px,1.65,4.3,.075,.09,2.5,planks,h,16);cyl(px,.5,4.3,.12,.22,.14,bhitaTop,h,16);}
    box(-1.2,1.57,2.43,1.3,2.26,.08,mats.dark,h);for(const s of [-1,1])box(-1.2+s*.29,1.54,2.5,.55,2.14,.07,planks,h);ball(-1.1,1.5,2.56,.04,.04,.03,mats.metal,h);
    for(const wx of [1.4,-2.85]){const w=wx<0?.7:1.2;box(wx,2.05,2.43,w,1.05,.08,mats.dark,h);for(let i=1;i<5;i++)cyl(wx-w/2+i*w/5,2.05,2.5,.018,.018,1.05,mats.metal,h,8);
      for(const s of [-1,1]){const sh=box(wx+s*(w/2+w*.2),2.05,2.55,w*.42,1.12,.06,planks,h);sh.rotation.y=s*.25;}box(wx,1.46,2.52,w+.2,.1,.2,planks,h);box(wx,2.64,2.48,w+.2,.1,.12,planks,h);}
    for(let i=0;i<2;i++)box(-1.2,.07+i*.14,5-i*.24,1.9-i*.25,.15,.34,bhitaTop,h);
    // বারান্দায় শীতলপাটি আর মাটির কলসি
    box(1.7,.455,3.35,2,.025,1.1,cane_(),h);
    for(const [px,pz,r] of [[3.2,3.5,.27],[2.95,4,.2],[-3.2,3.3,.25]]){ball(px,.44+r*.9,pz,r,r*.9,r,mats.clay,h);cyl(px,.44+r*1.85,pz,r*.55,r*.4,r*.35,mats.clay,h);}}
  home(-7,-5,1,.12);home(9.5,-9,.72,-.35);
  const house=group(-7,0,-5);
  broadTree(-13.5,-6,3.2);broadTree(14.5,-5,3);broadTree(2,-10,3.6);
  palm(-11.5,-8,5.6,true);palm(13,-10,6,false);banana(-4,-9,1.1);banana(5,-9.5,1);
  const gadaM=surf(x=>{specks(x,'#c4a154',2000);for(let i=0;i<2600;i++){x.strokeStyle=['#e2c577','#8f7030','#b8944a'][i%3];const u=Math.random()*512,v=Math.random()*512;x.beginPath();x.moveTo(u,v);x.lineTo(u+Math.random()*10-5,v+18+Math.random()*26);x.stroke();}},3,1);
  {mesh(new THREE.LatheGeometry([[1.25,0],[1.5,.5],[1.45,1.2],[1.05,2],[.45,2.65],[.02,2.95]].map(a=>new THREE.Vector2(...a)),64),gadaM,6.8,0,-2.6);cyl(6.8,3.15,-2.6,.05,.06,.55,planks);}
  const cane=surf(x=>specks(x,'#a89452',5000));
  function stick(a,b,r){const A=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(A),o=mesh(new THREE.CylinderGeometry(r*.8,r,d.length(),8),cane,...A.clone().addScaledVector(d,.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());}
  for(const [cx,cz] of [[-15.5,-2],[12.5,-3]])for(let i=0;i<14;i++){const a=i*2.4,bx=cx+Math.cos(a)*.6,bz=cz+Math.sin(a)*.6,top=[bx+Math.cos(a)*1.3,4+Math.random()*2,bz+Math.sin(a)*.8];stick([bx,0,bz],top,.07);
    swarm(blade1,45,d=>{const t=.55+Math.random()*.45;d.position.set(bx+(top[0]-bx)*t+Math.random()*.8-.4,top[1]*t+Math.random()*.5-.3,bz+(top[2]-bz)*t+Math.random()*.6-.3);d.rotation.set(Math.random()*2+1,Math.random()*6,Math.random()*2-1);d.scale.setScalar(.35+Math.random()*.2);},.21);}
  for(const [x0,x1] of [[-16,-11],[11,16]]){for(let x=x0;x<=x1;x+=.28)stick([x,0,2.4],[x+Math.random()*.06,.95+Math.random()*.2,2.4],.035);for(const y of [.3,.75])stick([x0,y,2.45],[x1,y,2.45],.035);}
  // banana plants
  function plant(x,z){banana(x,z,.75);}
  plant(-12,1);plant(-11,-1);plant(10,-3);
  function segment(parent,a,b,rA,rB,material,radial=18){const A=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(A);
    const o=mesh(new THREE.CylinderGeometry(rB,rA,d.length(),radial,1),material,...A.clone().addScaledVector(d,.5).toArray(),parent);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o;}
  const pithaMat=mat('#f7efdc',.85),gur=mat('#7c3f16',.45);
  function pitha(g,x,y,z){const d=ball(x,y,z,.115,.06,.115,pithaMat,g);ball(x,y+.052,z,.045,.018,.045,gur,g);return d;}
  // Winter details: steaming bhapa pitha, patishapta on a banana leaf, khejur-rosh pots.
  const leafM=mat('#4f7a35',.7);ball(-.15,.04,3.15,.75,.02,.34,leafM);
  for(let i=0;i<4;i++){const r=mesh(new THREE.CylinderGeometry(.07,.07,.34,32),mat(i%2?'#e8c98c':'#d9ac62',.7),-.6+i*.19,.12,3.15);r.rotation.x=Math.PI/2;}
  for(let i=0;i<3;i++)pitha(scene,.2+i*.23,.1,3.1+(i%2)*.14);
  for(let i=0;i<3;i++){const x=3+i*.55,z=1.6+(i%2)*.5;ball(x,.3,z,.27,.28,.27,mats.clay);cyl(x,.6,z,.13,.1,.14,mats.clay,scene,32);
    const t=mesh(new THREE.TorusGeometry(.14,.025,8,32),mats.clay,x,.68,z);t.rotation.x=Math.PI/2;}

  // Chulha (clay stove), fire, pot and pitha plate
  const stove=group(1.55,0,1.15);
  cyl(0,.36,0,.7,.78,.7,mats.clay,stove);cyl(0,.74,0,.58,.62,.16,mats.dark,stove);
  box(0,.3,.66,.62,.36,.12,mats.dark,stove);
  const flameTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.filter='blur(6px)';
    const g=x.createLinearGradient(0,256,0,0);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;
    x.beginPath();x.moveTo(64,14);x.bezierCurveTo(74,80,116,140,106,196);x.bezierCurveTo(98,246,30,246,22,196);x.bezierCurveTo(12,140,54,80,64,14);x.fill();return new THREE.CanvasTexture(c);})();
  const flames=[[-.13,.22,.82,.3,.55,'#e8420c'],[.13,.22,.82,.3,.5,'#f0500e'],[0,.2,.85,.4,.72,'#ff6a12'],[-.06,.2,.87,.24,.48,'#ff9d20'],[.07,.2,.88,.2,.42,'#ffb832'],[0,.19,.9,.14,.3,'#fff0b0']].map(([x,y,z,w,h,color],i)=>{
    const f=new THREE.Sprite(new THREE.SpriteMaterial({map:flameTex,color,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
    f.center.set(.5,.08);f.position.set(x,y,z);f.scale.set(w,h,1);f.userData={w,h,x,p:i*1.9};stove.add(f);return f;});
  for(const [x,turn] of [[-.2,-.35],[0,0],[.2,.35]]){const log=cyl(x,.12,.95,.055,.065,.75,mats.wood,stove,10);log.rotation.order='YXZ';log.rotation.y=turn;log.rotation.x=Math.PI/2;}
  const emberMat=new THREE.MeshBasicMaterial({color:'#ff5a14'});
  for(let i=0;i<14;i++){const e=mesh(new THREE.SphereGeometry(.025+Math.random()*.02,8,6),emberMat,(Math.random()-.5)*.4,.1+Math.random()*.06,.74+Math.random()*.2,stove);e.castShadow=false;}
  const potMat=mat('#4a332a',.75),lidMat=mat('#8c4a32',.85);const pot=cyl(0,1.18,0,.62,.52,.55,potMat,stove,24);ball(0,1.47,0,.62,.09,.62,lidMat,stove);cyl(0,1.55,0,.12,.12,.12,mats.dark,stove);
  const plate=cyl(1.15,.23,1.2,.62,.62,.12,mats.white,stove);for(let i=0;i<4;i++){const p=ball(.8+(i%2)*.55,.34,1.02+Math.floor(i/2)*.42,.24,.08,.22,mats.rice,stove);p.rotation.y=i*.3;}
  // Richer village details: bamboo weaving, weathered thatch, field ridges and yard life.
  const bamboo=mat('#b58a55'), bambooDark=mat('#795a37'), thatch=mat('#a9794c'), thatchLight=mat('#c0925e');
  // Mud plaster patches and a shaded earthen threshold.
  // A bamboo fence receding into the paddy field.
  for(let i=0;i<18;i++){const x=-14+i*1.55;cyl(x,.55,-6.7,.045,.055,1.1,bambooDark,scene,8);}
  for(let y of [.35,.78]){const rail=box(-.8,y,-6.7,27,.055,.055,bamboo,scene);}
  // Paddy rows catch the light behind the house.
  const paddy=mat('#788b4d');
  for(let row=0;row<8;row++){const ridge=box(1,.025,-13+row*.55,38,.045,.12,row%2?paddy:mats.leaf2);ridge.rotation.y=.015;}
  // Banana leaves get a central rib and subtle curved silhouette.
  function detailedBanana(x,z){banana(x,z,1.15);}
  detailedBanana(-13,3.2);detailedBanana(11,-1.5);
  // Clay water pitcher, small wooden stool and scattered firewood beside the chulha.
  const pitcher=group(-.25,0,3.6);cyl(0,.48,0,.34,.25,.78,mats.clay,pitcher,24);cyl(0,.91,0,.17,.2,.12,mats.clay,pitcher,24);cyl(0,1.02,0,.11,.12,.12,mats.dark,pitcher,20);
  const woodLog=mat('#523624');for(let i=0;i<3;i++){const log=cyl(1.3,.17,.1+i*.19,.09,.09,1.0,woodLog,stove,12);log.rotation.z=Math.PI/2;}
  // Fine woven mat texture under the children.
  // Warm bounce from the cooking fire and soft fill from the open sky.
  const fireGlow=new THREE.PointLight('#ff8a35',1.5,6,2);fireGlow.position.set(1.55,1.0,1.9);scene.add(fireGlow);
  const fillLight=new THREE.DirectionalLight('#f5dfb9',.42);fillLight.position.set(5,5,7);scene.add(fillLight);
  // Grass blades in the foreground make the yard feel grounded.
  const windTime={value:0};
  // tufts of thin, bent blades with mixed green and dry winter colours
  {const g=new THREE.PlaneGeometry(.035,1,1,5),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const h=p.getY(i)+.5;p.setXYZ(i,p.getX(i)*(1-h*.92),h,h*h*.38);}
   g.computeVertexNormals();
   const shade=[];for(let i=0;i<p.count;i++){const v=.45+.75*p.getY(i);shade.push(v,v,v);}g.setAttribute('color',new THREE.Float32BufferAttribute(shade,3));
   const tufts=innerWidth<700?1300:1900,per=12,n=tufts*per,blades=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.8,side:THREE.DoubleSide,vertexColors:true}),n),d=new THREE.Object3D(),col=new THREE.Color();
   let k=0;
   for(let t=0;t<tufts;t++){let x,z;do{x=-15+Math.random()*30;z=-2+Math.random()*17;}while((z>2.4&&z<7.6&&x>-7&&x<9)||(Math.abs(x-1.6)<2&&Math.abs(z-1.6)<2));
     const size=.16+Math.random()*.3,dry=Math.random()<.22;
     for(let b=0;b<per;b++){d.position.set(x+Math.random()*.22-.11,-.1,z+Math.random()*.22-.11);d.rotation.set(Math.random()*.4-.2,Math.random()*Math.PI*2,Math.random()*.4-.2);const h=size*(.6+Math.random()*.8);d.scale.set(1,h,h);d.updateMatrix();blades.setMatrixAt(k,d.matrix);
       blades.setColorAt(k,col.setHSL(dry?.12+Math.random()*.03:.22+Math.random()*.07,dry?.4:.42,dry?.45+Math.random()*.12:.24+Math.random()*.16));k++;}}
   blades.material.onBeforeCompile=sh=>{sh.uniforms.uTime=windTime;
     sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
       float phase=instanceMatrix[3].x*.55+instanceMatrix[3].z*.35;
       float sway=(sin(uTime*1.5-phase)*.7+sin(uTime*3.1-phase*2.3)*.3)*.22*position.y*position.y*length(instanceMatrix[1].xyz);
       vec3 sq=vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz));
       transformed+=(vec3(sway,0.0,sway*.35)*mat3(instanceMatrix))/sq;`);};
   blades.frustumCulled=false;blades.receiveShadow=false;scene.add(blades);}
  // Smoke puffs drift upward from the pot
  const smokeMat=new THREE.MeshStandardMaterial({color:'#f4eee0',transparent:true,opacity:.3,roughness:1});
  const smoke=[];for(let i=0;i<7;i++){const s=ball(1.55+(Math.random()-.5)*.28,2.1+i*.38,1.15,.12+i*.018,.16+i*.025,.12+i*.018,smokeMat);smoke.push(s);}
  // floating leaves in foreground
  const leafBits=[];for(let i=0;i<0;i++){const l=ball(-10+Math.random()*20,1+Math.random()*5,5+Math.random()*3,.08,.025,.14,i%2?mats.leaf:mats.yellow);leafBits.push({o:l,phase:Math.random()*6});}
  // soft clouds as 3D forms
  const cloudMat=new THREE.MeshStandardMaterial({color:'#fff8e8',roughness:1,transparent:true,opacity:.8});
  const clouds=[];for(let i=0;i<3;i++){const c=group(-12+i*12,8.5,-13);for(let j=0;j<4;j++)ball((j-1.5)*.7,(j%2)*.28,0,.95,.42,.55,cloudMat,c);clouds.push(c);}
  // A more layered rural Bangladesh landscape: reflective pond edge, distant palms, bamboo and humid morning atmosphere.
  const pondMat=new THREE.MeshStandardMaterial({color:'#638f8b',roughness:.22,metalness:.12,transparent:true,opacity:.88});
  const pond=mesh(new THREE.CircleGeometry(5.2,64),pondMat,12,-.075,-8);pond.rotation.x=-Math.PI/2;pond.scale.set(1.65,.58,1);
  const bankMat=mat('#8b9b58');
  for(let i=0;i<26;i++){const x=7+Math.sin(i*1.7)*5,z=-11+Math.cos(i*1.2)*3;const reed=cyl(x,.28,z,.025,.035,.55,bankMat,scene,7);reed.rotation.z=Math.sin(i)*.18;}
  // distant palm silhouettes break the flat tree line.
  for(const x of [-17,-12,13,17])palm(x+(Math.random()-.5)*.6,-13,5.6+Math.random()*1.2,false);
  // Small earthen yard details: worn stepping stones and scattered dry leaves.
  for(let i=0;i<22;i++){const x=-8+Math.random()*16,z=3+Math.random()*5;const stone=mesh(new THREE.CylinderGeometry(.12+Math.random()*.1,.15,.045,7),i%2?mats.wall2:mats.earth,x,-.055,z);stone.rotation.y=Math.random()*2;}
  // --- Winter morning homestead environment: layered depth, lived-in details and softer natural colour ---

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
  // Stacked firewood (kath) by the kitchen: rows of logs, slightly uneven, instead of round blobs.
  const logBark=mat('#6e4f35',.95), logCut=mat('#c9a26b',.8);
  const stackX=10.1, stackZ=4.4;
  const rows=[[6,.1],[5,.22],[4,.34]];
  rows.forEach(([n,y],r)=>{
    for(let j=0;j<n;j++){
      const off=(j-(n-1)/2)*.2+(r%2?.04:0);
      const lg=cyl(stackX+off,y,stackZ+(Math.sin(j*1.7+r)*.03),.085,.085,1.25,j%3?logBark:logCut,scene,12);
      lg.rotation.z=Math.PI/2; lg.rotation.y=Math.sin(j+r)*.04;
    }
  });
  // a few loose logs leaning on the stack
  const loose=cyl(stackX+1.05,.08,stackZ+.25,.085,.085,1.1,logBark,scene,12); loose.rotation.z=Math.PI/2; loose.rotation.y=.35;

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
  const hazeMat=new THREE.MeshBasicMaterial({color:'#dfe6dc',transparent:true,opacity:.03,depthWrite:false});
  const haze=mesh(new THREE.PlaneGeometry(50,15),hazeMat,0,5,-20); haze.rotation.y=0; haze.renderOrder=-2;

  
const brass=new THREE.MeshStandardMaterial({color:'#9a4f34',metalness:0,roughness:.82});
  for(const [x,z,k] of [[3.9,3,1],[-3.6,1.2,.8]]){const p=mesh(new THREE.LatheGeometry([[0,0],[.28,.03],[.46,.25],[.44,.5],[.18,.72],[.17,.84],[.27,.92]].map(a=>new THREE.Vector2(...a)),48),brass,x,0,z);p.scale.setScalar(k);brass.side=THREE.DoubleSide;}
  clouds.forEach(c=>c.visible=false);
const mistCanvas=document.createElement('canvas');mistCanvas.width=mistCanvas.height=128;{const c=mistCanvas.getContext('2d'),r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,128,128);}
  const mistTex=new THREE.CanvasTexture(mistCanvas);
  const mists=[[-16,1.4,-12],[-6,1,-9],[4,1.6,-14],[13,1.1,-10],[0,2.4,-19],[18,2,-17]].map(([x,y,z])=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:mistTex,color:'#e8ecea',transparent:true,opacity:.38,depthWrite:false,fog:false}));m.position.set(x,y,z);m.scale.set(15,3.4,1);m.userData.x=x;scene.add(m);return m;});
smoke.forEach(s=>scene.remove(s));
  const wisps=Array.from({length:9},()=>{const w=new THREE.Sprite(new THREE.SpriteMaterial({map:mistTex,color:'#e4e4e0',transparent:true,opacity:0,depthWrite:false}));scene.add(w);return w;});
// --- গ্রামের শীতের সকাল ---
  {const d=new THREE.Object3D(), c=new THREE.Color(), up=(n,g,m,place)=>{const im=new THREE.InstancedMesh(g,m,n);for(let i=0;i<n;i++){d.rotation.set(0,0,0);d.scale.setScalar(1);place(i);d.updateMatrix();im.setMatrixAt(i,d.matrix);}im.receiveShadow=false;scene.add(im);return im;};
   // সুপারি গাছ
   for(const [x,z,h] of [[-4.8,-9.5,5.4],[-3.9,-10,4.6],[4.9,-9,5],[6,-10.5,5.8]]){limbT([x,0,z],[x+.15,h,z],.1,.06);for(let f=0;f<8;f++)frond([x+.15,h,z],f*.8,1.25,.55,1.1);ball(x+.2,h-.25,z+.1,.13,.16,.13,mats.yellow);}
   // ঝোপঝাড়: গাছের গোড়ায় আর বেড়ার ধারে
   for(let i=0;i<22;i++){const x=-14+i*1.3+Math.random(),z=-9.2-Math.random()*1.4,r=.35+Math.random()*.4;
     swarm(leafGeo,160,o=>{o.position.set(0,0,0).randomDirection().multiplyScalar(r*Math.cbrt(Math.random()));o.position.x+=x;o.position.y=Math.abs(o.position.y)+.15;o.position.z+=z;o.rotation.set(Math.random()*3,Math.random()*6,Math.random()*6);o.scale.setScalar(.7+Math.random()*.6);},.2+Math.random()*.08);}
   // উঠানে মুরগি: ঘুরে বেড়ায়, মাঝে মাঝে থেমে মাটিতে খুঁটে খায়
   const chickens=[];
   const yard={x0:-3.8,x1:4.2,z0:2.9,z1:5.2};
   const pitcherAt=[-.25,3.6];
   const wrapAng=a=>Math.atan2(Math.sin(a),Math.cos(a));
   const pickYardTarget=c=>{
     for(let k=0;k<20;k++){
       const x=yard.x0+Math.random()*(yard.x1-yard.x0), z=yard.z0+Math.random()*(yard.z1-yard.z0);
       if(Math.hypot(x-pitcherAt[0],z-pitcherAt[1])>.9){c.tx=x;c.tz=z;return;}
     }
   };
   for(const [x,z,col,t] of [[-2.6,3.6,'#8a4b24',.6],[-2,4.2,'#e9e0cf',-.9],[3.6,4,'#3b2c22',2.4]]){
     const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=t; scene.add(g);
     const m=mat(col), head=new THREE.Group(); head.position.set(.19,.38,0); g.add(head);
     ball(0,.22,0,.2,.15,.13,m,g);
     ball(0,0,0,.08,.08,.07,m,head);
     ball(.01,.09,0,.04,.035,.015,mat('#b32d22'),head);
     ball(.09,-.01,0,.045,.022,.022,mats.yellow,head);
     ball(-.2,.3,0,.12,.09,.04,m,g).rotation.z=-.7;
     for(const k of [-.06,.06])cyl(0,.04,k,.01,.01,.14,mats.yellow,g,5);
     chickens.push({g,head,x,z,ang:t,tx:x,tz:z,walking:false,wait:.5+Math.random()*2});
   }
   let chickenT=0;
   var updateChickens=function(t){
     const dt=Math.min(.05,Math.max(0,t-chickenT)); chickenT=t;
     for(const c of chickens){
       if(c.walking){
         const dx=c.tx-c.x, dz=c.tz-c.z, d=Math.hypot(dx,dz);
         c.ang+=wrapAng(Math.atan2(-dz,dx)-c.ang)*Math.min(1,dt*4);
         c.g.rotation.y=c.ang;
         if(d<.03){c.walking=false;c.wait=t+1+Math.random()*3.5;}
         else{
           const step=Math.min(d,.35*dt);
           c.x+=dx/d*step; c.z+=dz/d*step;
           c.g.position.set(c.x,.03*Math.abs(Math.sin(t*14)),c.z);
           c.head.rotation.z=-.12*Math.abs(Math.sin(t*14));
         }
       } else if(t>c.wait){
         pickYardTarget(c); c.walking=true;
       } else {
         const peck=Math.max(0,Math.sin(t*9+c.x*3));
         c.head.rotation.z=-.9*peck;
       }
     }
   };
   // ভোরের উষ্ণ আলো
   const dawn=new THREE.DirectionalLight('#ffd29a',.55);dawn.position.set(-9,5,4);scene.add(dawn);}
  const clock=new THREE.Clock();
  let lookV=new THREE.Vector3(0,2.3,-.5);
  function resize(){
    const a=innerWidth/innerHeight, z=a<1?24.5:20.8, lookY=a<1?1.6:2.3;
    // narrow screens: widen the view so about 7 units on each side of the centre stay visible
    const half=Math.max(Math.tan(17*Math.PI/180), 6/(z*a));
    const y=a<1?lookY+z*Math.max((7-2.3)/21.3, .66*half):7.0;
    house.position.x=a<1?-4.6:-7;
    camera.aspect=a; camera.fov=2*Math.atan(half)*180/Math.PI;
    camera.position.set(0,y,z); lookV.set(0,lookY,-.5); camera.lookAt(lookV); camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight);
  }
  resize();
  addEventListener('resize',resize);
  // Intro sweep: pull the camera from a wide side shot into the normal framing (used on mobile before names reveal).
  // Intro orbit: the camera travels along a curved arc around the village (like a film arc shot),
  // starting low and off to the side, then easing round to the front framing.
  // Orbit intro: camera travels an arc around the village, then holds still.
  // Returns a Promise that resolves when the camera has settled, so the UI can reveal names/options after it.
  // Tap/click during the intro: jump straight to the final framing.
  window.skipCameraIntro=function(){ window.__introSkipped=true; };
  window.playCameraIntro=function(ms=5200){
    return new Promise(resolve=>{
      if(reducedMotion || document.body.classList.contains('no-anim') || !camera){ resolve(); return; }
      const endPos=camera.position.clone(), c=new THREE.Vector3(0,lookV.y,lookV.z);
      const r=Math.hypot(endPos.x-c.x, endPos.z-c.z);
      const a0=0, a1=-Math.PI*0.36;          // 0 = straight in front, negative = camera swings round to the left
      const y1=endPos.y, y0=endPos.y-2.2;     // starts low, rises to normal height
      const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
      let t0=null;
      function step(now){
        if(t0===null) t0=now;                 // use the frame's own timestamp so the clock starts cleanly
        let k=Math.min(1,Math.max(0,(now-t0)/ms)); if(window.__introSkipped) k=1;
        const e=ease(k);
        const a=a1+(a0-a1)*e;
        camera.position.set(c.x+Math.sin(a)*r, y0+(y1-y0)*e, c.z+Math.cos(a)*r);
        camera.lookAt(lookV);
        if(k<1) requestAnimationFrame(step); else resolve();
      }
      requestAnimationFrame(step);
    });
  };
  // Play the arc once when the game opens on a phone in portrait, so the motion is visible from the first screen.
  // (The distribution screen also triggers it at the start of each round.)
  // Opening orbit on the welcome screen; announce when it has settled so the title and menu can reveal after it.
  setTimeout(()=>{
    const done=()=>document.dispatchEvent(new Event('camera-intro-done'));
    if(window.playCameraIntro) window.playCameraIntro(5200).then(done); else done();
  }, 400);
  let raf, lastFrame=0;
  function animate(){raf=requestAnimationFrame(animate);const nowMs=performance.now();if(FRAME_MS&&nowMs-lastFrame<FRAME_MS)return;lastFrame=nowMs;const t=clock.getElapsedTime();
    if(!reducedMotion)updateChickens(t);
    fireGlow.intensity=1.25+.35*Math.sin(t*11)+.15*Math.sin(t*19);
    if(!reducedMotion)flames.forEach(f=>{const u=f.userData,k=Math.sin(t*9+u.p)*.6+Math.sin(t*17+u.p*2)*.4;f.scale.set(u.w*(1-.1*k),u.h*(1+.22*k),1);f.position.x=u.x+Math.sin(t*7+u.p)*.015;});
    wisps.forEach((w,i)=>{const q=((reducedMotion?0:t*.16)+i/9)%1;w.position.set(1.55+q*.9+Math.sin(t*.8+i)*.12*q,2.6+q*2.6,1.15);w.scale.setScalar(.45+q*1.3);w.material.opacity=.4*Math.sin(Math.PI*q);});
    if(!reducedMotion)clouds.forEach((c,i)=>{c.position.x=-12+i*12+Math.sin(t*.09+i)*1.1;});
    if(!reducedMotion)leafBits.forEach(({o,phase})=>{o.position.x+=Math.sin(t+phase)*.0018;o.position.y=1.2+((t*.16+phase)%4);o.rotation.z=t*.35+phase;});
    if(!reducedMotion)mists.forEach((m,i)=>{m.position.x=m.userData.x+Math.sin(t*.06+i*1.7)*2.2;});
    if(!reducedMotion)windTime.value=t;
    renderer.render(scene,camera);
  }
  animate();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else animate();});
  window.addEventListener('beforeunload',()=>{cancelAnimationFrame(raf);renderer.dispose();});
}
