// A letter to the future and a moonlit village. Normalised coordinates, +Y up.
function memoryTools(P){
 const R=()=>P.rand(),N=()=>R()+R()-1,PI=Math.PI,T=2*PI,{sin,cos,sqrt,hypot}=Math;
 function pt(x,y,z,l=.65,w=.04,g=0,s=.0017){
  P.dot(x+s*N(),y+s*N(),z+s*N(),l*(.48+.87*R()),w,g)
 }
 function lerp(a,b,p){return [a[0]+p*(b[0]-a[0]),a[1]+p*(b[1]-a[1]),a[2]+p*(b[2]-a[2])]}
 function line(a,b,l=.65,w=.04,g=0,d=1060,s=.0017){
  const n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]) * d)
  for(let j=0;j<n;j++)pt(...lerp(a,b,(j+R())/n),l,w,g,s)
 }
 function path(v,...opts){for(let j=1;j<v.length;j++)line(v[j-1],v[j],...opts)}
 function face(a,b,c,n,l=.21,w=.04,g=0){
  for(let j=0;j<n;j++)pt(...lerp(a,lerp(b,c,R()),sqrt(R())),l,w,g)
 }
 function ring(x,y,z,rx,ry,n,l=.7,w=.04,g=0,s=.0019){
  for(let j=0;j<n;j++){
   const h=(j+R())*T/n;
   pt(x+rx*cos(h),y+ry*sin(h),z,l,w,g,s)
  }
 }
 return {R,N,PI,T,sin,cos,sqrt,pt,lerp,line,path,face,ring}
}
function letterScene(P){
 const {R,N,PI,T,sin,cos,sqrt,pt,lerp,line,path,face,ring}=memoryTools(P);
 // Open vellum envelope. The letter sits between the flap and the folded sides.
 const cx=-.218,cy=-.152,F=(x,y,z)=>[cx+x-.052*y,cy+y+.052*x,z];
 const A=F(-.46,-.266,.12),B=F(.46,-.266,.12),C=F(.46,.253,.1),D=F(-.46,.253,.1);
 const M=F(0,-.028,.208),K=F(0,.071,.21),tip=F(0,.563,-.09);
 for(const [a,b,c,n] of [[A,D,M,3210],[B,C,M,3210],[A,B,K,3860]]){
  face(a,b,c,n,.155,.02);path([a,b,c,a],.44,.02,0,1020,.003)
 }
 line(D,lerp(D,tip,.2),.54,.56,0,1100,.002);line(C,lerp(C,tip,.162),.54,.56,0,1100,.002);
 path([lerp(D,A,.04),F(0,-.065,.2),lerp(C,B,.04)],.55,.92,0,990);
 path([F(-.436,-.244,.126),F(.436,-.244,.126),F(.436,.207,.123)],.32,.06,0,760);
 // Handwritten sheet on its own very slight roll.
 function L(x,y){return F(x+.07*y,y,.025+.044*sin(7*x+.6))}
 const page=[L(-.358,.19),L(-.358,.562),L(.355,.562),L(.355,.19)];
 path(page,.83,.10,1,1440,.002);
 path([L(-.34,.19),L(-.34,.545),L(.337,.545),L(.337,.19)],.40,.89,1,850);
 for(let j=0;j<12600;j++){
  let x=.702*(R()-.5),y=.012+R()*.546;
  if(y>.011+Math.abs(x)*.577)pt(...L(x,y),.069,.215,1)
 }
 // The salutation is drawn with a single pen of starlight.
 const stroke=(arr)=>path(arr.map(([x,y])=>L(-.265+.0065*(x+y*.26),.419+.0067*y)),.94,.96,1,1660,.0015);
 stroke([[-3,0],[1,1],[6,10],[4,6],[.5,1],[0,-1],[5,-1],[9,1],[11,5],[10,8],[7,10],[1,10],[-2,8],[-2,6]]);
 stroke([[10,0],[15,4],[15,5],[12,5],[10,3],[10,1],[12,0],[15,1],[18,4],[21,5],[22,4],[21,2],[18,0],[16,0],[16,2],[18,4],[22,5],[23,6],[21,1],[23,0],[26,3],[26,6],[25,4],[30,5],[29,2],[29,0],[31,0],[33,1]]);
 stroke([[37,0],[40,5],[40,1],[44,5],[45,4],[44,1],[49,5],[50,4],[49,0],[52,1],[56,4],[56,5],[53,5],[51,3],[51,1],[53,0],[57,1]]);
 stroke([[60,1],[59,-2],[57,-3]]);
 for(let row=0;row<4;row++){
  const width=[.493,.547,.397,.215][row],x0=-.263;
  let y=.348-.055*row,phase=R()*.9;
  for(let j=0;j<width*1570;j++){
   const u=j/1570,v=u*246+phase;
   if((u+.012)%(.122+row*.02)<.015)continue;
   let x=x0+u-.004*cos(v),height=.01*(sin(v)+.46*sin(2.86*v)+.41*cos(55*u)+.48*N());
   if(y+height>.026+.571*Math.abs(x))pt(...L(x,y+height),.53,.15,1,.0016)
  }
 }
 // Gold sealing wax, starburst engraving.
 const [sx,sy]=M;
 for(let j=0;j<2300;j++){
  let a=T*R(),d=.071*sqrt(R());
  pt(sx+d*cos(a),sy+d*sin(a),.234,.21,.99,0)
 }
 for(let rad of [.073,.057])ring(sx,sy,.24,rad,rad,530,.98,1);
 for(let j=0;j<4;j++){
  let a=.22+j*PI*.5;
  for(let k=0;k<120;k++){
   let u=R(),x=.045*u*u,y=.045*(1-u)*(1-u);
   pt(sx+x*cos(a)-y*sin(a),sy+x*sin(a)+y*cos(a),.25,1.2,.97)
  }
 }
 // A watch suspended behind the letter.
 const X=.575,Y=.078,Z=-.153;
 const polar=(a,d,z=Z)=>[X+sin(a)*d,Y+cos(a)*d,z];
 for(let [d,l,w] of [[.335,.39,.13],[.319,.8,.88],[.296,.22,.93],[.238,.3,.5],[.04,.84,.9],[.019,.86,.14]]){
  ring(X,Y,Z,d,d,Math.ceil(5600*d),l,w);
 }
 for(let j=0;j<60;j++){
  let a=j*T/60,h=j%5===0;
  line(polar(a,.29),polar(a,h?.241:.272),h?1.05:.38,h?.97:.44,0,h?2330:940,h?.0032:.0013)
 }
 // Roman numerals on the cardinal points of the dial.
 const nums=['XII','III','VI','IX'];
 for(let j=0;j<4;j++){
  let str=nums[j],a=j*PI/2;
  let [x,y]=polar(a,.197);
  for(let k=0;k<str.length;k++){
   const h=x+.027*(k-(str.length-1)*.5),u=.011;
   const pen=(p,q)=>line([h+p,y+.022,Z],[h+q,y-.022,Z],.75,.86,0,1410)
   if(str[k]==='I')pen(0,0);
   if(str[k]==='X'){pen(-u,u);pen(u,-u)}
   if(str[k]==='V'){pen(-u,0);pen(u,0)}
  }
 }
 for(let j=0;j<2;j++){
  const [g,d]=j?[3,.217]:[2,.152];
  face([X-.012,Y,Z+.026],[X+.012,Y,Z+.026],[X,Y+d,Z+.026],j?575:430,.57,j?.06:.95,g)
  line([X,Y-.046,Z+.026],[X,Y+d,Z+.026],1,j?.08:.95,g,1920)
 }
 // A paper airplane follows a looping orbit. Its contrail fades in its wake.
 const flight=q=>{const a=q*T;return [.845*cos(a)-.011,-.054+.274*sin(a)+.144*cos(a),.36*sin(a)]};
 for(let j=0;j<4300;j++){
  const q=R();
  if((q*68)%1<.32)continue;
  const [x,y,z]=flight(q);
  pt(x,y,z,.29,.63,7+q,.002)
 }
 const nose=[.145,.031,.02],fold=[-.097,-.014,.042],front=[-.119,-.071,.116],back=[-.067,.098,-.016],keel=[-.053,-.049,.038];
 for(let [a,b,c] of [[nose,front,fold],[nose,fold,back],[fold,keel,nose]]){
  face(a,b,c,725,.43,.22,5);path([a,b,c,a],1.18,.62,5,1890)
 }
 for(let j=0;j<6100;j++){
  let a=T*R(),rr=.72+N()*.43,x=cos(a)*rr,y=sin(a)*rr*.51;
  if(Math.abs(x)>.94||Math.abs(y)>.462)continue;
  pt(x,y,N()*.37,.14+R()*.25,.18+.79*R(),6,.0055)
 }
 let last=-99,s1,c1,s2,c2,dx,dy,dz,theta,cs,ss,lift;
 return function(x,y,z,g,t,beat,i,out){
  if(last!==t){
   last=t;
   let a=t*.167-1,b=t*.949+1;
   s1=sin(a);c1=cos(a);s2=sin(b);c2=cos(b);
   theta=t*.068+.045;
   const A=T*theta;
   dx=.845*cos(A)-.011;dy=-.054+.274*sin(A)+.144*cos(A);dz=.36*sin(A);
   const direction=Math.atan2(.274*cos(A)-.144*sin(A),-.845*sin(A));
   cs=cos(direction);ss=sin(direction);lift=.025*sin(1.17*t);
  }
  if(g===1){out[0]=x;out[1]=y+lift;out[2]=z+.02*sin(5*x+t)}
  else if(g===2||g===3){
   const s=g===2?s1:s2,c=g===2?c1:c2;
   out[0]=X+(x-X)*c+(y-Y)*s;out[1]=Y+(y-Y)*c-(x-X)*s;out[2]=z;
  }else if(g===5){
   out[0]=dx+x*cs-y*ss;out[1]=dy+y*cs+x*ss;out[2]=dz+.44*z;out[3]=1+.4*beat
  }else if(g===6){
   out[0]=x+.026*sin(t+i);out[1]=y+.021*cos(.8*t+i);out[2]=z;out[3]=.64+.47*sin(t*1.9+i)
  }else{
   out[0]=x;out[1]=y;out[2]=z;
   const q=theta-g+9-Math.floor(theta-g+9);
   out[3]=.3+2.4*Math.exp(-q*11)
  }
 }

}
function summerScene(P){
 const {R,N,PI,T,sin,cos,sqrt,pt,lerp,line,path,face,ring}=memoryTools(P);
 // Moon with speckled maria and a cool dust halo.
 const mx=.565,my=.294,mz=-.383;
 for(let i=0;i<5100;i++){
  let a=R()*T,u=sqrt(R()),x=.128*u*cos(a),y=.128*u*sin(a);
  let albedo=sin(64*x+sin(50*y))+cos(83*y+2*cos(63*x))+sin((x+y)*120);
  pt(mx+x,my+y,mz+.035*sqrt(1-u*u),.43+.084*albedo+.25*u*u,.824)
 }
 ring(mx,my,mz,.128,.128,1280,.8,.97);
 for(let i=0;i<1700;i++){
  let a=R()*T,d=.13+.083*R()**2,x=mx+d*cos(a),y=my+d*sin(a);
  if(y<.498)pt(x,y,mz,.115,.37)
 }
 // Distant cloud banks and ink-wash hills on the far shore.
 for(let j=0;j<3;j++){
  let z=-.324+.082*j;
  for(let i=0;i<2460;i++){
   let x=R()*1.926-.963;
   let h=.035-.063*j+.075*sin(x*8+j*4)+.042*sin(x*19+2*j)+.012*sin(x*52+j);
   if(x<.032&&x>-.81)continue;
   pt(x,h-.087*R()**3,z+N()*.016,.11+j*.06,.01,0,.009)
  }
 }
 for(let j=0;j<4;j++){
  let x=.363+R()*.5,y=.126+R()*.141;
  for(let i=0;i<360;i++){
   let q=N(),a=x+.189*q;if(a<.974)pt(a,y+.006*sin(6*q)+.006*N(),-.381,.13,.21,0)
  }
 }
 // An upturned tile roof, its ridge, ridgeline ornaments and hanging lanterns.
 function house(cx,base,half,height,slope,z){
  const P0=(x,y,d=0)=>[cx+half*x,base+height*y,z+d];
  const L=(x,y,u,v,l=.41,w=.04)=>line(P0(x,y),P0(u,v),l,w,0,860,.0019);
  const roof=(u,v)=>{
   let h=1+(.113+.079*v)*Math.abs(u)**3.4+slope*(.12*v+.88*v*v);
   return P0(u*(1.182-.248*v),h,.024-v*.193)
  };
  // Exposed front plaster, sparse enough to leave the lit lattice legible.
  for(let j=0;j<half*5630;j++)pt(...P0(N(),R()),.101,.06);
  for(let v of [0,.074,.169,.96,1]){
   let last=roof(-1,v);
   for(let j=1;j<=61;j++){
    let cur=roof(j/30.5-1,v);
    line(last,cur,v===0||v===1?.73:.26,v===1?.27:.04,0,890);last=cur;
   }
  }
  let tiles=Math.round(half*146);
  for(let i=0;i<=tiles;i++){
   let u=2*i/tiles-1;
   path([0,.3,.6,.87,1].map(v=>roof(u,v)),i%tiles===0?.74:.31,.06,0,481,.0016);
   const [x,y,zt]=roof(u,0);
   ring(x,y,zt,.006,.0048,10,.56,.08);
  }
  for(let side of [-1,1]){
   let [x,y,d]=roof(side,1);
   path([[x,y,d],[x+side*.014,y+.022,d],[x+side*.017,y+.035,d]],.72,.45);
   ring(x+side*.006,y+.019,d,.009,.009,47,.47,.03)
  }
  for(let x of [-1,-.957,-.365,-.31,.31,.365,.957,1])L(x,0,x,.986,.46);
  for(let y of [0,.09,.855,.934])L(-1,y,1,y,.51);
  function windowPanel(x0,x1,y0,y1,rails){
   let w=x1-x0,h=y1-y0;
   for(let i=0;i<2160*(w*h);i++){
    let x=x0+w*R(),y=y0+h*R();
    pt(...P0(x,y,.006),.20+.35*(1-(y-y0)/h),.98,2,.003)
   }
   for(let j=0;j<=rails;j++){
    let x=x0+w*j/rails;L(x,y0,x,y1,.74,.94)
   }
   for(let q of [0,.19,.75,1])L(x0,y0+q*h,x1,y0+q*h,.52,.90)
  }
  windowPanel(-.278,.278,.085,.823,4);
  for(let side of [-1,1]){
   const x=side*.644;
   windowPanel(x-.216,x+.216,.297,.743,4);
   L(x-.242,.263,x+.242,.263,.66);
   let [X,Y,Z]=P0(side*1.083,.793,.046);
   line([X,Y+.034,Z],[X,Y+.084,Z],.55,.86);
   for(let i=0;i<372;i++){
    let a=R()*T,q=R()*.93+.07;
    pt(X+.023*q*cos(a),Y+.034*q*sin(a),Z,.49,1,2)
   }
   ring(X,Y,Z,.024,.035,102,.89,.95,2);
   for(let k=-1;k<=1;k++)line([X+.004*k,Y-.034,Z],[X+.004*k,Y-.068,Z],.57,1)
  }
 }
 house(-.43,-.155,.307,.228,.644,.037);
 // Stepped stone quay at the bottom of the house.
 for(let s=0;s<4;s++){
  const x=-.84-.028*s,y=-.155-.014*s,z=.058+.018*s;
  line([x,y,z],[-.009+.011*s,y,z],.43,.07,0,772,.0024);
  for(let j=0;j<297;j++)pt(x+(.845+.037*s)*R(),y+N()*.012,z,.122,.12);
 }
 // Arched stone bridge. The soffit and the railing follow two different arcs.
 const bridge=(u,k=0,z=.005)=>[.53+.424*u,-.196+(.188+k)*Math.pow(Math.max(0,1-u*u),.70)+k,z];
 for(let [k,l] of [[0,.56],[.007,.41],[.026,.49],[.032,.29],[.062,.44]]){
  let last=bridge(-1,k);
  for(let j=1;j<=90;j++){
   const p=bridge(j/45-1,k);
   line(last,p,l,.07,0,802);last=p
  }
 }
 for(let i=0;i<=34;i++){
  let u=i/17-1;
  line(bridge(u,0),bridge(u,.026),.22,.09,0,477);
  if(!(i%2)){
   let [x,y,z]=bridge(u,.062);
   line(bridge(u,.032),[x,y+.014,z],.46,.05,0,819);
   ring(x,y+.016,z,.005,.005,27,.53,.31)
  }
 }
 // Old willow, knotted trunk and hanging sprays of leaves.
 const tree=[[-.04,-.174,.18,.042],[-.009,-.064,.18,.031],[-.015,.035,.16,.023],[.025,.116,.16,.013],[.066,.205,.14,.003]];
 function bough(a,b,n){
  for(let i=0;i<n;i++){
   let u=R(),v=lerp(a,b,u),d=a[3]*(1-u)+b[3]*u,theta=R()*T;
   pt(v[0]+d*cos(theta),v[1]+d*.26*sin(theta),v[2]+d*sin(theta),.22+.36*Math.abs(cos(theta))**6,.19);
  }
 }
 for(let j=1;j<tree.length;j++)bough(tree[j-1],tree[j],632);
 for(let j=0;j<18;j++){
  const side=(j%2===0?1:-1);
  const start=tree[2+Math.floor(R()*2)];
  let x=.052+side*(.041+.272*((Math.floor(j/2)+R())/9)),y=.377-Math.abs(x-.052)*.455+.024*N(),z=.135+.097*N();
  const mid=[.65*start[0]+.35*x,.82*y,z+.04,.0053];
  bough(start,mid,143);bough(mid,[x,y,z,.002],126);
  for(let k=0;k<5;k++){
   let X=x+.043*N(),Y=y+.032*N(),Z=z+.052*N(),l=.086+.155*R();
   let s=.047*N(),q=R();
   for(let i=0;i<112;i++){
    let u=R(),v=u*(.9+.1*u);
    let h=Math.floor(u*15);
    let xx=X+s*v+.008*sin(7*v+.28*h)+.007*N();
    pt(xx,Y-v*l+.003*N(),Z+.024*v,.12+.24*R(),i%7===1?.58:.06,3+q,.0036);
   }
   for(let i=0;i<51;i++)pt(X+.069*N(),Y+.044*N(),Z+.014*N(),.27,i%11===0?.66:.06,3+q,.0031)
  }
 }
 // The moving stream catches the gold window light and the moon.
 for(let j=0;j<14900;j++){
  let p=R(),x,y=-.201-.286*p,z=.034+.357*p,w=.04,l=.17;
  const k=R();
  if(k<.24){
   x=mx+.128*N()+.027*sin(y*240);
   w=.98;l=.43
  }else if(k<.48){
   x=-.43+(.2*(j%3-1))+.079*N()+.015*sin(y*220);
   w=.96;l=.34
  }else{
   x=(R()*2-1)*.963;l=.11+.16*R()
  }
  l*=1.18-p*.89;
  pt(x,y+.006*sin(x*98)*cos(y*78),z,l,w,1,.0018)
 }
 for(let j=0;j<88;j++){
  let p=R(),x=.894*N(),y=-.209-p*.263,z=.097+p*.27;
  line([x,y,z],[x+.048*R()+.006,y+.002*N(),z],.30,.11,1,465)
 }
 for(let j=0;j<1360;j++){
  const u=2*R()-1;
  let [x,y,z]=bridge(u);
  pt(x+.027*N(),-.402-y+.01*N(),.108-y*.57,.19,.03,1);
 }
 // A curved sampan with a tiny bamboo cabin and floating lantern.
 const boat=(x,y,d=0)=>[.251+x,-.315+y,.334+d];
 function hull(u){return boat(u*.245,.056*u*u)}
 const hullPts=[];
 for(let j=0;j<=40;j++)hullPts.push(hull(j/20-1));
 path(hullPts,.74,.17,4,1220);
 path([hull(-1),boat(-.157,-.021),boat(.114,-.021),hull(1)],.75,.12,4,1150);
 for(let j=0;j<4;j++) {
  const x=-.112+.039*j;
  for(let i=0;i<120;i++){
   let a=R()*PI;
   pt(.251+x+.027*cos(a),-.307+.074*sin(a),.322+.023*cos(a),.42,.19,4)
  }
 }
 for(let i=0;i<780;i++)pt(...boat(-.128+.151*R(),.014+.061*R()),.108,.35,4);
 path([boat(-.14,.013),boat(-.111,.083),boat(.012,.083),boat(.056,.012)],.54,.4,4);
 line(boat(.142,.022),boat(.142,.09),.49,.31,4);
 for(let j=0;j<99;j++)pt(...boat(.142+N()*.012,.095+N()*.016),.83,1,4);
 // Fireflies move in loose groups near the waterline.
 for(let j=0;j<71;j++){
  let x=(R()*2-1)*.893,y=-.114+.314*R(),z=.213+.159*R(),q=R();
  for(let i=0;i<16;i++)pt(x,y,z,.69,.98,5+q,.005)
 }
 // A line of swifts silhouetted against the moonlit sky.
 for(let k=0;k<5;k++){
  let x=-.79+k*.073,y=.35+.048*sin(k*1.08),s=.023+.013*R();
  for(let j of [-1,1])for(let i=0;i<57;i++){
   let q=R();pt(x+j*s*q,y+s*(.35*sin(q*PI)+.17*q),-.168,.71,.14,7+k*.1,.00145)
  }
 }
 let last=-99,drift,roll,up,wind;
 return function(x,y,z,g,t,beat,i,out){
  if(last!==t){
   last=t;drift=.09*sin(.354*t);roll=.021*cos(1.5*t);up=.009*sin(2*t);wind=.03*sin(1.16*t)
  }
  out[0]=x;out[1]=y;out[2]=z;
  if(g===1){
   const phase=45*x+69*y+t*2.34;
   out[0]=x+.013*sin(t*2+132*y);
   out[1]=y+.004*cos(phase);
   out[3]=.68+.52*sin(phase+.5*i)
  }else if(g===2){
   out[3]=.82+.14*sin(t*2+93*x)+.26*beat;
  }else if(g<4){
   out[0]=x+wind*(.40-y)*1.42+.009*sin(t*1.48+g*8);
   out[1]=y+.006*cos(t+g*7)
  }else if(g===4){
   out[0]=x+drift;out[1]=y+up+roll*(x-.25)
  }else if(g<6.1){
   const q=123*g;
   out[0]=x+.061*sin(t*.711+q)+.023*cos(1.8*t-q);
   out[1]=y+.048*cos(t*1.11+q)+.018*sin(t*1.78+q);
   out[3]=.04+1.82*Math.pow(.5+.5*sin(2.49*t+q),4)
  }else{
   out[0]=x+.117*sin(.31*t);
   out[1]=y+.027*sin(.69*t+g)+.012*cos(5.45*t+g*4)*Math.abs(x+.79-.73*(g-7))*33
  }
 }
}
