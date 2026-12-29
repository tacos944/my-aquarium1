import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const mount = document.querySelector('#tank');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#08719a');
scene.fog = new THREE.Fog('#08719a', 15, 32);
const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
camera.position.set(0, 5.4, 12);
const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 2.2, 0);
controls.minDistance = 7;
controls.maxDistance = 21;
controls.maxPolarAngle = Math.PI * .88;

scene.add(new THREE.HemisphereLight(0xbceeff, 0x17314b, 2.0));
const sun = new THREE.DirectionalLight(0xffffff, 2.4);
sun.position.set(-4, 9, 6); sun.castShadow = true; scene.add(sun);
const blueLight = new THREE.PointLight(0x27bfff, 35, 20);
blueLight.position.set(3, 5, 2); scene.add(blueLight);

const tank = new THREE.Group(); scene.add(tank);
const glassMat = new THREE.MeshPhysicalMaterial({ color:0x8ce8ff, transparent:true, opacity:.105, roughness:.08, metalness:.05, side:THREE.DoubleSide });
function glassBox(w,h,d,x,y,z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), glassMat);
  m.position.set(x,y,z); tank.add(m);
}
glassBox(12,6.5,.08,0,3, -3.05);
glassBox(.08,6.5,6, -6,3,0);
glassBox(.08,6.5,6, 6,3,0);
glassBox(12,.08,6,0,6.25,0);
glassBox(12,.08,6,0,-.18,0);

const sand = new THREE.Mesh(new THREE.BoxGeometry(12,.28,6), new THREE.MeshStandardMaterial({color:'#d7bd83', roughness:1}));
sand.position.y=-.05; sand.receiveShadow=true; tank.add(sand);
const floor = new THREE.Mesh(new THREE.BoxGeometry(200,.1,200), new THREE.MeshStandardMaterial({color:'#06314a'}));
floor.position.y=-.28; scene.add(floor);

const decor = new THREE.Group(); tank.add(decor);
function rock(x,y,z,s,c) {
 const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,1),new THREE.MeshStandardMaterial({color:c,roughness:.9}));
 m.position.set(x,y,z); m.scale.y=.65; m.castShadow=true; decor.add(m);
}
rock(-4,.45,-1.7,.85,'#6b7880'); rock(-3.2,.35,-2.1,.55,'#7c8589'); rock(4.2,.38,-1.5,.7,'#687c82');
function plant(x,z,colour) {
 for(let i=0;i<5;i++){
  const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,0,z),new THREE.Vector3(x+(i-2)*.15,1.1,z),new THREE.Vector3(x+(i-2)*.28,2.1+Math.random()*.6,z));
  const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,12,.055,5,false),new THREE.MeshStandardMaterial({color:colour,roughness:.7}));
  decor.add(mesh);
 }
}
plant(-4.8,-2,'#1f9c76'); plant(4.8,-2.2,'#188e70'); plant(2.9,1.9,'#278c69');

const creatures=[];
let selectedColour='#ff8a35';
let bubblesOn=true;
const bubbleGroup=new THREE.Group(); tank.add(bubbleGroup);
for(let i=0;i<42;i++){
 const b=new THREE.Mesh(new THREE.SphereGeometry(.035+Math.random()*.045,8,8),new THREE.MeshBasicMaterial({color:0xc9f7ff,transparent:true,opacity:.42}));
 b.position.set((Math.random()-.5)*10,.2+Math.random()*5,(Math.random()-.5)*5); b.userData.speed=.35+Math.random()*.6; bubbleGroup.add(b);
}
const mat = c => new THREE.MeshStandardMaterial({color:c,roughness:.42,metalness:.04});
function addMesh(group,geo,material,x,y,z,sx=1,sy=1,sz=1) {
 const m=new THREE.Mesh(geo,material); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow=true; m.receiveShadow=true; group.add(m); return m;
}
function makeCreature(kind, colour) {
 const g=new THREE.Group(); const body=mat(colour); const dark=mat('#102b40'); const white=mat('#ffffff');
 const sphere=new THREE.SphereGeometry(1,24,16);
 let mover;
 if(kind==='fish'||kind==='shark') {
   const size=kind==='shark'?1.0:.62;
   mover=addMesh(g,sphere,body,0,0,0,size*.95,size*.52,size*.42);
   const tail=addMesh(g,new THREE.ConeGeometry(size*.42,size*.9,3),body,-size*1.1,0,0,1,1,1); tail.rotation.z=Math.PI/2;
   if(kind==='shark') {
     const fin=addMesh(g,new THREE.ConeGeometry(.38,.75,3),body,0,size*.52,0); fin.rotation.z=Math.PI;
     addMesh(g,new THREE.ConeGeometry(.22,.48,3),body,.2,-size*.38,0).rotation.z=Math.PI;
   } else {
     addMesh(g,new THREE.ConeGeometry(.25,.55,3),body,-.05,.42,0).rotation.z=Math.PI;
   }
   addMesh(g,sphere,white,size*.52,.13,size*.32,.12,.12,.08);
   addMesh(g,sphere,dark,size*.58,.13,size*.385,.055,.065,.035);
   addMesh(g,sphere,white,size*.52,.13,-size*.32,.12,.12,.08);
   addMesh(g,sphere,dark,size*.58,.13,-size*.385,.055,.065,.035);
 } else if(kind==='turtle') {
   addMesh(g,sphere,body,0,0,0,.72,.3,.56);
   addMesh(g,sphere,mat('#5a3b28'),-.05,.2,0,.68,.38,.58);
   addMesh(g,sphere,body,.72,.02,0,.28,.25,.25);
   for(const [x,z] of [[-.45,.4],[-.45,-.4],[.42,.4],[.42,-.4]]) addMesh(g,sphere,body,x,-.16,z,.2,.12,.18);
   addMesh(g,sphere,white,.87,.1,.17,.07,.07,.06); addMesh(g,sphere,dark,.9,.1,.2,.035,.04,.03);
 } else if(kind==='octopus') {
   addMesh(g,sphere,body,0,.35,0,.55,.62,.5);
   for(let i=0;i<8;i++){
     const a=i*Math.PI/4;
     const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(Math.cos(a)*.25,.0,Math.sin(a)*.25),new THREE.Vector3(Math.cos(a)*.8,-.35,Math.sin(a)*.8),new THREE.Vector3(Math.cos(a)*.9,-.9,Math.sin(a)*.9));
     g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,14,.085,8,false),body));
   }
   addMesh(g,sphere,white,.23,.43,.4,.11,.12,.08); addMesh(g,sphere,dark,.27,.43,.46,.05,.06,.04);
   addMesh(g,sphere,white,-.23,.43,.4,.11,.12,.08); addMesh(g,sphere,dark,-.27,.43,.46,.05,.06,.04);
 } else if(kind==='squid') {
   addMesh(g,sphere,body,0,0,0,.38,.8,.35);
   const fin=addMesh(g,new THREE.ConeGeometry(.35,.65,4),body,0,.8,0); fin.rotation.z=Math.PI;
   for(let i=0;i<6;i++){
     const a=(i/6)*Math.PI*2;
     const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(Math.cos(a)*.15,-.55,Math.sin(a)*.15),new THREE.Vector3(Math.cos(a)*.45,-.95,Math.sin(a)*.45),new THREE.Vector3(Math.cos(a)*.5,-1.2,Math.sin(a)*.5));
     g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,10,.045,6,false),body));
   }
   addMesh(g,sphere,white,.2,.15,.28,.09,.1,.07); addMesh(g,sphere,dark,.23,.15,.33,.04,.05,.03);
 } else if(kind==='jellyfish') {
   addMesh(g,new THREE.SphereGeometry(.6,24,16,0,Math.PI*2,0,Math.PI/2),body,0,.3,0,1,1,1);
   for(let i=0;i<7;i++){
     const x=(i-3)*.15;
     const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,0,0),new THREE.Vector3(x+.18,-.5,0),new THREE.Vector3(x-.1,-1,0));
     g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,12,.035,6,false),body));
   }
 } else if(kind==='ray') {
   addMesh(g,sphere,body,0,0,0,.9,.14,.65);
   addMesh(g,new THREE.ConeGeometry(.22,2.2,4),body,-1.3,-.05,0,1,1,1).rotation.z=-Math.PI/2;
 } else { // seahorse
   addMesh(g,sphere,body,0,.1,0,.28,.7,.25);
   addMesh(g,sphere,body,.22,.65,0,.24,.27,.23);
   addMesh(g,new THREE.ConeGeometry(.12,.4,8),body,.42,.64,0,1,1,1).rotation.z=-Math.PI/2;
   addMesh(g,sphere,white,.28,.72,.2,.07,.07,.05); addMesh(g,sphere,dark,.3,.72,.24,.035,.04,.025);
   const tail=addMesh(g,new THREE.TorusGeometry(.22,.055,8,20,Math.PI*1.65),body,-.05,-.55,0); tail.rotation.x=Math.PI/2;
 }
 const scale=kind==='shark'?1.25:kind==='turtle'?1.05:.85;
 g.scale.setScalar(scale);
 g.position.set((Math.random()-.5)*7,1+Math.random()*3.7,(Math.random()-.5)*3.7);
 g.userData={kind,phase:Math.random()*6.28,speed:.55+Math.random()*.55,baseY:g.position.y};
 tank.add(g); creatures.push(g); updateCount(); return g;
}
function updateCount(){ document.querySelector('#creature-count').textContent=`${creatures.length} creature${creatures.length===1?'':'s'}`; }
function say(t){document.querySelector('#message').textContent=t;}
document.querySelectorAll('.creature').forEach(b=>b.addEventListener('click',()=>{makeCreature(b.dataset.kind,selectedColour);say(`${b.dataset.kind[0].toUpperCase()+b.dataset.kind.slice(1)} added!`);}));
document.querySelectorAll('.swatch').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.swatch').forEach(x=>x.classList.remove('selected')); b.classList.add('selected');
 selectedColour=b.dataset.colour; document.querySelector('#custom-colour').value=selectedColour;
}));
document.querySelector('#custom-colour').addEventListener('input',e=>{
 selectedColour=e.target.value; document.querySelectorAll('.swatch').forEach(x=>x.classList.remove('selected'));
});
document.querySelector('#remove').addEventListener('click',()=>{const c=creatures.pop(); if(c)tank.remove(c); updateCount();say(c?'Removed the last creature.':'Your tank is already empty.');});
document.querySelector('#clear').addEventListener('click',()=>{while(creatures.length)tank.remove(creatures.pop());updateCount();say('Your tank is clear. Add some new creatures!');});
document.querySelector('#feed').addEventListener('click',()=>{say('Yum! Your aquarium creatures are having a snack.');creatures.forEach(c=>c.userData.speed*=1.12);setTimeout(()=>creatures.forEach(c=>c.userData.speed/=1.12),2500);});
document.querySelector('#bubbles').addEventListener('click',e=>{bubblesOn=!bubblesOn;bubbleGroup.visible=bubblesOn;e.target.textContent=`🫧 Bubbles: ${bubblesOn?'ON':'OFF'}`;});

function resize(){const w=mount.clientWidth,h=mount.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
window.addEventListener('resize',resize); resize();
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate); const t=clock.getElapsedTime();
 for(const c of creatures){
   const d=c.userData; c.position.x+=Math.sin(t*d.speed+d.phase)*.0025;
   c.position.y=d.baseY+Math.sin(t*1.4+d.phase)*.18;
   c.position.z+=Math.cos(t*.7+d.phase)*.0015;
   if(c.position.x>5)c.position.x=-5;if(c.position.x< -5)c.position.x=5;
   c.rotation.y=Math.sin(t*.7+d.phase)*.22;
   if(d.kind==='octopus'||d.kind==='squid'||d.kind==='jellyfish') c.rotation.z=Math.sin(t*1.5+d.phase)*.08;
 }
 bubbleGroup.children.forEach(b=>{b.position.y+=b.userData.speed*.012;if(b.position.y>5.9)b.position.y=.2;});
 controls.update(); renderer.render(scene,camera);
}
animate();
