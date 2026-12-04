import * as THREE from 'three';
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem('he2_'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('he2_'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- данные ---------- */
const LINES={
 1:{c:'#f6a600',e:'Одинцово — Лобня',s:['Одинцово','Баковка','Сколково','Немчиновка','Сетунь','Рабочий Посёлок','Кунцевская','Славянский бульвар','Фили','Москва-Сити','Беговая','Белорусская','Савёловская','Тимирязевская','Окружная','Дегунино','Бескудниково','Лианозово','Марк','Новодачная','Долгопрудная','Водники','Хлебниково','Шереметьевская','Лобня']},
 2:{c:'#e74280',e:'Нахабино — Подольск',s:['Нахабино','Аникеевка','Опалиха','Красногорская','Павшино','Пенягино','Волоколамская','Трикотажная','Тушинская','Щукинская','Стрешнево','Красный Балтиец','Гражданская','Дмитровская','Марьина Роща','Рижская','Площадь трёх вокзалов','Курская','Серп и Молот','Калитники','Новохохловская','Текстильщики','Печатники','Курьяново','Москворечье','Царицыно','Покровское','Красный Строитель','Битца','Бутово','Щербинка','Остафьево','Силикатная','Подольск']},
 3:{c:'#ea5b0c',e:'Зеленоград-Крюково — Ипподром',s:['Зеленоград-Крюково','Малино','Фирсановская','Сходня','Подрезково','Новоподрезково','Молжаниново','Химки','Левобережная','Ховрино','Грачёвская','Моссельмаш','Лихоборы','Петровско-Разумовская','Останкино','Рижская','Митьково','Электрозаводская','Сортировочная','Авиамоторная','Андроновка','Перово','Плющево','Вешняки','Выхино','Косино','Ухтомская','Люберцы','Панки','Томилино','Красково','Малаховка','Удельная','Быково','Ильинская','Отдых','Кратово','Есенинская','Фабричная','Раменское','Ипподром']},
 4:{c:'#40b280',e:'Апрелевка — Железнодорожная',s:['Апрелевка','Победа','Крёкшино','Санино','Кокошкино','Толстопальцево','Лесной Городок','Внуково','Мичуринец','Переделкино','Мещерская','Солнечная','Очаково','Аминьевская','Матвеевская','Минская','Киевская','Поклонная','Кутузовская','Москва-Сити','Белорусская','Савёловская','Марьина Роща','Рижская','Площадь трёх вокзалов','Курская','Серп и Молот','Нижегородская','Чухлинка','Кусково','Новогиреево','Реутов','Никольское','Салтыковская','Кучино','Железнодорожная']}};
const Q=[
 {k:'Ожидание',q:'Сколько пришлось ждать поезд?',o:['Быстро','Терпимо','Долго']},
 {k:'Места',q:'Удалось ли сесть на свободное место?',o:['Да','С трудом','Нет']},
 {k:'Воздух',q:'Какой был воздух в вагоне?',o:['Свежо','Нормально','Душно']},
 {k:'Шум',q:'Было ли шумно в вагоне?',o:['Тихо','Терпимо','Шумно']},
 {k:'Турникеты',q:'Как прошла оплата и проход через турникет?',o:['Легко','С заминкой','Не пускал']},
 {k:'Пересадка',q:'Удобно ли было пересаживаться на метро или другой транспорт?',o:['Удобно','Нормально','Неудобно']},
 {k:'Свой ответ',q:'Чего не хватает в вагоне?',text:true,tags:['Розетки','Wi-Fi','Кондиционер','Места','Табло','Чистота','Поручни']}];
const BD=[[0,'Пассажир','🎫','Стартовое звание',0],[1,'Попутчик','🎀','Оцени первую поездку',2],[15,'Контролёр','🧢','15 поездок',5],[30,'Машинист','⭐','30 поездок',7],[60,'Легенда МЦД','👑','60 поездок',10]];
const FACE=['<svg viewBox="0 0 56 56"><path d="M15 25q5-6 10 0M31 25q5-6 10 0" stroke="#033" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M17 33q11 12 22 0z" fill="#033"/></svg>',
 '<svg viewBox="0 0 56 56"><circle cx="20" cy="24" r="3.5" fill="#3a2406"/><circle cx="36" cy="24" r="3.5" fill="#3a2406"/><path d="M19 36h18" stroke="#3a2406" stroke-width="3.5" stroke-linecap="round"/></svg>',
 '<svg viewBox="0 0 56 56"><path d="M15 19l8 3M41 19l-8 3" stroke="#3a0612" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="27" r="3.5" fill="#3a0612"/><circle cx="36" cy="27" r="3.5" fill="#3a0612"/><path d="M19 40q9-9 18 0" stroke="#3a0612" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'];
let rides=store.get('rides',[]),sound=store.get('sound',true);
const rank=n=>BD.filter(b=>n>=b[0]).length,cb=n=>rank(n)?BD[rank(n)-1][4]:0;
const COOL=15*60e3,SAME=3*3600e3,DAY=4;
function limit(r){const now=Date.now(),l=rides[0];
 if(l&&now-l.t<COOL)return`Следующую поездку можно оценить через ${Math.ceil((COOL-(now-l.t))/60e3)} мин`;
 const d0=new Date();d0.setHours(0,0,0,0);if(rides.filter(x=>x.t>=d0.getTime()).length>=DAY)return'На сегодня лимит — 4 поездки. Возвращайся завтра';
 if(r&&rides.some(x=>x.l===r.l&&x.f===r.f&&x.to===r.to&&now-x.t<SAME))return'Эту поездку ты уже оценил — одну поездку можно оценить один раз';
 return null}

/* ---------- звук ---------- */
let AC;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch{}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC};
function tone(f,dur,{type='sine',to=f,vol=.12,at=0,vib=0}={}){const a=ac();if(!a||!sound)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);
 if(vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=28;lg.gain.value=vib;l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+dur)}
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}
const SFX={good(){tone(1500,.09,{to:2500,vib:60});tone(1900,.12,{to:3000,at:.11,vib:80})},mid(){tone(1300,.18,{to:1150,vib:40})},bad(){tone(1300,.35,{to:650,vib:30,vol:.1})},
 coin(){tone(1760,.08,{type:'triangle',vol:.09});tone(2640,.18,{type:'triangle',at:.06,vol:.08})},tap(){tone(900,.04,{type:'triangle',vol:.05})},
 wake(){tone(1200,.1,{to:2400,vib:90});tone(2000,.14,{to:2900,at:.12})},badge(){[1046,1318,1568,2093].forEach((f,i)=>tone(f,.25,{type:'triangle',at:i*.09,vol:.08}))},
 munch(){for(let i=0;i<4;i++)tone(500+Math.random()*200,.05,{type:'square',vol:.03,at:i*.12})}};
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch{}};
const sndBtn=$('#snd');const drawSnd=()=>{sndBtn.innerHTML=sound?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';sndBtn.setAttribute('aria-pressed',sound)};
sndBtn.onclick=()=>{sound=!sound;store.set('sound',sound);drawSnd();if(sound)SFX.tap()};drawSnd();

/* ---------- 3D ---------- */
const cv=$('#gl'),app=$('#app');let R,cam,scene,H,G={},ok3d=false;
const U={uLen:{value:.065},uT:{value:0},uD:{value:110},uMap:{value:null},uRim:{value:new THREE.Color('#ffffff')},uKey:{value:new THREE.Vector3(.5,.9,.8)},uPuff:{value:0},uJ:{value:0}};
const VS=`attribute vec3 pd;uniform float uL,uLen,uT,uPuff,uJ;varying vec3 vN,vW,vB;varying vec2 vUv;
void main(){vUv=uv;vec3 b=position+pd*uPuff;vB=b;vec3 n=normalize(normal);vec3 p=b+n*uLen*uL;
 p+=vec3(sin(uT*6.+b.y*7.)*.012,-.02*uL,-.03*uL+sin(uT*4.+b.x*6.)*.008)*uL;
 if(uJ>0.){p+=n*smoothstep(-.1,.03,b.y)*.03*uJ;}
 if(uJ>.5){float k=clamp((-.5-b.y)/.4,0.,1.);p+=n*k*(.1+.05*sin(uT*9.+b.x*9.))+vec3(0.,0.,-k*.12);}
 vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FUR=`uniform float uL,uD;uniform sampler2D uMap;uniform vec3 uRim,uKey;varying vec3 vN,vW,vB;varying vec2 vUv;
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){vec3 c=texture2D(uMap,vUv).rgb;float lum=dot(c,vec3(.3,.59,.11));
 if(lum<.12||((c.r-c.g)>.18&&c.b>c.g*.8))discard;
 vec3 g=vB*uD;vec3 id=floor(g);vec3 f=fract(g)-.5;vec3 n=normalize(vN);float h=.3+.7*h3(id);
 if(uL>h)discard;if(length(f-dot(f,n)*n)>.55*(1.-uL/h))discard;
 vec3 col=c*mix(.55,1.15,uL)*(.85+.3*h3(id+7.));
 vec3 V=normalize(cameraPosition-vW);float d=max(dot(n,normalize(uKey)),0.)*.75+.42;float rim=pow(1.-max(dot(n,V),0.),2.5);
 gl_FragColor=vec4(col*d+uRim*rim*(.2+uL)*.9,1.);
 #include <colorspace_fragment>
}`;
const JK=`uniform vec3 uKey,uLin;varying vec3 vN,vW,vB;varying vec2 vUv;
void main(){bool tl=vB.z<-.1;float y0=tl?-.95:-.62;if(vB.y<y0||vB.y>.04)discard;if(tl&&vB.y<-.3&&abs(vB.x)<.2+(-.3-vB.y)*.9)discard;
 float fr=vB.z/length(vB.xz),op=.64-clamp((vB.y+.45)*.32,0.,.16);if(fr>op)discard;
 vec3 n=normalize(vN);vec3 V=normalize(cameraPosition-vW);vec3 L=normalize(uKey);
 float tw=.9+.1*sin((vB.x+vB.y)*380.)*sin((vB.x-vB.y)*120.);
 vec3 col=vec3(.05,.052,.062)*tw;float sh=.22;
 float lap=step(-.34,vB.y)*smoothstep(.0,.015,fr-(op-.13-(vB.y+.34)*.12));col=mix(col,vec3(.028,.028,.034),lap);sh=mix(sh,.75,lap);
 float ed=min(min(vB.y-y0,.04-vB.y),(op-fr)*.7);col=mix(col,uLin,smoothstep(.011,.0,ed)*.95);
 if(tl)col*=1.-.55*smoothstep(.007,0.,abs(vB.x));col*=1.-.3*smoothstep(.006,0.,abs(vB.y+.28));
 vec2 pq=vec2(vB.x-.74,vB.y+.1);if(vB.z>.15&&abs(pq.x)<.07&&pq.y>-.005&&pq.y<.045-abs(pq.x)*.45)col=uLin*1.1;
 if(vB.z>.15&&abs(pq.x)<.085&&abs(pq.y+.01)<.004)col*=.4;
 float d=max(dot(n,L),0.)*.9+.3;float sp=pow(max(dot(reflect(-L,n),V),0.),26.)*sh;float rim=pow(1.-max(dot(n,V),0.),3.)*.18;
 gl_FragColor=vec4(col*d+sp+rim*vec3(.4,.9,.9),1.);
 #include <colorspace_fragment>
}`;
const SHIRT=`uniform vec3 uKey;uniform sampler2D uMap;varying vec3 vN,vW,vB;varying vec2 vUv;
void main(){float fr=vB.z/length(vB.xz);if(vB.y<-.52||vB.y>.035||fr<.47)discard;vec3 c=texture2D(uMap,vUv).rgb;if((c.r-c.g)>.18&&c.b>c.g*.8)discard;
 vec3 n=normalize(vN);float d=max(dot(n,normalize(uKey)),0.)*.75+.4;vec3 col=vec3(.95,.95,.93);
 col*=1.-.18*smoothstep(.014,0.,abs(vB.x));col*=.94+.06*sin(vB.y*300.);float by=mod(vB.y+.6,.13)-.065;if(length(vec2(vB.x,by))<.016)col=vec3(.12,.13,.15);
 gl_FragColor=vec4(col*d,1.);
 #include <colorspace_fragment>
}`;

async function loadModel(onp){
 const res=await fetch('ham-geo.txt');const len=+res.headers.get('content-length')||636425;let got=0;
 const rd=res.body.getReader(),parts=[];for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onp(Math.min(.95,got/len))}
 const txt=new TextDecoder().decode(await new Blob(parts).arrayBuffer()),nl=txt.indexOf('\n'),hd=JSON.parse(txt.slice(0,nl));
 const bin=atob(txt.slice(nl+1)),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
 const b=u8.buffer,v=hd.v;let o=0;const take=(T,n)=>{const a=new T(b,o,n);o+=n*T.BYTES_PER_ELEMENT;return a};
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(take(Float32Array,v*3),3));geo.setAttribute('normal',new THREE.BufferAttribute(take(Float32Array,v*3),3));
 geo.setAttribute('uv',new THREE.BufferAttribute(take(Float32Array,v*2),2));geo.setIndex(new THREE.BufferAttribute(take(Uint32Array,hd.i),1));
 const TL=new THREE.TextureLoader(),tx=u=>new Promise((ok,no)=>TL.load(u,t=>{t.flipY=false;ok(t)},undefined,no));
 const [map,nrm,mr]=await Promise.all([tx('ham-color.webp'),tx('ham-normal.webp'),tx('ham-mr.webp')]);map.colorSpace=THREE.SRGBColorSpace;
 return{geo,eyes:hd.eyes.map(e=>new THREE.Vector3(...e)),mat:new THREE.MeshStandardMaterial({map,normalMap:nrm,roughnessMap:mr,metalnessMap:mr,roughness:1,metalness:1})}}

function init3d({geo,eyes,mat}){
 const P=geo.attributes.position,N=geo.attributes.normal;
 const ch=eyes.map(e=>new THREE.Vector3(e.x*1.45,e.y-.3,e.z-.04)),pd=new Float32Array(P.count*3),v=new THREE.Vector3();
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);let d=0;for(const q of ch)d+=Math.exp(-v.distanceToSquared(q)/.035);pd[i*3]=N.getX(i)*d*.2;pd[i*3+1]=N.getY(i)*d*.2;pd[i*3+2]=N.getZ(i)*d*.2}
 geo.setAttribute('pd',new THREE.BufferAttribute(pd,3));geo.morphAttributes.position=[new THREE.BufferAttribute(pd,3)];geo.morphTargetsRelative=true;
 R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 scene=new THREE.Scene();scene.fog=new THREE.Fog('#0d0b09',20,52);
 cam=new THREE.PerspectiveCamera(38,1,.1,90);scene.add(cam);
 scene.add(new THREE.HemisphereLight('#fff4e6','#2a2018',1.25));
 const key=new THREE.DirectionalLight('#fff1dc',2.3);key.position.set(2,4,6);cam.add(key);key.target.position.set(0,0,-5);cam.add(key.target);
 const rim=new THREE.DirectionalLight('#7ff0ea',3.2);G.key=key;rim.position.set(-3,3,-6);scene.add(rim);
 const tif=new THREE.PointLight('#0abab5',16,10);tif.position.set(-2.5,.4,1);scene.add(tif);const ter=new THREE.PointLight('#d9603b',10,10);ter.position.set(2.5,.2,-1);scene.add(ter);
 H=new THREE.Group();scene.add(H);
 const base=new THREE.Mesh(geo,mat);H.add(base);G.base=base;U.uMap.value=mat.map;
 const SH=innerWidth<520?26:32;
 for(let i=1;i<=SH;i++)H.add(new THREE.Mesh(geo,new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FUR,uniforms:{...U,uL:{value:i/SH}}})));
 H.add(new THREE.Mesh(geo,new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:SHIRT,uniforms:{...U,uL:{value:1},uLen:{value:.072}}})));
 H.add(new THREE.Mesh(geo,new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:JK,side:THREE.DoubleSide,uniforms:{...U,uJ:{value:1},uL:{value:1},uLen:{value:.085},uLin:{value:new THREE.Color('#0abab5')}}})));
 G.run=new THREE.Group();H.add(G.run);
 const pink=new THREE.MeshStandardMaterial({color:'#f2a99c',roughness:.5}),bean=new THREE.MeshStandardMaterial({color:'#df7d76',roughness:.4});
 const foot=x=>{const f=new THREE.Group(),s=new THREE.Mesh(new THREE.SphereGeometry(.15,24,18),pink);s.scale.set(1,1.25,.45);f.add(s);
  for(const [bx,by] of[[-.075,-.12],[-.026,-.155],[.026,-.155],[.075,-.12]]){const b=new THREE.Mesh(new THREE.SphereGeometry(.026,10,8),bean);b.position.set(bx,by,-.06);f.add(b)}
  const p2=new THREE.Mesh(new THREE.SphereGeometry(.06,14,10),bean);p2.position.set(0,.05,-.07);p2.scale.set(1.3,1.1,.5);f.add(p2);f.position.set(x,-.9,-.68);G.run.add(f);return f};
 G.feet=[foot(.32),foot(-.3)];
 G.lids=eyes.map(e=>{const dn=new THREE.Vector3(e.x*.6,.45,.9).normalize(),g=new THREE.Group();
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.12,24,16),new THREE.MeshStandardMaterial({color:'#d9994d',roughness:.85}));cap.scale.set(1.15,.95,.5);g.add(cap);
  const ln=new THREE.Mesh(new THREE.TorusGeometry(.08,.014,8,20,Math.PI),new THREE.MeshStandardMaterial({color:'#2a1408'}));ln.position.z=.065;ln.rotation.z=Math.PI;g.add(ln);g.userData={ln,cap};
  g.position.copy(e).addScaledVector(dn,.03);g.lookAt(e.clone().addScaledVector(dn,2));g.visible=false;H.add(g);return g});
 G.tear=new THREE.Mesh(new THREE.SphereGeometry(.05,16,12),new THREE.MeshStandardMaterial({color:'#9fe9ff',roughness:.05,metalness:.1,transparent:true,opacity:.9}));G.tear.scale.set(1,1.4,1);G.tear.visible=false;H.add(G.tear);G.eye0=eyes[0].clone();
 G.track=new THREE.Group();scene.add(G.track);
 const railM=new THREE.MeshStandardMaterial({color:'#d8d0c6',metalness:.9,roughness:.22,emissive:'#0abab5',emissiveIntensity:.12});
 for(const x of[-.85,.85]){const r=new THREE.Mesh(new THREE.BoxGeometry(.09,.12,70),railM);r.position.set(x,-1.08,30);G.track.add(r)}
 G.sl=new THREE.Group();G.track.add(G.sl);const slG=new THREE.BoxGeometry(2.4,.07,.26),slM=new THREE.MeshStandardMaterial({color:'#2e2620',roughness:.9});
 for(let z=-6;z<44;z+=.65){const s=new THREE.Mesh(slG,slM);s.position.set(0,-1.17,z);G.sl.add(s)}
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(30,90),new THREE.MeshStandardMaterial({color:'#17130f',roughness:.35,metalness:.5}));gr.rotation.x=-Math.PI/2;gr.position.set(0,-1.21,30);G.track.add(gr);
 G.st=new THREE.Group();G.track.add(G.st);const rA=new THREE.MeshBasicMaterial({color:'#0abab5'}),rB=new THREE.MeshBasicMaterial({color:'#d9603b'}),rG=new THREE.TorusGeometry(3.2,.035,8,72);
 for(let z=-4,i=0;z<44;z+=3.2,i++){const r=new THREE.Mesh(rG,i%3===2?rB:rA);r.position.set(0,.6,z);G.st.add(r);if(i%3!==2)r.material=rA}
 const lnG=new THREE.BoxGeometry(.04,.04,2.4);for(const a of[.5,1.2,1.94,2.64])for(let z=-4;z<44;z+=3.2){const l=new THREE.Mesh(lnG,a===1.2||a===1.94?rA:rB);l.position.set(Math.cos(a)*3.15,.6+Math.sin(a)*3.15,z+1.6);G.st.add(l)}
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.3,80,48,1,true),new THREE.MeshStandardMaterial({color:'#110e0c',roughness:.9,side:THREE.BackSide}));wall.rotation.x=Math.PI/2;wall.position.set(0,.6,30);G.track.add(wall);
 G.P=P;G.N=N;G.outfit=new THREE.Group();H.add(G.outfit);
 G.signs=[0,1,2,3].map(i=>{const c=document.createElement('canvas');c.width=512;c.height=150;const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.56),new THREE.MeshBasicMaterial({map:tx,transparent:true,fog:true}));const x=i%2?-2.25:2.25;m.position.set(x,1.5,6+i*12);m.rotation.y=Math.PI+(x>0?.52:-.52);m.userData={c,tx};G.track.add(m);return m});
 new ResizeObserver(size).observe(app);size();dress();setSigns();try{R.compile(scene,cam)}catch{}ok3d=true}
function surf(x,y){const P=G.P,N=G.N;let b=-1,bz=-9;for(let i=0;i<P.count;i++){if(Math.abs(P.getX(i)-x)<.06&&Math.abs(P.getY(i)-y)<.06&&P.getZ(i)>bz){bz=P.getZ(i);b=i}}
 return b<0?{p:new THREE.Vector3(x,y,.9),n:new THREE.Vector3(0,0,1)}:{p:new THREE.Vector3().fromBufferAttribute(P,b),n:new THREE.Vector3().fromBufferAttribute(N,b).normalize()}}
function topHead(){const P=G.P;let b=0;for(let i=0;i<P.count;i++)if(Math.abs(P.getX(i))<.1&&P.getY(i)>P.getY(b))b=i;return new THREE.Vector3().fromBufferAttribute(P,b)}
function dress(){if(!G.outfit)return;const o=G.outfit;o.clear();const r=rank(rides.length);
 const M=(c,me=.2,ro=.45)=>new THREE.MeshStandardMaterial({color:c,metalness:me,roughness:ro}),gold=M('#f2c14e',.9,.25),tif=M('#0abab5',.3,.35);
 const at=(obj,pt,off)=>{obj.position.copy(pt.p).addScaledVector(pt.n,off);obj.lookAt(pt.p.clone().addScaledVector(pt.n,5));o.add(obj)};
 if(r>=2){const g=new THREE.Group();for(const sx of[-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(.075,.15,20),tif);c.rotation.z=sx*Math.PI/2;c.position.x=sx*.085;g.add(c)}g.add(new THREE.Mesh(new THREE.SphereGeometry(.04,16,12),tif));at(g,surf(0,.0),.07)}
 if(r>=3){const t=topHead(),g=new THREE.Group(),dark=M('#141519',.3,.5);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.33,.36,.2,40),dark);g.add(b);const tp=new THREE.Mesh(new THREE.CylinderGeometry(.42,.34,.08,40),dark);tp.position.y=.12;g.add(tp);
  const band=new THREE.Mesh(new THREE.TorusGeometry(.345,.025,10,48),r>=5?gold:tif);band.rotation.x=Math.PI/2;band.position.y=-.02;g.add(band);
  const v=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.025,32,1,false,-Math.PI/2.4,Math.PI/1.2),M('#08090c',.5,.25));v.position.set(0,-.1,.18);v.rotation.x=.25;g.add(v);
  if(r>=4){const st=new THREE.Mesh(new THREE.SphereGeometry(.05,16,12),gold);st.position.set(0,0,.36);g.add(st)}
  g.position.set(0,t.y-.05,t.z-.06);g.rotation.x=-.22;o.add(g)}
 if(r>=4){const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,rr=i%2?.045:.1;i?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}
  const st=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:2}),gold);at(st,surf(.6,-.22),.09)}
 if(r>=5)for(const x of[-.72,.72])for(const y of[-.12,-.36]){const b=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),gold);b.scale.z=.5;at(b,surf(x,y),.08)}}
let sq=[],sqi=0,sqc='#f6a600',sqn='МЦД-1';
function signText(m,name){const {c,tx}=m.userData,x=c.getContext('2d');x.clearRect(0,0,512,150);x.fillStyle='#0f0d0c';x.beginPath();x.roundRect(4,4,504,142,22);x.fill();
 x.fillStyle=sqc;x.fillRect(4,4,504,14);x.strokeStyle='#ffffff30';x.lineWidth=3;x.beginPath();x.roundRect(4,4,504,142,22);x.stroke();
 x.fillStyle=sqc;x.font='800 28px Manrope, sans-serif';x.fillText(sqn,26,58);x.fillStyle='#fff';let fs=58;x.font=`800 ${fs}px Manrope, sans-serif`;while(x.measureText(name).width>460&&fs>26){fs-=2;x.font=`800 ${fs}px Manrope, sans-serif`}x.fillText(name,26,122);tx.needsUpdate=true}
function setSigns(){if(!G.signs)return;const r=rides[0];if(r){const L=LINES[r.l],st=r.f<=r.to?1:-1;sq=[];for(let i=r.f;i!==r.to+st;i+=st)sq.push(L.s[i]);sqc=L.c;sqn='МЦД-'+r.l}else{sq=LINES[1].s.slice(12);sqc=LINES[1].c;sqn='МЦД-1'}
 sqi=0;G.signs.forEach(m=>signText(m,sq[sqi++%sq.length]))}
function size(){if(!R)return;const w=app.clientWidth,h=app.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}

const MODES={run:{th:Math.PI,k:.46,h:.62,tz:4,ty:-.1,off:.23},
 route:{th:0,k:.34,h:.25,tz:0,ty:0,off:.37},face:{th:0,k:.56,h:.25,tz:0,ty:0,off:.26},cash:{th:0,k:.68,h:.25,tz:0,ty:0,off:.21},
 done:{th:0,k:.38,h:.3,tz:0,ty:0,off:.33},side:{th:.0,k:.3,h:.3,tz:0,ty:0,off:.39}};
let cur={...MODES.run},from={...MODES.run},to=MODES.run,mt=1,mode='run';
function setMode(n){if(n===mode)return;from={...cur};to=MODES[n];mode=n;mt=RM?1:0}
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
let fitD=0,fitO=null,react=null,sleeping=false,blinkAt=2,px=0,py=0,gx=0,gy=0,puffT=0,chew=0,speed=1,speedT=0,t0=performance.now(),last=t0;
let mood=null,moodT=0;const hamReact=k=>{react={k,t:0};if(k==='good'||k==='bad'||k==='mid'){mood=k;moodT=0;say(k)}};
function loop(now){requestAnimationFrame(loop);if(!R||document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
 if(mt<1){mt=Math.min(1,mt+dt/.9);const e=ease(mt);for(const k in to)cur[k]=from[k]+(to[k]-from[k])*e}
 const running=Math.abs(cur.th)>1.6&&!sleeping;
 if(speedT>0){speedT-=dt;if(speedT<=0)speed=1}
 const asp=cam.aspect,tn=Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),W=2.3/cur.k,fr=freeArea(),dT=Math.max((W/2)/(tn*asp),2.5/(2*tn*.8*fr.h));
 fitD=fitD?fitD+(dT-fitD)*.12:dT;const d=fitD;H.visible=fr.h*app.clientHeight>105;
 gx+=(px-gx)*.06;gy+=(py-gy)*.06;
 cam.position.set(Math.sin(cur.th)*d+gx*.35+(running?.2:0),cur.h-gy*.2,Math.cos(cur.th)*d);cam.lookAt(0,cur.ty,-cur.tz*Math.cos(cur.th));
 const w=app.clientWidth,h=app.clientHeight;cam.clearViewOffset();cam.updateMatrixWorld();const pv=new THREE.Vector3(0,running?-.1:0,0).project(cam),f0=(1-pv.y)/2,oT=f0-fr.c;
 fitO=fitO==null?oT:fitO+(oT-fitO)*.12;cam.setViewOffset(w,h,0,h*fitO,w,h);
 U.uKey.value.copy(cam.position).add(new THREE.Vector3(2,4,0)).normalize();
 G.track.visible=Math.abs(cur.th)>1.3;G.run.visible=Math.abs(cur.th)>1.6;
 U.uT.value=t*(running?2.2*speed:1);
 let rx=0,ry=0,rz=0,y=0,sc=1;
 if(running){const ph=t*13*speed;y=-.05+Math.abs(Math.sin(ph))*.08;rx=.12;ry=.1+Math.sin(ph*.5)*.04;rz=.04+Math.sin(ph)*.05;
  G.feet.forEach((f,j)=>{const a=ph+j*Math.PI,sw=Math.sin(a),lift=Math.max(0,Math.cos(a));f.position.z=-.62-sw*.14;f.position.y=-.92+lift*.13+(sw>0?sw*.05:0);f.rotation.x=-.15-Math.max(0,sw)*.75;f.rotation.z=(j?-1:1)*(.12+lift*.08);f.scale.y=1-lift*.15});
  G.sl.position.z=-((t*9*speed)%.65);G.st.position.z=-((t*24*speed)%3.2);
  for(const m of G.signs){m.position.z-=9*speed*dt;if(m.position.z<-9){m.position.z+=48;signText(m,sq[sqi++%sq.length])}}}
 else{sc=1+Math.sin(t*2.2)*.012;ry=.35*gx;rx=-.05+.12*gy;if((t%5)<.45)rx+=Math.sin(t*60)*.02;
  if(mood==='good'){y+=Math.abs(Math.sin(t*6))*.08;rz+=Math.sin(t*6)*.06}
  else if(mood==='bad'){rx+=.32;y-=.14;ry+=Math.sin(t*1.5)*.08;sc*=.97}
  else if(mood==='mid'){rz+=Math.sin(t*1.8)*.12}}
 moodT+=dt;
 if(sleeping){rx=.25;ry=.35;rz=.9;y=-.3;sc=1+Math.sin(t*1.3)*.02}
 if(react){react.t+=dt;const p=react.t/(react.k==='bad'?1.3:.8);if(p>=1)react=null;else{const s=Math.sin(Math.PI*p);
  if(react.k==='good'){y+=s*.75;ry+=p*Math.PI*2;H.scale.set(1+(p>.85?(1-p)*1.2:-s*.08),1+(p>.85?-(1-p)*1.6:s*.12),1)}else if(react.k==='mid'){rz+=Math.sin(p*Math.PI*4)*.3*(1-p);ry+=Math.sin(p*Math.PI*2)*.4*(1-p)}else{rx+=s*.5;y-=s*.25;ry+=Math.sin(p*Math.PI*8)*.25*(1-p);sc*=1-s*.08}}}
 if(chew>0){chew=Math.max(0,chew-dt);sc*=1+Math.sin(t*30)*.02*Math.min(1,chew)}
 H.position.y+=(y-H.position.y)*(running?1:.2);H.rotation.x+=(rx-H.rotation.x)*.15;H.rotation.y+=(ry-H.rotation.y)*.15;H.rotation.z+=(rz-H.rotation.z)*.15;if(!react||react.k!=='good')H.scale.setScalar(sc);else H.scale.multiplyScalar(sc);
 if(t>blinkAt)blinkAt=t+2.5+Math.random()*3;const bl=sleeping||(!running&&blinkAt-t>2.3&&blinkAt-t<2.48),lm=sleeping?'sleep':running?'':mood==='good'?'happy':mood==='bad'?'sad':bl?'sleep':'';
 G.lids.forEach(l=>{l.visible=!!lm;const u=l.userData;u.ln.visible=lm!=='sad';u.ln.rotation.z=lm==='happy'?0:Math.PI;u.ln.position.y=lm==='happy'?-.03:0;u.cap.scale.y=lm==='sad'?.55:.95;u.cap.position.y=lm==='sad'?.045:0});
 G.tear.visible=mood==='bad'&&!running&&!sleeping;if(G.tear.visible){const q=(t*.6)%1;G.tear.position.set(G.eye0.x+.06,G.eye0.y-.12-q*.45,G.eye0.z+.16);G.tear.material.opacity=.9*(1-q)}
 const kl=mood==='bad'&&!running?1.5:mood==='good'&&!running?2.8:2.3;G.key.intensity+=(kl-G.key.intensity)*.08;
 U.uPuff.value+=(puffT-U.uPuff.value)*.12;G.base.morphTargetInfluences[0]=U.uPuff.value;
 R.render(scene,cam)}
const GEM=(k,c)=>{const id='g'+Math.random().toString(36).slice(2,7),hi=c==='o'?['#ffc2a6','#e2683f','#8a2e12']:['#b9fffb','#0abab5','#04605d'];
 const g=`<defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${hi[0]}"/><stop offset=".5" stop-color="${hi[1]}"/><stop offset="1" stop-color="${hi[2]}"/></radialGradient></defs>`;
 const d={heart:'M16 28S3 20 3 11.5C3 7 6.5 4 10.2 4c2.6 0 4.6 1.4 5.8 3.4C17.2 5.4 19.2 4 21.8 4 25.5 4 29 7 29 11.5 29 20 16 28 16 28z',star:'M16 2l3.6 10.4L30 16l-10.4 3.6L16 30l-3.6-10.4L2 16l10.4-3.6z',drop:'M16 3C16 3 6 15 6 20.5a10 10 0 0020 0C26 15 16 3 16 3z',bub:'M16 4a12 12 0 100 24 12 12 0 000-24z'}[k];
 return`<svg viewBox="0 0 32 32" width="30" height="30">${g}<path d="${d}" fill="url(#${id})"/><ellipse cx="11" cy="10" rx="4" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-25 11 10)"/></svg>`};
function fx(kinds,n,spread=160){const m=mouthXY();for(let i=0;i<(RM?0:n);i++){const [k,c]=kinds[i%kinds.length],e=document.createElement('span');e.className='emo';e.innerHTML=GEM(k,c);
 e.style.cssText=`left:${m.x-spread/2+Math.random()*spread}px;top:${m.y-110+Math.random()*60}px;animation-delay:${i*.07}s;filter:drop-shadow(0 6px 10px #0008)`;app.appendChild(e);setTimeout(()=>e.remove(),1700)}}
function say(k){const b=$('#bub');if(!b||!ok3d)return;const L={good:['Пи-пи! Ура!','Супер!','Так держать!'],mid:['Ну… сойдёт','Хм-м…','Бывало и лучше'],bad:['Эх… грустно','Пи… обидно','Надо исправить!']}[k];
 b.textContent=L[Math.random()*L.length|0];b.className='on '+k;const m=mouthXY();b.style.left=Math.min(app.clientWidth-150,m.x+40)+'px';b.style.top=Math.max(70,m.y-150)+'px';clearTimeout(say.t);say.t=setTimeout(()=>b.className='',1800);
 fx({good:[['heart','o'],['star','t'],['heart','t'],['star','o']],mid:[['bub','t'],['bub','o']],bad:[['drop','t']]}[k],k==='mid'?3:7)}
function freeArea(){const H0=app.clientHeight,el=$('#s-'+scr),top=60;let b=H0*.55;
 if(el){const t=el.querySelector('.dock')||el.querySelector('.sheet')||el.querySelector('.ctr');if(t){const r=t.getBoundingClientRect(),a=app.getBoundingClientRect();b=r.top-a.top}}
 b=Math.max(top+120,b);return{h:(b-top)/H0,c:(top+b)/2/H0}}
function mouthXY(){if(!ok3d)return{x:app.clientWidth/2,y:app.clientHeight*.3};const v=new THREE.Vector3(0,.25,.9);H.localToWorld(v);v.project(cam);return{x:(v.x+1)/2*app.clientWidth,y:(1-v.y)/2*app.clientHeight}}

/* ---------- экраны ---------- */
let scr='home';
const SM={home:'run',route:'route',q:'face',cash:'cash',done:'done',wallet:'side',badges:'side',fixes:'side',load:'side'};
const TABS=['home','load','wallet','badges','fixes'];
function show(n){scr=n;$$('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+n));setMode(SM[n]);
 $('#prog').hidden=n!=='q';cv.style.visibility=n==='fixes'||n==='load'?'hidden':'visible';$('#tabs').classList.toggle('off',!TABS.includes(n));
 $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===n));
 ({home:drawHome,route:drawRoute,done:drawDone,wallet:drawWallet,badges:drawBadges,load:drawLoad}[n]||(()=>{}))()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go],[data-tab]');if(g){SFX.tap();show(g.dataset.go||g.dataset.tab)}});
const segs=(el,n,c)=>{el.innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<c?'d':''}"></i>`).join('')};
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c;
function nextTxt(n){const r=rank(n),nx=BD[r];if(!nx)return'Максимальное звание — кэшбэк 10%';const left=nx[0]-n;return`Ещё ${left} ${plural(left,'поездка','поездки','поездок')} до «${nx[1]}» — ${nx[4]}%`}
function nextProg(n){const r=rank(n),nx=BD[r];if(!nx)return 5;const prev=r?BD[r-1][0]:0;return Math.round((n-prev)/(nx[0]-prev)*5)}
function drawHome(){const n=rides.length,ss=rides.reduce((a,r)=>a+r.stops,0),r=rank(n);
 $('#hPct').textContent=cb(n)+'%';$('#hRank').textContent=r?`Звание «${BD[r-1][1]}»`:'Звания пока нет — оцени первую поездку';segs($('#hSeg'),5,nextProg(n));$('#hTxt').textContent=nextTxt(n);
 const m=limit();$('#hLock').hidden=!m;$('#hLockT').textContent=m||'';$('#go').disabled=!!m}
setInterval(()=>{if(scr==='home')drawHome()},30e3);

/* маршрут */
let rt={l:null,f:null,to:null};
$('#dia').innerHTML=Object.entries(LINES).map(([k,L])=>`<button data-l="${k}"><b><i style="background:${L.c}"></i>МЦД-${k}</b><small>${L.e}</small></button>`).join('');
$('#dia').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const l=+b.dataset.l;if(rt.l!==l)rt={l,f:null,to:null};SFX.tap();drawRoute();openPick('f')};
$('#go').onclick=()=>{ac();SFX.wake();hamReact('good');show('route')};
function drawRoute(){$$('#dia button').forEach(b=>b.classList.toggle('on',+b.dataset.l===rt.l));const L=LINES[rt.l];
 for(const [id,k] of[['#fFrom','f'],['#fTo','to']]){const b=$(id);b.classList.toggle('ph',rt[k]==null);b.querySelector('em').textContent=rt[k]!=null?L.s[rt[k]]:'Станция'}
 const okR=rt.l&&rt.f!=null&&rt.to!=null;const stops=okR?Math.abs(rt.to-rt.f):0;
 $('#rtInfo').textContent=okR?`МЦД-${rt.l} · ${stops} ${plural(stops,'остановка','остановки','остановок')}`:'';
 const m=okR?limit(rt):null;$('#rtErr').hidden=!m;$('#rtErr').textContent=m||'';$('#startQ').disabled=!okR||!!m}
let pk='f';
function openPick(k){if(!rt.l){$('#dia').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:250});return}
 pk=k;$('#pkT').textContent=k==='f'?'Откуда':'Куда';$('#pkQ').value='';$('#pick').classList.add('on');drawPick();setTimeout(()=>$('#pkQ').focus({preventScroll:true}),300)}
function drawPick(){const L=LINES[rt.l],q=$('#pkQ').value.trim().toLowerCase(),other=pk==='f'?rt.to:rt.f;
 $('#pkL').style.setProperty('--lc',L.c);
 $('#pkL').innerHTML=L.s.map((s,i)=>[s,i]).filter(([s])=>!q||s.toLowerCase().includes(q)).map(([s,i])=>`<li><button data-i="${i}" ${i===other?'disabled':''}>${esc(s)}</button></li>`).join('')||'<li class="empty">Ничего не нашлось</li>'}
$('#pkQ').oninput=drawPick;$('#pkX').onclick=()=>$('#pick').classList.remove('on');
$('#pick').onclick=e=>{if(e.target.id==='pick')$('#pick').classList.remove('on')};
$('#pkL').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;rt[pk]=+b.dataset.i;SFX.tap();$('#pick').classList.remove('on');drawRoute();if(pk==='f'&&rt.to==null)setTimeout(()=>openPick('to'),250)};
$('#fFrom').onclick=()=>openPick('f');$('#fTo').onclick=()=>openPick('to');
$('#swap').onclick=()=>{[rt.f,rt.to]=[rt.to,rt.f];SFX.tap();drawRoute()};
const rName=()=>{const L=LINES[rt.l];return`${L.s[rt.f]} → ${L.s[rt.to]}`};

/* вопросы */
const ans=Array(7).fill(null);let txt='',tags=new Set(),photos=[],qi=0;
function resetQ(){ans.fill(null);txt='';tags.clear();photos.forEach(p=>URL.revokeObjectURL(p.u));photos=[];qi=0;puffT=0}
$('#startQ').onclick=()=>{if(limit(rt))return drawRoute();resetQ();SFX.wake();hamReact('good');show('q');drawQ()};
function drawQ(){const q=Q[qi];mood=ans[qi]==null?null:['good','mid','bad'][ans[qi]];segs($('#qSeg'),7,qi+1);$('#prog').textContent=`${qi+1} / 7`;$('#qk').textContent=q.k;$('#qt').textContent=q.q;
 $('#qRoute').innerHTML=`<i style="color:${LINES[rt.l].c}"></i>МЦД-${rt.l} · ${esc(rName())}`;
 const b=$('#qBody');
 if(!q.text){b.innerHTML=`<div class="orbs">${q.o.map((o,i)=>`<button class="oc ${ans[qi]===i?'on':''}" data-a="${i}" aria-pressed="${ans[qi]===i}"><div class="orb o${i}">${FACE[i]}</div><b>${o}</b></button>`).join('')}</div>`;
  $('#next').textContent='Дальше';$('#next').disabled=ans[qi]==null}
 else{b.innerHTML=`<textarea class="ta" id="ta" maxlength="300" placeholder="Например: розеток у сидений и нормального Wi-Fi"></textarea>
  <div class="tags">${q.tags.map(t=>`<button class="tag ${tags.has(t)?'on':''}" data-t="${t}">${t}</button>`).join('')}</div><div class="phs" id="phs"></div>`;
  $('#ta').value=txt;$('#ta').oninput=e=>{txt=e.target.value;idle=performance.now()};drawPh();$('#next').textContent='Отправить';$('#next').disabled=false}}
function drawPh(){$('#phs').innerHTML=photos.map((p,i)=>`<div class="th" style="background-image:url(${p.u})"><button data-rm="${i}" aria-label="Убрать фото">✕</button></div>`).join('')+
 (photos.length<3?`<button class="add" id="addPh"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M9 6l1.5-2h3L15 6"/></svg>Фото проблемы</button>`:'')}
$('#qBody').addEventListener('click',e=>{const o=e.target.closest('[data-a]'),tg=e.target.closest('[data-t]'),rm=e.target.closest('[data-rm]');
 if(o){const i=+o.dataset.a;ans[qi]=i;$$('.oc').forEach(x=>{x.classList.toggle('on',x===o);x.setAttribute('aria-pressed',x===o)});$('#next').disabled=false;
  burst(o,i);SFX[['good','mid','bad'][i]]();buzz(i===0?[12,40,12]:i===2?60:20);hamReact(['good','mid','bad'][i]);
  clearTimeout(drawQ.t);const k=qi;drawQ.t=setTimeout(()=>{if(scr==='q'&&qi===k&&ans[qi]===i&&qi<6){qi++;drawQ()}},950)}
 if(tg){const t=tg.dataset.t;tags.has(t)?tags.delete(t):tags.add(t);tg.classList.toggle('on');SFX.tap()}
 if(rm){URL.revokeObjectURL(photos[+rm.dataset.rm].u);photos.splice(+rm.dataset.rm,1);drawPh()}
 if(e.target.closest('#addPh'))$('#file').click()});
$('#file').onchange=e=>{for(const f of[...e.target.files].slice(0,3-photos.length))photos.push({u:URL.createObjectURL(f)});e.target.value='';drawPh();hamReact('mid');SFX.tap()};
function burst(el,i){const r=el.getBoundingClientRect(),a=app.getBoundingClientRect(),cols=[['#5ddc8f','#0abab5','#ffd34d'],['#ffd45e','#e9a07f'],['#ff6b7f','#b81d3c']][i];
 for(let k=0;k<(RM?0:14);k++){const p=document.createElement('span');p.className='pt';const ang=Math.random()*6.28,dist=40+Math.random()*50;
  p.style.cssText=`left:${r.left-a.left+r.width/2}px;top:${r.top-a.top+r.height/2-14}px;background:${cols[k%cols.length]};--x:${Math.cos(ang)*dist}px;--y:${Math.sin(ang)*dist}px;z-index:40`;app.appendChild(p);setTimeout(()=>p.remove(),750)}}
$('#back').onclick=()=>{SFX.tap();if(qi>0){qi--;drawQ()}else show('route')};
$('#next').onclick=()=>{if(qi<6){if(ans[qi]==null)return;qi++;drawQ();SFX.tap()}else submit()};
let sx=null;$('#s-q').addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
$('#s-q').addEventListener('touchend',e=>{if(sx!=null&&e.changedTouches[0].clientX-sx>80&&!e.target.closest('textarea'))$('#back').click();sx=null});

/* отправка и кэшбэк */
let lastBadge=null;
function submit(){if(limit(rt)){show('route');return}
 const n=rides.length,p=cb(n+1),stops=Math.abs(rt.to-rt.f);
 rides.unshift({t:Date.now(),l:rt.l,f:rt.f,to:rt.to,stops,pct:p,a:ans.slice(0,6),txt:txt.slice(0,300),tags:[...tags],ph:photos.length});rides=rides.slice(0,200);store.set('rides',rides);
 const up=rank(n+1)>rank(n);lastBadge=BD.find(b=>b[0]===n+1)||null;dress();setSigns();
 $('#cbBig').textContent=p+'%';$('#cbH').textContent='Кэшбэк за эту поездку';$('#cbUp').hidden=!up;$('#cbUp').textContent=`Новое звание «${BD[rank(n+1)-1][1]}» — кэшбэк ${p}%`;
 segs($('#cbSeg'),5,nextProg(n+1));$('#cbS').textContent=`${rides.length} ${plural(rides.length,'поездка','поездки','поездок')} оценено`;$('#cbN').textContent=nextTxt(n+1).replace('Ещё ','ещё ');
 $('#s-cash').classList.remove('pop');show('cash');puffT=0;setTimeout(coins,700)}
function coins(){const n=6,a=app.clientWidth;let got=0;
 for(let i=0;i<n;i++){const c=document.createElement('div');c.className='coin fly';c.textContent='₽';const sx2=i%2?a-50:10,sy=80+Math.random()*200;c.style.left=sx2+'px';c.style.top=sy+'px';app.appendChild(c);
  setTimeout(()=>{const m=mouthXY();c.style.transform=`translate(${m.x-sx2-17}px,${m.y-sy-17}px) scale(.4) rotate(${360+Math.random()*180}deg)`;c.style.opacity=0},120+i*170);
  setTimeout(()=>{c.remove();got++;puffT=Math.min(1,got/n*1.1);chew=.8;SFX.coin();buzz(10);if(got===n){$('#s-cash').classList.add('pop');hamReact('good');SFX.good()}},820+i*170)}}
function drawDone(){const n=rides.length;$('#dRoute').textContent=`МЦД-${rt.l} · ${rName()} — отзыв ушёл команде МЦД`;
 const got=rank(n);$('#bdg').innerHTML=BD.map((b,i)=>`<div class="${i<got?'g':i===got?'c':'o'}"><div class="hx">${b[2]}</div>${b[1].split(' ')[0]}</div>`).join('');
 $('#stR').textContent=n;$('#stC').textContent=cb(n)+'%';$('#stS').textContent=rides.reduce((s,r)=>s+r.stops,0);
 if(lastBadge){const b=lastBadge;lastBadge=null;setTimeout(()=>{$('#mIc').textContent=b[2];$('#mNm').textContent=b[1];$('#medal').classList.add('on');SFX.badge();buzz([20,60,20])},500)}}
$('#mOk').onclick=()=>{$('#medal').classList.remove('on');hamReact('good')};

/* загрузка станций в 17:00 — условная модель */
const HUB={'Белорусская':95,'Курская':94,'Площадь трёх вокзалов':97,'Савёловская':86,'Москва-Сити':91,'Рижская':80,'Выхино':93,'Царицыно':85,'Тушинская':78,'Текстильщики':82,'Окружная':74,'Кунцевская':81,'Фили':70,'Лихоборы':66,'Электрозаводская':77,'Марьина Роща':76,'Дмитровская':72,'Нижегородская':83,'Новогиреево':68,'Люберцы':72,'Подольск':66,'Одинцово':70,'Химки':71,'Минская':62,'Тимирязевская':73,'Щукинская':70,'Беговая':67,'Киевская':84,'Кутузовская':70,'Москворечье':60,'Перово':64,'Реутов':63,'Красногорская':58,'Петровско-Разумовская':74,'Серп и Молот':69,'Аминьевская':61,'Ховрино':60,'Окская':50};
const CEN=['Белорусская','Курская','Площадь трёх вокзалов','Рижская','Савёловская','Москва-Сити'];
const hsh=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h/9973};
function loads(l){const S=LINES[l].s,n=S.length,ci=S.map((x,i)=>CEN.includes(x)?i:-1).filter(i=>i>=0),c=ci.reduce((a,b)=>a+b,0)/ci.length;
 return S.map((x,i)=>Math.round(HUB[x]||Math.min(78,18+50*Math.exp(-(((i-c)/(n*.3))**2))+hsh(x)*12)))}
let ldL=1,ldSel=null;
const hue=v=>Math.round((1-Math.min(1,Math.max(0,(v-15)/80)))*125),lc=v=>`hsl(${hue(v)},80%,50%)`,lcv=v=>`--c:hsl(${hue(v)},80%,50%);--cd:hsl(${hue(v)},80%,32%);--cl:hsl(${hue(v)},85%,72%);--cg:hsla(${hue(v)},80%,50%,.45)`,lw=v=>v<35?'Свободно':v<55?'Умеренно':v<75?'Загружено':'Битком';
function drawLoad(){const L=LINES[ldL],v=loads(ldL);if(ldSel==null)ldSel=v.indexOf(Math.max(...v));
 $('#lch').innerHTML=Object.entries(LINES).map(([k,x])=>`<button data-ll="${k}" class="${+k===ldL?'on':''}"><i style="background:${x.c}"></i>МЦД-${k}</button>`).join('');
 $('#bars').innerHTML=L.s.map((x,i)=>`<div class="bar ${i===ldSel?'on':''}" data-b="${i}" role="button" aria-label="${esc(x)}, ${v[i]}%"><div class="col"><i style="${lcv(v[i])};--h:0%"></i></div><small>${esc(x)}</small></div>`).join('');
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#bars .col i').forEach((e,i)=>e.style.setProperty('--h',v[i]+'%'))));det();setTimeout(()=>{const o=$('#bars .bar.on');if(o)$('#bars').scrollTo({left:Math.max(0,o.offsetLeft-$('#bars').clientWidth/2+20),behavior:'smooth'})},60)}
function det(){const v=loads(ldL),i=ldSel,c=lc(v[i]);$('#det').innerHTML=`<div><b>${esc(LINES[ldL].s[i])}</b><span>МЦД-${ldL} · ${lw(v[i])}</span></div><em style="color:${c}">${v[i]}%</em>`;
 $$('#bars .bar').forEach(b=>b.classList.toggle('on',+b.dataset.b===i))}
$('#lch').onclick=e=>{const b=e.target.closest('[data-ll]');if(!b)return;ldL=+b.dataset.ll;ldSel=null;SFX.tap();drawLoad()};
$('#bars').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;ldSel=+b.dataset.b;SFX.tap();det()};
$('#bPrev').onclick=()=>$('#bars').scrollBy({left:-200,behavior:'smooth'});$('#bNext').onclick=()=>$('#bars').scrollBy({left:200,behavior:'smooth'});
addEventListener('keydown',e=>{if(scr!=='load')return;if(e.key==='ArrowRight')$('#bNext').click();if(e.key==='ArrowLeft')$('#bPrev').click()});

/* вкладки */
function drawWallet(){const n=rides.length,L=cb(n),r=rank(n),nx=BD[r];$('#wPct').textContent=L+'%';$('#wArc').style.strokeDashoffset=327-327*L/10;
 $('#wNx').textContent=nx?`До «${nx[1]}» — ${nx[4]}%`:'Максимум';$('#wNn').textContent=nx?`${n} / ${nx[0]}`:'10%';segs($('#wSeg'),5,nextProg(n));
 $('#wLv').innerHTML=BD.map((b,i)=>`<i class="${i<r?'d':''} ${i===r-1?'c':''}"><b>${b[4]}%</b>${b[1].split(' ')[0]}</i>`).join('');
 $('#wHist').innerHTML=rides.length?rides.slice(0,30).map(r=>{const Ln=LINES[r.l];return`<li><i style="background:${Ln.c}"></i><div><b>${esc(Ln.s[r.f])} → ${esc(Ln.s[r.to])}</b><span>МЦД-${r.l} · ${new Date(r.t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</span></div><em>${r.pct}%</em></li>`}).join(''):'<li class="empty">Пока нет оценённых поездок</li>'}
$('#demoReset').onclick=()=>{rides=[];store.set('rides',rides);drawWallet();dress();setSigns();SFX.tap()};
function drawBadges(){const n=rides.length;$('#bList').innerHTML=BD.map((b,i)=>{const got=n>=b[0],prev=i?BD[i-1][0]:0,cur2=!got&&n>=prev;
 return`<div class="${got?'g':cur2?'c':'o'}"><div class="hx">${b[2]}</div><div style="flex:1"><b>${b[1]}</b><span>${got?'Получен':b[3]} · кэшбэк ${b[4]}%</span>${cur2?`<div class="seg t">${Array.from({length:5},(_,k)=>`<i class="${k<Math.round((n-prev)/(b[0]-prev)*5)?'d':''}"></i>`).join('')}</div>`:''}</div></div>`}).join('')}
$('#s-home').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;ac();
 if(b.dataset.p==='pet'){react={k:'good',t:0};SFX.good();buzz(15);hearts()}else{speed=2.6;speedT=3.5;SFX.wake();buzz([10,30,10])}});
function hearts(){fx([['heart','o'],['heart','t']],8)}

/* жизнь: курсор, наклон, сон */
let idle=performance.now();
function wake(){idle=performance.now();if(sleeping){sleeping=false;$('#zz').classList.remove('on');SFX.wake();hamReact('good')}}
app.addEventListener('pointermove',e=>{const r=app.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;idle=performance.now()});
app.addEventListener('pointerdown',()=>{if(!sleeping)idle=performance.now()});
$('#zz').onclick=()=>{ac();wake()};addEventListener('keydown',wake);
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;px=Math.max(-1,Math.min(1,e.gamma/30));py=Math.max(-1,Math.min(1,(e.beta-45)/30))});
setInterval(()=>{if(!sleeping&&ok3d&&['home','q','badges','wallet'].includes(scr)&&!$('#medal').classList.contains('on')&&!$('#pick').classList.contains('on')&&performance.now()-idle>25000){sleeping=true;$('#zz').classList.add('on')}},1000);

/* кнопки панелей — в липкий низ */
$$('.sheet').forEach(sh=>{const b=[...sh.children].filter(c=>c.classList.contains('btn'));if(!b.length)return;const f=document.createElement('div');f.className='foot';b.forEach(x=>f.appendChild(x));sh.appendChild(f)});

/* запуск */
show('home');
loadModel(p=>{$('#lbar').style.width=Math.round(p*100)+'%';$('#lpc').textContent=Math.round(p*100)+'%'})
 .then(m=>{init3d(m);requestAnimationFrame(loop)}).catch(err=>console.error(err)).finally(()=>$('#load').classList.add('off'));
}
