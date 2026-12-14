// A river at blue hour. The same samples that illuminate the skyline populate its reflection.
function cityScene(P){
 const R=()=>P.rand(),tau=Math.PI*2, {sin,cos,abs,sqrt,pow}=Math, river=-.197, bank=[];
 const point=(x,y,z,l=.78,w=.04,g=0)=>{
   P.dot(x,y,z,l,w,g);
   if(y>river&&l>.24&&R()<.73)bank.push(x,y,z,l,w);
 };
 const stroke=(a,b,br=.68,gold=.06,density=420)=>{
  const n=Math.ceil(density*Math.hypot(a[0]-b[0],a[1]-b[1]));
  for(let i=0;i<n;i++){const u=(i+R())/n;point(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,br*(.57+R()*.86),gold)}
 };
 // Windows, roof lights and setbacks. Draw the side walls in a shallow perspective.
 function tower(x,z,w,h,style=0,levels=1){
   const floor=river+.018-.02*z;
   let base=floor, tint=R();
   const side=w*.29, slope=side*.27;
   for(let tier=0;tier<levels;tier++){
     const f=1-tier*.16, width=w*f,left=x-width*.5,edge=left+width*.704,right=left+width,top=floor+h*(1-.18*(levels-tier-1));
     let p=[left,base,z],q=[left,top,z],a=[edge,top,z+side*.77],b=[right,top-slope,z+.004],c=[right,base,z];
     const az=style===3?.85:style===1?.35:.04;
     stroke(p,q,.29,az,290);stroke(q,a,.89,az);stroke(a,b,.67,az);stroke(c,b,.15,.15,290);
     stroke([edge,base,z+side*.77],a,style?.61:.18,az,370);
     if(style&&tier===levels-1)stroke([left,top-.005,z],[edge,top-.005,z+side*.77],.62,.85);
     const n=Math.max(2,Math.round(width/.013)),m=Math.max(2,Math.round((top-base)/.012));
     for(let i=0;i<n;i++){
       const u=(i+.5)/n,face=u<.70;
       const xx=left+width*u,zz=z+side*Math.min(u,.77*(1-u)/.3);
       for(let j=0;j<m;j++){
         let yy=base+(j+.5)/m*(top-base)-(face?0:(u-.7)/.3*slope);
         if(yy<base||R()<(style?.24:.43))continue;
         const a=(.22+R()*.91)*(face?.91:.55);
         const warm=style===3||R()<tint*.6?.84:.03;
         const steps=style?5:3;
         for(let k=0;k<steps;k++)point(xx+(R()-.5)*.006,yy+(R()-.5)*.004,zz,a,warm,R()<.08?3:0);
       }
     }
     if(style===2&&tier===0){
       for(let k=0;k<4;k++)for(const s of [0,1])stroke([s?left:edge,base+(top-base)*k/4,z+.009],[s?edge:left,base+(top-base)*(k+1)/4,z+.009],.39,.02);
     }
     base=top;
   }
   if(style){
     let tip=base+(style===1?.09:.043);
     stroke([x,base,z],[x,tip,z],.88,.66);
     for(let k=0;k<24;k++)point(x+(R()-.5)*.005,tip+(R()-.5)*.006,z,1.44,.97,3);
   }
 }
 for(let i=0;i<29;i++){
   const x=-.938+1.87*i/28;
   let h=(.042+.12*R())*(x>.10?.48:1);
   tower(x,-.372+R()*.15,.045+R()*.05,h);
 }
 tower(-.83,-.155,.119,.304,2);
 tower(-.71,-.115,.105,.405,3,3);
 tower(-.557,-.12,.151,.546,1,4);
 tower(-.4,-.145,.108,.391,2);
 tower(-.096,-.195,.105,.31,3,2);
 tower(.015,-.10,.068,.19,2);
 // Observatory with three spheres and crossed fan supports.
 const tx=-.246;
 for(let i=0;i<3;i++){
   const d=(i-1)*.018;
   stroke([tx+4*d,river,-.025],[tx+d,-.011,.005],.92,.18,920);
   stroke([tx+d,-.022,.006],[tx+.55*d,.25,.006],.98,.07,1010);
   stroke([tx+.55*d,.22,.006],[tx,.437,.003],.74,.47,500);
 }
 for(const [cy,rad] of [[-.018,.071],[.227,.052],[.357,.018]]){
   for(let i=0;i<rad*20000;i++){
     const a=R()*tau,h=2*R()-1,s=sqrt(1-h*h);
     point(tx+rad*s*cos(a),cy+rad*h,.015+rad*s*sin(a),.19+.44*R(),.55+.42*R());
   }
   for(let m=-2;m<=2;m++)for(let i=0;i<rad*2600;i++){
     const a=tau*R(),d=rad*sqrt(1-.115*m*m);
     point(tx+d*cos(a),cy+rad*(.338*m+.077*sin(a)),.015+d*sin(a),.72,m===0?.95:.2);
   }
 }
 for(let k=0;k<1800;k++){
   const x=R()*1.94-.97;
   point(x,river+.004+R()*.01,.027,(.12+R()*.62)*(1-abs(x)*.62),.75);
 }
 // Suspension bridge and moving necklaces of headlights.
 const deck=x=>river+.058+.074*x-.042*x*x;
 const depth=x=>.036+.244*x;
 const pier=(x,d=0)=>[x,deck(x)+d,depth(x)];
 for(let j=0;j<3;j++){
   const h=[0,.012,-.017][j];
   for(let k=0;k<1300;k++){
     const x=-.12+1.10*R();
     point(...pier(x,h),j===0?.98:.49,j===2?.14:.84);
   }
 }
 for(const x of [.18,.747]){
   let h=.208+.09*x;
   for(const side of [-1,1]){
     let d=(side+1)*.015;
     for(const dx of [-.006,.006]){
       stroke([x+side*.014+dx,river-.038*x,depth(x)-d],[x+side*.014+dx,deck(x)+h,depth(x)-d],.98,.28,700);
     }
     stroke([x-.023,deck(x)+h,depth(x)-d],[x+.023,deck(x)+h,depth(x)-d],1.28,.92,890);
   }
   for(const f of [.19,.69,.96])stroke(pier(x-.014,h*f),pier(x+.014,h*f),.81,.3);
   for(let j=0;j<35;j++)point(x+(R()-.5)*.008,deck(x)+h+R()*.006,depth(x),1.5,1,3);
 }
 for(const [a,b,ha,hb,drop] of [[-.104,.18,.005,.224,.051],[.18,.747,.224,.275,.195],[.747,.976,.275,.045,.054]]){
   const cable=u=>ha+(hb-ha)*u-4*u*(1-u)*drop;
   for(const side of [-1,1]){
     for(let i=0;i<1200*(b-a);i++){
       let u=R(),x=a+(b-a)*u;
       point(x+side*.014,deck(x)+cable(u),depth(x)-.015*(side+1),.87,side===1?.91:.32);
     }
   }
   for(let x=a+.017;x<b;x+=.021){
     stroke(pier(x,.013),pier(x,cable((x-a)/(b-a))),.37,.24,320);
   }
 }
 for(let j=0;j<130;j++){
   let x=R()*1.1-.12;
   for(let k=0;k<5;k++)P.dot(x-k*.0017,deck(x),depth(x),1.42-k*.22,j%2?.99:.12,j%2?4:5);
 }
 for(let k=0;k<17500;k++){
   const j=5*Math.floor(R()*(bank.length/5)),x=bank[j],h=bank[j+1]-river;
   const v=Math.min(.306,h*.50+R()*.044),z=v*1.21+.048;
   const fx=.963*x+(R()-.5)*(.019+v*.29);
   P.dot(fx,river-v,z,bank[j+3]*(.11+R()*.45),bank[j+4],1);
 }
 for(let k=0;k<480;k++){
   const x=R()*1.85-.925,y=R()*.296,s=R()*.079;
   for(let i=0;i<10;i++)P.dot(x+s*R(),river-y,.052+y*1.2,.1+R()*.21,R()<.3?.9:.1,1);
 }
 // Phoenix-shell bursts. Coordinates are final positions; fractional group stores trail age.
 const centers=[[.365,.29,.177],[.719,.32,.119],[-.043,.295,.105]];
 centers.forEach(([cx,cy,r],j)=>{
   for(let arm=0;arm<88;arm++){
     const ang=arm*2.39996+j,rr=r*(.49+.53*R()),z=(R()-.5)*.25;
     for(let i=0;i<45;i++){
       let f=.45+R()*.56,a=f*rr;
       P.dot(cx+cos(ang)*a+(R()-.5)*.003,cy+sin(ang)*a-.027*f*f,z*f,(.15+1.29*f*f)*(.47+R()*.62),j===1?.03:(arm%5?.97:.1),10+j+.1*f);
     }
   }
 });
 return (x,y,z,g,t,beat,i,out)=>{
   if(g===1){
    out[0]=Math.max(-.999,Math.min(.999,x+.016*sin(202*y+2.2*t+2*x)+.007*sin(x*15+36*y-1.1*t)));
    out[1]=y+.0025*sin(t*1.68+x*5+y*77);
    out[3]=.7+.48*sin(x*12+t*3.03+y*173);
   }else if(g===3)out[3]=.61+.59*sin(3.6*t+x*61+y*19)+beat*.38;
   else if(g===4||g===5){
    const dx=-.12+(((x+1.24+t*(g===4?.158:-.114))%1.1+1.1)%1.1);
    out[0]=dx;out[1]=deck(dx)+(g===4?.005:.015);out[2]=depth(dx);
   }else{
    const j=Math.floor(g)-10,c=centers[j],f=(g-10-j)*10,u=(t*.264+.24+.333*j)%1;
    const age=Math.max(0,u-.116*f),s=1.04*(1-Math.exp(-5.6*age));
    out[0]=c[0]+(x-c[0])*s;
    out[1]=c[1]+(y-c[1])*s-.105*age*age;out[2]=z*s;
    out[3]=Math.min(1,age*17)*Math.max(0,1.49-1.78*age)*(1+.33*beat);
   }
 };
}

// Concert grand in a three-quarter view. Keyboard, braces and soundboard share one model space.
function pianoScene(P){
 const R=()=>P.rand(),tau=Math.PI*2,{sin,cos,abs,sqrt,pow}=Math;
 const xyz=(u,v,h)=>[-.823+.816*u+.696*v,-.009-.124*u+.163*v+(h<0?.741:.61)*h,.134+.25*u-.426*v+h*.05];
 const point=(u,v,h,l=.8,c=.03,g=0)=>P.dot(...xyz(u,v,h),l,c,g);
 function edge(a,b,l=.88,c=.03,d=650,g=0){
   const s=xyz(...a),e=xyz(...b),n=Math.ceil(d*Math.hypot(s[0]-e[0],s[1]-e[1]));
   for(let i=0;i<n;i++){const f=(i+R())/n;point(a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2]),l*(.66+.72*R()),c,g)}
 }
 const mix=(a,b,t)=>a+(b-a)*t;
 function face(a,b,c,n,l=.25,w=.06){
   for(let i=0;i<n;i++){
     const u=R(),v=R();
     point(a[0]+u*(b[0]-a[0])+v*(c[0]-a[0]),a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]),a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]),l*(.12+1.76*R()),w);
   }
 }
 // Three tapered legs, fluted sides, golden ferrules and brass castors.
 for(const [u,v] of [[.062,.134],[.934,.134],[.293,1.082]]){
   const radius=h=>.014+.042*pow((h+.477)/.412,2);
   for(let i=0;i<1180;i++){
     const h=mix(-.477,-.065,R()),a=R()*tau,q=radius(h);
     point(u+cos(a)*q,v+sin(a)*q,h,.14+.17*R(),h<-.43?.95:.1);
   }
   for(let j=0;j<6;j++){
     const a=tau*j/6;
     for(let k=0;k<183;k++){
       const h=mix(-.477,-.065,(k+R())/183),q=radius(h);
       point(u+cos(a)*q,v+sin(a)*q,h,j%2?.47:.22,h<-.426?.9:.03);
     }
   }
   for(const h of [-.477,-.449,-.152,-.12,-.091])for(let k=0;k<104;k++){
     let a=R()*tau,q=radius(h)+.003;
     point(u+cos(a)*q,v+sin(a)*q,h,.76,.93);
   }
   for(let j=0;j<230;j++){let a=R()*tau;point(u+.019*cos(a),v+(R()-.5)*.018,-.497+.019*sin(a),.81,.93)}
 }
 // Pedal lyre, couplers, struts.
 for(const dx of [-.056,.056]){
   edge([.50+dx,.17,-.076],[.50+dx,.17,-.419],.61,.07,1050);
   edge([.50+dx,.374,-.076],[.50+dx,.17,-.419],.34,.53,510);
   edge([.50+dx,.17,-.074],[.50+dx*.5,.17,-.19],.69,.94,620);
 }
 for(const dx of [-.029,0,.029]){
   edge([.5+dx,.17,-.094],[.5+dx,.17,-.431],.78,.84,470);
   edge([.5+dx,.17,-.432],[.5+dx,.075,-.438],.9,.97,1050);
 }
 for(const h of [-.402,-.43])edge([.42,.17,h],[.58,.17,h],.76,.28);
 // Curved rim, flat end, and long hinge.
 const cubic=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t*t*t;
 const profiles=[
   [[0,.235],[0,.53],[0,.91],[0,1.105]],
   [[0,1.105],[.025,1.336],[.513,1.336],[.607,1.153]],
   [[.607,1.153],[.708,.98],[.562,.809],[.863,.719]],
   [[.863,.719],[1.016,.67],[1,.529],[1,.235]]
 ];
 const plan=t=>{
   let k=Math.min(3,Math.floor(t*4)),f=t*4-k,[a,b,c,d]=profiles[k];
   return [cubic(a[0],b[0],c[0],d[0],f),cubic(a[1],b[1],c[1],d[1],f)];
 };
 const lid=(u,v,h=0)=>[u*.754,v,.146+.635*u+h];
 const rim=(u,v,h=0)=>[u,v,.123+h];
 // Light grazes the outside of the body, the interior is quieter.
 for(let k=0;k<3400;k++){
   const t=(k+R())/3400,[u,v]=plan(t);
   point(...rim(u,v),.84,.05);
   point(...rim(u,v,-.017),.66,.83);
   point(u,v,-.073,.82,.07);
   point(...lid(u,v),.86,.04);
   point(...lid(u,v,.021),1.04,.17);
   for(let j=0;j<2;j++)point(u,v,mix(-.069,.12,R()),(.055+.135*R())*(t<.52?.37:1),.07);
   let f=R(),uu=mix(.36,u,f),vv=mix(.656,v,f);
   point(...lid(uu,vv,.003),.05+.12*R(),.09);
 }
 for(const h of [0,.021])edge(lid(0,.235,h),lid(1,.235,h),1.08,.32,1050);
 edge(lid(.01,.26,.004),lid(.97,.26,.004),.83,.84);
 edge([.939,.367,.13],lid(.91,.367,-.006),.91,.95,1000);
 edge([.945,.367,.13],lid(.918,.367,-.006),.66,.33,640);
 edge([0,.235,.124],[1,.235,.124],.9,.09,870);
 // Fine wire strings and the angled brass harp frame.
 for(let j=0;j<32;j++){
   const u=(j+.5)/32;
   let end=1.196-.58*pow(u,1.47);
   edge([u*.83+.04,.252,.082],[.068+u*.728,end,.083],.14,.82,220);
 }
 for(let j=0;j<4;j++){
   const u=.07+.22*j;
   edge([u,.252,.115],[u*.804+.042,1.174-.61*pow(u,1.53),.117],.52,.84,450);
 }
 // Keybed, ivory heads and ebony sharps. Gold flecks ripple over the keys to the beat.
 for(const h of [-.073,-.059,-.012]){
   edge([0,0,h],[1,0,h],h===-.073?.93:.57,h===-.059?.79:.02,850);
   edge([1,0,h],[1,.235,h],.72,.09);
 }
 face([0,0,-.073],[1,0,-.073],[0,0,-.016],1520,.19,.13);
 for(const u of [0,1]){
   edge([u,0,-.073],[u,0,.043],.91,.08);
   edge([u,0,.043],[u,.12,.043],.82,.06);
   edge([u,.12,.043],[u,.235,.124],.81,.06);
   edge([u,.235,.124],[u,.235,-.073],.81,.12);
 }
 edge([.03,.174,.013],[.97,.174,.013],.87,.36);
 edge([.03,.174,.073],[.97,.174,.073],.91,.06);
 face([.03,.174,.013],[.97,.174,.013],[.03,.174,.073],1321,.095,.028);
 const nkeys=38,ku=.936/nkeys;
 const black=k=>k>=0&&k<nkeys-1&&![2,6].includes(k%7);
 for(let i=0;i<nkeys;i++){
   const u=.032+i*ku,g=12+i;
   for(let j=0;j<220;j++){
     let a=R(),z=.165*R();
     if(z>.067&&((black(i)&&a>.71)||(black(i-1)&&a<.29)))continue;
     point(u+ku*(.085+.83*a),.004+z,.008,.57+.48*R(),.09,g);
   }
   edge([u,0,.008],[u+ku*.87,0,.008],.78,.12,1250,g);
   edge([u,0,-.013],[u,0,.008],.45,.04,730,g);
   if(black(i)){
     let x=u+ku;
     edge([x,.065,.039],[x,.169,.039],.29,.85,365);
     edge([x-ku*.265,.065,.035],[x+ku*.265,.065,.035],.74,.59,790);
   }
 }
 // The score rests on a folded music desk; handwritten marks cling to each page.
 for(const side of [-1,1]){
   const page=(u,h)=>[.5+side*u*.164,.24+.081*h-.039*u,.104+.192*h+.027*sin(u*2.98)];
   for(let k=0;k<480;k++){
     const u=R(),h=R();
     point(...page(u,h),.21,.61);
     point(...page(u,k%2),.61,.88);
     point(...page(k%2,h),.48,.71);
   }
   for(let line=0;line<7;line++){
     for(let j=0;j<100;j++)point(...page(.10+.83*R(),.15+.111*line),.23,.7);
     for(let j=0;j<11;j++){
       const x=.12+.78*R(),h=.15+.111*line+.042*R();
       if(R()<.25)continue;
       for(let n=0;n<8;n++)point(...page(x+.024*R(),h+R()*.035),.74,.98);
     }
   }
 }
 // A continuous staff written into the sky. One rigid note travels with each small cluster.
 const song=x=>x<.24?.275+.087*sin(x*4.89+2.51):.135+.150*sin(x*6.6-4.48);
 const veil=x=>Math.min(1,Math.max(0,(Math.abs(x-.172)-.386)*12));
 for(let k=0;k<5;k++)for(let j=0;j<1210;j++){
   const x=-.974+1.95*((j+R())/1210);
   P.dot(x,song(x)+.016*(k-2),-.36,.33+.24*R(),.38,1);
 }
 const N=14,parts=[];
 for(let j=0;j<N;j++){
   const scale=.68+.34*R(),dy=(Math.floor(R()*9)-3)*.009,variant=j%3;
   
   const note=(x,y,l=1)=>P.dot(x*scale,dy+y*scale,-.321,l,.93,100+j);
   for(let k=0;k<205;k++){
     const a=tau*R(),r=sqrt(R());
     note(.023*r*cos(a),.014*r*sin(a)+.009*r*cos(a),.64+R()*.36);
     if(variant===0)note(-.067+.023*r*cos(a),-.017+.014*r*sin(a)+.009*r*cos(a),.64+R()*.36);
   }
   for(let k=0;k<93;k++){
     const f=R();note(.019,.008+.088*f,.85);
     if(variant===0){
       note(-.048,-.009+.088*f,.85);
       note(.019-.067*f,.096-.017*f-.011*R(),.93);
     }
     if(variant===1)note(.019+.026*sin(f*2.69),.096-.053*f,.72);
   }
   parts[j]=j/N;
 }
 let last=-1;
 const ph=new Float32Array(N*3);
 return (x,y,z,g,t,beat,i,out)=>{
   if(g===1){out[1]=y+.018*sin(3*x+t*.86);out[3]=veil(x)*(.55+.25*sin(3*x-t*1.2)+beat*.27);return}
   if(g<100){
     const j=g-12,w=.5+.5*cos(.99*t+j*1.53),hit=pow(w,5)*(.18+beat*.82);
     out[1]=y-.008*hit;out[3]=.61+.85*hit;return
   }
   if(last!==t){
     last=t;
     for(let j=0;j<N;j++){
       const u=(parts[j]+t*.076)%1,X=-.89+1.838*u;
       ph[3*j]=X;ph[3*j+1]=song(X)+.018*sin(3*X+t*.86);
       ph[3*j+2]=veil(X)*Math.min(1,u*19,(1-u)*19)*(.81+.42*beat);
     }
   }
   let j=3*(g-100);out[0]=x+ph[j];out[1]=y+ph[j+1];out[3]=ph[j+2];
 };
}
