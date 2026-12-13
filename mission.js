const town=(u,z)=>u>465&&u<1030&&z>1400&&z<1840;
function street(u,z){
 if(!town(u,z))return 999;
 return min(abs(z-1510),abs(z-1730),abs(u-728))
}
const young=[],items=[],species=['Белый гриб','Подосиновик','Лисичка','Сыроежка','Подберёзовик','Белый груздь'];
function place(){
let points=[[961,1850],[539,1558],[1436,1834],[700,2500],[1600,2560],[2360,2320],[2500,1550],[1544,1834],[2330,480],[400,1150],[230,920],[185,470],[585,185],[865,530],[1230,230],[1560,507],[1910,205],[1490,1760],[2470,1000],[1300,924],[130,105],[2775,116],[2760,2760],[137,2750],[1130,1260]];
let barrels=[[660,2130],[1230,2320],[2050,1880],[2080,1260],[1630,960],[645,960],[300,320],[1080,430],[1770,340],[2270,640],[365,1370],[2350,2230]];
for(let [i,[u,z]] of [...points,...barrels].entries()){
 let oil=i>=points.length,best=Infinity,p;
 if(!oil&&([2,7,17,24].includes(i))){
 items.push({X:u,Y:z,oil:false,id:i===24?5:2,island:i!==24,got:false});continue
 }
 for(let j=0;j<1800;j++){
 let X=u+(j?R()-.5:0)*640,Y=z+(j?R()-.5:0)*640;
 if(X<65||X>N-65||Y<65||Y>N-65||terrain(X,Y)>0||town(X,Y)&&i!==1||items.some(o=>hypot(o.X-X,o.Y-Y)<145))continue;
 let score=hypot(X-u,Y-z)+(oil?max(0,1.3-woods(X,Y))*350:0);
 if(score<best){best=score;p={X,Y,oil,id:i%5,got:false}}
 }
 if(!p)throw Error('placement '+i);items.push(p)
}
for(let [X,Y,id] of [[420,2080,1],[1300,2380,0],[2700,2300,3],[2180,1300,4],[570,560,0]])items.push({X,Y,id,oil:false,got:false})
}
const stela={x:926,y:1836,radius:65};
function entrance(){
 // South-east corner lot, facing the approach road.
 blocks.push([stela.x,stela.y,37]);
 b.save();b.translate(889,1740);b.scale(.195,.195);
 const black='#12151d',white='#fffcf1';
 function shape(fill,...points){
  b.fillStyle=fill;b.beginPath();
  for(let i=0;i<points.length;i+=2)b.lineTo(points[i],points[i+1]);
  b.closePath();b.fill()
 }
 shape('#20241177',0,630,330,630,413,668,82,668);
 shape('#bf7411',115,43,169,43,420,387,274,580,105,580);
 shape('#ffcb18',115,43,163,43,410,387,263,580,105,580);
 shape('#aaa999',0,581,30,566,287,566,298,582);
 shape('#090c10',0,581,298,581,324,630,0,630);
 shape(black,28,452,350,452,256,579,28,579);
 // Mane, ears and muzzle
 b.fillStyle=black;b.beginPath();b.moveTo(132,166);
 b.bezierCurveTo(95,65,191,-4,273,15);
 for(let [x,y] of [[309,0],[299,19],[311,14],[301,31]])b.lineTo(x,y);
 b.quadraticCurveTo(335,77,348,122);b.lineTo(335,162);b.lineTo(309,160);
 b.bezierCurveTo(317,107,253,151,241,81);
 b.bezierCurveTo(225,147,314,121,290,213);
 b.bezierCurveTo(263,189,215,186,188,162);
 b.lineTo(196,187);b.quadraticCurveTo(162,170,134,133);b.fill();
 b.fillStyle=white;b.beginPath();b.moveTo(254,165);
 b.bezierCurveTo(110,120,193,0,288,31);
 b.lineTo(305,56);b.lineTo(293,52);b.quadraticCurveTo(298,65,311,63);
 b.quadraticCurveTo(330,93,338,118);b.lineTo(331,118);b.lineTo(338,127);
 b.lineTo(334,138);b.lineTo(317,137);b.quadraticCurveTo(320,121,302,107);
 b.lineTo(319,110);b.bezierCurveTo(310,79,237,105,274,42);
 b.bezierCurveTo(199,36,156,111,254,165);b.fill();
 b.textAlign='center';b.save();b.translate(184,451);b.scale(1,4.4);
 b.font='900 55px Georgia,serif';b.fillStyle='#372812';b.fillText('КОЛОГРИВ',5,1,310);
 b.fillStyle=white;b.fillText('КОЛОГРИВ',0,0,310);b.restore();
 b.font='bold 23px Arial';b.fillText('ГОД ОСНОВАНИЯ ГОРОДА',168,490,246);
 b.font='bold 74px Georgia,serif';b.fillText('1778',153,555);
 b.restore()
}
function village(){
for(let [i,X] of [537,641,819,927].entries())for(let [j,Y] of [1448,1620,1794].entries()){
 if(i===3&&j===2){entrance();continue}
 let brick=j===1&&(i===1||i===2),w=brick?43:36;
 blocks.push([X,Y,w+9]);b.save();b.translate(X,Y);
 let r=(x,y,w,h,k)=>rect(b,x,y,w,h,k);
 r(-w+6,-21,2*w+8,61,'#31281666');
 r(-w,-4,w*2,36,brick?'#843c2e':'#55331e');
 for(let h=0;h<31;h+=4){
 if(brick){for(let q=-w;q<w-5;q+=9)r(q+h%8,h,8,3,(q+h)%3?'#bd5340':'#d06946')}
 else r(-w,h,2*w,3,['#965527','#9a6840','#6c8c75','#916339'][(i+j)%4])}
 for(let k of [-24,21]){
 r(k-6,7,14,18,'#fff0c2');r(k-4,9,10,14,'#335464');r(k,9,2,14,'#efd496');r(k-5,14,11,2,'#efd496');r(k-8,5,18,3,'#ffecbb')}
 r(-7,10,14,22,'#4e3424');r(-10,31,20,4,'#bb945f');
 let roof=brick?'#445762':['#983f25','#386356','#557383','#87523b'][(i+2*j)%4];
 r(-w-4,-35,2*w+8,38,roof);r(-w-4,-35,2*w+8,14,'#0003');
 for(let k=-w;k<w;k+=7)r(k,-34,1,37,'#fff3');
 r(-w-5,-21,2*w+10,2,'#dcc68f');r(-w-5,2,2*w+10,3,'#ffedc8');
 r(14,-40,8,16,'#693531');r(12,-41,12,4,'#ebd4af');
 if(brick){r(-39,-5,78,10,'#f9d99a');b.font='bold 8px Arial';b.textAlign='center';b.fillStyle='#622a1a';b.fillText(i===1?'ПОЧТА':'ЛАВКА',0,3)}
 b.restore()
}

}
let fuel,count,elapsed,finished,toast,until,best=0,saved=true;
try{best=Number(localStorage.getItem('gaz71.mushrooms.30.stela.v1'))||0}catch{saved=false}
function fmt(t){return String(floor(t/60)).padStart(2,'0')+':'+String(floor(t%60)).padStart(2,'0')+'.'+floor(t*10)%10}
let hinted=0,hintEnd=0,hintTerrain=0;
function terrainAdvice(t){
 if(t!==2&&t!==3){hintEnd=0;return}
 if(!(hinted&(1<<t))){
 hinted|=1<<t;hintTerrain=t;hintEnd=time+4;
 }
 if(hintTerrain===t&&time<hintEnd&&sink<.82){
 $('note').textContent=t===2?(low?'Болото · Пониженная включена':'Болото! Включите пониженную, чтобы не увязнуть'):(low?'На воде · Пониженная ускоряет ход':'На воде включите пониженную, чтобы плыть быстрее')
 }
}
function restart(){
 $('returnSign').hidden=true;
 for(let s of stations)s.inside=false;
 hinted=hintEnd=hintTerrain=0;
 seenThisRun=0;journal();discoveryUntil=0;$('discovery').hidden=true;
 fuel=100;count=elapsed=until=time=0;finished=started=false;toast='';
 for(let o of items)o.got=false;
 for(let s of young)s.fall=null;
 if(low)shift();release();$('note').innerHTML='<b>ТИХАЯ ОХОТА</b><br>Соберите 30 грибов и вернитесь к стеле Кологрива';
 $('record').textContent=best?'Рекорд '+fmt(best):'Рекордов пока нет'
}
function end(win){
 finished=true;release();$('returnSign').hidden=true;
 let pb=win&&(!best||elapsed<best);
 if(pb){best=elapsed;try{localStorage.setItem('gaz71.mushrooms.30.stela.v1',String(best))}catch{saved=false}}
 $('title').textContent=win?(pb?'Новый рекорд!':'Финиш в Кологриве!'):'Бак пуст';
 $('finish').classList.toggle('won',win);
 const time=fmt(elapsed);
 $('finalTime').textContent=time;
 $('finalTime').style.fontSize='min('+(162/time.length)+'vw,var(--timeLimit))';
 $('summary').textContent='Грибы '+count+' / 30'+(win?'':' · Время '+time);
 $('result').textContent=(best?'Лучшее время '+fmt(best):'Ищите голубые метки бочек на карте.')+(saved?'':' · Рекорд хранится до закрытия страницы');
 $('finish').showModal()
}
function mission(dt,dir,turn,t){
 if(started){
 elapsed+=clockStep||dt;
 fuel=max(0,fuel-(dt/1.15)*(abs(v)*.023+(dir?(.36+sink):0)+(turn?.17:0)));
 for(let s of young){
 if(s.fall!=null||abs(x-s.X)>34||abs(y-s.Y)>34||abs(v)<1)continue;
 let d=(s.X-x)*cos(a)+(s.Y-y)*sin(a);
 if(abs(d)<26&&abs((s.Y-y)*cos(a)-(s.X-x)*sin(a))<16){
 s.fall=time;s.angle=a+(v<0?Math.PI:0);v*=.84
 }}
 for(let o of items)if(!o.got&&hypot(x-o.X,y-o.Y)<36){
 reward(o.oil);o.got=true;until=time+1.6;
 if(o.oil){fuel=100;toast='Заправка · Полный бак'}else{count++;toast=(species[o.id])+'  +1';
 if(count===30){$('returnSign').hidden=false;until=0}
 else if(count===29){toast='Остался один гриб! Ищите в районе золотых кругов на карте';until=time+4}}
 }
 fillAtStation();
 const home=count===30&&hypot(x-stela.x,y-stela.y)<=stela.radius;
 if(home||fuel<=0)end(home);
 terrainAdvice(t);if(until>time)$('note').textContent=toast;
 else if(fuel<=30&&!$('note').textContent)$('note').textContent='Мало топлива · Ищите голубую метку на карте';

 }
 $('score').textContent=count+' / 30';$('clock').textContent=fmt(elapsed);$('tank').textContent=Math.ceil(fuel)+'%';
 $('level').style.width=fuel+'%';$('level').style.background=fuel<=30?'#ff7850':'#6adecd'
}
function forest(w,h){
 for(let s of young){
 if(abs(x-s.X)>w/2+45||abs(y-s.Y)>h/2+45)continue;
 let f=s.fall==null?0:min(1,(time-s.fall)*2.1);
 g.save();g.translate(s.X,s.Y);
 oval(g,4,1,10,4,'#25281555');
 if(f){let angle=Math.atan2(sin(s.angle+Math.PI/2),cos(s.angle+Math.PI/2));g.rotate(angle*f*f);g.scale(1,1-.23*f);g.globalAlpha=1-.45*f}
 sapling(g);g.restore()
 }}
function sapling(g){
 rect(g,-2,-27,4,29,'#704320');
 for(let j=0;j<3;j++)for(let k=0;k<12;k+=2){
 let d=(12-k)*.85,y=-5-j*7-k;
 rect(g,-d,y,d*2,3,'#275638');rect(g,-d,y,d+1,2,j===2?'#a1c94c':'#6b9f3c')}
}
// Flood-fill once on the same collision map as the vehicle, with extra clearance.
// Water is traversable by the GAZ-71, but new mushrooms grow on dry ground.
let clearings;
function findClearings(){
 const side=300,grid=new Uint8Array(side*side),queue=[105*side+195],spots=[];
 for(const [u,z,r] of blocks){
  const d=r+26;
  for(let i=max(3,Math.ceil((u-d)/10));i<=min(287,(u+d)/10);i++)
   for(let j=max(3,Math.ceil((z-d)/10));j<=min(287,(z+d)/10);j++)
    if((i*10-u)**2+(j*10-z)**2<d*d)grid[i*side+j]=1
 }
 grid[queue[0]]=1;
 for(const n of queue){
  const X=floor(n/side)*10,Y=n%side*10;
  for(const k of [n-1,n+1,n-side,n+side]){
   if(grid[k]||k<3*side||k>=288*side||k%side<3||k%side>287)continue;
   grid[k]=1;queue.push(k)
  }
  if(X%20||Y%20||X<70||Y<70||X>N-70||Y>N-70||terrain(X,Y)!==0||town(X,Y))continue;
  if(abs(Y-150)<55||lake(X,Y)<1.07||hypot(X-1050,Y-1950)<120)continue;
  if(secrets.some(s=>abs(X-s.x)<s.w+20&&abs(Y-s.y)<s.h+20)||stations.some(s=>hypot(X-s.x,Y-s.y)<110))continue;
  if(items.some(o=>(o.oil||o.island||o.id===5)&&hypot(X-o.X,Y-o.Y)<145))continue;
  spots.push({X,Y,cell:floor(X*5/N)*5+floor(Y*5/N)})
 }
 return spots
}
function newLayout(){
 clearings??=findClearings();
 const change=items.filter(o=>!o.oil&&!o.island&&o.id!==5);
 const available=clearings.filter(p=>change.every(o=>hypot(p.X-o.X,p.Y-o.Y)>85));
 // Distribute across sectors first, then fill any remaining slots.
 const picks=[];
 function pick(cell){
  const choices=available.filter(p=>(cell==null||p.cell===cell)&&picks.every(o=>(p.X-o.X)**2+(p.Y-o.Y)**2>175**2));
  if(choices.length)picks.push(choices[floor(Math.random()*choices.length)])
 }
 for(let i=0;i<25;i++)pick(i);
 for(let i=picks.length;i<change.length;i++)pick(null);
 if(picks.length!==change.length)return;
 for(const o of change){
  const [{X,Y}]=picks.splice(floor(Math.random()*picks.length),1);
  o.X=X;o.Y=Y
 }
}
function forestMushroom(g,id){
 const porcini=id===0,aspen=id===1,russula=id===3;
 const [rim,shade,mid,lit]=[
  ['#441f18','#753114','#af5020','#e18a43'],
  ['#6b2012','#ad310e','#ef560e','#ff9d29'],null,
  ['#621d39','#a42b4f','#db5066','#ff9391'],
  ['#432921','#70412c','#a36b40','#d5a367']
 ][id];
 const bar=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
 const spot=(x,y,w,h,c)=>oval(g,x,y,w,h,c);
 const top=russula?-11:porcini?-13:-15;
 // Tapered stems, with a thick foot on the porcini and flecks on the boletes.
 for(let y=top;y<=2;y++){
  const t=(y-top)/(2-top),cx=Math.round((1-t)*(aspen?3:-2));
  const w=Math.round(porcini?4+3*sin(t*2.7):3+t);
  bar(cx-w-1,y,2*w+2,1,'#563829');
  if(y<2){bar(cx-w,y,w*2,1,'#d4ad80');bar(cx-w,y,w+1,1,'#fff6d2');bar(cx+1,y,1,1,'#f1d7b1')}
 }
 if(aspen||id===4)for(let k=0;k<8;k++)bar(k*5%7-3,-11+k*1.5,1+(k%2),1,'#71472d');
 const w=russula?15:porcini?14:12,h=russula?6:aspen?11:9;
 spot(0,top,w,4,rim);spot(0,top,w-1,3,'#ffdea2');
 if(russula)for(let i=-12;i<=12;i+=3)bar(i,top,1,2,'#bf8868');
 for(let y=0;y<=h;y++){
  const radius=Math.round(w*Math.sqrt(1-(y/(h+.35))**2));
  bar(-radius,top-y,2*radius,1,rim);
  if(y>0&&y<h){
   bar(1-radius,top-y,2*radius-2,1,shade);
   bar(1-radius,top-y,Math.round(radius*1.55),1,mid);
   if(y>h*.55)bar(2-radius,top-y,radius,1,lit)
  }
 }
 if(russula){spot(0,top-5,6,2,shade);spot(0,top-5,4,1,rim)}
 bar(-8,top-h+3,4,2,'#ffdaa0');bar(-5,top-h+2,3,1,'#fff0c2')
}
function pickups(){
 for(let {X,Y,oil,id,got,island} of items){
 if(got)continue;g.save();g.translate(Math.round(X),Math.round(Y));oval(g,2,3,14,5,'#28190666');
 g.translate(0,Math.round(2*sin(time*3+id)));
 let r=(u,z,w,h,k)=>rect(g,u,z,w,h,k);
 if(oil){
 r(-11,-25,22,29,'#173939');r(-9,-24,18,26,'#247c8b');r(-7,-23,3,24,'#45afc0');
 for(let j of [-24,-19,-4,1])r(-11,j,22,2,'#b3eee3');
 r(-9,-16,18,10,'#ffdc75');g.fillStyle='#3c3825';g.font='bold 9px Arial';g.fillText('ДТ',-6,-8)
 }else if(id===5){
 r(-5,-11,11,14,'#968664');r(-4,-10,8,12,'#fff6d4');
 oval(g,0,-12,16,9,'#736448');oval(g,0,-14,16,9,'#fffce8');
 oval(g,0,-16,11,5,'#e6d6ae');oval(g,0,-16,6,3,'#c7b794');
 for(let k of [-12,-8,8,12])r(k,-12,1,3,'#d7cba4')
 }else if(id===2){
 r(-4,-13,8,15,'#924811');r(-3,-13,6,14,'#ffc635');
 for(let k=-13;k<=13;k++){let j=Math.round(abs(k)*.49);r(k,-14-j,1,10-j,'#e9770e');if(k%3===0)r(k,-12-j,1,7-j,'#ffb314')}
 for(let k=-10;k<=10;k+=5)oval(g,k,-16-abs(k)*.32,5,4,'#ffcc2c');
 oval(g,0,-17,8,3,'#ed8309');oval(g,0,-17,4,2,'#ad500e')
 }else{
 forestMushroom(g,id)
 }
 let j=(!oil&&id!==5&&id!==2?-36:-32)+sin(time*4)*2;r(-2,j-4,3,10,'#fffac5');r(-5,j,9,2,'#fffac5');g.restore()
 }}
// Use a fixed search sector so the two maps never triangulate the mushroom.
function lastArea(o){
 const size=500/6;
 let u=(floor(o.X/unit/size)+.5)*size,z=(floor(o.Y/unit/size)+.5)*size;
 if(hypot(u-o.X/unit,z-o.Y/unit)<15)u+=u>250?-30:30;
 return [u,z]
}
function ripple(o,now){
 const [u,z]=lastArea(o);
 m.save();
 oval(m,u,z,57,57,'#ffcb391c');
 for(let i=0;i<3;i++){
  const p=(now/5400+i/3)%1;
  m.globalAlpha=Math.min(1,p*6)*(1-p*p);
  m.beginPath();m.arc(u,z,9+p*59,0,Math.PI*2);
  m.lineWidth=large?5:10;m.strokeStyle='#4b300f99';m.stroke();
  m.lineWidth=large?3:6;m.strokeStyle='#ffdf55';m.stroke()
 }
 m.restore()
}
function finishFlag(){
 m.save();m.translate(stela.x/unit,stela.y/unit);
 const scale=large?1:1.55;m.scale(scale,scale);
 m.beginPath();m.arc(0,0,18+4*sin(time*4),0,Math.PI*2);
 m.lineWidth=4;m.strokeStyle='#ffcc39';m.stroke();
 rect(m,-3,-26,6,28,'#172320');rect(m,-1,-25,2,26,'#ffcc39');
 rect(m,0,-27,24,19,'#ffcc39');
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)rect(m,2+i*5,-25+j*5,5,5,(i+j)%2?'#fff':'#121519');
 if(large){m.font='bold 15px Arial';m.lineWidth=4;m.strokeStyle='#172320';m.fillStyle='#ffcf54';m.strokeText('Финиш',27,-10);m.fillText('Финиш',27,-10)}
 m.restore()
}
function markers(){
 if(count===29&&!finished){
  const lastOne=items.find(o=>!o.oil&&!o.got);
  if(lastOne)ripple(lastOne,performance.now())
 }
 for(let o of items)if(!o.got){
 if(count===29&&!o.oil)continue;
 let near=hypot(x-o.X,y-o.Y)<300;
 if(!large&&!near&&!(o.oil&&fuel<=30))continue;
 let u=o.X/unit,z=o.Y/unit;if(!charted(u,z)&&!(o.oil&&fuel<=30))continue;
 if(!near&&!o.oil){m.beginPath();m.arc(u+7*sin(o.X),z+7*cos(o.Y),16,0,7);m.fillStyle='#ffcb403b';m.fill();m.strokeStyle='#ffef72';m.lineWidth=3;m.stroke()}
 else if(o.oil){let d=large?6:11;oval(m,u,z,d+2,d+2,'#142d37');oval(m,u,z,d,d,'#63faff')}
 else{let d=large?7:11;rect(m,u-d-2,z-d-2,d*2+4,d*2+4,'#162523');rect(m,u-d,z-d,d*2,d*2,o.oil?'#63faff':'#ffce41')}
 }}

const stations=[
 {x:728,y:1620,angle:0,name:'Кологрив'},
 {x:1440,y:270,angle:Math.PI/2,name:'Северная'},
 {x:1950,y:2100,angle:Math.PI*1.25,name:'Южная'}
];
function fillAtStation(){
 for(let s of stations){
  let d=hypot(x-s.x,y-s.y);
  if(d>87)s.inside=false;
  if(d>69)continue;
  if(!s.inside){
   s.inside=true;reward(true);until=time+2.3;toast='АЗС «'+s.name+'» · Полный бак';
  }
  fuel=100
 }
}
function drawStations(){
 for(let s of stations){
  b.save();b.translate(s.x,s.y);b.rotate(s.angle);
  let r=(u,w,a,h,c)=>rect(b,u,w,a,h,c);
  r(-43,-45,72,90,'#ac9f83');r(-33,-45,55,90,'#c7b99b');
  for(let i=-42;i<45;i+=14)r(15,i,2,9,'#fff2c7');
  r(-40,-31,22,70,'#39372555');
  for(let j of [-22,18]){
   r(-36,j-6,13,16,'#a73520');r(-35,j-6,11,8,'#ffecbb');r(-33,j-5,7,4,'#193839');
   r(-23,j-2,4,2,'#262d28');r(-20,j,2,9,'#262d28');
  }
  r(-46,-35,7,70,'#52483b');r(-43,-7,22,14,'#efe6cb');r(-39,-5,15,10,'#276b7b');
  b.restore();
  let X=s.x-36*cos(s.angle),Y=s.y-36*sin(s.angle);
  rect(b,X-19,Y-12,38,21,'#fff9d9');rect(b,X-17,Y-10,34,17,'#145874');
  b.fillStyle='#fff9d9';b.font='bold 13px Arial';b.textAlign='center';b.fillText('АЗС',X,Y+3);
  blocks.push([X,Y,17])
 }
}
function stationMarkers(){
 for(let s of stations){
  let X=s.x/unit,Y=s.y/unit;
  if(!charted(X,Y)&&fuel>30)continue;
  m.save();m.translate(X,Y);m.scale(large?1:1.55,large?1:1.55);
  rect(m,-12,-12,24,24,'#fffdeb');rect(m,-10,-10,20,20,'#085d91');
  rect(m,-6,-7,9,14,'#fff');rect(m,-5,-5,7,4,'#085d91');rect(m,-7,6,12,2,'#fff');
  rect(m,3,1,5,2,'#fff');rect(m,6,-3,2,6,'#fff');rect(m,5,-5,2,3,'#fff');
  m.restore()
 }
}
