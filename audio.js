let engine,noise,nextLink=0,link=0;
const music=document.getElementById('music');
let musicOff=false;
try{musicOff=localStorage.getItem('gaz.musicOff')==='1'}catch{}
let waiting=false,request=0,ever=false,paused=false;
function statusAudio(){
 const ok=!musicOff&&ever&&!music.paused;
 const el=$('sound');
 el.classList.toggle('on',ok);el.setAttribute('aria-pressed',String(ok));
 el.classList.toggle('off',musicOff);
 el.title=ok?'Выключить мелодию':'Включить мелодию';el.setAttribute('aria-label',el.title);
}
function playMusic(){
 if(musicOff||waiting||!music.paused||document.hidden||paused)return;
 waiting=true;let id=++request;
 try{
 Promise.resolve(music.play()).catch(()=>{}).finally(()=>{if(id===request){waiting=false;statusAudio()}})
 }catch{waiting=false;statusAudio()}
}
function stopMusic(){request++;waiting=false;music.pause();statusAudio()}
function enableAudio(){

 try{
 ever=true;
 if(typeof speechSynthesis!=="undefined")speechSynthesis.getVoices();
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 playMusic();
 if(!ac||ac.state==='closed'){
 ac=new (window.AudioContext||window.webkitAudioContext)();
 gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination);
 engine=ac.createGain();engine.gain.value=.085;engine.connect(gain);
 osc=ac.createOscillator();osc.type='triangle';osc.connect(engine);osc.start();
 noise=ac.createBuffer(1,Math.floor(ac.sampleRate*.07),ac.sampleRate);
 let data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 }
 if(ac.state!=='running')ac.resume().catch(()=>{});
 }catch{ac=null;osc=null;gain=null}
 statusAudio()
}
function tone(hz,len,vol,delay=0,type='sine',endHz=hz){
 let o=ac.createOscillator(),e=ac.createGain(),t=ac.currentTime+delay;
 o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(endHz,t+len);
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(vol,t+.006);e.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(e);e.connect(gain);o.start(t);o.stop(t+len+.01)
}
function reward(oil){
 if(!ac)return;
 if(oil){
 for(let i=0;i<4;i++)tone(155+i*65,.19,.21,i*.095,'sine',340+i*100);
 tone(784,.35,.13,.4)
 }else{tone(880,.18,.16);tone(1318,.32,.13,.09)}
}
function mix(active){
 if(paused===active){
 paused=!active;
 if(paused)stopMusic();else if(ever)playMusic()
 }
 if(!ac)return;
 let t=ac.currentTime;
 gain.gain.setTargetAtTime(!document.hidden&&(active||finished)?1:0,t,.016);
 engine.gain.setTargetAtTime(active?.08:0,t,.03);
 if(!active||!started)return;
 let speed=abs(v);
 if(speed>2&&t>=nextLink){
 let src=ac.createBufferSource(),f=ac.createBiquadFilter(),e=ac.createGain();
 src.buffer=noise;f.type='bandpass';f.frequency.value=link%2?1750:970;
 e.gain.setValueAtTime(.12,t);e.gain.exponentialRampToValueAtTime(.001,t+.052);
 src.connect(f);f.connect(e);e.connect(gain);src.start();
 tone(link%3?226:315,.056,.072,0,'triangle',92);
 link++;nextLink=t+Math.max(.064,7/(speed+28))
 }}

function testAudio(){
 ever=true;paused=false;enableAudio();
 if(ac&&gain){gain.gain.setTargetAtTime(1,ac.currentTime,.01);reward(false)}
}
function toggleAudio(){
 musicOff=!musicOff&&ever&&!music.paused;
 try{localStorage.setItem('gaz.musicOff',musicOff?'1':'0')}catch{}
 if(musicOff)stopMusic();else enableAudio()
}
function gestureEnd(e){
 if(e.target.closest('[data-k]')&&(!ac||ac.state!=='running'||(!musicOff&&music.paused))){
 waiting=false;enableAudio()
 }}
document.addEventListener('touchend',gestureEnd,{passive:true,capture:true});
document.addEventListener('pointerup',gestureEnd,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMusic();else if(ever&&!paused)playMusic()})

let storyBus,voice;
function stopStory(){
 if(storyBus){storyBus.disconnect();storyBus=null}
 if(voice&&typeof speechSynthesis!=='undefined')speechSynthesis.cancel();
 voice=null
}
function discoverySound(id){

 stopStory();
 if(id===1&&typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined'){
 try{
 voice=new SpeechSynthesisUtterance('Успеть бы до дождя!');
 voice.lang='ru-RU';voice.rate=.94;voice.pitch=.89;
 const ru=speechSynthesis.getVoices().find(v=>/^ru/i.test(v.lang));if(ru)voice.voice=ru;
 speechSynthesis.speak(voice)
 }catch{}
 }
 if(!ac||!gain||ac.state!=='running')return;
 storyBus=ac.createGain();storyBus.connect(gain);
 const start=ac.currentTime+.015;
 function sound(delay,len,hz,end,vol,type='sine',attack=.02){
 const t=start+delay,e=ac.createGain(),air=type==='air',s=air?ac.createBufferSource():ac.createOscillator();
 let freq;
 if(air){
 s.buffer=noise;s.loop=true;let f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=1.5;
 s.connect(f);f.connect(e);freq=f.frequency
 }else{s.type=type;s.connect(e);freq=s.frequency}
 freq.setValueAtTime(hz,t);freq.exponentialRampToValueAtTime(end,t+len);
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(vol,t+len*attack);e.gain.setValueAtTime(vol*.86,t+len*.66);e.gain.linearRampToValueAtTime(0,t+len);
 e.connect(storyBus);s.start(t);s.stop(t+len+.01)
 }
 switch(id){
 case 0:
 for(let i=0;i<9;i++)sound(i*.11,.085,132,52,.125,'triangle');
 sound(.94,.32,920,320,.09,'triangle');sound(1.05,.51,1260,1080,.075);break;
 case 1:
 sound(0,.3,1300,620,.17,'air');sound(.05,.13,730,725,.07);sound(1.9,.26,430,210,.16,'air');break;
 case 2:
 for(let [t,d] of [[0,.8],[.9,.42]]){
 for(let f of [378,477,567])sound(t,d,f*.98,f*1.015,.095,'sine',.14);
 sound(t,d,1350,930,.14,'air')
 }
 for(let j=0;j<14;j++){
 let t=1.12+.32*j-.009*j*j;
 sound(t,.14,1300,290,.36-j*.022,'air');sound(t,.09,128,64,.13-j*.008,'triangle')
 }break;
 case 3:
 for(let j=0;j<3;j++){sound(.21*j,.86,158+j*26,269+j*22,.052,'sawtooth',.4);sound(.86+.21*j,.89,269+j*22,153,.045,'sawtooth',.22)}break;
 case 4:
 for(let f of [104,156,208,312])sound(0,1.8,f,f*.946,.11,'sine',.12);
 sound(.35,2.1,330,680,.19,'air',.35);break;
 case 5:
 for(let j=0;j<7;j++){sound(.16*j,.13,196-j*10,60,.13,'triangle');sound(.16*j,.12,670,130,.18,'air')}
 sound(1.12,.54,110,38,.085,'sawtooth');sound(1.6,.18,350,73,.21,'triangle');break;
 case 6:
 sound(0,.7,780,180,.21,'air');sound(.54,.18,237,80,.23,'triangle');
 for(let t of [.86,1.32]){sound(t,.14,960,1470,.084);sound(t+.14,.22,1470,870,.07)}
 }
}
