(()=>{
'use strict';
const $=s=>document.getElementById(s);
const pristine='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
const stage=$('stage'), dream=$('dream'), seek=$('seek'), menu=$('saveMenu'), modal=$('about'), title=$('dedication');
const audio=new window.StarlightPiano(), field=$('field'), sparks=$('sparks');
const F=field.getContext('2d',{alpha:false}), C=sparks.getContext('2d');
const samples=[
 ['如果，鲸能游过银河','A whale among the stars'],
 ['想让每个孩子都能看见海','The sea for every child'],
 ['如果，可以给十年后的自己写信','A letter to myself in ten years'],
 ['造一所没有围墙的大学','A university without walls'],
 ['把一场春雨，带到火星','The first spring rain on Mars'],
 ['如果，能再听一次故乡的夏夜','One more summer night back home'],
 ['如果，星星会记得我们的名字','What if the stars knew our names?'],
 ['如果，能和白鹤一起飞越群山','To fly with cranes over mountains'],
 ['把城市的烟花装进一条河','A river full of fireworks'],
 ['在星空下开一场钢琴独奏会','A piano recital under the stars'],
 ['让一朵花，留住整个春天','One flower to hold the spring'],
 ['愿相隔万里的人，听见彼此的心跳','Two hearts across the miles']
];
const keys='ASDFGHJKL;', scale=[59,62,64,66,69,71,74,76,78,81], keyBtns=[];
const aboutZh=['这是一架星海琴','写下一个梦，或直接点「听见它」。你的文字会变成一首 28 秒的钢琴与弦乐小品，也会在星空中显形。','轻触星空、按住滑过星弦，或用键盘 A 到分号自由演奏。移动指针，换个角度看梦境。','点「保存」可导出原曲，或把文字和乐曲装进一封能弹奏的星笺。即兴弹奏不会录入原曲。','用「选择梦境」探索十二幕场景。自写的句子在本机按关键词匹配场景，其余文字生成独特的抽象星图。分享梦境链接会带上原句。'];
const aboutEn=['A piano made of starlight','Write a wish, or just press Play. Your words become a 28-second piece for piano and strings, then take shape among the stars.','Touch the sky, drag across the strings or play A through semicolon on your keyboard. Move the pointer to look around.','Save the composition as a WAV, or tuck the words and music into a playable HTML letter. Live improvisation is not recorded.','Explore twelve scenes. Your own words select a scene by keyword or shape a new constellation. Dream links include your words.'];
let en=new URLSearchParams(location.search).get('lang')==='en',received=false,sample=0,view=false,playing=false,anchor=0,elapsed=0,events=[],idx=0,vis=0,muted=false,composition='',toastID=0;
const duration=28, pi=Math.PI,tau=2*pi,{min,max,abs,sin,cos,floor,pow,sqrt,exp}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(x,b)), blend=(a,b,t)=>a+(b-a)*t, smooth=t=>(t=clamp(t),t*t*(3-2*t)), range=(a,b,t)=>smooth((t-a)/(b-a));
const frameTime=()=>performance.now()*.001;
const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let letter=document.querySelector('meta[name=dedication]').content;
if(letter){try{let obj=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(letter),a=>a.charCodeAt(0))));if(typeof obj.d==='string'){dream.value=obj.d.slice(0,36);en=!!obj.en;received=true}}catch{}}
function say(text){clearTimeout(toastID);$('toaster').textContent=text;$('toaster').classList.add('show');toastID=setTimeout(()=>$('toaster').classList.remove('show'),2500)}
function label(id,t){$(id).setAttribute('aria-label',t);$(id).title=t}
function syncLang(){
 const tr=(zh,us)=>en?us:zh;
 document.documentElement.lang=en?'en':'zh-CN';
 $('lang').textContent=tr('EN','中文');label('lang',tr('English','中文'));
 $('pre').textContent=received?tr('A LETTER IN STARLIGHT','星 光 来 信'):tr('THE 89TH KEY','第  八  十  九  键');
 $('name').innerHTML=tr('第<i>89</i>键','The<i>89</i><sup>th</sup> Key');
 $('lead').textContent=received?tr('有一封写给你的信，藏在星海里。','Someone left you a song in the stars.'):tr('写下一句「如果」，让星海为你谱曲。','Write a wish. Let the stars play it back.');
 $('playText').textContent=received?tr('打开星笺','Open letter'):tr('听见它','Play');
 pageLanguage();
 dream.placeholder=samples[sample][+en]+(en?'':'……');
 $('erase').hidden=!dream.value;
 $('edit').querySelector('span').textContent=tr('改写','Edit');
 $('save').querySelector('span').textContent=tr('保存','Save');
 $('wave').querySelector('span').textContent=tr('导出音乐','Save music');
 $('letter').querySelector('span').textContent=tr('制作可弹奏的星笺','Save playable letter');
 label('dream',tr('写下你的梦','Write a wish'));label('erase',tr('清空','Clear'));
 label('full',tr('切换全屏','Toggle fullscreen'));label('help',tr('如何演奏','How to play'));label('close',tr('关闭','Close'));label('seek',tr('播放进度','Seek'));label('transport',tr('演奏控制','Playback'));
 $('rays').setAttribute('d',muted?'M16 9L22 15 M22 9L16 15':'M15 8Q19 12 15 16 M18.5 5Q25 12 18.5 19');
 label('mute',muted?tr('打开声音','Unmute'):tr('静音','Mute'));
 [...modal.querySelectorAll('h2,p')].forEach((p,i)=>p.textContent=(en?aboutEn:aboutZh)[i]);
 $('guide').textContent=matchMedia('(pointer:coarse)').matches?tr('轻触星空，滑动指尖演奏','Touch the sky and slide to play'):tr('按住滑过星弦，或用键盘自由演奏','Drag across the strings or play the keys');
 syncControls();
}
function syncControls(){
 let paused=!playing,done=elapsed>=duration;
 $('toggle').innerHTML='<svg viewBox="0 0 24 24">'+(done?'<path d="M4 7V2M4 7H9 M4.3 7A9 9 0 1 1 3 12"/>':paused?'<path style="fill:currentColor" d="M6 4L20 12L6 20Z"/>':'<path d="M8 5V19M16 5V19" stroke-width="4"/>')+'</svg>';
 label('toggle',done?(en?'Replay':'重听'):paused?(en?'Play':'继续'):(en?'Pause':'暂停'));
}
$('lang').onclick=()=>{if(!received&&!view&&dream.value===samples[sample][+en])dream.value=samples[sample][+!en];en=!en;syncLang();if(!view)previewDream(displayName())};
$('help').onclick=()=>modal.showModal();$('close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}};
$('mute').onclick=()=>{muted=!muted;audio.setMuted(muted);syncLang()};
$('full').hidden=!document.fullscreenEnabled&&!document.webkitFullscreenEnabled;
$('full').onclick=async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else await(stage.requestFullscreen||stage.webkitRequestFullscreen).call(stage)}catch{say(en?'Fullscreen unavailable':'当前窗口不支持全屏')}};
$('next').onclick=()=>showGallery();
$('erase').onclick=()=>{dream.value='';received=false;syncLang();previewDream(displayName());dream.focus()};
dream.oninput=e=>{if(received){received=false;syncLang()}$('erase').hidden=!dream.value;if(!e.isComposing)trackInput()};
dream.addEventListener('compositionend',()=>trackInput());
const touched=new Map();
for(let i=0;i<10;i++){
 const k=document.createElement('button');k.className='key';k.textContent=keys[i];k.setAttribute('aria-label',keys[i]+' · '+['B3','D4','E4','F♯4','A4','B4','D5','E5','F♯5','A5'][i]);k.addEventListener('click',e=>{if(e.detail===0)strike(i)});
 $('keys').append(k);keyBtns.push(k)
}
function seedWord(text){let h=2166136261;for(let c of text){h^=c.codePointAt(0);h=Math.imul(h,16777619);h^=h>>>13}return h>>>0}
// Eight bars, recurring motif, responding bass and a final sung cadence.
function compose(text){
 const codes=Array.from(text,c=>c.codePointAt(0)),seed=seedWord(text),r=rng(seed);
 const plans=[[[38,4],[45,4],[47,3],[43,4],[38,4],[40,3],[45,4],[38,4]],[[47,3],[43,4],[38,4],[45,4],[47,3],[40,3],[43,4],[38,4]],[[43,4],[38,4],[40,3],[45,4],[42,3],[43,4],[45,4],[38,4]]];
 const plan=plans[seed%plans.length],rhythms=[[0,2,4,5,7],[0,3,4,6],[0,2,3,6,7],[0,1,4,6],[0,3,5],[0,2,4,6]],out=[];
 const note=(t,midi,v,pan)=>out.push({t,midi,v,pan});
 const motif=Array.from({length:16},(_,i)=>((codes[i%codes.length]>>i%4)+floor(r()*9))%5-2);
 let index=5,count=0;
 for(let bar=0;bar<8;bar++){
  const [root,third]=plan[bar],t=bar*3+.04;
  out.push({t,root,third});note(t,root+12,.49,-.28);note(t+.742,root+19,.31,-.19);
  if(bar>0&&bar<7){
   note(t+1.51,root+24+third,.36,.18);
   if(bar>=3){note(t+1.885,root+19,.26,-.22);note(t+2.255,root+24,.34,.18)}
  }
  const pattern=bar===7?[0,2,4,5]:rhythms[(codes[bar%codes.length]+seed+bar%4)%rhythms.length];
  pattern.forEach((p,j)=>{
   index=clamp(index+motif[((bar%4)*4+j)%16],1,9);
   if(!j){
    const ok=scale.map((m,k)=>[k,(m-root)%12]).filter(q=>[0,third,7].includes(q[1])&&q[0]>0);
    index=ok[floor(r()*ok.length)][0];
    if(index<4&&bar>2&&bar<7)index=min(9,index+5);
   }
   if(bar===7)index=[9,8,7,6][j];
   if(bar===0&&j===0)index=4+codes[0]%5;
   const m=scale[index],vel=(j===0?.9:.7)+r()*.092-.07*(bar===0);
   const tt=t+.02+p*.375+r()*.023;
   note(tt,m,vel,(index-4.5)*.098);count++;
   if(bar===5&&j%2===0)note(tt+.188,m+12,.22,.27);
  });
 }
 note(22.89,50,.50,-.27);note(23.29,62,.45,.21);
 return out.sort((a,b)=>a.t-b.t);
}
let lock=false;
async function ready(){try{await audio.start();return true}catch{say(en?'Open in a browser to enable audio':'请在浏览器中打开以启用声音');return false}}
async function strike(i){if(await ready()){audio.play(scale[i],.92,(i-4.5)*.114);hit(i,1)}}
function position(){return playing?clamp(audio.time-anchor,0,duration):elapsed}
function resetPlay(p,run=true){
 audio.hush();elapsed=p;idx=vis=0;while(idx<events.length&&events[idx].t<p-.018)idx++;vis=idx;
 anchor=audio.time-p+.07;playing=run&&p<duration;syncControls();schedule();updateClock(p);
}
function updateClock(p){seek.value=p;seek.style.setProperty('--t',p/duration*100+'%');$('clock').textContent='0:'+String(floor(p)).padStart(2,'0')}
function schedule(){
 if(!playing)return;
 const p=position();
 while(idx<events.length&&events[idx].t<p+.55){
  let e=events[idx++],d=anchor+e.t-audio.time;
  if(d<-.14)continue;
  if(e.root!=null)audio.chord(e.root,e.third,d);else audio.play(e.midi,e.v,e.pan,d);
 }
 while(vis<events.length&&events[vis].t<=p){
  let e=events[vis++];
  if(e.midi!=null&&e.t>p-.22){
   const k=scale.reduce((a,m,i)=>abs(m-e.midi)<abs(scale[a]-e.midi)?i:a,0);
   hit(k,e.v);
  }
 }
 if(p>=duration){playing=false;elapsed=duration;syncControls()}
 updateClock(p);
}
setInterval(schedule,35);
$('intro').onsubmit=async e=>{
 e.preventDefault();if(lock||view)return;lock=true;
 const d=dream.value.trim()||samples[sample][+en];dream.blur();
 if(!await ready()){lock=false;return}
 previewDream(d);composition=d;title.textContent=d;makeText(d);events=compose(d);view=true;stage.classList.add('perform');
 resetPlay(0);lock=false;
};
function closeMenu(){menu.hidden=true;$('save').setAttribute('aria-expanded','false')}
function leave(){enterAt=t-position();resetPlay(0,false);stage.classList.remove('perform');view=false;closeMenu();dream.value=composition;syncLang()}
$('edit').onclick=leave;
$('toggle').onclick=async()=>{if(!await ready())return;resetPlay(elapsed>=duration?0:position(),!playing)};
let dragging=false,was=false;
seek.onpointerdown=()=>{was=playing;dragging=true;resetPlay(position(),false)};
seek.oninput=()=>{let time=+seek.value;resetPlay(time,dragging?false:playing)};
function endSeek(){if(dragging){dragging=false;resetPlay(+seek.value,was)}}
window.addEventListener('pointerup',endSeek);window.addEventListener('pointercancel',endSeek);
$('save').onclick=()=>{menu.hidden=!menu.hidden;$('save').setAttribute('aria-expanded',String(!menu.hidden))};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#saveMenu,#save'))closeMenu()});
function exportBlob(blob,name){
 const src=URL.createObjectURL(blob),a=document.createElement('a');a.href=src;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),30000)
}
$('wave').onclick=async()=>{
 closeMenu();say(en?'Rendering your music…':'正在合成你的乐曲……');
 const filename='StarPiano-89-'+seedWord(composition).toString(16)+'.wav';
 try{exportBlob(await window.StarlightPiano.render(events,duration),filename);say(en?'WAV ready':'乐曲已生成')}catch{say(en?'Try a desktop browser to save':'请用桌面浏览器导出')}
};
$('letter').onclick=()=>{
 closeMenu();
 const data=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({d:composition,en}))));
 const html=pristine.replace(/<meta name="dedication" content="[^"]*">/,'<meta name="dedication" content="'+data+'">');
 exportBlob(new Blob([html],{type:'text/html;charset=utf-8'}),'StarPiano-Starletter-'+seedWord(composition).toString(16)+'.html');
 say(en?'Your playable letter is ready':'星笺已生成，打开后即可演奏')
};
window.addEventListener('keydown',e=>{
 if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey||modal.open||cinema.open||gallery.open||sharing.open)return;
 if(e.target===dream){if(e.key==='Escape')dream.blur();return}
 if(e.key==='Escape'){if(!menu.hidden)closeMenu();else if(view)leave();return}
 if(e.code==='Space'&&view&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)$('toggle').click();return}
 let i=keys.indexOf(e.key.toUpperCase());if(i>=0&&e.key.length===1&&!e.repeat){e.preventDefault();strike(i)}
});
@@SHARE@@
@@DREAMS@@
syncLang();
// A CPU point renderer keeps the instrument self-contained, including on systems with WebGL disabled.
const raw=atob('@@WHALE@@'), data=Uint8Array.from(raw,c=>c.charCodeAt(0)), dv=new DataView(data.buffer),total=data.length/11;
const v=new Float32Array(total*18),r=rng(3041);
for(let i=0;i<total;i++){
 let o=i*18,j=i*11;
 const x=v[o]=dv.getInt16(j,true)/30000,y=v[o+1]=dv.getInt16(j+2,true)/30000,z=v[o+2]=dv.getInt16(j+4,true)/30000;
 v[o+3]=data[j+6]/127.5-1;v[o+4]=data[j+7]/127.5-1;v[o+5]=data[j+8]/127.5-1;
 v[o+6]=pow(data[j+9]/255,2.18);v[o+7]=data[j+10]/255;
 v[o+8]=r();v[o+9]=r();v[o+10]=range(-.5,.99,x);v[o+11]=range(.165,.57,abs(z))*range(.21,.11,x);
 const rad=pow(r(),1.12)*1.1,theta=(i%2)*pi-3.96*Math.log(.1+rad)+(r()+r()-1)*(i%5===0?3.6:.53);
 v[o+12]=rad*cos(theta);v[o+13]=rad*sin(theta);v[o+14]=(r()+r()+r()-1.5)*.09;v[o+15]=rad;
 v[o+16]=sin(3.22*x);v[o+17]=cos(3.22*x)
}
let W=0,H=0,fw=0,fh=0,D=1,ratio=1,mobile=false,count=total,display=null,pixels,energy,warmth,ink=null,kline=null;
let tx=new Float32Array(total),ty=new Float32Array(total),fW=0,fH=0,loadedText=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const glow=document.createElement('canvas'),B=glow.getContext('2d',{alpha:false});
const starDeck=Array.from({length:320},()=>[r(),r(),.3+r()*1.15,r()*9,r()*.81]);
let xgoal=0,ygoal=0,px=0,py=0,enter=0,last=frameTime(), t=1.18, pulse=0;
let hits=Array(10).fill(-100),levels=Array(10).fill(0),hover=-1,particles=[],ripples=[];
function resize(){
 W=stage.clientWidth;H=stage.clientHeight;
 if(!W||!H)return;
 mobile=W/H<=1.2||W<=760&&H>540;
 D=min(2,devicePixelRatio||1);sparks.width=round(W*D);sparks.height=round(H*D);C.setTransform(D,0,0,D,0,0);
 ratio=min(2,Math.max(1,devicePixelRatio||1),1850/W,1216/H,sqrt(1900000/(W*H)));
 fw=field.width=round(W*ratio);fh=field.height=round(H*ratio);
 display=F.createImageData(fw,fh);pixels=new Uint32Array(display.data.buffer);
 energy=new Float32Array(fw*fh);warmth=new Float32Array(fw*fh);
 glow.width=fw>>2;glow.height=fh>>2;
 count=mobile?min(62000,total):total;
 kline=$('keys').getBoundingClientRect();
 if(composition)makeText(composition);
}
const round=Math.round;
function makeText(s){
 const pts=[],a=document.createElement('canvas');a.width=1660;a.height=720;const c=a.getContext('2d',{willReadFrequently:true});
 const widths=mobile?10:18;
 let lines=[],line='',units=0;
 for(let ch of Array.from(s)){const len=ch.codePointAt(0)<256?.53:1;
  if(line&&units+len>widths){lines.push(line);units=0;line=''}
  line+=ch;units+=len;
 }
 if(line)lines.push(line);
 c.fillStyle='white';c.font='500 154px "Songti SC","Noto Serif CJK SC","STSong","PingFang SC","Times New Roman",serif';
 let size=min(170,floor(154*1540/max(...lines.map(l=>c.measureText(l).width))),floor(690/(lines.length*1.24)));
 c.font='500 '+size+'px "Songti SC","Noto Serif CJK SC","STSong","PingFang SC","Times New Roman",serif';
 c.textAlign='center';c.textBaseline='middle';
 lines.forEach((l,i)=>c.fillText(l,830,360+(i-.5*(lines.length-1))*size*1.23));
 const buf=c.getImageData(0,0,1660,720).data;
 let x0=1660,x1=0,y0=720,y1=0;
 for(let i=0;i<1660*720;i++)if(buf[4*i+3]>60){
  const x=i%1660,y=floor(i/1660);pts.push(i);x0=min(x,x0);x1=max(x,x1);y0=min(y,y0);y1=max(y,y1)
 }
 loadedText=!!pts.length;if(!loadedText)return;
 fW=x1-x0+1;fH=y1-y0+1;
 const rn=rng(seedWord(s));
 for(let i=0;i<total;i++){
  let p=pts[floor(rn()*pts.length)];
  tx[i]=p%1660-(x1+x0)*.5+rn()-.5;ty[i]=floor(p/1660)-(y1+y0)*.5+rn()-.5;
 }
}
function hit(i,v){
 const pos=keyPoint(i);let now=frameTime();hits[i]=now;levels[i]=v;pulse=max(pulse,v);
 if(ripples.length<50)ripples.push([pos[0],pos[1],now,v]);
 for(let j=0;j<20*v&&!reduced;j++)particles.push({x:pos[0],y:pos[1],at:now,vx:(r()-.5)*130,vy:-40-140*r(),l:.45+r()*1.1,s:r()*1.5+.5});
}
function drawPoints(p,now){
 const mixin=range(.3,1,enter);
 const gal=currentKind===0?range(4.5,8.38,p)*(1-range(12.05,15.35,p))*mixin:0;
 const reveal=currentKind===0?12.05:13.37+(currentKind%4)*.52;
 const word=loadedText?range(reveal,reveal+2.8,p)*(1-range(20.72,24.42,p))*mixin:0;
 const sea=max(0,1-word-gal);
 title.classList.toggle('fading',word>.16);
 const chaos=(sea*gal+gal*word+word*sea)*4;
 const wave=.83*t,und=sin(wave),undC=cos(wave),sfin=.153*sin(.54*t-.78);
 const yaw=.492+.115*sin(.22*t)+.41*px, pitch=-.316+.13*cos(t*.24)+.21*py, roll=-.162-.104*sin(.43*t)+.08*px;
 const ca=cos(yaw),sa=sin(yaw),cb=cos(pitch),sb=sin(pitch),cc=cos(roll),sc=sin(roll);
 const centerX=fw*blend(mobile?.468:.681,.504,mixin)+fw*px*.012,centerY=fh*(blend(mobile?.217:.423,mobile?.489:.458,mixin)+.016*sin(.85*t)+.015*py);
 const whaleSize=mobile?min(fw*.411,fh*(.192+.047*mixin)):min((.252+.106*mixin)*fw,fh*(.469+.065*mixin));
 const gAngle=.32*t+px*.45,sg=sin(gAngle),cg=cos(gAngle),gh=(.48+sin(t*.39)*.21+py*.14),gs=min(.437*fw,.531*fh),sh=-.21+.22*cos(t*.47);
 const textScale=min(fw*(mobile?.84:.756)/fW,fh*.30/fH,fh*.00175),headY=(mobile?.485:.458)*fh;
 const whBright=clamp(whaleSize*whaleSize/296000,.095,2.2)*(97000/count);
 const textBrightness=clamp(fW*fH*textScale*textScale/count, .038,2.68)*.59;
 const bright=1+.14*pulse;
 energy.fill(0);warmth.fill(0);
 if(model)renderStage(p,now,mixin,word,headY,textScale,textBrightness);
 else for(let i=0;i<count;i++){
  const o=i*18,m=v[o+8],q=v[o+9];
  let xx=0,yy=0,light=0,amber=0;
  if(sea>.00001){
    let x=v[o],y=v[o+1],z=v[o+2];
    const k=v[o+10],phi=und*v[o+17]-undC*v[o+16],b=undC*v[o+17]+und*v[o+16];
    x-=y*.37*k*phi+.029*k*k*b*b;
    y+=(.19*k*b+.02*phi+v[o+11]*sfin);
    z+=.03*k*phi;
    const a=x*ca-z*sa,h=x*sa+z*ca,bb=h*sb+y*cb,zz=h*cb-y*sb;
    const scale=whaleSize*3.25/(3.04-zz);
    xx=(centerX+(a*cc-bb*sc)*scale)*sea;yy=(centerY-(bb*cc+a*sc)*scale)*sea;
    const face=(v[o+3]*sa+v[o+5]*ca)*cb-v[o+4]*sb,edge=1-abs(face);
    let l=v[o+6]*(.47+1.65*edge*edge+.5*max(0,v[o+4]))*(.062+.95*range(-.17,.16,face))*(.65+1.86*m*m)*whBright;
    if(v[o+7]>.7&&v[o]<-.31){if(v[o+2]<0)l=0;else l*=3.35}
    light=l*sea;amber=v[o+7]*sea;
  }
  if(gal>.00001){
    const a=v[o+12]*cg-v[o+13]*sg,b=v[o+12]*sg+v[o+13]*cg;
    const u=a*gs,w=(b*gh+v[o+14])*gs;
    xx+=(.5*fw+u-sh*w)*gal;yy+=(headY+w+sh*u)*gal;
    light+=gal*(.16+.94*m*m)*range(1.12,.73,v[o+15])*(1+q*.62);
    amber+=gal*(.78*range(.64,.09,v[o+15])+.22*(q>.94));
  }
  if(word>.00001){
    xx+=(.5*fw+tx[i]*textScale+(q-.5)*2.4)*word;
    yy+=(headY+ty[i]*textScale+(m-.5)*2.22)*word;
    light+=word*textBrightness*(.41+.75*m*m);
    amber+=word*(.22+.68*q);
  }
  if(swap>0){xx+=swap*(q-.5)*.23*fh;yy+=swap*(m-.5)*.2*fh}
  if(chaos>.0001){
   const spread=chaos*(reduced?.05:.36)*fh;
   xx+=spread*(m-.5)*2.1;
   yy+=spread*(q-.5)*1.85;
   light*=1-chaos*.37;
  }
  if(xx<0||xx>=fw-1||yy<0||yy>=fh-1)continue;
  const ix=xx|0,iy=yy|0,j=iy*fw+ix,dx=xx-ix,dy=yy-iy;
  light*=bright*(.72+.32*sin(5.8*t+m*409+q*60));
  const u=light*(1-dy),b=light*dy;
  energy[j]+=u*(1-dx);energy[j+1]+=u*dx;energy[j+fw]+=b*(1-dx);energy[j+fw+1]+=b*dx;
  if(amber>.018){warmth[j]+=u*(1-dx)*amber;warmth[j+1]+=u*dx*amber;warmth[j+fw]+=b*(1-dx)*amber;warmth[j+fw+1]+=b*dx*amber}
 }
 for(let i=0;i<pixels.length;i++){
   const a=energy[i];
   if(a<.0003){pixels[i]=0xff000000;continue}
   const g=sqrt(a),h=clamp(warmth[i]/a),c=min(247,.95*g*248);
   const red=min(255,c*(.34+.42*g+1.59*h)),green=min(255,c*(.88+.12*g-.115*h)),blue=min(255,c*(1.38-1.11*h));
   pixels[i]=0xff000000|(red|0)|((green|0)<<8)|((blue|0)<<16);
 }
 F.putImageData(display,0,0);
 B.imageSmoothingEnabled=true;B.imageSmoothingQuality='medium';B.drawImage(field,0,0,glow.width,glow.height);
 F.globalCompositeOperation='lighter';F.globalAlpha=.68;F.drawImage(glow,0,0,fw,fh);
 B.filter='blur(2px)';B.drawImage(glow,0,0);B.filter='none';F.globalAlpha=.87;F.drawImage(glow,0,0,fw,fh);
 F.globalAlpha=1;F.globalCompositeOperation='source-over';
}
function keyPoint(i){
 const u=(i+.5)/10;
 return [kline.x+kline.width*u,kline.y+kline.height*(.394+.10*sin(t*.82+7*u)+.049*sin(14*u-.44*t))];
}
function light(x,y,sz,gold,a){
 const col=gold?'255,210,143':'154,217,255';
 const g=C.createRadialGradient(x,y,0,x,y,sz);
 g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.18,'rgba('+col+','+a*.44+')');g.addColorStop(1,'rgba('+col+',0)');
 C.fillStyle=g;C.fillRect(x-sz,y-sz,sz*2,sz*2)
}
function dot(x,y,size,color){C.beginPath();C.arc(x,y,size,0,tau);C.fillStyle=color;C.fill()}
function drawAir(now,p){
 C.clearRect(0,0,W,H);C.globalCompositeOperation='lighter';
 for(const [a,b,c,d,l] of starDeck){
  const x=(a*W+8*sin(t*.28+d)+W+px*12*c)%W,y=(H*b-((.85+1.75*l)*t)%H+H+py*11*c)%H;
  let opacity=(.57+.39*sin(d+1.75*t))*l;
  if(!view&&x<W*.41&&y>H*.25&&y<H*.68)opacity*=.28;
  dot(x,y,c*.72,'rgba(205,228,255,'+opacity+')');
  if(c>1.36)light(x,y,11,d>5.7,opacity*.55);
 }
 const x0=kline.x,ww=kline.width,y0=kline.y,hh=kline.height;
 let xA,yA;
 for(let j=0;j<6;j++){
  C.beginPath();
  for(let i=0;i<=260;i++){
   let u=i/260*1.28-.14;
   const x=x0+ww*u,y=y0+hh*(.394+.1*sin(t*.82+7*u)+.049*sin(14*u-.44*t)+j*.024*sin(7*u-.77*t+.04*j));
   if(!i)C.moveTo(x,y);else C.lineTo(x,y);
  }
  C.lineWidth=j===0?.87:.6;C.strokeStyle=j===0?'#c9e1ff45':'#c0dcff17';C.stroke()
 }
 for(let i=0;i<10;i++){
  const [x,y]=keyPoint(i),amp=levels[i]*exp(-2.45*(now-hits[i])),focus=hover===i?.39:0,s=amp+focus;
  keyBtns[i].classList.toggle('hit',s>.15);
  const g=C.createLinearGradient(x,y-hh*.64,x,y0+hh-20);
  g.addColorStop(0,'#a7dbff00');g.addColorStop(.66,s>.15?'#fbd399cc':'#c7e4ff77');g.addColorStop(1,'#bcdcff14');
  C.strokeStyle=g;C.lineWidth=.95;C.beginPath();C.moveTo(x,y-hh*.64);C.lineTo(x,y0+hh-20);C.stroke();
  light(x,y,15+26*s,true,.49+.47*amp);
  dot(x,y,2.03+2.4*s,'#ffedcc');
  if(s>.11){C.beginPath();C.arc(x,y,9+s*2,0,tau);C.strokeStyle='rgba(255,211,145,'+min(.9,s)+')';C.stroke()}
 }
 ripples=ripples.filter(([x,y,b,v])=>{
   let age=now-b;if(age>1.23)return false;
   C.lineWidth=1;C.strokeStyle='rgba(255,210,149,'+v*max(0,.68-age*.56)+')';
   C.beginPath();C.ellipse(x,y,6+age*114,3+age*29,0,0,tau);C.stroke();return true
 });
 particles=particles.filter(o=>{
   const u=now-o.at;if(u>o.l)return false;
   dot(o.x+o.vx*u,o.y+o.vy*u+u*u*29,o.s*(1-u/o.l),'rgba(255,225,167,'+(1-u/o.l)+')');return true
 });
 if(currentKind===0&&view&&p>6&&p<14&&!reduced){
  const strength=range(6,8.25,p)*(1-range(12,14,p));
  light(W*.5,H*(mobile?.485:.458),W*.106,true,strength*(.52+.36*pulse));
 }
}
function frame(){
 if(cinema.open||gallery.open||document.hidden){requestAnimationFrame(frame);return}
 const now=frameTime(),dt=now-last;
 if(dt>(reduced?.09:.025)){
  const step=min(.085,dt);
  swap=max(0,swap-step*2.05);last=now;t+=step*(reduced?.065:1);
  enter=clamp(enter+step*(view?.72:-1.21));
  px+=(xgoal-px)*min(1,step*3.8);py+=(ygoal-py)*min(1,step*3.8);pulse*=exp(-step*3.34);
  const p=position();if(W>0&&H>0){drawPoints(p,now);drawAir(now,p)}
 }
 requestAnimationFrame(frame)
}
function whichKey(e){
 const box=kline;return clamp(floor(10*(e.clientX-box.left)/box.width),0,9)
}
function move(e){
 if(!reduced){xgoal=clamp(e.clientX/W*2-1,-1,1);ygoal=clamp(e.clientY/H*2-1,-1,1)}
 const k=whichKey(e);
 hover=e.clientY>=kline.top&&e.clientY<=kline.bottom?k:-1;
 if(touched.has(e.pointerId)&&k!==touched.get(e.pointerId)){
  touched.set(e.pointerId,k);strike(k);
 }
}
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||e.target.closest('header,#intro,#transport,dialog')||modal.open||cinema.open||gallery.open||sharing.open)return;
 stage.setPointerCapture(e.pointerId);const k=whichKey(e);touched.set(e.pointerId,k);strike(k);move(e);
});
stage.addEventListener('pointermove',move);
for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,e=>{touched.delete(e.pointerId);hover=-1});
stage.addEventListener('pointerleave',()=>{xgoal=ygoal=0;hover=-1});
let resizeTimer;
window.addEventListener('resize',()=>{
 stage.classList.add('resizing');clearTimeout(resizeTimer);
 resizeTimer=setTimeout(()=>stage.classList.remove('resizing'),180);
 resize();
});
resize();previewDream(displayName());openLink();frame();
})();
