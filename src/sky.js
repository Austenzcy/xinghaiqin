/* Northern Lights. Each section carries a local radius and depth. */
function starScene(P) {
 const R=()=>P.rand(), mix=(a,b,t)=>a+(b-a)*t, {sin,cos,PI,sqrt,abs,exp,pow,min,max}=Math;
 const scatter=()=>R()+R()+R()-1.5, tau=2*PI;
 function spline(nodes,t) {
   let s=Math.min(t,.999999)*(nodes.length-1),j=Math.floor(s),f=s-j;
   const a=nodes[max(0,j-1)],b=nodes[j],c=nodes[j+1],d=nodes[min(nodes.length-1,j+2)];
   return b.map((u,k)=>u+.5*f*(c[k]-a[k]+f*(2*a[k]-5*u+4*c[k]-d[k]+f*(3*(u-c[k])+d[k]-a[k]))));
 }
 function skin(nodes,n,b,w=0,g=0) {
  for(let i=0;i<n;i++){
    const t=R(), [x,y,z,l,h]=spline(nodes,t), [xx,yy]=spline(nodes,t+.0004);
    const phi=Math.atan2(yy-y,xx-x),r=R()*tau;
    const u=sin(r),v=cos(r),edge=Math.pow(abs(u),12),d=l*u*(1+.021*scatter());
    const a=x-sin(phi)*d,c=y+cos(phi)*d,zr=z+h*v;
    let lum=b*(.17+.31*max(0,v)+edge*.94)*(.34+1.04*R())*(.66+.34*max(u,0));
    if(g===1&&a<-.27&&c>.12)lum*=.88;
    if(a<-.07&&a>-.24&&c>.003&&c<.082&&g===0) lum*=.27+.7*min(1,abs(a+.172)*14);
    if(a<-.127&&a>-.238&&c<.169&&g===1)lum*=.58+.37*min(1,abs(c-.133)*23);
    P.dot(a,c,zr,lum,w,g);
  }
 }
 function trail(nodes,n,life,w=.3,g=0,jitter=.0009) {
  for(let i=0;i<n;i++){
   let t=R(),[x,y,z]=spline(nodes,t);P.dot(x+scatter()*jitter,y+scatter()*jitter,z,life*(.25+.95*R()),w,g)
  }
 }
 function nova(x,y,z,r,b,w,g=0) {
  for(let j=0;j<105;j++){
   const v=R(),a=PI*.5*(j%4)+.04*scatter(),k=r*v*v;
   P.dot(x+k*cos(a)+.0009*scatter(),y+k*sin(a)+.0009*scatter(),z,b*(1-v)*(.3+R()),w,g);
  }
 }
 // Velvet, hindquarters, broad chest and flowing throat.
 skin([[-.226,-.035,0,.005,.012],[-.2,-.048,0,.069,.07],[-.137,-.054,0,.112,.113],[-.052,-.056,0,.112,.118],[.046,-.055,0,.102,.113],[.153,-.046,0,.077,.084],[.239,-.048,0,.093,.094],[.295,-.052,0,.074,.071],[.324,-.051,0,.004,.004]],13400,.71);
 skin([[-.146,-.057,0,.093,.102],[-.169,.006,0,.089,.085],[-.214,.055,0,.062,.064],[-.242,.105,0,.051,.055],[-.257,.151,0,.046,.048],[-.263,.177,0,.033,.032]],5580,.78,.016,1);
 for(let k=0;k<23;k++){
  const u=k/23,s=.057*sqrt(1-u*u);
  trail([[-.26+u*.06,.157,s*.87],[-.235+u*.066,.092,s*1.05],[-.193+u*.073,.031,s*1.5],[-.186+.13*u,-.057-R()*.032,.098]],68,.33,.13,1,.001);
 }
 skin([[-.221,.148,0,.004,.004],[-.245,.161,0,.042,.042],[-.277,.17,0,.054,.052],[-.301,.181,0,.043,.041],[-.333,.188,0,.029,.031],[-.373,.195,0,.024,.023],[-.39,.2,0,.02,.021],[-.402,.203,0,.004,.008]],3200,.8,.02,1);
 // Two delicately rimmed ears and a light-catching eye.
 for(let j of [-1,1]){
   const ex=j===1?-.151:-.177,ey=j===1?.183:.235;
   skin([[-.242,.179,.025*j,.009,.006],[ex*.45-.135,ey*.5+.09,.061*j,.022,.011],[ex,ey,.095*j,.0002,.0002]],900,j===1?.79:.43,.13,1);
   trail([[-.245,.182,.04*j],[-.208,.191,.067*j],[ex,ey,.095*j]],90,.53,.48,1);
 }
 nova(-.302,.197,.046,.013,1.4,.92,1);
 trail([[-.343,.175,.022],[-.378,.179,.019],[-.399,.195,.013]],85,.64,.43,1);
 trail([[-.381,.22,.007],[-.397,.217,.012],[-.401,.208,.015]],82,1,.86,1);
 skin([[.274,-.006,-.01,.014,.012],[.323,-.014,-.03,.024,.017],[.357,-.059,-.045,.003,.002]],690,.92,.08);
 // Hocks and fetlocks in two planes.
 function leg(nodes,near){
  skin(nodes,near?2700:1650,near?.85:.53,.014);
  const [x,y,z]=nodes[nodes.length-1];
  skin([[x+.002,y+.012,z,.009,.009],[x-.008,y+.002,z,.013,.016],[x-.029,y-.005,z,.004,.006]],310,near?1:.6,.67);
 }
 leg([[-.119,-.066,-.065,.038,.039],[-.121,-.15,-.071,.023,.023],[-.113,-.214,-.08,.014,.012],[-.111,-.283,-.084,.009,.009],[-.099,-.35,-.085,.011,.01]],false);
 leg([[-.154,-.047,.058,.049,.041],[-.16,-.121,.063,.036,.033],[-.166,-.181,.072,.018,.02],[-.185,-.223,.081,.014,.014],[-.201,-.277,.093,.01,.01],[-.22,-.335,.108,.01,.01]],true);
 leg([[.252,-.051,-.045,.05,.044],[.259,-.13,-.062,.034,.035],[.329,-.237,-.064,.018,.016],[.356,-.266,-.064,.013,.013],[.364,-.338,-.068,.011,.01],[.379,-.399,-.068,.011,.01]],false);
 leg([[.232,-.057,.051,.065,.058],[.213,-.111,.056,.055,.051],[.18,-.163,.061,.033,.035],[.209,-.212,.062,.019,.017],[.24,-.255,.062,.015,.015],[.228,-.297,.065,.01,.01],[.207,-.38,.071,.012,.012]],true);
 // Two asymmetrical antlers branch into interlinked constellations.
 const rack=[
 [[-.258,.204],[-.25,.243],[-.212,.267],[-.144,.281],[-.074,.297],[.013,.347],[.061,.399],[.09,.468]],
 [[-.248,.242],[-.29,.259],[-.324,.289],[-.344,.352]],
 [[-.297,.262],[-.341,.27],[-.377,.299]],
 [[-.21,.266],[-.225,.312],[-.206,.367],[-.21,.431]],
 [[-.224,.318],[-.263,.349],[-.284,.399]],
 [[-.148,.279],[-.124,.335],[-.128,.391],[-.1,.463]],
 [[-.12,.361],[-.082,.38],[-.053,.418]],
 [[-.074,.297],[-.026,.354],[-.018,.442]],
 [[.011,.345],[.082,.357],[.151,.391]],
 [[.055,.39],[.112,.411],[.148,.455]]
 ];
 for(let j of [-1,1])rack.forEach((line,i)=>{
   if(j<0&&(i===4||i===6||i===8))return;
   const A=line.map(([x,y],k)=>{
    const t=k/(line.length-1),a=(i===0?.011:.006)*(1-.91*t);
    return [j===1?x:-.258+(x+.258)*.78-.124*(y-.204),j===1?y:.204+(y-.204)*1.04,(.026+.55*(y-.204))*j,a,a]
   });
   skin(A,i===0?1860:400,j===1?1.16:.62,j===1?.93:.22,2);
   let e=A[A.length-1];nova(e[0],e[1],e[2],.011+.018*R(),j===1?.76:.32,j===1?1:.29,2)
 });
 // Rocky overhang, star moss and airborne pollen.
 const ridge=x=>-.346-.12*x-.095*x*x-.018*sin(10*x)-.099*Math.max(0,-x-.234)*3.5;
 for(let i=0;i<14700;i++){
   const x=R()*1.21-.56,z=R()*.49-.26,a=R(),y=ridge(x)-a*a*.179-.029*abs(z)-.01*sin(x*63+z*17);
   if(y<-.51)continue;
   P.dot(x,y,z,(.07+.61*pow(1-a,3))*(.2+R())*min(1,(y+.51)*16),.17+.62*(R()>.86));
 }
 for(let i=0;i<93;i++){
  const x=-.417+R()*.917,y=ridge(x),z=R()*.31-.16;
  if(x>-.25&&x<.405&&R()<.68)continue;
  for(let j=0;j<18;j++){
   const u=j/18;P.dot(x+.027*u*u,y+u*(.025+.022*sin(98*x)),z,.24,.62,4)
  }
 }
 for(let i=0;i<2050;i++){
  const x=R()*1.92-.96,y=R()*.94-.48;
  if(abs(x)<.46&&y>-.32)continue;
  P.dot(x,y,R()*.74-.37,.13+R()*.63,R()<.4?.88:.12,3);
 }
 const stars=[[-.925,.032],[-.807,.196],[-.674,.176],[-.617,.308],[-.461,.344],[-.547,.42],[.244,.333],[.366,.421],[.481,.276],[.624,.302],[.72,.211],[.828,.337],[.919,.266]];
 stars.forEach(([x,y],k)=>{
  nova(x,y,-.22,k===4?.056:.019+.018*R(),k===4?1.41:.72,k%2?.3:1,5);
  if(!k||k===6)return;
  const [a,b]=stars[k-1];for(let j=0;j<120;j++){let u=R();P.dot(mix(x,a,u),mix(y,b,u),-.22,.155,.27,5)}
 });
 // Meteors move along a fixed radiant. Each tail is carried in its own reference frame.
 for(let j=0;j<6;j++){
  const x=.75-.27*j,y=.42-.07*(j%3);
  for(let k=0;k<370;k++){
   let f=pow(R(),2);P.dot(x+f*.13+.003*scatter(),y+f*.083+.0016*scatter(),-.3,.72*pow(1-f,1.6),.84,j+10);
  }
 }
 return (x,y,z,g,t,beat,i,out)=>{
  out[0]=x;out[1]=y;out[2]=z;out[3]=1;
  if(g===1||g===2){
    const f=g===2?1:min(1,max(0,(y+.032)*6.02));
    const w=f*(.072*sin(t*.69)+.021*sin(1.44*t)+.008*beat);
    let a=x+.178,b=y-.003;
    out[0]=a*cos(w)-b*sin(w)-.178;
    out[1]=b*cos(w)+a*sin(w)+.003;
    if(out[1]>.47)out[1]=.47+(out[1]-.47)*.80;
    if(g===2)out[3]=.91+.30*sin(8*y-1.84*t)+.61*beat;
   }else if(g===3){
    out[0]=x+.014*sin(t*.92+12*z);
    out[1]=y+.019*sin(8*x+t*.65);
    out[3]=.55+.4*sin(z*130+t*1.2)+.34*beat;
   }else if(g===4)out[0]=x+.006*sin(t*1.9+x*16);
   else if(g===5)out[3]=.74+.26*sin(8*x+t*1.51)+.57*beat;
   else if(g>=10){
    const a=(t*.17+(g-10)*.427)%1;
    out[0]=max(-.992,x-.57*a);out[1]=y-.363*a;
    out[3]=a<.58?sin(a*5.4165):0;
   }
 };
}

/* The sun deck. Wings are made of separate overlapping primary,
   secondary, and covert feathers; the hand trails the elbow on each stroke. */
function flightScene(P){
 const R=()=>P.rand(),{min,max,abs,exp,pow,sin,cos,sqrt,PI}=Math,tau=2*PI;
 const mix=(a,b,t)=>a+t*(b-a),jitter=()=>R()+R()+R()-1.5;
 // Red-crowned crane travelling across the solar disk.
 const birds=[[.041,.061,.025,1],[-.685,-.048,-.16,.337],[.602,.312,-.23,.243]];
 for(let n=0;n<birds.length;n++){
  const [ox,oy,oz,scale]=birds[n],rate=scale===1?1:scale*.414;
  function point(x,y,z,b,w=0,g=0){
    P.dot(ox+x*scale,oy+y*scale,oz+z*scale,b*(.28+.93*R())*(n?.69:1),w,1+n*4+g)
  }
  function section(nodes,n,b,w){
   for(let i=0;i<n*rate;i++){
    const h=R()*(nodes.length-1),k=h|0,v=h-k,u=nodes[k],q=nodes[k+1];
    const x=mix(u[0],q[0],v),y=mix(u[1],q[1],v),z=mix(u[2],q[2],v),rr=mix(u[3],q[3],v),a=R()*tau;
    const edge=.45+.88*pow(abs(cos(a)),8);
    point(x,y+rr*cos(a),z+rr*sin(a),b*edge,w)
   }
  }
  section([[-.57,.025,.008,.0004],[-.412,.039,.009,.009],[-.39,.043,.009,.008]],720,.84,.95);
  section([[-.418,.041,.008,.006],[-.401,.045,.008,.018],[-.382,.046,.008,.023],[-.36,.041,.006,.016],[-.332,.032,.005,.013],[-.26,.018,.003,.011],[-.197,.021,.003,.012],[-.15,.028,0,.016],[-.108,.024,0,.023],[-.08,.016,0,.032]],2910,.66,.15);
  section([[-.13,.023,0,.021],[-.104,.019,0,.033],[-.056,.01,0,.048],[.018,.001,0,.052],[.093,-.002,0,.048],[.146,-.005,0,.037],[.191,-.012,0,.019],[.219,-.017,0,.002]],4430,.66,.035);
  section([[-.408,.057,.015,.002],[-.385,.064,.016,.009],[-.364,.056,.015,.002]],299,1.18,1);
  for(let k=0;k<60*rate;k++)point(-.395+.003*jitter(),.05+.002*jitter(),.03,1.5,1);
  for(let s of [-1,1]){
    section([[.123,-.006,.019*s,.008],[.258,-.021+.011*s,.023*s,.005],[.357,-.029+.016*s,.024*s,.005],[.381,-.03+.017*s,.023*s,.006],[.416,-.033+.018*s,.023*s,.004],[.536,-.045+.027*s,.019*s,.003]],830,.7,.5);
    for(let j=-1;j<2;j++){
      section([[.536,-.045+.027*s,.019*s,.002],[.579,-.048+.027*s+.004*j,.019*s,.0018],[.606,-.051+.028*s+.01*j,.019*s,.0003]],95,.91,.81)
    }
  }
  function feather(x0,y0,x1,y1,z,camber,width,b,w,g,n){
   const dx=x1-x0,dy=y1-y0,l=sqrt(dx*dx+dy*dy),vx=-dy/l,vy=dx/l;
   for(let j=0;j<n*rate;j++){
    const t=R(),p=t*(1-t)*4,shaft=R()<.23,edge=R()<.17;
    let f=shaft?0:edge?(R()<.5?-1:1):2*R()-1;
    const a=camber*p+width*f*pow(p,.69)*(.81+.19*t),d=.00068*jitter();
    const x=mix(x0,x1,t)+vx*a+d,y=mix(y0,y1,t)+vy*a+d;
    point(x,y,z+.008*(1-f*f)*p,b*(shaft?1.05:edge?.91:.33+.31*t),w,g)
   }
  }
  for(let j=0;j<10;j++){
   const u=j/9;
   feather(.065,.012-u*.034,.237+.018*cos(u*PI),.027-.079*u,.018,.008,.008,.51,.09,0,135)
  }
  for(let side of [-1,1]){
   const g=side===1?1:2,brightness=side<0?.89:.79;
   // The leading edge runs shoulder → elbow → wrist.
   function leading(t){return -.038-.062*sin(PI*t*.7)+.075*t*t*t}
   for(let i=0;i<2880*rate;i++){
    const u=R(),a=R(),y=side*(.014+.284*u),x=leading(u)+a*a*(.148-.081*u);
    point(x,y,.022*(1-u),(.34+.68*pow(1-a,5))*brightness,.07,g)
   }
   for(let j=0;j<14;j++){
    const u=j/13,a=.026+.204*u,b=.037+.29*u;
    feather(leading(u*.8)+.022,side*a,.184-.059*u+.026*sin(u*PI),side*b,.001,.013*side,.017,.66*brightness,.028,g,398)
   }
   for(let j=0;j<11;j++){
    const u=j/10;
    const x0=-.054+.045*u,y0=.206+.068*u;
    const x1=.157-.21*pow(u,1.16),y1=.269+.13*sin(u*1.68);
    feather(x0,side*y0,x1,side*y1,-.005,.025*side,.0155,(.65+.15*u)*brightness,.085+.31*pow(u,6),g,484)
   }
   for(let j=0;j<15;j++){
    const u=j/14;
    feather(leading(u)+.004,side*(.028+.235*u),.079-.076*u,side*(.06+.26*u),.022,.004*side,.011,.67*brightness,.04,g,131)
   }
  }
 }
 // Fine engraved corona and drifting gold mist.
 const cx=-.534,cy=.208,rad=.191;
 for(let i=0;i<7300;i++){
  const a=tau*R(),v=R(),r=rad*(1-pow(v,2.6));
  P.dot(cx+r*cos(a),cy+r*sin(a),-.383,(.06+.48*(1-v)**4)*(.3+R()),.96)
 }
 for(let j=0;j<3;j++)for(let i=0;i<1130;i++){
  const a=R()*tau,r=rad+.009+j*(j===1?.012:.024)+.0012*jitter();
  P.dot(cx+r*cos(a),cy+r*sin(a),-.387,R()*(j===0?.78:j===1?.44:.24),.89)
 }
 // Mountain ridges recede into depth. Fine downward gullies pick up the light.
 const ranges=[
 [[-1,-.19],[-.925,-.061],[-.835,-.184],[-.754,-.135],[-.651,-.198],[-.521,-.17],[-.394,-.104],[-.254,-.228],[-.041,-.281],[.17,-.317],[.296,-.227],[.415,-.076],[.48,-.102],[.601,.015],[.701,-.07],[.77,.067],[.875,-.039],[.921,-.014],[1,-.143]],
 [[-1,-.154],[-.896,-.215],[-.815,-.252],[-.72,-.204],[-.643,-.248],[-.47,-.177],[-.32,-.236],[-.205,-.321],[.035,-.412],[.289,-.338],[.418,-.224],[.52,-.16],[.568,-.188],[.618,-.138],[.68,-.19],[.76,-.092],[.81,-.106],[.91,-.025],[1,-.136]],
 [[-1,-.256],[-.93,-.23],[-.811,-.3],[-.7,-.27],[-.63,-.318],[-.601,-.31],[-.377,-.429],[-.171,-.478],[.175,-.495],[.39,-.387],[.46,-.404],[.633,-.27],[.72,-.302],[.822,-.218],[.87,-.238],[1,-.174]]
 ];
 ranges.forEach((ridge,j)=>{
  let k=0;
  for(let a=0;a<2300;a++){
   let x=a/1150-1;
   while(x>=ridge[k+1][0])k++;
   const [left,lo]=ridge[k],[right,hi]=ridge[k+1],s=(x-left)/(right-left);
   const side=hi>lo?1:-1,br=hi>lo?.92:.47;
   const y=mix(lo,hi,s)+.009*sin(77*x+9*j)+.005*sin(x*142+13*j)+.004*sin(347*x+.2*j)+.002*sin(620*x);
   const fade=min(1,7*(1-abs(x)));
   const light=fade*(.55+.18*j)*(.63+.37*sin(88*x+j)*sin(181*x+2*j));
   for(let p=0;p<4;p++){
    let v=pow(R(),2.55),h=v*.185,yy=y-h;
    if(yy<-.504)continue;
    let xx=max(-.996,min(.996,x-h*.36*side+.006*v*jitter()));
    const b=light*(.21+.76*(1-v)**5)*(.2+.8*br)*(.33+.91*R());
    P.dot(xx,yy,-.304+j*.107+h*.11,b,(side===1?.39:.03)*(1-v))
   }
  }
 });
 for(let j=0;j<13;j++){
  const x=R()*1.56-.78,y=R()*.73-.34,dx=.064+.225*R(),z=-.35+R()*.12;
  for(let i=0;i<180;i++){
    const u=R();P.dot(x+(u-.5)*dx,y+.01*sin(u*5+j)+.003*jitter(),z,.31*sin(u*PI)*R(),.78,22)
  }
 }
 for(let i=0;i<1600;i++)P.dot(R()*1.91-.955,R()*.94-.47,R()*.79-.4,.14+.49*R(),R(),23);
 let clock=-100,cs=new Float32Array(9),ss=new Float32Array(9),cx0=new Float32Array(3),cy0=new Float32Array(3);
 return (x,y,z,g,t,beat,i,out)=>{
  out[0]=x;out[1]=y;out[2]=z;out[3]=1;
  if(g===22){
    out[0]=x-.034*sin(.44*t+12*z);out[3]=.84+.14*sin(t+15*y);
  }else if(g===23){
    out[0]=x+.042*sin(.75*t+4*z);out[1]=y+.011*sin(.84*t+6*x);
    out[3]=.51+.4*sin(t+42*y)+beat*.28
  }else{
    if(clock!==t){
      clock=t;
      for(let j=0;j<3;j++){
        const s=birds[j][3],p=t*(1.84+j*.27)+2*j;
        cx0[j]=.032*sin(t*.42+j);cy0[j]=.011*sin(t*.72+j)-s*.02*cos(p);
        for(let k=0;k<3;k++){
          const a=k===1?.85*cos(p-.59):.52+(k===2?-1:1)*.68*cos(p);
          cs[j*3+k]=cos(a);ss[j*3+k]=sin(a)
        }
      }
    }
    const n=(g-1)>>2,b=birds[n],k=(g-1)%4;
    const dx=x-b[0],dy=y-b[1],s=b[3];
    let newY=dy,newZ=z-b[2];
    if(k){
      const dir=k===1?1:-1,u=abs(dy),a=min(u,.172*s),h=u-a;
      let l=n*3+(k===1?0:2);
      const c=cs[l],sn=ss[l],w=ss[n*3+1]*.46;
      newY=dir*(a*c+h*(.861*c+.139*cs[n*3+1]))+h*w*(h/s);
      newZ+=dir*sn*u*.93;
      if (n>0) newY*=.91;
      out[0]+=.52*h*w;
      out[3]=.22+.79*abs(c)+.23*beat;
    }
    out[0]+=cx0[n];
    out[1]=b[1]+newY+cy0[n]-.063*dx;
    out[2]=b[2]+newZ;
  }
 };
}
