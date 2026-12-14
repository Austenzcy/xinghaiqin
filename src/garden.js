// A floating lotus, the two halves of a beating heart, and a kinetic sculpture
// whose surface folds and proportions are derived from the sentence.
function gardenScene(P){
 const {R,N,PI,T,sin,cos,sqrt,pt,ring}=memoryTools(P);
 const dx=-.10,dy=-.196;
 for(let tier=0;tier<4;tier++){
  const num=[12,10,8,6][tier],h=[.19,.34,.462,.51][tier],w=[.671,.53,.345,.175][tier];
  for(let n=0;n<num;n++){
   const a=T*(n+.5*(tier%2))/num+.025*N(),ck=cos(a),sk=sin(a);
   for(let i=0;i<1360;i++){
    const f=R(),rim=i<228,m=i%2?1:-1,q=rim?m:i<505?Math.round(N()*4)*.24:2*R()-1;
    const radius=w*f*(1.07-.15*sin(f*PI))+.032;
    const l=(.202-.026*tier)*Math.pow(sin(PI*f),.79)*q;
    const x=ck*radius-l*sk,z=(sk*radius+l*ck)*.59;
    const y=h*(.5*f+.5*f*f)+.046*f*(1-f)+.067*q*q*sin(PI*f)+.012*ck*f;
    const br=(rim?1.2:i<505?.31:.125)*(.64+f*.87)*(.82+z*.72);
    pt(x+dx,y+dy-.33*z,z,br,.12+.57*(tier/3)+.22*f,1,.002);
   }
  }
 }
 for(let i=0;i<11000;i++){
  const a=R()*T,q=R(),r=.14+.765*q;
  pt(r*cos(a)+.02,-.318+.134*r*sin(a)+.01*N(),.33*r*sin(a),.23*(1-.48*q),.22,2,.002)
 }
 for(let j=0;j<5;j++)ring(.02,-.313,.1,.17+j*.179,.031+.024*j,870,.23,.09,2);
 for(let g=0;g<2;g++){
  for(let i=0;i<6200;i++){
   const u=R()*T,m=sin(u),n=cos(u),rim=i<1570,f=rim?1:sqrt(R());
   const radius=.068*(Math.exp(n)-2*cos(4*u)+Math.pow(sin(u/12),5))*f;
   const x=radius*m,y=radius*n;
   pt(x,y,0,rim?.94:.35+.41*sqLocal(cos(8*u)),.84,3+g,.0016);
  }
 }
 function sqLocal(a){return a*a}
 for(let i=0;i<3300;i++)pt(.91*N(),.34*N(),N()*.27,.75,.8,5);
 return (x,y,z,g,t,beat,i,o)=>{
  if(g===1){
    const d=y-dy+.33*z,open=1+.097*sin(.88*t)+.04*beat;
    o[0]=dx+(x-dx)*open;o[1]=y+.015*sin(1.3*t)-d*(open-1);o[2]=z*open;
    o[3]=.8+.44*Math.max(0,cos(18*d-t*2));
  }else if(g===2){o[1]=y+.006*cos(21*x-2.3*t);o[3]=.6+.44*cos(29*x-2*t+z)}
  else if(g===3||g===4){
    const k=g===3?1:-1,s=g===3?.81:.51,a=t*.66+k,flap=.59+.4*cos(7.2*t+g);
    o[0]=k*(.637+.136*cos(a))+s*(x*flap+y*.34*k);
    o[1]=.25+.098*sin(a*1.8)+s*(y-.39*x*k);
    o[2]=.08+Math.abs(x)*(1-flap);
  }else{const q=(i*.16627+t*.064)%1;
    o[0]=x+.07*sin(q*T+i);o[1]=q*.8-.345+.28*y;o[3]=.55*(1+cos(i+3*t))*sin(q*PI)}
 };
}
function heartScene(P){
 const {R,N,PI,T,sin,cos,sqrt,pt}=memoryTools(P);
 for(let j=0;j<2;j++)for(let i=0;i<30700;i++){
  const a=R()*T,b=R()*T,filament=i<8300,w=filament?0:.13*sqrt(R());
  const x=sin(a)**3,y=(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16;
  const s=.37-.081*j,side=2*j-1;
  const u=x*(1+w*cos(b)),v=y*(1+w*cos(b));
  pt(.218*side+s*(u+.177*side*v),.049+s*(v-.16*side*u),.09*side+sin(b)*w,filament?.76:.28+.36*R(),j?.966:.08,j+1,.004)
 }
 for(let i=0;i<15800;i++){
   const a=T*R(),f=.92+.036*N();
   pt(f*cos(a),f*sin(a)*.204+.16*f*cos(a),.36*sin(a),.17+.38*R(),R(),3,.0022)
 }
 for(let i=0;i<6000;i++)pt(.024*N(),.024*N(),N()*.047,.18+R()*.61,i%2,4+i%2);
 return (x,y,z,g,t,beat,i,o)=>{
  if(g<3){const q=t*1.12-g*.074,s=1+.045*Math.pow(.5+.5*cos(T*q),6)+.023*beat;
   o[0]=.218*(2*g-3)+(x-.218*(2*g-3))*s;o[1]=y*s+.015*sin(t*1.3+g);o[2]=z+.06*cos(2*t+g);
   o[3]=.8+.68*Math.max(0,sin(11*x-3*t+.72*g+4*y))**6;
  }else if(g===3){o[3]=.27+.44*(.52+.5*cos(i+3*t))}
  else {const k=g===4?1:-1,a=1.47*t-(i%112/112)**2*.91;
   o[0]=x+k*.92*cos(a);o[1]=y+k*(.19*sin(a)+.147*cos(a));o[2]=z+.36*k*sin(a);o[3]=1.8*(1-i%112/112)**3}
 };
}
function sculptureScene(P){
 const {R,N,PI,T,sin,cos,sqrt,pt}=memoryTools(P);
 const lobes=3+Math.floor(R()*8),folds=2+Math.floor(R()*5),phi=T*R(),phase=T*R();
 const twist=.12+.22*R(),cs=.79+.15*R(),offset=.09*R(),n=3+Math.floor(R()*4);
 for(let j=0;j<n;j++){
  const w=T*j/n;
  for(let i=0;i<Math.floor(75300/n);i++){
   const a=T*R(),b=w+(i%5<2?.12*N():.362*N());
   const u=a+.159*cos(lobes*a+phi+b)*twist;
   const v=folds*a+phase+b;
   const radius=.523+.252*cos(lobes*a+phi+b)+offset*sin(v);
   const x=radius*cos(u),z=radius*sin(u),y=.13*sin(v)+twist*.26*sin(lobes*a-w);
   pt(x,y+z*.327,z*.53,i%5<2?.51:.17,.5+.46*cos(w+phase),1,.0027)
  }
 }
 for(let j=0;j<4900;j++){const a=T*R(),b=T*R(),f=.072*sqrt(R());pt(f*cos(a),f*sin(a)*sin(b),f*cos(b),.53,.93,2)}
 return (x,y,z,g,t,beat,i,o)=>{
  const a=.32*t,ca=cos(a),sa=sin(a),k=1+.064*beat+.033*cos(.61*t);
  const b=(x*sa+z/.53*ca);
  o[0]=(x*ca-z/.53*sa)*k;o[1]=(y-.617*z+.323*b+.035*sin(4*x+t))*k;o[2]=.53*b;
  o[3]=g===1?.76+.35*cos(9*z-1.5*t+phase):.69+.69*beat;
 }
}
