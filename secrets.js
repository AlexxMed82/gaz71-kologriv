let departed=null;
const secrets=[
 {x:560,y:1334,w:145,h:82,name:'ДТ-75 · Недопаханное поле'},
 {x:2260,y:1950,w:167,h:138,name:'СК-5 «Нива» · Лесная стоянка'},
 {x:860,y:150,w:142,h:66,name:'Паровоз леспромхоза'},
 {x:1860,y:2350,w:82,h:76,name:'Старая пасека'},
 {x:2740,y:666,w:126,h:98,name:'Полузатопленная баржа с углём'},
 {x:2750,y:1650,w:110,h:106,name:'«Сталинец» в болоте'},
 {x:1450,y:2730,w:150,h:145,name:'ТТ-4 «Котик» · Лесная глушь'}
];
let found=0,seenThisRun=0,discoveryUntil=0;
try{found=Number(localStorage.getItem('gaz.secrets'))||0}catch{}
function journal(){
 const total=secrets.filter((_,i)=>seenThisRun&(1<<i)).length+' / '+secrets.length;
 for(let id of ['secretScore','mapScore','finishScore'])$(id).textContent=total;
 $('finds').innerHTML='<b>За все поездки · '+secrets.filter((s,i)=>found&(1<<i)).length+' / '+secrets.length+'</b><br>'+secrets.map((s,i)=>found&(1<<i)?'✓ '+s.name:'·  ? ? ?').join('<br>')
}
function checkSecrets(){
 if(discoveryUntil&&time>=discoveryUntil){$('discovery').hidden=true;discoveryUntil=0}
 secrets.forEach(({x:u,y:w,name},i)=>{
 if(seenThisRun&(1<<i)||hypot(x-u,y-w)>(i===6?139:113))return;
 const fresh=!(found&(1<<i));
 seenThisRun|=1<<i;
 fuel=Math.min(100,fuel+50);
 $('bonus').textContent=fuel===100?'Бак полон':'Топливо +50%';
 found|=1<<i;try{localStorage.setItem('gaz.secrets',found)}catch{}
 journal();
 $('discoveryLabel').textContent=(fresh?'★ НОВАЯ НАХОДКА':'★ НАХОДКА')+'  ·  '+secrets.filter((_,k)=>seenThisRun&(1<<k)).length+' / '+secrets.length;
 $('discoveryName').textContent=name;
 $('discovery').hidden=false;discoveryUntil=time+4;
 if(i===2)departed=time;
 if(i===1)$('discoveryName').textContent+=' · «Успеть бы до дождя!»';
 discoverySound(i)
 })
}
function paintSecrets(){
 journal();
 let r=(x,y,w,h,k)=>rect(b,x,y,w,h,k),o=(x,y,w,h,k)=>oval(b,x,y,w,h,k),
 ink='#282926',metal='#5d6563',rust='#944426',cream='#ffedbd',red='#cb3524',blue='#2988ad';
 let track=(x,y,n)=>{r(x,y,n,10,ink);for(let i=1;i<n;i+=4)r(x+i,y,2,9,'#57584e')};
 let cab=(x,y,w,h)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,'#34566a');r(x+2,y+2,w-5,3,'#9ccdd3');r(x+3,y+6,w-6,h-9,'#d7cfa7');r(x+3,y+6,w-6,h-12,cream)};
 for(let [i,s] of secrets.entries()){
 b.save();b.translate(s.x,s.y);
 if(i===0){
 for(let j=0;j<20;j++){
 let n=j<13?251-(j*7%11):j===13?99:0;
 for(let k=0;k<256;k+=3){
 let y=-69+j*7+Math.round(sin(k/32)*1.5);
 if(k<n){r(k-128,y,3,7,'#704729');r(k-128,y,3,2,(k+j)%5?'#99623a':'#ab7547');r(k-128,y+5,3,2,'#583720')}
 else{r(k-128,y,3,7,'#be9f43');r(k-128,y+(k*j%5),2,3,'#e3c158')}
 }}
 b.translate(0,20);o(4,4,36,23,'#33291466');
 track(-26,-20,53);track(-27,10,27);b.save();b.translate(1,13);b.rotate(.39);track(0,0,26);b.restore();
 r(-24,-13,50,26,'#155977');r(0,-10,28,21,blue);r(23,-10,5,21,ink);
 for(let j=-8;j<10;j+=3)r(24,j,4,1,metal);
 cab(-25,-14,25,29);r(1,-10,19,3,'#72b7cb');o(15,-7,4,4,metal);o(15,-7,2,2,ink);
 r(-51,-1,27,3,ink);
 for(let j=0;j<4;j++){let u=-44-j*8,z=-4+j*7;r(u,z,12,4,rust);r(u,z,3,9,ink);r(u-3,z+5,8,4,'#c7c0a3')}
 blocks.push([s.x,s.y+20,34],[s.x-49,s.y+26,16])
 }else if(i===1){
 // Golden wheat, a headland and partially harvested rows.
 let grain=1971;
 const rand=()=>((grain=Math.imul(grain,1664525)+1013904223>>>0)/4294967296);
 r(-145,-103,290,206,'#b58732');
 for(let row=-101;row<103;row+=6){
  const cut=row<-90?-141:row<-42?15:row<48?53:140;
  r(-144,row,cut+144,5,'#cda052');
  for(let u=-143;u<143;u+=3){
   let z=row+Math.floor(rand()*5);
   if(u<cut){r(u,z,2,2,rand()<.5?'#e4be6c':'#a37834');continue}
   r(u,z-6,1,8,'#8e5d1f');r(u-1,z-8,3,5,rand()<.5?'#fbd265':'#e6ab39');r(u,z-9,1,4,'#fff096')
  }
 }
 for(let z of [-19,15])r(-145,z,135,6,'#78502c77');
 // Tanker with a orange tank, reflective stripe and hose.
 b.save();b.translate(-37,-67);b.rotate(.08);
 o(3,5,51,19,'#37291655');
 r(-44,-11,91,23,ink);
 for(let u of [-34,-18,25])for(let w of [-17,10])r(u,w,10,7,ink);
 r(12,-15,21,30,'#336987');r(28,-11,19,22,'#3288b4');
 r(43,-10,4,20,ink);r(26,-13,4,26,'#16333e');r(13,-14,12,27,'#78b1be');
 for(let z of [-10,7])r(45,z,3,4,cream);
 for(let u of [-38,4])o(u,0,8,14,'#dc510a');
 r(-38,-14,42,28,'#ff7608');r(-38,6,44,7,'#c74407');r(-43,-9,52,4,'#ffb447');
 r(-45,1,56,2,'#fff0ad');
 for(let u of [-32,-5])r(u,-14,3,28,'#5b635b');
 o(-18,0,7,7,'#464944');o(-18,0,5,5,'#999d8b');
 b.restore();
 b.beginPath();b.moveTo(-80,-68);b.bezierCurveTo(-113,-26,-55,-19,-25,-7);b.strokeStyle='#282519';b.lineWidth=4;b.stroke();b.strokeStyle='#645940';b.lineWidth=1;b.stroke();
 blocks.push([s.x-61,s.y-68,24],[s.x-20,s.y-65,24]);
 b.rotate(-.27);o(6,7,43,38,'#25200c66');
 for(let y of [-24,14])track(2,y,23);
 for(let y of [-16,9])track(-34,y,13);
 r(-37,-16,64,33,'#7e221b');r(-34,-15,56,28,red);
 r(-30,-12,16,22,metal);for(let k=-10;k<11;k+=4)r(-29,k,14,2,ink);
 r(-11,-17,20,34,'#f05938');r(-9,-14,16,28,'#9e3023');
 cab(9,-20,16,25);r(23,-7,13,16,rust);r(34,-42,13,85,red);
 for(let j=-41;j<43;j+=5){r(46,j,6,2,cream);r(35,j,10,2,ink)}
 r(41,-42,2,85,metal);r(-42,14,47,5,'#e25333');r(-45,14,7,10,rust);
 b.save();b.rotate(-Math.PI/2);b.font='bold 8px Arial';b.fillStyle=cream;b.fillText('НИВА',-11,1);b.restore();
 blocks.push([s.x,s.y,43],[s.x+35,s.y-10,32])
 }else if(i===2){
 r(-860,-22,N,44,'#817457');
 for(let j=-860;j<N-860;j+=10){r(j,-17,6,34,'#56412d');r(j,-16,2,32,'#927152')}
 for(let j of [-9,9]){r(-860,j,N,4,rust);r(-860,j,N,2,'#d7c8a9')}
 }else if(i===3){
 for(let j=0;j<6;j++){
 let X=(j%3-1)*42,Y=floor(j/3)*45-20;
 r(X-9,Y-6,29,25,'#31240e66');r(X-12,Y-9,24,23,[blue,'#e9ad30','#61845a'][j%3]);r(X-14,Y-13,28,12,cream);r(X-8,Y+8,16,3,ink);r(X-9,Y+11,18,3,'#ad7541');blocks.push([s.x+X,s.y+Y,15])
 }
 }else if(i===4){
 b.rotate(-.56);
 // Flooded hold, rusted coaming and exposed coal.
 o(4,4,91,24,'#163d4388');
 for(let j=-20;j<=20;j++){
 let n=Math.max(0,abs(j)-11);
 r(-85+n,j,170-2*n,1,abs(j)>17?'#512f25':'#905338')
 }
 r(-72,-16,144,32,'#bf7850');r(-70,-14,140,28,'#432d28');
 for(let j=0;j<3;j++){
 let X=-68+j*46;
 r(X,-12,43,24,j===2?'#325a54':'#312c29');
 o(X+21,1,20,11,'#101218');
 o(X+18,-2,15,8,'#242630');
 for(let k=0;k<50;k++){
  const u=X+20+16*sin(k*43+j*7),z=7*sin(k*k*1.7+j)-2;
  r(u,z,4,3,['#090b0f','#303339','#18191d','#42454b'][k%4]);
  if(k%5===0)r(u,z,2,1,'#858d98')
 }
 }
 for(let j=-70;j<78;j+=14){r(j,-19,3,4,'#532d22');r(j,15,3,4,'#4e2f26')}
 for(let j of [-12,11])o(-78,j,3,3,ink);
 for(let j=-21;j<=21;j++){
 let start=18-j*1.6+sin(j)*3;
 r(start,j,86-start,1,'#388d91aa')
 }
 for(let j=0;j<10;j++)r(18+j*6,16-j*3,9,1,'#9ccfc4');
 for(let j=-66;j<=66;j+=22)blocks.push([s.x+j*cos(.56),s.y-j*sin(.56),24])
 }else if(i===5){
 b.rotate(.23);o(0,5,55,33,'#28312899');track(-34,-24,67);
 r(-31,-16,62,31,'#454740');r(-28,-13,57,25,'#868980');
 r(-29,-15,21,30,'#383d39');r(-27,-13,17,26,'#69746c');
 r(-24,-10,11,20,'#40352a');r(-22,-7,7,14,'#754a33');
 for(let j of [-16,13])r(-31,j,25,3,'#bab9a7');
 r(-5,-11,39,22,'#acafa2');r(-5,5,38,6,'#707971');
 r(29,-10,6,20,ink);for(let j=-9;j<=9;j+=3)r(30,j,5,1,'#979b90');
 o(15,-5,4,4,metal);o(15,-5,2,2,ink);r(0,1,8,2,rust);
 r(-32,16,63,4,'#513828');
 for(let j=-28;j<=28;j+=11){o(j,20,5,5,'#272c28');o(j,20,3,3,'#997459')}
 b.save();b.translate(-27,41);b.rotate(-.15);track(-12,0,81);for(let j=0;j<66;j+=9)r(j,1,3,8,'#78452c');b.restore();
 blocks.push([s.x,s.y,38])
 }else{
 b.rotate(-.32);o(1,6,46,26,'#27241677');
 for(let j of [-22,13]){track(-37,j,75);for(let k=-35;k<37;k+=8)r(k,j,3,9,'#7b462c')}
 r(-37,-14,73,29,'#533121');
 r(-37,-12,30,25,'#865434');
 for(let k=-34;k<-7;k+=6)r(k,-11,3,23,'#573723');
 r(-40,-17,5,34,'#c07a43');r(-9,-12,12,24,'#332823');
 for(let j=-10;j<=10;j+=3)r(-8,j,10,1,'#8e775b');
 r(4,-14,31,29,'#a65729');r(6,-13,27,17,'#302f2a');
 r(7,-12,22,14,'#ab6337');r(9,-10,13,3,'#c57b43');
 r(6,6,28,8,'#743b25');o(26,9,3,3,ink);
 for(let k=0;k<16;k++)r(7+k*7%20,-12+k*5%14,3,2,'#6d311d');
 for(let j=0;j<3;j++){r(-62,24+j*6,47,5,'#693e20');o(-15,26+j*6,3,2,'#d7ad72')}
 blocks.push([s.x,s.y,38])
 }
 b.restore()
 }}
function details(){
 for(let [i,s] of secrets.entries()){
 if(hypot(x-s.x,y-s.y)>600)continue;
 if(i===0)for(let k=0;k<5;k++){let f=(time*.47+k/5)%1;oval(g,s.x+15+f*22,s.y+13-50*f,3+6*f,3+7*f,'rgba(49,44,40,'+(.64*(1-f))+')')}
 if(i===4)for(let j=0;j<9;j++){
 let u=s.x+14+j*7+sin(time*2+j)*4;
 rect(g,u,s.y+8-j*6,8+j%4,1,'#c0ece4ae')
 }
 if(i===3)for(let k=0;k<12;k++){let u=s.x+sin(k+time)*61,z=s.y+cos(k*9+time*2)*44;rect(g,u,z,4,2,'#39260d');rect(g,u+1,z,2,2,'#ffda40')}
 }}

function trainX(){
 if(departed===null)return 860;
 const d=Math.max(0,time-departed-1.1);
 return 860+(d<2?60*d*d:240*(d-1))
}
function drawTrain(){
 const X=trainX();if(X>N+85||abs(x-X)>C.width/2+160||abs(y-150)>C.height/2+85)return;
 g.save();g.translate(Math.round(X),150);
 const r=(x,y,w,h,k)=>rect(g,x,y,w,h,k),o=(x,y,w,h,k)=>oval(g,x,y,w,h,k),ink='#202421',metal='#5d6563',cream='#ffedbd';
 r(-82,-14,157,30,ink);
 for(let j=-12;j<=12;j+=6){r(-80,j,63,5,'#92572b');r(-80,j,60,2,'#cea468');o(-18,j+2,3,3,'#e4bc73')}
 for(let j of [-72,-28])r(j,-15,3,32,metal);
 r(1,-17,78,35,'#83271c');r(22,-12,52,25,'#142d26');r(23,-9,48,4,'#325444');
 for(let j of [32,52,66])r(j,-11,2,24,'#b88f4a');
 r(0,-20,27,40,ink);r(3,-18,21,36,metal);r(5,-16,5,32,'#767f72');
 o(61,0,10,10,metal);o(61,0,8,8,ink);o(40,0,6,6,'#ac833d');r(75,-3,5,7,cream);

 for(let j of [-1,1]){r(27,16*j,42,3,'#291c16');r(30+3*sin(X/5),16*j,32,2,'#cea875')}
 if(departed!==null){
 for(let j=0;j<12;j++){let f=(time-departed-j*.12)/1.44;if(f<0||f>1)continue;
 g.globalAlpha=.78*(1-f);o(61-130*f,-48*f+sin(j)*4,5+17*f,4+12*f,j%2?'#f6ead1':'#c6c7bd')}
 }
 g.restore()
}
function islandEdge(u,w){
 return hypot((u-1490)/124,(w-1810)/102)+.052*sin(u/19)*cos(w/12)+.024*cos(w/9)
}
function drawIsland(){
 islandReady=true;
 for(let u=1340;u<=1640;u+=3)for(let w=1680;w<=1940;w+=3){
 let d=islandEdge(u,w);if(d>1.09)continue;
 rect(b,u,w,3,3,d>1.04?'#9a9564':d>.96?'#d8c17a':d>.86?'#788c3c':sin(u/26)+cos(w/17)>.3?'#a5ad4e':'#919f42')
 }
 for(let k=0;k<1100;k++){
 let u=1340+R()*300,w=1680+R()*260,d=islandEdge(u,w);
 if(d<.95){rect(b,u,w,1,4,k%2?'#d5c95d':'#67782e');if(k%11===0)rect(b,u,w,3,2,'#fff6bc')}
 if(d>1&&d<1.09&&k%3===0){rect(b,u,w-10,1,10,'#636932');rect(b,u,w-11,2,4,'#81481e')}
 }
}
