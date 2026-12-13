let islandReady=false;
const $=id=>document.getElementById(id),C=$('world'),g=C.getContext('2d'),m=$('mini').getContext('2d'),N=2908,unit=N/500,
make=n=>{let c=document.createElement('canvas');c.width=c.height=n;return c},base=make(N),b=base.getContext('2d'),atlas=make(500),m0=atlas.getContext('2d');
let seed=71,R=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296,
{abs,sin,cos,hypot,min,max,floor}=Math,rect=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(floor(x),floor(y),w,h)},
oval=(c,x,y,w,h,k)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()},
river=x=>735+95*sin(x/162)+37*sin(x/68),
road=y=>1050+100*sin((y-1950)/165)+45*sin((y-1950)/78),
lake=(x,y)=>hypot((x-1490)/318,(y-1810)/365)+.045*sin(y/42)+.035*sin(x/37),
bog=(x,y)=>min(hypot((x-2750)/116,(y-1650)/243),hypot((x-1130)/330,(y-1260)/212),hypot((x-1933)/245,(y-900)/295))+.08*sin(x/27)*sin(y/33),
woods=(x,y)=>sin(x/132)+cos(y/147)+.67*sin(x/79+y/83)+.39*cos(y/37-x/68),
path=(x,y)=>abs(y-781)<140&&abs(x-450)<40?abs(x-450):town(x,y)?min(street(x,y),y>1730?abs(x-1015+max(0,y-1800)*1.6):999):min(abs(x-road(y))*.81,abs(hypot((x-1300)*1.13,y-1310)-1050+35*sin(y/87)),abs(y-2010-65*sin(x/161))+(x>1090?(x-1090):0)),
terrain=(x,y)=>{
if(islandReady&&bridge.down===null&&abs(x-450)<=32&&abs(y-781)<=64)return 5;
if(islandReady&&abs(x-1490)<150&&abs(y-1810)<130){let edge=islandEdge(x,y);if(edge<1.09)return edge<.97?0:4}
let d=abs(y-river(x)),l=lake(x,y),q=bog(x,y),p=path(x,y);
if(d<59&&abs(x-963)<30)return 5;
if(d<34+32*max(0,1-abs(x-2740)/140)||l<1)return 3;
if(q<.84)return 2;
if(q<1.09||d<46||l<1.05)return 4;
return p<25?1:0};
const trees=[],blocks=[],names=['Поле','Грунтовка','Топь','На плаву','Сырой берег','Мост'];
const treetops=make(N),branches=treetops.getContext("2d");
function scenery(){
for(let extra of [false,true]){
let size=extra?N:2600;
for(let y=0;y<size;y+=4)for(let x=0;x<size;x+=4){
if(extra&&x<2600&&y<2600)continue;
let t=terrain(x,y),f=woods(x,y),p=path(x,y),v=sin(x/21+y/37)+cos(y/18)+sin(x/52-y/53)+R()*.8;
let col=[f>.7?'#718645':v>1?'#afaf56':v<-.6?'#919c48':'#a2a84d',p>20?'#af8e54':abs(p-10)<4?'#aa7944':p<5?'#c19858':'#d7ad69',v>.65?'#656633':v<-.6?'#434936':'#575533',lake(x,y)<.84?'#35777a':'#478d88','#888040','#825936'][t];
rect(b,x,y,4,4,col);if(R()<.37)rect(b,x,y,4,4,R()<.5?'#3529150e':'#ffeba414')
}
for(let i=0;i<(extra?275000:220000);i++){
let x=R()*size,y=R()*size;if(extra&&x<2600&&y<2600)continue;let t=terrain(x,y),k=R();
if(t===3){if(k<.27)rect(b,x,y,2+floor(R()*13),1,k<.04?'#b5dfc2':'#70ada4')}
else if(t===2&&k<.32)oval(b,x,y,3+R()*14,1+R()*5,k<.1?'#556c57':'#363e33');
else if(t===1)rect(b,x,y,2,2,k<.4?'#91683b66':'#ffdb9266');
else{let h=t===4?8:3;rect(b,x,y,1,h,k<.45?'#46572588':'#d7c968aa');if(k<.13){rect(b,x+2,y-2,1,h+1,'#66762b');rect(b,x+2,y-3,2,2,t===4?'#704323':'#ffeb99')}}
}
if(!extra)for(let y=river(963)-65;y<river(963)+66;y+=6)rect(b,933,y,60,5,R()<.5?'#b88753':'#cd9c62');
for(let x of [933,989])rect(b,x,river(963)-66,4,134,'#62462e');
for(let i=0;i<(extra?15625:12500);i++){
let x=R()*size,y=R()*size;if(extra&&x<2600&&y<2600)continue;
if(abs(x-450)<65&&abs(y-781)<180||town(x,y)||items.some(o=>hypot(x-o.X,y-o.Y)<48)||terrain(x,y)||path(x,y)<44||abs(x-963)<47&&abs(y-river(x))<90||x>810&&x<1190&&y>1780&&y<2110)continue;
if(woods(x,y)<.7&&R()>.057)continue;
if(R()<.46){young.push({X:x,Y:y});continue}
let tree=[x,y,R()<.33,1+R()*.35];
if(approaches.some(([X,Y,dx,dy])=>{
 let f=max(0,min(1,((x-X)*dx+(y-Y)*dy)/(dx*dx+dy*dy||1)));
 return hypot(x-X-f*dx,y-Y-f*dy)<61
}))continue;
trees.push(tree);blocks.push([x,y,19])
}
}
for(let spot of [...secrets,...stations.map(s=>({...s,w:83,h:83})),{x:N/2,y:150,w:N,h:56}]){
 let keep=([u,w])=>abs(u-spot.x)>spot.w||abs(w-spot.y)>spot.h;
 for(let i=trees.length-1;i>=0;i--)if(!keep(trees[i])){trees.splice(i,1);blocks.splice(i,1)}
 for(let i=young.length-1;i>=0;i--)if(!keep([young[i].X,young[i].Y]))young.splice(i,1)
}
const den=secrets[6];
for(let i=0;i<18;i++){
 let angle=i*Math.PI/9,u=den.x+83*cos(angle),w=den.y+83*sin(angle);
 trees.push([u,w,false,w>den.y+45?1:1.28]);blocks.push([u,w,20])
}
paintSecrets();
for(let [x,y] of trees)oval(b,x+10,y+3,23,10,'#212f2077');
trees.sort((a,b)=>a[1]-b[1]);
// Keep the exact same silhouette for the terrain and the vehicle mask.
for(const tree of trees){
 tree.push(seed);
 matureTree(branches,tree,R)
}
let x=886,y=1912;
blocks.push([x,y,52]);rect(b,x-39,y-16,106,65,'#302b1e66');
for(let i=0;i<6;i++)rect(b,x-47,y+i*5,94,4,'#7c4629');
for(let a of [-32,19]){rect(b,x+a,y+8,15,16,'#ffeaba');rect(b,x+a+2,y+10,11,12,'#386061')}
rect(b,x-8,y+7,16,23,'#442e21');
for(let i=-6;i<6;i++)rect(b,x-53,y-20+i*5,106,5,i<0?'#813c27':i%2?'#c5542e':'#da6837');
rect(b,x-54,y-21,108,3,'#ffb168');rect(b,x+24,y-49,10,19,'#50372b');rect(b,x+22,y-51,14,5,'#dcac74');
young.push({X:1089,Y:1862},{X:1104,Y:1840},{X:982,Y:1884});village();drawStations();drawIsland();m0.drawImage(base,0,0,500,500);m0.drawImage(treetops,0,0,500,500)
}
place();
const approaches=items.map(({X,Y})=>{
 if(X>2700&&Y>2700)return [X,Y,1930-X,2420-Y];let dx=0,dy=0,best=Infinity;
 for(let d=0;d<680&&best===Infinity;d+=10)for(let i=0;i<64;i++){
 let u=d*cos(i*Math.PI/32),w=d*sin(i*Math.PI/32);
 if(terrain(X+u,Y+w)===1&&X+u>30&&Y+w>30&&X+u<N-30&&Y+w<N-30){dx=u;dy=w;best=d;break}
 }
 return [X,Y,dx,dy]
});
scenery()
let x,y,a,v,sink,low=false,large=false,keys={},tracks=[],dust=[],started=false,time=0,ac,osc,gain,drift=0,blocked=false;
const bridge={down:null,entry:0,dir:1};
function crossBridge(){
 if(bridge.down!==null)return;
 let offset=y-781;
 if(abs(x-450)>32){bridge.entry=0;return}
 if(!bridge.entry&&abs(offset)<=64&&abs(offset)>44)bridge.entry=Math.sign(offset);
 if(!bridge.entry||abs(offset)<64)return;
 if(Math.sign(offset)!==bridge.entry){
 bridge.down=time;bridge.dir=Math.sign(offset);
 toast='Мост рухнул! Обратно — вплавь';until=time+3;
 if(ac&&gain)for(let k=0;k<8;k++)tone(200+k*21,.23,.12,k*.095,'triangle',47)
 }
 bridge.entry=0
}
function drawBridge(c){
 c.save();c.translate(450,781);
 let age=bridge.down===null?-1:time-bridge.down;
 for(let side of [-1,1]){
 for(let k of [-28,24])rect(c,k,side*61-4,5,8,'#51311d')
 }
 if(age<0){
 for(let k of [-28,24])rect(c,k,-65,5,130,'#492d20')
 }
 for(let k=0;k<16;k++){
 let t=age<0?0:max(0,age-(15-k)*.047);
 if(t>1.3)continue;
 c.save();c.translate(0,(k*8-60)*bridge.dir);
 if(t>0){
 c.globalAlpha=max(0,1-t/1.3);
 oval(c,0,0,12+t*35,2+t*9,'#c2fff5ad');
 c.translate(t*(12+sin(k*23)*22),cos(k*9)*t*10);c.rotate(sin(k*3.4)*t*.88)
 }
 rect(c,-32,-4,64,7,['#b3814a','#976338','#c79559'][k%3]);
 rect(c,-30,-4,60,1,'#e6ba7b');
 for(let side of [-26,25])rect(c,side,-2,2,2,'#48382e');
 if(k%3===0)rect(c,-32,-1,12+k,1,'#523825')
 c.restore()
 }
 c.restore()
}
let wildlife;
function reset(){wildlife={total:0,hares:0,run:null,next:5,goal:1,deadline:11,nextBear:Math.random()<.5};bridge.down=null;bridge.entry=0;bridge.dir=1;clearFog();departed=null;stopStory();restart();x=1050;y=1950;a=-2.40;v=sink=drift=0;tracks=[];dust=[]}
function resize(){let z=max(1.15,min(2.35,innerWidth/485,innerHeight/340));C.width=Math.round(innerWidth/z);C.height=Math.round(innerHeight/z);g.imageSmoothingEnabled=false}
resize();onresize=resize;
function shift(){low=!low;$('gear').classList.toggle('on',low);$('gear').setAttribute('aria-pressed',String(low))}
$('gear').onclick=shift;
$('map').onclick=()=>{large=!large;$('map').classList.toggle('big',large);release()};
$('help').onclick=()=>{release();$('guide').showModal()};
$('resume').onclick=()=>$('guide').close();
$('home').onclick=()=>{reset();$('guide').close()};
$('sound').onclick=toggleAudio;
$('test').onclick=()=>{$('guide').close();testAudio()};
function release(){keys={};document.querySelectorAll('[data-k]').forEach(e=>e.classList.remove('on'))}
onblur=release;document.onvisibilitychange=()=>{release();if(gain)gain.gain.value=0};
for(let el of document.querySelectorAll('[data-k]')){
el.onpointerdown=e=>{e.preventDefault();enableAudio();el.setPointerCapture(e.pointerId);keys[el.dataset.k]=true;el.classList.add('on')};
el.onlostpointercapture=el.onpointerup=el.onpointercancel=()=>{keys[el.dataset.k]=false;el.classList.remove('on')}}
oncontextmenu=e=>e.preventDefault();
onkeydown=onkeyup=e=>{
if(finished||$('guide').open||$('intro').open)return;
let key=({ArrowUp:'w',ArrowLeft:'a',ArrowRight:'d',ArrowDown:'s',KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',Space:'l',KeyM:'m'})[e.code];
if(!key)return;e.preventDefault();let down=e.type==='keydown';
if(down&&!e.repeat){enableAudio();if(key==='l')shift();if(key==='m')$('map').click()}
keys[key]=down};
function move(dt){
let t=terrain(x,y),dir=(keys.w?1:0)-(keys.s?1:0),turn=(keys.d?1:0)-(keys.a?1:0);
if(dir||turn)started=true;
sink=min(1,max(0,sink+dt*(t===2?(low?-.52:dir<0?-.3:dir?.34: sink>.85?0:-.08):-.9)));
let cap=[113,155,53,low?42:28,66,110][t],target=dir*min(low?43:180,cap)*(dir<0?.65:1)*(1-sink)**2;
v+=(target-v)*(1-Math.exp(-dt*(t===2?4:dir*v<0?6:dir?2.3:3.2)));
a+=turn*dt*(1.95-abs(v)/180)*(1-sink*.7)*(t===3?.56:1);
drift+=((t===3?6:0)-drift)*dt*3;
let dx=(cos(a)*v+drift)*dt,dy=sin(a)*v*dt,nx=min(N-25,max(25,x+dx)),ny=min(N-25,max(25,y+dy));
blocked=nx===x&&abs(dx)>.01||ny===y&&abs(dy)>.01;
for(let [u,w,r] of blocks){
if(abs(nx-u)>r+12||abs(ny-w)>r+12)continue;
let d=hypot(nx-u,ny-w);
if(d<r&&d<hypot(x-u,y-w)){blocked=true;nx=x;ny=y;break}}
if(trainX()===860&&abs(nx-860)<94&&abs(ny-150)<32){blocked=true;nx=x;ny=y}
if(blocked)v*=.5;
x=nx;y=ny;crossBridge();
if(abs(v)>3&&(!tracks.length||hypot(x-tracks.at(-1)[0],y-tracks.at(-1)[1])>3)){
tracks.push([x,y,a,t,time]);if(tracks.length>700)tracks.shift()}
if((dir||abs(v)>8)&&Math.random()<.6){
let l=Math.random()*25-12,h=dir<0?18:-18;
dust.push([x+cos(a)*h-sin(a)*l,y+sin(a)*h+cos(a)*l,time,t,Math.random()*12-6])}
$('speed').textContent=String(Math.round(abs(v)*.32)).padStart(2,'0');$('land').textContent=town(x,y)?'Кологрив':names[t];$('bogMeter').hidden=sink<.005;$('fill').style.width=$('slip').textContent=Math.round(100*sink)+'%';
if(started)$('note').textContent=sink>.82?'Застряли! Включите пониженную и сдайте назад':sink>.36?'Буксуем · Сбавьте газ или включите пониженную':blocked?'Препятствие · Сдайте назад':'';
checkSecrets();mission(dt,dir,turn,t);if(!finished)wildlifeStep();if(osc)osc.frequency.value=38+abs(v)*.45+(dir?23:0)+sin(time*41)*2
}
const canopy=make(256),mask=canopy.getContext('2d');
const moving=make(256),layer=moving.getContext('2d');
function vehicle(g){
g.save();g.rotate(a+Math.PI/2);
let r=(x,y,w,h,k)=>rect(g,x,y,w,h,k);
oval(g,3,4,18,29,'#14231c88');
for(let i of [-16,10]){
r(i,-24,6,50,'#171e1d');for(let j=0;j<12;j++)r(i,-24+j*4+floor(time*abs(v)*.5)%4,6,2,'#494c40')}
r(-13,-26,26,52,'#372d1c');r(-12,-25,24,49,'#505433');r(-12,-25,24,17,'#737747');r(-11,-25,22,2,'#b7b487');
for(let i of [-11,7]){r(i,-26,4,3,'#fff6b8');r(i,23,4,2,'#f44021')}
r(-11,-21,22,6,'#23383d');r(-10,-20,8,2,'#9cc5bc');r(1,-20,8,2,'#9cc5bc');r(-1,-21,2,6,'#82865c');
r(-11,-14,22,9,'#969969');for(let k of [-9,1]){r(k,-13,8,6,"#505638");r(k+1,-12,6,4,"#a3a578")}r(-12,-5,24,7,'#433f31');
for(let i=-9;i<11;i+=3)r(i,-4,1,5,'#93896a');
r(-11,2,22,21,'#495237');r(-10,2,18,19,'#81865c');
for(let j=3;j<=21;j+=6){r(-10,j,20,2,'#515739');r(-10,j,18,1,'#b3ad78')}
r(-12,1,2,22,'#62663e');r(10,1,2,22,'#62663e');g.restore()
}
// Each saved bit represents a 2 × 2 patch of the 500 px map.
const veil=make(500),cover=veil.getContext('2d'),visited=new Uint8Array(7813);

let lastCol=-1,lastRow=-1;
function known(col,row){
 if(col<0||col>=250||row<0||row>=250)return false;
 const n=row*250+col;
 return !!(visited[n>>3]&(1<<(n&7)))
}
function charted(u,z){return known(floor(u/2),floor(z/2))}
function clearFog(){
 visited.fill(0);lastCol=lastRow=-1;
 rect(cover,0,0,500,500,'#747c80')
}
function survey(){
 const col=floor(x/unit/2),row=floor(y/unit/2);
 if(col===lastCol&&row===lastRow)return;
 lastCol=col;lastRow=row;
 for(let j=max(0,row-16);j<=min(249,row+16);j++){
 let reach=floor(Math.sqrt(256-(row-j)**2)),left=max(0,col-reach),right=min(249,col+reach);
 cover.clearRect(left*2,j*2,2*(right-left+1),2);
 for(let i=left;i<=right;i++){
 if(known(i,j))continue;
 const n=j*250+i;visited[n>>3]|=1<<(n&7);
 }}
}
reset();
function drawVehicleLayer(){
 // Align the temporary layer with whole map pixels to avoid edge shimmer.
 const left=floor(x)-128,top=floor(y)-128;
 layer.clearRect(0,0,256,256);
 layer.save();layer.translate(-left,-top);
 layer.save();layer.translate(x,y);vehicle(layer);layer.restore();
 let reachX=34,reachY=34;
 dust=dust.filter(p=>time-p[2]<.64);
 for(let [u,z,s,t,l] of dust){
  reachX=max(reachX,abs(u-x)+14);reachY=max(reachY,z-y+8);
  let f=(time-s)*1.5;layer.globalAlpha=(1-f)*.73;
  oval(layer,u+l*f,z-f*9,2+4*f,2+3*f,t===3?'#d3f0e2':t===2?'#362616':'#ddca88')
 }
 layer.restore();
 mask.clearRect(0,0,256,256);
 mask.save();mask.translate(-left,-top);
 // Trees are sorted by trunk base. Only those nearer the camera can occlude us.
 let lo=0,hi=trees.length;
 while(lo<hi){const mid=(lo+hi)>>1;if(trees[mid][1]<=y)lo=mid+1;else hi=mid}
 for(let i=lo;i<trees.length&&trees[i][1]<y+reachY+80;i++){
  const tree=trees[i];
  if(abs(tree[0]-x)>reachX+30)continue;
  let state=tree[4];
  matureTree(mask,tree,()=> (state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 }
 for(const s of young){
  if(s.fall==null&&s.Y>y&&s.Y<y+reachY+30&&abs(s.X-x)<reachX+12){
   mask.save();mask.translate(s.X,s.Y);sapling(mask);mask.restore()
  }
 }
 mask.restore();
 layer.save();layer.globalCompositeOperation='destination-out';
 layer.drawImage(canopy,0,0);
 layer.restore();
 g.drawImage(moving,left,top)
}
function draw(){
let w=C.width,h=C.height;
g.fillStyle='#374d31';g.fillRect(0,0,w,h);g.save();g.translate(Math.round(w/2-x),Math.round(h/2-y));g.drawImage(base,0,0);drawBridge(g);
for(let [u,z,f,t,s] of tracks){
if(abs(x-u)>w/2+40||abs(y-z)>h/2+40)continue;
let age=time-s;if(t===3&&age>2)continue;
g.save();g.translate(u,z);g.rotate(f);
for(let i of [-1,1])rect(g,0,i*(t===3?11+age*8:12)-3,4,6,t===3?'#a4e4d176':'#36281567');g.restore()}
drawWildlife();g.drawImage(treetops,0,0);drawTrain();details();forest(w,h);pickups();drawVehicleLayer();g.restore();
survey();m.drawImage(atlas,0,0);if(bridge.down===null){m.save();m.scale(1/unit,1/unit);drawBridge(m);m.restore()}if(trainX()<N)rect(m,trainX()/unit-9,150/unit-3,18,6,"#291f1b");m.drawImage(veil,0,0);if(large){
m.font='bold 14px Arial';m.textAlign='center';m.lineWidth=4;m.strokeStyle='#233728';m.fillStyle='#fff5cd';
for(let [s,u,z] of [['Кологрив',140,267],['Изба',169,357],['Озеро',290,342],['Топь',225,245],['Мост',193,121],['Речка',102,148],['Болото',381,170],['Мхи',520,270],['С',250,21]]){if(s!=="С"){u*=2600/N;z*=2600/N;if(!charted(u,z))continue}m.strokeText(s,u,z);m.fillText(s,u,z)}}
markers();stationMarkers();if(count===30)finishFlag();m.save();m.translate(x/unit,y/unit);m.rotate(a);let k=large?1:1.35;m.scale(k,k);m.beginPath();m.moveTo(15,0);m.lineTo(-10,-10);m.lineTo(-6,0);m.lineTo(-10,10);m.closePath();m.lineWidth=3;m.strokeStyle='#212318';m.stroke();m.fillStyle='#ffbc35';m.fill();m.restore()
}
let clockStep=0,last=performance.now();document.addEventListener("visibilitychange",()=>last=performance.now());
$('intro').showModal();
$('intro').oncancel=e=>e.preventDefault();
$('go').onclick=()=>{
 $('intro').close();last=performance.now();paused=false;enableAudio();release()
};
function frame(now){if($('intro').open){last=now;requestAnimationFrame(frame);return}clockStep=max(0,(now-last)/1000);let dt=min(.05,clockStep);last=now;let active=!$('intro').open&&!finished&&!large&&!$('guide').open&&!document.hidden;
mix(active);
if(active){let n=min(12,max(1,Math.ceil(clockStep/.04)));clockStep/=n;for(let i=0;i<n&&!finished;i++){dt=min(.05,clockStep);time+=dt;move(dt)}}draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame)

function nextRun(shuffle){
 $('finish').close();
 if(shuffle)newLayout();
 reset();last=performance.now()
}
$('again').onclick=()=>nextRun(false);
$('shuffle').onclick=()=>nextRun(true);
$('finish').oncancel=e=>e.preventDefault();

function matureTree(b,[x,y,birch,s],R){
b.save();b.translate(floor(x),floor(y));b.scale(s,s);
rect(b,-2,-18,5,21,birch?'#eee0ad':'#51391f');
if(birch){
for(let j=0;j<20;j++){let h=R()*26;oval(b,(R()-.5)*23,-16-h,9,10,h<7?'#526326':h<16?'#849631':j%3?'#b3b940':'#e3ce53')}
}else{
for(let j=0;j<3;j++)for(let h=0;h<26;h+=3){
let w=floor((26-h)*(.79-j*.09)),yy=-7-j*13-h;
rect(b,-w,yy,2*w,4,h<5?'#173e31':'#245337');rect(b,-w,yy,w+floor(R()*6),3,h<5?'#2f623e':j===2?'#689345':'#487a3f')
}}
b.restore()}

// Short wildlife crossings on dry stretches. The animal moves in world space.
function wildlifeStep(){
 const w=wildlife;
 if(w.run){
  if(time-w.run.start>w.run.duration*(w.run.pair?1.14:1))w.run=null;
  return
 }
 if(!started||blocked||abs(v)<12||w.total>=10||time<w.next||count===30)return;
 w.next=time+.55;
 if(count<w.goal&&time<w.deadline)return;
 const rnd=Math.random,forward=v<0?-1:1;
 const ahead=min(105,abs(v)*.75+22)*forward;
 const half=min(132,C.width*.35),height=min(77,C.height*.21);
 for(let trial=0;trial<14;trial++){
  const side=rnd()<.5?1:-1;
  const u=x+max(-half*.72,min(half*.72,cos(a)*ahead+(rnd()-.5)*100));
  const z=y+max(-height,min(height,sin(a)*ahead+(rnd()-.5)*132));
  const slope=(rnd()-.5)*.54;
  if(hypot(u-x,z-y)<42)continue;
  let dry=true;
  for(let i=-6;i<=6;i++){
   const X=u+i*half/6,Y=z+i*slope*half/6;
   if(X<12||Y<20||X>N-12||Y>N-12||town(X,Y)||terrain(X,Y)>1||abs(Y-150)<25||
      secrets.some(s=>abs(X-s.x)<s.w&&abs(Y-s.y)<s.h)||
      stations.some(s=>hypot(X-s.x,Y-s.y)<60)||hypot(X-886,Y-1912)<65){dry=false;break}
  }
  if(!dry)continue;
  const nearby=trees.filter(t=>abs(t[0]-u)<half+25&&abs(t[1]-z)<85);
  const wood=nearby.length>=4&&woods(u,z)>.12;
  if(!wood&&(terrain(u,z)!==0||woods(u,z)>.65))continue;
  // Keep the middle of the crossing visible between the crowns.
  if(nearby.some(([X,Y])=>abs(X-u)<28&&Y>z-10&&Y<z+53))continue;
  if(!wood&&w.hares>=4&&time<w.deadline+6)continue;
  if(wood&&w.total-w.hares>=6&&time<w.deadline+6)continue;
  const kind=wood?(w.nextBear?'bear':'wolf'):'hare';
  if(wood)w.nextBear=!w.nextBear;else w.hares++;
  const duration=2*half/(kind==='bear'?98:kind==='wolf'?126:145);
  w.run={kind,u,z,half,side,slope,start:time,duration,pair:!wood&&rnd()<.5};
  w.total++;w.goal=w.total*3+floor(rnd()*2);
  w.next=time+duration+6+rnd()*3;w.deadline=time+24+rnd()*10;
  return
 }
}
function drawWildlife(){
 const run=wildlife.run;if(!run)return;
 const {kind,u,z,half,side,slope,start,duration,pair}=run;
 for(let i=0;i<=(pair?1:0);i++){
  const p=(time-start)/duration-i*.14;
  if(p<0||p>=1)continue;
  const dx=(2*p-1)*half*side;
  g.save();g.translate(Math.round(u+dx),Math.round(z+slope*dx+12*i));
  g.scale(side,1);g.globalAlpha=min(1,p*8,(1-p)*8);
  animal(kind,time-start+i*.19);g.restore()
 }
}
function animal(kind,t){
 const bear=kind==='bear',hare=kind==='hare';
 const phase=t*(bear?15:hare?21:18),stride=sin(phase),lift=max(0,cos(phase));
 const dark=bear?'#341f19':hare?'#60422b':'#27303a';
 const fur=bear?'#744021':hare?'#b18b5f':'#727d82';
 const light=bear?'#a56231':hare?'#e7cc98':'#b4bdb6';
 const r=(x,y,w,h,c)=>rect(g,x,y,w,h,c),o=(x,y,w,h,c)=>oval(g,x,y,w,h,c);
 const poly=(c,...xy)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.closePath();g.fill()};
 o(0,1,hare?10:17,3,'#22231265');
 g.save();g.translate(0,-Math.round(lift*(hare?8:3)));
 if(hare){
  o(-8,-6,3,3,'#fff5df');o(0,-7,8,5,dark);o(0,-8,7,5,fur);
  o(-4,-7,4,4,light);r(-6-5*stride,-4,7,3,fur);r(3+3*stride,-4,5,2,'#fff1c8');
  for(let j of [0,4]){const e=j-3-lift*4;poly(dark,5+j,-12,e,-22,e+3,-22,8+j,-12);r(e+2,-20,2,4,light)}
  o(7,-11,5,4,fur);r(7,-10,5,2,'#fff1c8');r(8,-13,2,2,'#151616');r(11,-11,2,2,dark)
 }else{
  if(bear)o(-15,-12,3,3,dark);
  else{const tip=-7+stride*3;poly(dark,-10,-14,-21,-12,-30,tip,-24,tip+3,-12,-7);poly(fur,-11,-14,-22,-12,-28,tip,-18,-9)}
  for(let j of [-1,1])for(let k of [-1,1]){
   const hip=k*10,foot=hip+stride*j*k*(bear?6:9),knee=(hip+foot)/2-k*3,base=-max(0,sin(phase+1)*j*k)*4;
   const c=j<0?dark:fur,d=bear?3:2;
   poly(c,hip-4,-12,hip+4,-12,knee+d,-6,foot+d,base,foot-d,base,knee-d,-5);r(foot-d,base-1,2*d+2,2,dark)
  }
  o(0,-13,16,bear?10:7,dark);o(-1,-14,15,bear?9:6,fur);
  o(8,-16,8,bear?9:6,fur);o(1,-18,11,bear?3:2,bear?light:dark);
  if(bear){o(12,-23,3,3,dark);o(18,-23,3,3,dark)}
  else{poly(dark,9,-18,9,-28,16,-22,19,-27,20,-16);poly(light,9,-10,13,-17,19,-12,13,-6)}
  o(16,-17,7,6,fur);r(17,-16,9,4,light);r(24,-17,3,3,'#151716');r(18,-20,3,2,'#101416');r(18,-20,1,1,'#ffebae')
 }
 g.restore()
}
