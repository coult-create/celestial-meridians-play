(()=>{
const $=s=>document.querySelector(s),D=window.CMOpeningData,S=D.shots,C=D.captions,clamp=x=>Math.max(0,Math.min(1,x)),fade=x=>clamp(x)**2*(3-2*clamp(x));
const layers=[...document.querySelectorAll('.layer')].map(el=>({el,v:el.querySelector('video'),img:el.querySelector('img'),i:-1}));
const ctx=$('#grain').getContext('2d'),g=ctx.createImageData(640,360);
for(let i=0;i<g.data.length;i+=4){g.data.fill(Math.random()*255,i,i+3);g.data[i+3]=255}ctx.putImageData(g,0,0);
$('#end section').prepend($('.mark').cloneNode(true));
let running=false,t=0,origin=0,raf,still=false,previous=-1,started=false,token=0,master=false;
const song=D.music?new Audio(D.music):null,voice={},buffers={},nodes=[],warm=new Map(),failed=new Set();
let ac,bus,musicBus;
function mix(){
 if(bus)bus.gain.value=$('#enabled').checked?$('#voices').value/100:0;
 if(song&&!musicBus)song.volume=$('#music').value/100; if(musicBus)musicBus.gain.value=$('#music').value/100;
 try{localStorage.cmMix=JSON.stringify(['#music','#voices','#enabled'].map((k,i)=>i===2?$(k).checked:$(k).value))}catch{}
}
try{let a=JSON.parse(localStorage.cmMix);$('#music').value=a[0];$('#voices').value=a[1];$('#enabled').checked=a[2]}catch{}
$('aside').oninput=mix;
$('#sound').onclick=()=>$('aside').hidden=!$('aside').hidden;
$('#status').textContent=[!song?'No theme loaded':'',!Object.keys(D.voices).length?'Music and captions':''].filter(Boolean).join(' · ');
if(!Object.keys(D.voices).length)for(const id of ['#voices','#enabled'])if($(id).parentElement)$(id).parentElement.hidden=true;
function setup(){
 if(!window.AudioContext||ac||(!song&&!Object.keys(D.voices).length))return;
 ac=new AudioContext;bus=ac.createGain();bus.connect(ac.destination);
 if(song&&location.protocol!=='file:'){musicBus=ac.createGain();ac.createMediaElementSource(song).connect(musicBus).connect(ac.destination)}
 mix();
 for(const [i,path] of Object.entries(D.voices))fetch(path).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>{buffers[i]=b;if(b.duration>C[i].end-C[i].start)console.warn('Voice exceeds slot',i,b.duration)}).catch(()=>{});
}
function silence(){nodes.splice(0).forEach(n=>n.stop());for(let k in voice)delete voice[k]}
function audio(){
 if(!ac)return;
 for(let i in buffers){const dt=t-C[i].start;if(dt<0||dt>=buffers[i].duration||voice[i])continue;
 const n=ac.createBufferSource();n.buffer=buffers[i];n.connect(bus);n.start(0,dt);nodes.push(n);voice[i]=true}
}
function preload(i){
 for(let [k,v] of warm)if(k<i||k>i+2){v.removeAttribute('src');v.load();warm.delete(k)}
 for(let k=i+1;k<=i+2&&k<S.length;k++)if(!warm.has(k)){
 const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src='clips/'+S[k].id+'.mp4';warm.set(k,v)}
}
function fallback(){still=true;for(let o of layers){o.v.pause();o.v.hidden=true}document.body.dataset.mode='stills'}
function mount(o,i){
 const {img,el}=o,s=S[i];o.i=i;o.lastSync=-10;o.request=false;o.playing=false;o.frame=false;o.parked=false;
 img.src='posters/'+s.id+'.jpg';img.style.objectPosition=s.focus+'% center';
 /* a fresh video element for every shot: a reused one can flash the last frame of the clip it played before (seen on iPhone) */
 const old=o.v;old.pause();old.onplaying=old.onerror=null;
 let v=still?null:warm.get(i),fresh=!v;if(v)warm.delete(i);
 if(!v){v=document.createElement('video');v.preload='auto';if(!still)v.src='clips/'+s.id+'.mp4'}
 v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.hidden=true;v.style.objectPosition=s.focus+'% center';
 old.removeAttribute('src');old.load();old.replaceWith(v);o.v=v;
 /* show the clip only once a frame of it has actually been drawn; until then the poster underneath stays in view */
 const shown=()=>{if(o.v===v)o.frame=true};
 v.onplaying=()=>{o.playing=true;if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(shown);else setTimeout(shown,90)};
 v.onerror=()=>{failed.add(i);v.hidden=true};
 if(!still){v.poster=img.src;if(fresh)v.load()}
}
function park(o,i){
 if(o.i!==i)mount(o,i);
 const v=o.v,s=S[i];o.el.style.zIndex=i;v.pause();o.request=false;
 if(v.readyState>=1&&!v.seeking&&Math.abs(v.currentTime-s.offset)>.04)v.currentTime=s.offset;
 if(v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-s.offset)<=.04){v.hidden=false;o.parked=true}
}
function draw(o,i){
 if(o.i!==i)mount(o,i);
 const {v,el,img}=o,s=S[i],dt=t-s.start,goal=s.offset+dt*s.rate;
 el.style.zIndex=i;el.style.opacity=i?fade(dt/.7):1;
 
 let staticShot=still||failed.has(i);
 if(!staticShot&&v.readyState>=1){
 let target=Math.min(v.duration-.05,goal);
 const delta=target-v.currentTime;
 const settle=o.parked&&dt<1.2&&Math.abs(delta)<.6;
 if(!settle&&!v.seeking&&Math.abs(delta)>.115&&(!o.request||(o.playing&&v.readyState>=3&&Math.abs(delta)>.69&&t-o.lastSync>1.8))){
   v.currentTime=target;o.lastSync=t;
 }else if((o.playing||settle)&&!v.seeking){
   v.playbackRate=s.rate*(Math.abs(delta)<.055?1:1+Math.min(.22,Math.max(-.16,delta*.7)));
 }
 if(!o.request&&running&&goal<v.duration-.05){o.request=true;v.playbackRate=s.rate;v.play().catch(e=>{if(i!==o.i||!running||e.name==='AbortError')return;if(e.name==='NotAllowedError')fallback();else if(e.name==='NotSupportedError')failed.add(i);else fallback()})}
 if((o.parked||o.playing&&o.frame)&&v.readyState>=2&&!still)v.hidden=false;
 if(goal>=v.duration-.05){if(v.readyState>=2)v.hidden=false;v.pause();o.request=false;v.style.transform='scale('+(1+.012*Math.max(0,goal-v.duration))+')'}else v.style.transform='';
 }
 img.style.transform=staticShot?'scale('+(1+.055*dt/(s.end-s.start))+')':'';
}
function render(){
 let i=S.findLastIndex(s=>s.start<=t);
 if(previous!==i){if(!still)preload(i);previous=i}
 for(let o of layers){
 let k=i%2===layers.indexOf(o)?i:i-1;
 if(k<0||t>=S[k].end){
  /* the layer is free: mount the next shot now, parked invisibly on its first frame, so its cut doesn't wait for loading */
  o.el.style.opacity=0;o.request=false;
  const n=i+1;if(n<S.length&&n%2===layers.indexOf(o)&&!still)park(o,n);else o.v.pause();
 }else draw(o,k);
 }
 let c=C.findLastIndex(c=>c.start<=t),line=C[c]||{start:-9,end:-8,text:''},year=S.findLast(s=>s.cut<=t).year;
 let finish=line.end;
 const outTime=buffers[c]?.duration>line.end-line.start ? .065 : .19;
 let opacity=fade((t-line.start)/.22)*fade((finish-t)/outTime);
 const cap=$('#caption');if(cap.textContent!==line.text)cap.textContent=line.text;
 cap.className=c===4?'miners':'';cap.style.opacity=opacity;
 $('#year').textContent=year;$('#year').style.opacity=opacity;
 $("#shade").style.backgroundColor='rgba(0,0,0,'+.85*fade((t-D.title+.4)/1.25)+')';
 $('#title').style.opacity=fade((t-D.title)/1.12)*fade((D.duration-t)/.74);
 $('#stage').style.opacity=fade((D.duration-t)/.72);
 $('nav').style.opacity=t>=D.title&&$('aside').hidden?0:1;
 audio()
}
function tick(){
 if(!running)return;
 t=master?song.currentTime:(performance.now()-origin)/1000;
 if(master&&(song.error||song.ended)){master=false;origin=performance.now()-t*1000}
 if(t>=D.duration)return finish();
 render();raf=requestAnimationFrame(tick)
}
function seek(x){
 t=Math.min(D.duration-.001,Math.max(0,+x||0));origin=performance.now()-t*1000;
 if(song)song.currentTime=t;silence();previous=-1;
 for(const o of layers){o.request=false;o.v.pause();o.i=-1}
 render()
}
function begin(x=0){
 cancelAnimationFrame(raf);setup();ac?.resume();running=true;started=true;let id=++token;
 $('#start').hidden=$('#end').hidden=$('aside').hidden=true;$('nav').hidden=false;
 seek(x);if(song){master=true;song.play().catch(()=>{if(id===token){master=false;origin=performance.now()-t*1000}})}
 tick()
}
function finish(){
 running=false;token++;cancelAnimationFrame(raf);song?.pause();silence();layers.forEach(o=>o.v.pause());
 $('#start').hidden=$('nav').hidden=$('aside').hidden=true;
 if(parent!==window)parent.postMessage('cmOpeningDone','*');else $('#end').hidden=false
}
$('#begin').onclick=$('#replay').onclick=()=>begin();$('#skip').onclick=finish;
addEventListener('keydown',e=>{if(e.key==='Escape')finish()});
addEventListener('message',e=>{if(e.source!==parent)return;if(e.data==='skip')finish();if(typeof e.data?.seek==='number')window.cmOpeningSeek(e.data.seek)});
window.cmOpeningSeek=x=>running?seek(x):begin(x);
window.cmOpeningState=()=>({t,running,still,failed:[...failed],clips:layers.filter(o=>+o.el.style.opacity>.1&&!o.v.hidden).map(o=>({id:o.i,drift:Math.abs(o.v.currentTime-Math.min(o.v.duration,S[o.i].offset+(t-S[o.i].start)*S[o.i].rate)),seeking:o.v.seeking}))});
mount(layers[0],0);preload(0);$('#title').style.opacity=0;$('#begin').focus();
})();
