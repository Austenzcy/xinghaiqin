// Scene models are local. Only explicit share actions put a wish in a URL.
const blueprints=[null,seaScene,letterScene,campusScene,marsScene,summerScene,starScene,flightScene,cityScene,pianoScene,gardenScene,heartScene,sculptureScene];
const meanings=[
 [0,/鲸|巨鱼|海豚|whale|dolphin|🐋|🐳/iu],
 [3,/大学|上学|学校|母校|高中|小学|课堂|毕业|校园|学士|学院|学生|读书|教师|老师|孩子.*学|教室|高考|教育|考研|学府|南大|清华|北大|博士|科研|学业|学者|university|college|school|campus|graduat|student|educat|study|classroom|🎓|🏫/iu],
 [4,/火星|星球|行星|太空|宇航|外星|星际|登月|宇宙|航天|地球|月球|mars|planet|astronaut|space|cosmos|earth|🚀|🪐/iu],
 [2,/未来.*自己|十年后|写信|一封|寄给|寄出|时光|时间|回到过去|小时候|光阴|纸飞机|慢下来|letter|mail|future self|time|postcard|✉|💌/iu],
 [5,/故乡|家乡|回家|江南|外婆|奶奶|爷爷|童年|夏夜|萤火|乡村|乡间|老家|老屋|乌篷|石桥|小院|老街|庭院|村庄|夏天|老宅|家人|爸爸|妈妈|hometown|back home|summer|village|firefl|grandma|family|🏡/iu],
 [9,/琴|歌|唱|音乐|乐队|旋律|乐器|跳舞|舞台|乐章|乐谱|作曲|弦乐|piano|sing|song|tune|concert|music|melody|🎵|🎹/iu],
 [8,/城市|大厦|烟花|烟火|新年|万家灯火|过年|楼宇|霓虹|上海|纽约|东京|香港|伦敦|深圳|夜景|跨年|city|cities|skyline|firework|new year|metropolis|🎆|🌃/iu],
 [7,/飞翔|翱翔|飞过|飞越|会飞|飞行|飞上|天空|云海|登山|山顶|远方|群山|山峰|雪山|白鹤|鹤|候鸟|旅行|自由|翅膀|长出.*翼|飞鸟|环球|mountain|bird|wings?|\bfly|flying|flight|crane|travel|soar|freedom|🕊|🏔/iu],
 [10,/春天|春风|鲜花|花朵|开花|花开|绽放|荷花|莲花|玫瑰|花海|蝴蝶|花园|种子|发芽|森林|树|植物|草原|自然|春日|花|flower|garden|bloom|spring|lotus|butterfl|forest|tree|🌸|💐|🦋/iu],
 [11,/爱|喜欢|心跳|相遇|相逢|永远|牵手|再见|在一起|拥抱|婚礼|恋人|陪伴|幸福|想你|思念|重逢|相伴|白头|相守|愿我们|和你|love|heart|forever|falling for|together|hug|marry|💗|❤|💕/iu],
 [1,/海|远航|风帆|帆船|船|灯塔|沙滩|波浪|大洋|航行|冲浪|港口|潮汐|ocean|coast|\bsea\b|sail|shore|waves?|beach|lighthouse|⛵|🌊/iu],
 [6,/星|鹿|银河|光年|流星|月亮|月光|夜空|北极光|星座|名字|晚安|光芒|星河|star|deer|moon|night|galaxy|aurora|🦌|✨|⭐/iu]
];
function identify(text){
 const key=text.trim().normalize('NFKC'),preset=samples.findIndex(row=>row.some(s=>s.normalize('NFKC')===key));
 if(preset>=0)return preset;
 for(const [id,re] of meanings)if(re.test(key))return id;
 return 12;
}
function makeModel(kind,text){
 if(kind===0)return null;
 const seed=seedWord(text),rand=rng(seed||7),pts=new Float32Array(6*142000);
 let n=0;
 function dot(x,y,z,light=1,warm=0,group=0){
  if(n*6>=pts.length)return;
  const o=6*n++;pts[o]=x;pts[o+1]=y;pts[o+2]=z;pts[o+3]=light;pts[o+4]=warm;pts[o+5]=group;
 }
 const anim=blueprints[kind]({rand,dot});
 // Shuffle for unbiased decimation on smaller devices, preserving moving groups.
 for(let i=n-1;i>0;i--){
  const j=floor(rand()*(i+1))*6;
  for(let k=0;k<6;k++){let x=pts[i*6+k];pts[i*6+k]=pts[j+k];pts[j+k]=x}
 }
 return {kind,seed,pts,n,anim,offset:seed%733*.005,spread:1+(seed%41-20)*.002};
}
let currentKind=0,model=null,prepared='',swap=0,debounce,enterAt=0;
const q4=new Float64Array(4);
function previewDream(text){
 clearTimeout(debounce);
 text=text.trim()||samples[sample][+en];if(prepared===text)return;
 const newKind=identify(text);
 const initial=!prepared;
 prepared=text;currentKind=newKind;
 stage.dataset.mood=String(newKind);
 model=makeModel(newKind,text);enterAt=t;
 if(!initial&&!reduced)swap=1;
}
function trackInput(){
 clearTimeout(debounce);debounce=setTimeout(()=>previewDream(dream.value),280)
}
function displayName(){return dream.value.trim()||samples[sample][+en]}
function renderStage(p,now,mixin,word,headY,textScale,textBrightness){
 const {kind,n,anim,pts,offset,spread}=model;
 const nDraw=min(n,mobile?51000:92500);
 const cs=mobile?.505:.709;
 const cx=fw*(blend(cs,.5,mixin)+.01*px),cy=fh*(blend(mobile?.231:.442,mobile?.498:.461,mixin)+.006*py);
 const sz=mobile?min(fw*.462,fh*(.224+.14*mixin)):min(fw*(.259+.151*mixin),fh*(.479+.018*mixin));
 const gain=[1,.78,.98,.81,.86,1.19,1.31,1,.99,1,.94,.86,1.02][kind];
 const opac=clamp(sz*sz/(nDraw*2.22),.125,2.24)*gain;
 const seconds=(view?p*(reduced?.1:1):t-enterAt)+offset;
 const yaw=.123*px+.065*sin(.38*t+offset),pitch=.089*py+.028*cos(.43*t);
 const ca=cos(yaw),sa=sin(yaw),cb=cos(pitch),sb=sin(pitch);
 const jitter=swap*(reduced?0:.13),breath=1+(reduced?0:.006*pulse);
 const tone=1+.18*pulse;
 const twirl=word*(1-word)*4;
 const sceneSize=sz*spread*breath*(1-.026*twirl);
 const angle=(kind%2===0?-1:1)*twirl*(.39+.16*(kind%4)),ac=cos(angle),as=sin(angle);
 for(let i=0;i<nDraw;i++){
  const o=6*i,k=18*i,r1=v[k+8],r2=v[k+9],group=pts[o+5];
  let x=pts[o],y=pts[o+1],z=pts[o+2],intensity=pts[o+3],amber=pts[o+4];
  if(group!==0&&word<.9999){
   q4[0]=x;q4[1]=y;q4[2]=z;q4[3]=1;
   anim(x,y,z,group,seconds,pulse,i,q4);
   x=q4[0];y=q4[1];z=q4[2];intensity*=max(0,q4[3]);
  }
  const a=ca*x-sa*z,b=sa*x+ca*z,c=cb*y-sb*b,d=cb*b+sb*y;
  const factor=sceneSize*(1+.077*d);
  let xx=cx+factor*(a*ac-c*as);
  let yy=cy-factor*(c*ac+a*as);
  let l=opac*intensity*(.33+r1*.81)*(.81+.23*sin(t*3.9+713*r2))*tone;
  if(word>0){
    xx=blend(xx,.5*fw+tx[i]*textScale+(r1-.5)*2.4,word);
    yy=blend(yy,headY+ty[i]*textScale+(r2-.5)*2.2,word);
    l=blend(l,textBrightness*(count/nDraw)*(.28+.49*r1*r1),word);
    amber=blend(amber,.21+.66*r2,word);
  }
  if(twirl>.0001||jitter>.00001){
   const w=(reduced?.015:.272)*twirl+jitter;
   xx+=sz*w*(r1-.5)*2;yy+=sz*w*(r2-.5)*1.72;
   l*=1-twirl*.32;
  }
  if(!(xx>=0&&xx<fw-1&&yy>=0&&yy<fh-1&&l>0))continue;
  const ix=xx|0,iy=yy|0,j=iy*fw+ix,dx=xx-ix,dy=yy-iy;
  const u=l*(1-dy),w=l*dy;
  energy[j]+=u*(1-dx);energy[j+1]+=u*dx;energy[j+fw]+=w*(1-dx);energy[j+fw+1]+=w*dx;
  if(amber>.01){warmth[j]+=u*(1-dx)*amber;warmth[j+1]+=u*dx*amber;warmth[j+fw]+=w*(1-dx)*amber;warmth[j+fw+1]+=w*dx*amber}
 }
}
// Draw each miniature from the same geometry, no image requests.
function miniature(canvas,id){
 const scene=makeModel(id,samples[id][0]),w=canvas.width=404,h=canvas.height=213;
 const ctx=canvas.getContext('2d'),buf=ctx.createImageData(w,h),light=new Float32Array(w*h),color=new Float32Array(w*h);
 const n=id===0?total:scene.n;
 for(let i=0;i<n;i++){
  let x,y,l,warm;
  if(!id){
   const o=i*18,a=v[o]*.846-v[o+2]*.535,b=v[o]*.535+v[o+2]*.846,c=v[o+1]*.945-.327*b;
   x=(a*.972+c*.225)*.99;y=(c*.972-a*.225)+.08;
   l=v[o+6]*(.2+.95*range(-.25,.05,v[o+5]))*.4;warm=v[o+7];
  }else{
   let j=i*6,q=scene.pts;
   q4[0]=q[j];q4[1]=q[j+1];q4[2]=q[j+2];q4[3]=1;
   if(q[j+5])scene.anim(q[j],q[j+1],q[j+2],q[j+5],id===4?7.2:id===3?1.7:3.3,.1,i,q4);
   x=q4[0];y=q4[1];l=q[j+3]*q4[3]*(id===1||id===3||id===4||id===7||id===11?.166:.242);warm=q[j+4];
  }
  const a=round(w/2+x*183),b=round(h/2-y*182);
  if(a<0||a>=w||b<0||b>=h||l<=0)continue;
  light[b*w+a]+=l;color[b*w+a]+=warm*l;
 }
 for(let j=0;j<w*h;j++){
  const l=light[j],q=color[j]/(.001+l),b=min(234,sqrt(l)*181);
  buf.data[4*j]=b*(.44+q+.36*l);buf.data[4*j+1]=b*(.84-.106*q+.17*l);buf.data[4*j+2]=b*(1.25-.911*q+.15*l);buf.data[4*j+3]=255;
 }
 ctx.putImageData(buf,0,0);ctx.globalCompositeOperation='lighter';ctx.filter='blur(2px)';ctx.drawImage(canvas,0,0);
}
let cards=[],drawn=0;
function paintGallery(){
 if(!gallery.open||drawn>=cards.length)return;
 miniature(cards[drawn].firstElementChild,drawn);drawn++;
 requestAnimationFrame(paintGallery);
}
function showGallery(){
 if(!cards.length)cards=samples.map((row,id)=>{
  const b=document.createElement('button');b.type='button';b.innerHTML='<canvas aria-hidden="true"></canvas><span></span>';
  b.onclick=()=>{sample=id;received=false;dream.value=row[+en];syncLang();gallery.close();previewDream(dream.value);hit((id+1)%10,.78)};
  $('cards').appendChild(b);return b;
 });
 cards.forEach((b,i)=>{b.lastElementChild.textContent=samples[i][+en];b.setAttribute('aria-pressed',String(i===currentKind))});
 gallery.showModal();requestAnimationFrame(paintGallery);
}
