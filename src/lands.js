// The cape. Positive y points skyward, positive z toward the audience.
function seaScene(P) {
  const {sin,cos,sqrt,PI,abs,pow,exp,min,max,floor}=Math, tau=2*PI, r=()=>P.rand();
  const mix=(a,b,t)=>a+(b-a)*t, sq=x=>x*x, j=()=>r()+r()-1;
  const dot=(x,y,z,l,c,g=0,s=.001)=>P.dot(x+j()*s,y+j()*s,z+j()*s,min(1.58,l*(.85+1.20*r())),c,g);
  function line(a,b,g=0,c=.2,l=1,w=.0018,d=980) {
    const n=2+floor(d*Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]));
    for(let i=0;i<n;i++){
      const t=(i+r())/n;
      dot(mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t),l,c,g,w);
    }
  }
  function path(v,...opts){for(let i=1;i<v.length;i++)line(v[i-1],v[i],...opts)}
  function loop(cx,cy,cz,rx,ry,rz,c=.1,l=.8,g=0,d=900) {
    const n=floor(tau*rx*d)+1;
    for(let i=0;i<n;i++){
      let a=(i+r())/n*tau;
      dot(cx+rx*cos(a),cy+ry*sin(a),cz+rz*sin(a),l,c,g);
    }
  }
  // Fog-dark wave troughs, tiny bright flecks at the breaking crests.
  for(let i=0;i<19500;i++){
    const depth=r(), x=r()*1.94-.97,z=-.32+.72*depth,y=-.177-.281*depth*depth;
    if(x<-.8+.27*depth&&depth<.85 || x>.51&&depth<.38)continue;
    const foam=i%4!==0, lineY=foam?floor(y*158)/158:y;
    const band=exp(-sq((x-.69)/(.021+.17*depth)));
    const a=(foam?.52:.20)*(.15+.95*r()**3);
    dot(x,lineY+j()*.003,z,a*(.55+.66*depth+band*1.85),.03+band*.97,1,.0018);
  }
  for(let k=0;k<14;k++){
    const u=k/13,z=-.3+u*.7,y=-.177-.287*u*u;
    for(let i=0;i<545;i++){
      let x=(i+r())*.0035-.959;
      if(x<-.79+.26*u&&u<.87 || x>.51&&u<.36)continue;
      dot(x,y,z,.19+.3*sq(sin(x*12+u*16)),.04,1,.0014);
    }
  }
  // Fractured headlands, with two layers of flat rock strata.
  function cape(right=false){
    const c=right?[ [.39,-.203],[.473,-.166],[.516,-.132],[.586,-.136],[.61,-.096],[.80,-.096],[.865,-.138],[.945,-.155],[.975,-.206] ]:
      [[-.978,-.15],[-.903,-.16],[-.832,-.144],[-.744,-.175],[-.64,-.164],[-.498,-.166],[-.418,-.205],[-.46,-.269],[-.473,-.354],[-.386,-.414],[-.302,-.435]];
    const z=right?-.114:.25,low=right?-.224:-.465;
    for(let k=1;k<c.length;k++){
      const [x0,y0]=c[k-1],[x1,y1]=c[k],n=floor(Math.hypot(x1-x0,y1-y0)*(right?5500:7900));
      for(let i=0;i<n;i++){
        const u=r(),s=r()**2.2,x=mix(x0,x1,u),h=mix(y0,y1,u);
        const y=mix(h,low,s)+.0036*sin(97*x)+.003*sin(225*x);
        const cut=sin(64*x-17*y+.55*sin(y*42));
        if(s>.05&&cut<-.6)continue;
        const f=s<.015?1.2:(.14+.25*sq(cut))*(1-s);
        dot(x+.026*s,y,z+.15*s+.035*cut,f, s<.017?.72:.08,0,s<.015?.002:.009);
      }
    }
  }
  cape();cape(true);
  // Lantern room and iron guardrails on a tapering masonry tower.
  const lx=.709,lz=-.122;
  function tower(y0,y1,r0,r1,n,c,light){
    for(let i=0;i<n;i++){
      const t=r(),u=r(),a=i%6===0?PI*(i%2):u*PI,R=mix(r0,r1,t);
      const x=lx+R*cos(a),y=mix(y0,y1,t)-.08*R*sin(a);
      dot(x,y,lz+R*sin(a),(.34+.64*sq(cos(a)))*light,c);
    }
  }
  tower(-.106,.215,.065,.038,3900,.055,.49);
  for(let i=0;i<2;i++){
    let t=.16+.405*i;
    tower(-.106+.321*t,-.106+.321*(t+.14),.065-.027*t,.065-.027*(t+.14),420,.94,.9);
  }
  for(let i=0;i<4;i++){
    let y=-.056+i*.073,z=lz+.063-i*.006;
    line([lx-.009,y,z],[lx-.009,y+.02,z],0,.95,1.34,.006,3500);
  }
  tower(.21,.226,.04,.065,510,.22,.68);
  tower(.224,.232,.068,.068,330,.11,.92);
  for(let y of [.23,.257])loop(lx,y,lz,.067,-.007,.065,.31,.85);
  for(let i=0;i<12;i++){
    const a=i*PI/11,x=lx+.067*cos(a),z=lz+.065*sin(a),h=-.007*sin(a);
    line([x,.23+h,z],[x,.257+h,z],0,.22,.72);
  }
  tower(.23,.306,.042,.042,780,.98,1.12);
  for(let i=-2;i<=2;i++)line([lx+.021*i,.23,lz+.04],[lx+.021*i,.304,lz+.04],0,.10,.8);
  tower(.305,.35,.057,.003,740,.47,.94);
  loop(lx,.304,lz,.057,-.006,.06,.9,1);
  line([lx,.346,lz],[lx,.385,lz],0,.72,1,.003,1400);
  for(let i=0;i<2300;i++){
    let d=r()*.85,a=r()*tau,h=(i%7===0?1:r());
    dot(lx-d,.273+d*(.03+.096*h*cos(a)),lz+d*.15*sin(a)*h,.005+.26*(1-d)**2,.94,4,.002);
  }
  for(let i=0;i<225;i++)dot(lx-.013,.273,lz+.02,1.17,.86,4,.027);
  // A crescent above the path and a faint, unlit rim.
  for(let i=0;i<5140;i++){
    let u=r(),a=r()*tau,b=.103*(i%8===0?1:sqrt(u)),x=b*cos(a),y=b*sin(a);
    const dark=sq(x-.034)+sq(y-.019)<.102**2;
    if(dark&&i%8)continue;
    dot(-.467+x,.316+y,-.36,dark?.11:.69+.19*u,.83,0,.0017);
  }
  // A long, low wooden hull seen from the port quarter.
  const shipZ=.08;
  for(let i=0;i<5700;i++){
    const u=r(),v=i%4===0?(i%8===0?0:1):r(), bow=u**4,stern=(1-u)**5;
    let x=-.275+.56*u+(.033*bow-.016*stern)*v,y=-.312+.026*bow+.018*stern+(.055+.015*bow+.008*stern)*v;
    if(i%9===0)y+=.008;
    const c=v>.89?.89:.16;
    dot(x,y,shipZ+.058*sin(PI*u)*(.78+.22*v),(.32+.73*(v>.9))*mix(.45,1,r()),c,2,.002);
  }
  for(let j=0;j<2;j++)for(let i=0;i<470;i++){
    const u=i/470,b=u**4,s=(1-u)**5;
    dot(-.291+.56*u+.033*b+.016*u,-.257+.041*b+.026*s+.009*j,shipZ+.058*sin(PI*u),.96,.72,2,.0017);
  }
  for(let i=0;i<15;i++){
    const u=(i+.55)/15;
    for(let n=0;n<15;n++)dot(-.26+.53*u,-.276+.035*(u**4+(1-u)**5),shipZ+.064*sin(PI*u),1.19,.9,2,.0072);
  }
  line([.231,-.255,.08],[.39,-.175,.08],2,.84,1,.003,1550);
  // Sailcloth is a curved triangular patch with a radial seam fan.
  function sail(A,B,D,billow,light,c) {
    const p=(u,v)=>{
      const x=mix(A[0],mix(B[0],D[0],u),v);
      const y=mix(A[1],mix(B[1],D[1],u),v);
      return [x+billow*4*v*(1-v),y+.012*v*sin(PI*u),shipZ+.058*4*v*(1-v)*sin(PI*u)+.016*v];
    };
    const area=.5*abs((B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]));
    const n=floor(area*147000);
    for(let i=0;i<n;i++){
      const u=r(),v=sqrt(r());
      const [x,y,z]=p(u,v);
      dot(x,y,z,light*(.25+.63*sq(1-u)+.16*sq(cos(v*15))),c,2,.0019);
    }
    for(let k of [0,1]){
      for(let i=0;i<400;i++){
        const v=i/400,[x,y,z]=p(k,v);
        dot(x,y,z,.89,.24,2,.0017);
      }
    }
    for(let j=0;j<6;j++)for(let i=0;i<207;i++){
      const [x,y,z]=p(i/207,1-j*.151);
      dot(x,y,z,j===0?.9:.28,.14,2,.0014);
    }
  }
  line([.038,-.257,shipZ],[.038,.326,shipZ],2,.79,.91,.003,1850);
  line([-.149,-.257,shipZ],[-.149,.159,shipZ],2,.73,.78,.0028,1650);
  sail([.032,.272],[-.152,-.177],[.028,-.211],-.026,.75,.13);
  sail([.052,.253],[.049,-.194],[.268,-.177],.023,.85,.26);
  sail([-.158,.124],[-.303,-.197],[-.15,-.212],-.018,.73,.11);
  sail([.148,.123],[.275,-.16],[.35,-.158],.009,.76,.67);
  path([[-.305,-.229,.08],[-.149,.149,.08],[.038,.3,.08],[.386,-.173,.08]],2,.57,.76,.0012,740);
  line([-.19,-.178,.08],[.05,-.218,.08],2,.73,.94,.0021);
  for(let i=0;i<720;i++){
    let u=r(),x=.038-.113*u,y=.308+j()*.020*(1-u);
    dot(x,y,.079,1,.96,3);
  }
  // Two children, seen from the back. One points out the approaching ship.
  function child(x,y,z,h,raised){
    const pos=(u,v,w=0)=>[x+u*h,y+v*h,z+w*h];
    const edge=(u,v,a,b,width,l,c,g=0)=>line(pos(u,v),pos(a,b),g,c,l,h*width,2200);
    for(let k of [-1,1]){
      edge(.056*k,.46,.091*k,.045,.074,.73,.1);
      edge(.091*k,.029,.091*k+.06,.029,.052,.97,.74);
    }
    for(let i=0;i<1050;i++){
      let t=r(),u=j(),w=raised?.124-.036*t:.207-.13*t;
      const side=i%4===0?i%8===0?1:-1:u;
      dot(...pos(w*side,.386+.366*t,.07*(1-u*u)),.49+.33*abs(side),raised?.25:.83);
    }
    edge(0,.73,0,.827,.07,.83,.75);
    for(let i=0;i<840;i++){
      const a=tau*r(),b=i%4===0?1:sqrt(r());
      dot(...pos(.104*b*cos(a),.881+.118*b*sin(a),.076*sqrt(1-b*b)),.42+.61*b**5,.68);
    }
    if(!raised)for(let k of [-1,1])for(let i=0;i<148;i++)dot(...pos(k*(.11+j()*.06),.8+j()*.086,-.03),.87,.92);
    edge(-.082,.72,-.18,.49,.04,.97,.23);
    if(raised){
      edge(.081,.71,.234,.826,.042,.84,.13);
      edge(.234,.826,.389,1.014,.036,1,.8,12);
      edge(.386,1.012,.447,1.04,.036,1,.91,12);
    } else edge(.094,.719,.238,.56,.042,.92,.68);
  }
  child(-.679,-.167,.335,.228,false);child(-.565,-.171,.337,.286,true);
  // Gulls. Each pair of wings pivots around a moving shoulder.
  const flock=[[.282,.333,-.12,.092],[.424,.229,-.2,.062],[.161,.421,-.27,.058],[-.741,.209,-.28,.048],[-.825,.14,-.21,.039]];
  for(let k=0;k<flock.length;k++){
    const [x,y,z,w]=flock[k];
    for(let side of [-1,1])for(let i=0;i<154;i++){
      let a=r();
      dot(x+side*w*a,y+w*(.21*sin(PI*a)+.191*a),z-w*.26*a,.89,.18,6+k,.0038*(1-.73*a));
    }
  }
  return function(x,y,z,g,t,beat,i,out){
    if(g===1){
      const q=z+.324;
      const a=sin(16*x+27*z+t*1.8),b=sin(31*x-18*z+t*1.28),c=sin(6*x+12*z+t*.97);
      y+=(.007+.023*q)*(.48*a+.29*b+.56*c)+.003*sin(67*x+t*2.3+z*96);
      out[3]=(.77+.48*a+.29*b)*(1+.2*beat);
    }else if(g===2||g===3){
      if(g===3){y+=.010*sin(49*x+4*t);z+=.03*sin(39*x-4*t)}
      const tilt=.051*sin(t*1.23+.3);
      y+=.014*sin(t*1.42)+tilt*x;
      x+=.045*sin(t*.334)-tilt*(y+.29);
    }else if(g===4){
      const a=sin(t*1.32);
      y+=(lx-x)*.113*a;z+=(lx-x)*.18*cos(t*1.32);
      out[3]=.72+.6*beat+.32*cos(t*1.32);
    }else if(g===12){
      y+=(x+.498)*.24*sin(t*2.4);
    }else if(g>=6&&g<=10){
      const k=g-6,dx=x-flock[k][0];
      y+=abs(dx)*.54*sin(4.03*t+k*1.44)+.028*sin(t*.85+k*1.2);
      x+=.093*sin(.41*t+k*.4);z+=.038*cos(.64*t+k);
    }
    out[0]=x;out[1]=y;out[2]=z;
  };
}

// The first rain. A backlit, cratered globe under a tiny unfurling seedling.
function marsScene(P) {
  const {PI,sin,cos,exp,abs,sqrt,floor,max,min,pow}=Math,tau=PI*2,r=()=>P.rand(),j=()=>r()+r()-1;
  const cx=0,cy=-.168,R=.313,top=cy+R;
  const dot=(x,y,z,l,c,g=0,w=.001)=>P.dot(x+j()*w,y+j()*w,z+j()*w,min(1.58,l*(.74+1.05*r())),c,g);
  const sq=x=>x*x, sat=x=>max(0,min(x,1)),smooth=x=>(x=sat(x),x*x*(3-2*x));
  // Fractal ridges across an ochre world and a silvery satellite.
  function body(X,Y,Z,R,n,g=0,warm=true) {
    for(let i=0;i<n;i++){
      const a=tau*r(),nz=r(),rho=sqrt(1-nz*nz),nx=rho*cos(a),ny=rho*sin(a);
      const edge=sq(1-nz),illum=sat(.42*ny-.66*nx+.26*nz+.32);
      const canyon=ny+.17+.07*sin(5*nx+2*nz)+.033*sin(32*nx+11*ny);
      const ridge=sin(12*nx+4*ny+2.7*sin(ny*9+nz*4))+cos(15*ny+6*nz+2*sin(nx*11+ny*3))+.84*cos(27*nx+21*ny+3*sin(26*nz))+.55*sin(70*ny-54*nx);
      const lit=sat(.71+.31*ridge-1.33*exp(-sq(canyon*19)));
      const polar=smooth((abs(ny+.12*nx)+.047*ridge-.814)/.189);
      const c=warm?(1-polar*.89)*(.82+.18*lit):.08+.25*lit;
      const light=.047+illum*(.075+.65*lit)+edge*.51+polar*.264;
      dot(X+nx*R,Y+ny*R,Z+nz*R,light,c,g,.00145);
    }
    // An illuminated arc over the night side.
    for(let i=0;i<n*.157;i++){
      const a=tau*r(),dist=r()**3*.045,rad=(1+dist)*R;
      const strength=.59+.35*sin(a-.8);
      dot(X+rad*cos(a),Y+rad*sin(a),Z,(.39+strength)*(1-dist*17),warm?.92:.11,g,.0016);
    }
    // Foreshortened crater rims with a more intense sunward wall.
    for(let k=0;k<(warm?44:11);k++){
      const a=r()*tau,d=.91*sqrt(r()),x=d*cos(a),y=d*sin(a),z=sqrt(1-d*d);
      const size=.014+r()**3*.067;
      for(let i=0;i<size*(warm?1590:590);i++){
        const b=tau*r(),dist=size*(1+.034*sin(6*b+k)+.037*j());
        let v=dist*cos(b),w=dist*sin(b)*z;
        const xx=x+v*sin(a)+w*cos(a),yy=y-v*cos(a)+w*sin(a);
        dot(X+R*xx,Y+R*yy,Z+R*sqrt(max(0,1-xx*xx-yy*yy)),.37+.29*sin(b-a),warm?.8:.12,g,.0012);
      }
    }
  }
  body(cx,cy,0,R,35900);
  // A moon on an oblique orbit, with the far arc hidden behind the globe.
  const axis=.804,tilt=.181,depth=.315,angle=-.237;
  const moonT=PI+.58;
  function where(a){
    const u=axis*cos(a),v=-tilt*sin(a);
    return [cx+u*cos(angle)-v*sin(angle),cy+u*sin(angle)+v*cos(angle),depth*sin(a)];
  }
  for(let i=0;i<6500;i++){
    const a=tau*r(),[x,y,z]=where(a);
    if(z<0&&x*x+sq(y-cy)<R*R)continue;
    const d=i%5===0?.001:.012*r();
    dot(x,y,z,(i%5===0?.57:.24)*(.35+r()*.55),.11,0,d);
  }
  body(0,0,0,.073,2930,2,false);
  // Three arcs of light where the rain meets the surface.
  for(let k=0;k<3;k++)for(let i=0;i<626;i++){
    const a=tau*r(),u=k/3;
    dot(.079*cos(a),top+.008-.012*sin(a),.079*sin(a),.87,.064,3+k,.0017);
  }
  // Drops follow the curvature down to the planet, with a tapered tail.
  for(let k=0;k<325;k++){
    const x=j()*.88, y=r()-.5, z=j()*.238-.10;
    if(abs(x)<.145 && k%4!==0)continue;
    const len=.019+r()*.061;
    const g=10+k%5;
    for(let i=0;i<23;i++){
      const f=i/23;
      dot(x+f*len*.135,(y+f*len+.5)%1-.5,z,(.9-.82*f)*(.37+.45*r()),.03,g,.0012);
    }
  }
  // Stem and unfurling leaves. Their transverse, arched veins are separate
  // curves over a saddle-shaped surface, with a bright rim on the sunward side.
  const stem=(a)=>-.031*sin(a*PI)+.022*a;
  for(let i=0;i<1290;i++){
    let v=r(),u=j();
    dot(stem(v)+u*.01*(1-.58*v),top+.258*v,.018*u,.98,.63,6,.0018);
  }
  function leaf(side,start,w,h,k,group) {
    const X=stem(start),Y=top+start*.258;
    for(let i=0;i<k;i++){
      let v=r(),u=r()*2-1,edge=i%6<2,vein=i%5===2;
      if(edge)u=i%6===0?1:-1;
      else if(i%8===0)u=0;
      else if(vein)v=(1+floor(r()*7)+.8*abs(u))/9;
      const s=pow(sin(v*PI),.86),arch=(side>0?.072:.055)*s;
      let x=X+side*(w*v-.013*s*u),y=Y+h*v+arch+w*.215*s*u;
      let z=.048*s*(1-abs(u))+.046*v*side+.026*u*s;
      const l=edge?.98:u===0?1.18:vein?.72:.18+.23*sq(u);
      dot(x,y,z,l,edge?.75:vein?.53:.34+.26*u,group,.00185);
    }
  }
  leaf(1,.45,.264,.17,5530,7);
  leaf(-1,.30,.217,.115,4770,8);
  leaf(-1,.838,.097,.094,1430,9);
  // A small research satellite, sunlit foil and two photovoltaic wings.
  const ex=.613,ey=.203,ez=-.126;
  function satDot(x,y,z,l,c,w=.001) {
    let u=x+.31*z,v=y-.39*z;
    dot(ex+.919*u-.394*v,ey+.394*u+.919*v,ez+z,l,c,15,w);
  }
  for(let k of [-1,1]){
    for(let i=0;i<1510;i++){
      let a=r(),b=r();
      const edge=i%7<2;
      if(i%7===0)a=floor(r()*6)/5;else if(i%7===1)b=floor(r()*4)/3;
      const x=k*(.056+.133*a),y=.083*(b-.5);
      satDot(x,y,.018*a,edge?1:.245,edge?.45:.023);
    }
    for(let i=0;i<110;i++)satDot(k*.075*r(),0,0,.84,.7,.0022);
  }
  for(let i=0;i<950;i++){
    let a=tau*r(),z=j()*.044;
    satDot(.037*cos(a),.056*sin(a),z,.65,.98);
  }
  for(let i=0;i<630;i++){
    const a=tau*r(),q=r()**.6;
    satDot(.045*q*cos(a),-.067-.034*q*q,.045*q*sin(a),.65,.27);
  }
  for(let i=0;i<102;i++)satDot(0,-.078-.05*r(),0,.7,.7,.002);
  const ca=cos(angle),sa=sin(angle);
  return function(x,y,z,g,t,beat,i,out){
    if(g===2){
      const a=moonT-.157*t, u=axis*cos(a),v=-tilt*sin(a);
      x+=cx+u*ca-v*sa;y+=cy+u*sa+v*ca;z+=depth*sin(a);
      if(z<0)out[3]=smooth((x*x+sq(y-cy)-R*R)*200);
    }else if(g>=3&&g<=5){
      const a=(t*.438+(g-3)/3)%1;
      const f=.28+a*2.55;
      x*=f;z*=f;y=top+.013+(y-top-.008)*f-.066*a*a;
      out[3]=sq(1-a)*(.66+beat);
    }else if(g>=6&&g<=9){
      const age=(t%13);
      const grow=.67+.33*smooth((age-.32)/3.21)*(1-smooth((age-11.81)/1.19));
      if(g!==6){
        const start=g===7?.45:g===8?.30:.838;
        const a=.51+.49*smooth((grow-.67)/.33);
        const X=stem(start),Y=top+start*.258;
        y=Y+(y-Y)*(.78+.22*a)+abs(x-X)*(1-a)*.43;
        x=X+(x-X)*a;
      }
      const h=y-top;
      x*=.44+.56*grow;
      x+=h*.134*sin(t*1.53+.53);
      y=top+h*grow+.015*abs(x)*sin(3*t);
      out[3]=.94+.13*beat;
    }else if(g>=10&&g<15){
      const a=(y-t*(.47+.062*(g-10))+100.5)%1;
      y=a*.967-.472;
      x+=.071*y+.018*sin(t);
      const radial=x*x+z*z;
      const horizon=radial<R*R?cy+sqrt(R*R-radial):-.472;
      if(y<horizon || (z<0&&x*x+sq(y-cy)<R*R))out[3]=0;
      else out[3]=sat((y-horizon)*16)*sat((.49-y)*18)*(.74+.41*beat);
    }else if(g===15){
      const dx=x-ex,dy=y-ey,s=.138*sin(t*.76);
      x+=.094*sin(.62*t)-dy*s;y+=.062*sin(.84*t)+dx*s;
      z+=.035*cos(t*.43);
    }
    out[0]=x;out[1]=y;out[2]=z;
  };
}
