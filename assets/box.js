// 3D-просмотр коробки. Страница задаёт window.BOX = {aroma, tint}. Размеры в мм.
{
const $=i=>document.getElementById(i),B=window.BOX;
const T={
ru:{sub:'Стиральный порошок автомат, 450 г',hint:'Проведите пальцем, чтобы повернуть',front:'Спереди',back:'Сзади',h1:'Свежесть и чистота',good:['Машинная стирка','Глубокое очищение','Яркость цвета',B.aroma[0]],note:'Удаляет пятна, бережёт цвет и ткань. Не использовать для шерсти и шёлка.',h2:'Как стирать',how:['Рассортируйте бельё по цвету','Засыпьте порошок в отсек машины','Выберите программу стирки, 30⁠–⁠90 °C'],time:'Рекомендованный режим: не менее 20 минут при температуре воды от 30 °C и выше.',safe:'Беречь от детей. При попадании в глаза немедленно промыть проточной водой. При проглатывании обратиться за медицинской помощью. Хранить вдали от пищевых продуктов, при температуре не выше 35 °C.',maker:'Производитель: ООО «ОРЗУИ ПОК», Республика Таджикистан. Тел. +992 919 127 148',err:'Не удалось загрузить 3D. Обновите страницу.'},
tj:{sub:'Хокаи ҷомашӯии автомат, 450 г',hint:'Барои гардондан ангуштро кашед',front:'Пеш',back:'Қафо',h1:'Тароват ва тозагӣ',good:['Барои ҷомашӯӣ дар мошин','Тозакунии амиқ','Дурахши ранг',B.aroma[1]],note:'Доғҳоро тоза мекунад, ранг ва матоъро нигоҳ медорад. Барои пашм ва абрешим истифода набаред.',h2:'Чӣ тавр бояд шуст',how:['Либосро аз рӯи ранг ҷудо кунед','Хокаро ба қуттии мошин резед','Реҷаи ҷомашӯиро интихоб кунед, 30⁠–⁠90 °C'],time:'Реҷаи тавсияшуда: ҳадди ақал 20 дақиқа ҳангоми ҳарорати об 30 °C ва аз он баланд.',safe:'Аз кӯдакон дур нигоҳ доред. Дар ҳолати ба чашм афтодан фавран бо оби равон шӯед. Дар сурати фурӯ бурдан барои ёрии тиббӣ муроҷиат кунед. Аз маҳсулоти хӯрока дур, дар ҳарорати на баландтар аз 35 °C нигоҳ доред.',maker:'Истеҳсолкунанда: ҶДММ «ОРЗУИ ПОК», Ҷумҳурии Тоҷикистон. Тел. +992 919 127 148',err:'3D бор нашуд. Саҳифаро нав кунед.'},
en:{sub:'Automatic laundry powder, 450 g',hint:'Drag to turn the box',front:'Front',back:'Back',h1:'Freshness and cleanliness',good:['For machine wash','Deep cleaning','Bright colours',B.aroma[2]],note:'Removes stains, cares for colour and fabric. Do not use on wool or silk.',h2:'How to wash',how:['Sort laundry by colour','Pour powder into the dispenser','Select the wash programme, 30⁠–⁠90 °C'],time:'Recommended wash: at least 20 minutes at a water temperature of 30 °C or above.',safe:'Keep out of reach of children. In case of contact with eyes, rinse immediately with running water. If swallowed, seek medical help. Store away from food, at no more than 35 °C.',maker:'Manufacturer: “ORZUI POK” LLC, Republic of Tajikistan. Tel. +992 919 127 148',err:'The 3D view did not load. Please refresh the page.'}};
const css=getComputedStyle(document.documentElement),main=css.getPropertyValue('--main').trim();
const IC=['<rect x="-11" y="-13" width="22" height="26" rx="3" fill="#fff"/><circle cy="3" r="6.5" fill="M"/><path d="M-8-9H0" stroke="M" stroke-width="2.2"/>','<path d="M-5-11Q0-7 5-11L14-7 11 1 7 0V11H-7V0l-4 1-3-8Z" fill="#fff"/>',[[-3,2,11],[9,-8,6],[8,9,4]].map(([x,y,r])=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff"/>`).join(''),[0,1,2,3,4,5].map(k=>`<ellipse transform="rotate(${k*60})" cy="-8" rx="4" ry="5.5" fill="#fff"/>`).join('')+'<circle r="4" fill="#ffd166"/>'].map(s=>s.replaceAll('"M"',`"${main}"`));
let L='ru',failed=false;
function lang(l){L=l;const t=T[l];document.documentElement.lang=l==='tj'?'tg':l;document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t[e.dataset.k]);
$('good').innerHTML=t.good.map((s,i)=>`<li><svg viewBox="-24 -24 48 48" aria-hidden="true"><circle r="23" fill="${main}"/>${IC[i]}</svg>${s}</li>`).join('');
$('how').innerHTML=t.how.map((s,i)=>`<li><b>${i+1}</b>${s}</li>`).join('');
for(const k in T)$(k).setAttribute('aria-pressed',k===l);if(failed)$('load').textContent=t.err}
for(const k in T)$(k).onclick=()=>lang(k);lang('ru');

async function start(){
const hero=$('hero'),R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio||1,2));hero.prepend(R.domElement);
const tl=new THREE.TextureLoader();let n=0;const tex=u=>new Promise((a,b)=>tl.load(u,t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();$('load').textContent=Math.round(++n/3*100)+' %';a(t)},undefined,b));
const [wrap,top,bot]=await Promise.all(['wrap.webp','top.webp','bottom.webp'].map(tex));
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,60,3000);
const E=new THREE.Scene();E.background=new THREE.Color(.62,.65,.68);const lamp=(x,y,z,w,h,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
lamp(-7,3,5,3,9,2.6);lamp(8,1,3,2,9,1.6);lamp(0,9,0,9,9,2.2);lamp(-6,2,-6,3,9,2.2);lamp(6,2,-6,2,9,2);
S.environment=new THREE.PMREMGenerator(R).fromScene(E,.04).texture;
const key=new THREE.DirectionalLight(0xffffff,.16);key.position.set(-150,260,400);cam.add(key);S.add(cam);
const G=new THREE.Group();G.position.y=-96;S.add(G);
// контур коробки сверху: скруглённые рёбра, развёртка идёт по периметру непрерывно
const W=140,D=44.5,H=192,r=1.1,hw=W/2,hd=D/2,pts=[],q=Math.PI/2;
// порядок развёртки: левый бок 44, лицо 140, правый бок 45, зад 140
const arc=(cx,cz,a,ua)=>{for(let i=0;i<=6;i++){const t=a+q*i/6;pts.push([cx+Math.sin(t)*r,cz+Math.cos(t)*r,ua-r+2*r*i/6,Math.sin(t),Math.cos(t)])}};
pts.push([-hw,-hd+r,r,-1,0]);arc(-hw+r,hd-r,-q,44);arc(hw-r,hd-r,0,184);arc(hw-r,-hd+r,q,229);
for(let i=0;i<=3;i++){const t=2*q+q*.5*i/3;pts.push([-hw+r+Math.sin(t)*r,-hd+r+Math.cos(t)*r,369-r+2*r*i/6,Math.sin(t),Math.cos(t)])}
const k=pts.length-1;for(let i=0;i<=3;i++){const t=2.5*q+q*.5*i/3;pts.push([-hw+r+Math.sin(t)*r,-hd+r+Math.cos(t)*r,r*i/3,Math.sin(t),Math.cos(t)])}
const P=[],N=[],U=[],I=[];
for(const [x,z,u,nx,nz] of pts)for(const y of [0,H]){P.push(x,y,z);N.push(nx,0,nz);U.push(u/369,y/H)}
const quad=(a,b)=>I.push(a*2,b*2,a*2+1,a*2+1,b*2,b*2+1);for(let i=0;i<pts.length-1;i++)if(i!==k)quad(i,i+1);quad(pts.length-1,0);
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
const card=m=>new THREE.MeshPhysicalMaterial({map:m,roughness:.5,specularIntensity:.45,envMapIntensity:1.1,clearcoat:.1,clearcoatRoughness:.25});
G.add(new THREE.Mesh(g,card(wrap)));
const lid=(m,y,up)=>{const s=new THREE.PlaneGeometry(W-.5,D-.5),e=new THREE.Mesh(s,card(m));e.rotation.x=up?-q:q;e.position.y=y;G.add(e)};lid(top,H-.05,1);lid(bot,.05,0);
// шов клапана на крышке
const seam=new THREE.Mesh(new THREE.PlaneGeometry(W-1,.35),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28}));seam.rotation.x=-q;seam.position.set(0,H+.05,-hd+4);G.add(seam);
const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d');c.filter='blur(26px)';c.fillStyle=`rgba(${B.tint},.75)`;c.fillRect(100,84,312,88);
if(!c.filter||c.filter==='none'){c.clearRect(0,0,512,256);const gr=c.createRadialGradient(256,128,10,256,128,250);gr.addColorStop(0,`rgba(${B.tint},.7)`);gr.addColorStop(1,`rgba(${B.tint},0)`);c.fillStyle=gr;c.setTransform(1,0,0,.5,0,64);c.fillRect(0,0,512,256)}
const sh=new THREE.Mesh(new THREE.PlaneGeometry(240,132),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));sh.rotation.x=-q;sh.position.y=-.4;G.add(sh);

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,O=new THREE.OrbitControls(cam,R.domElement);O.enableDamping=true;O.enablePan=false;O.minPolarAngle=.55;O.maxPolarAngle=1.72;R.domElement.style.touchAction='pan-y';
let dist=700,goal=null,idle=0,touched=false;
function fit(){const w=hero.clientWidth,h=hero.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;const t=Math.tan(13*Math.PI/180);dist=Math.max(H/2/t/.62,168/2/t/cam.aspect/.86)+30;cam.updateProjectionMatrix();O.minDistance=dist*.38;O.maxDistance=dist*1.25;const v=cam.position.clone();if(!v.length())v.set(-.5,.24,1);cam.position.copy(v.setLength(dist))}
fit();const ro=new ResizeObserver(fit);ro.observe(hero);
R.domElement.addEventListener('wheel',e=>{if(!e.ctrlKey)e.stopImmediatePropagation()},{capture:true});
O.addEventListener('start',()=>{goal=null;touched=true;$('hint').style.opacity=0});
const turn=a=>{goal=a;touched=true;$('hint').style.opacity=0};$('front').onclick=()=>turn(0);$('back').onclick=()=>turn(Math.PI);
let last=0,vis=true;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(hero);
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!vis)return;
const p=cam.position,rr=Math.hypot(p.x,p.z);let a=Math.atan2(p.x,p.z);
if(goal!==null){const d=Math.atan2(Math.sin(goal-a),Math.cos(goal-a));a+=calm?d:d*Math.min(1,dt*5);p.x=Math.sin(a)*rr;p.z=Math.cos(a)*rr;p.y+=(dist*.08-p.y)*Math.min(1,dt*5);if(Math.abs(d)<.003)goal=null}
else if(!calm&&!touched){idle+=dt;a=-.5*Math.cos(idle*.6);p.x=Math.sin(a)*rr;p.z=Math.cos(a)*rr}
const f=Math.cos(a)>=0;$('front').setAttribute('aria-pressed',f);$('back').setAttribute('aria-pressed',!f);O.update();R.render(S,cam)}
$('load').remove();requestAnimationFrame(frame);
window.view=(a,e=.2)=>{goal=null;touched=true;cam.position.set(Math.sin(a),e,Math.cos(a)).setLength(dist)}}
start().catch(e=>{console.error(e);failed=true;$('load').textContent=T[L].err});
}
