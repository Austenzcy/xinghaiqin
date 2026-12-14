// The open college. A clock tower, tiled roofs, a lantern-lit arcade and the class of tomorrow.
function campusScene(P) {
  const {sin,cos,PI,abs,sqrt,min,max,floor}=Math, R=()=>P.rand(), J=()=>R()+R()-1;
  const S=2*PI, hats=[], shadows=[];
  let behind=false,actor=0;
  const graduates=[];
  function dot(x,y,z,b=.8,w=0,g=0){
    if(behind && y<-.092 && abs(x)>.22){
      for(const a of shadows){
        if(abs(x-a[0])<a[1] && ((x-a[0])/a[1])**2+((y-a[2])/a[3])**2<1){
          b*=.095;break;
        }
      }
    }
    P.dot(x,y,z,b*(.53+.86*R()),w,actor||g)
  }
  function stroke(x,y,u,v,z,b=.7,w=0,d=540,r=.0018,g=0,end=z){
    const n=Math.ceil(Math.hypot(x-u,y-v)*d);
    for(let i=0;i<n;i++){
      let s=(i+R())/n;
      dot(x+(u-x)*s+r*J(),y+(v-y)*s+r*J(),z+(end-z)*s+J()*.001,b,w,g)
    }
  }
  function ring(x,y,rx,ry,z,b,w,d=650,g=0,arc=S,start=0){
    const n=Math.ceil((rx+ry)*.5*arc*d);
    for(let j=0;j<n;j++){
      const a=(j+R())/n*arc+start;
      dot(x+rx*cos(a)+.0011*J(),y+ry*sin(a)+.0011*J(),z,b,w,g)
    }
  }
  // Convex, cloth-like surface between two sloping edges.
  function cloth(a,b,c,d,n,z,L,W,g=0,rz=.005){
    for(let j=0;j<n;j++){
      let s=R(),t=R();
      let x=a[0]*(1-t)+b[0]*t,y=a[1]*(1-t)+b[1]*t;
      dot(x*(1-s)+s*(c[0]*(1-t)+d[0]*t),y*(1-s)+s*(c[1]*(1-t)+d[1]*t),z+J()*rz,L,W,g)
    }
  }
  // Graduates seen from behind: gathered gowns, satin V hoods, lifted arms and flowing sleeves.
  function scholar(x,y,z,s,side,style){
    actor=40+graduates.length;graduates.push([x,y,s]);
    const xy=(u,v)=>[x+u*s*side,y+v*s];
    const edge=(a,b,L=.9,W=.04,D=610)=>stroke(...xy(...a),...xy(...b),z,L,W,D,.00165);
    const silk=(a,b,c,d,n,L,W)=>cloth(xy(...a),xy(...b),xy(...c),xy(...d),n,z,L,W,0,.012);
    const head=xy(0,.32);
    shadows.push([x,.07*s,y+.163*s,.139*s],[x,.036*s,head[1],s*.049]);
    for(const dir of [-1,1]){
      // Two legs and slightly splayed shoes
      const offset=dir*.021;
      silk([offset-.012,.107],[offset+.012,.107],[offset*1.4-.007,.012],[offset*1.4+.007,.012],124,.41,.08);
      edge([offset+dir*.01,.095],[offset*1.4+dir*.009,.008],.79);
      edge([offset*1.4-.009,.005],[offset*1.4+.014,.005],1.25,.36,1050);
      // Column of the robe flares toward its hem.
      let a=[dir*.039,.257],b=[dir*.059,.078];
      silk([0,.27],a,[0,.072],b,470,.34,.045);
      edge(a,b,1.17,.08,820);edge([0,.072],b,1,.56);
      for(let j=1;j<4;j++)edge([dir*j*.008,.195],[dir*(j*.014-.002),.077],.5,.11,414);
      edge([dir*.023,.275],[dir*.049,.258],1.15,.76);
      edge([dir*.047,.257],[0,.203],1.36,.96,785);
      edge([dir*.039,.261],[0,.218],.93,.88,660);
      // Asymmetric arm gestures. One graduate holds a rolled diploma.
      let up=style===0||dir===1;
      const elbow=up?[dir*(style===0?.091:.078),style===0?.306:.319]:[dir*.068,.183];
      const wrist=up?[dir*(style===0?.122:.099),style===0?.375:.383]:[dir*.06,.112];
      const cuff=up?[wrist[0]+dir*.008,wrist[1]-.035]:[dir*.083,.13];
      const under=up?[elbow[0]+dir*.018,elbow[1]-.047]:[dir*.09,.177];
      silk([dir*.034,.267],[dir*.041,.197],elbow,under,201,.49,.09);
      silk(elbow,under,[wrist[0]-.013*dir,wrist[1]-.014],cuff,143,.56,.13);
      edge([dir*.032,.269],elbow,1.04);edge([dir*.046,.199],under,.92,.1);
      edge(elbow,[wrist[0]-.013*dir,wrist[1]-.014],.91);
      edge(under,cuff,.86,.12);edge(cuff,[wrist[0]-.013*dir,wrist[1]-.014],1.2,.79,790);
      edge([wrist[0]-.005*dir,wrist[1]-.018],wrist,1.28,.72,1180);
      if(up){
        for(let h=0;h<4;h++)edge(wrist,[wrist[0]+dir*(.011-h*.005),wrist[1]+.015-(h===0?.005:0)],.9,.72,551);
      }else if(style===2){
        edge([wrist[0]-.018,wrist[1]+.027],[wrist[0]+.012,wrist[1]-.018],1.35,.72,1640)
      }
    }
    for(let j=0;j<250;j++){
      const a=R()*S,r=sqrt(R());
      dot(head[0]+.029*s*r*cos(a),head[1]+.037*s*r*sin(a),z+.019,.34,.13);
    }
    ring(...head,.029*s,.036*s,z,.97,.31,790);
    if(style===1)for(let j=0;j<180;j++){
      let q=R();dot(head[0]+.03*s*J(),head[1]-(.012+.071*q)*s,z+.026,.41,.1)
    }
    if(style===2){
      const a=[-.067,.348],b=[-.006,.367],c=[.055,.348],d=[-.004,.333];
      silk(a,b,d,c,145,.57,.26);
      for(let [p,q] of [[a,b],[b,c],[c,d],[d,a]])edge(p,q,1.15,.6,587);
      edge(c,[.056,.297],1.23,.84,823)
    }
  }
  scholar(-.636,-.394,.206,.746,-1,2);
  scholar(-.389,-.467,.366,.982,1,0);
  scholar(.403,-.459,.341,.943,-1,1);
  scholar(.638,-.392,.202,.78,1,0);
  actor=0;
  // Mortarboards rotate independently about their centres. Little gold tassels follow their flight.
  function cap(cx,cy,drift,h,span,phase,size){
    const idx=hats.length;
    hats.push([cx,cy,drift,h,span,phase,size]);
    const g=10+idx;
    const p=[[-.069,0],[0,.024],[.069,0],[0,-.024]];
    cloth(p[0],p[1],p[3],p[2],275,.32,.66,.25,g);
    for(let k=0;k<4;k++)stroke(...p[k],...p[(k+1)%4],.32,1.39,.78,840,.0018,g);
    cloth([-.035,-.012],[.035,-.012],[-.03,-.033],[.03,-.033],105,.32,.52,.14,g);
    stroke(-.03,-.033,.03,-.033,.32,.94,.26,650,.001,g);
    stroke(0,.002,.051,-.003,.32,1.26,.95,620,.001,g);
    stroke(.051,-.003,.053,-.061,.32,1.42,.99,840,.0014,g+10);
    stroke(.053,-.049,.053,-.066,.32,1.18,.99,1200,.0045,g+10);
    for(let j=0;j<198;j++)dot(J()*.024,-R()*.32,.31+J()*.021,.77,.91,g+20)
  }
  cap(-.52,-.033,-.085,.391,4.87,.02,1.05);
  cap(.47,-.043,.08,.405,5.87,.43,1.19);
  cap(.744,-.068,.073,.394,4.23,.21,.77);
  behind=true;
  // Stairway leading from the audience to the central nave; flying points of light along the path.
  for(let j=0;j<9;j++){
    const y=-.235-.0102*j,x=.302+.011*j,z=.014+j*.018;
    stroke(-x,y,x,y,z,.66,.11,547,.0016);
    if(j%3===0)stroke(-x,y-.002,x,y-.002,z,.8,.12,621);
  }
  for(const s of [-1,1]){
    stroke(s*.162,-.326,s*.282,-.472,.181,.97,.67,534,.0015,0,.445);
    stroke(s*.192,-.326,s*.326,-.472,.18,.65,.06,435,.0018,0,.445);
    for(let i=0;i<630;i++){
      const q=R(),a=R();dot(s*(.158+.122*q)*a,-.331-.133*q,.19+.25*q,.26+.2*q,.32+q*.47,4)
    }
  }
  // A run of shadowed arched bays; golden mullions sit recessed behind the stone piers.
  function arch(x,y,rad,top,z,warm){
    const cy=top-rad;
    ring(x,cy,rad,rad,z,.88,.15,665,0,PI);
    ring(x,cy,rad-.007,rad-.006,z,.78,warm,569,0,PI);
    for(let side of [-1,1]){
      const u=x+side*rad;
      stroke(u,y,u,cy,z,1.05,.11,570);
      stroke(u-side*.005,y,u-side*.005,cy,z,.51,.32,420);
      stroke(u-side*.009,y,u-side*.009,cy,z-.02,.6,warm,405);
      for(let k=0;k<2;k++){
        const v=cy-.004*k;
        stroke(u-.008,v,u+.008,v,z,.96,.43,745);
      }
      stroke(u-.009,y+.011,u+.009,y+.011,z,.9,.18,680);
    }
    stroke(x,y,x,top-.009,z-.017,.65,warm,430);
    stroke(x-rad+.007,cy,x+rad-.007,cy,z-.01,.56,warm,408);
    for(let j=0;j<Math.round(rad*(cy-y)*19000);j++){
      const r=R(),b=R();dot(x+(r*2-1)*(rad-.01),y+b*(cy-y),z-.029,.21+b*.28,warm);
    }
  }
  for(let side of [-1,1]){
    // Distant wings angle away from the colonnade.
    for(let j=0;j<5;j++){
      let q=j/4,x=side*(.379+j*.091),y=-.233+q*.045,z=-.093-.197*q;
      arch(x,y+.015,.035,y+.155,z,.89);
      for(let k=0;k<3;k++){
        const xx=x+(k-1)*.021;
        stroke(xx,y+.18,xx,y+.221,z,.72,.83,684,.0028);
        stroke(xx-.006,y+.224,xx+.006,y+.224,z,.85,.38,715);
      }
    }
    function wing(x0,x1,y0,y1,b,w,d=568,z0=-.077,z1=-.313){
      stroke(side*x0,y0,side*x1,y1,z0,b,w,d,.00195,0,z1);
    }
    for(let [y,b] of [[-.23,.75],[-.216,.72],[-.071,.65],[-.063,.6],[.001,.95],[.01,.74],[.061,.84]])wing(.326,.797,y,y+.051,b,.097);
    // Tile rows rise at the corners of the roof.
    for(let k=0;k<40;k++){
      const f=k/39,x=.326+.466*f,yy=.01+.051*f,kink=.036*f**7;
      wing(x,x*.986,yy+kink,yy+.052+.55*kink,.56,.09,442,-.09-.22*f,-.16-.22*f);
    }
    for(let k=0;k<3;k++){
      for(let i=0;i<310;i++){
        let f=i/310,x=.328+.473*f,yy=.011+.051*f+.036*f**7;
        dot(x*side,yy+.002*J()+k*.005,-.092-.22*f,.8+.18*k,.11);
      }
    }
  }
  // Central hall rests on three large arches and two smaller side arches.
  for(let x of [-.26,-.135,0,.135,.26])arch(x,-.229,x===0?.061:.051,x===0?-.006:-.025,-.012,x===0?.96:.77);
  for(let y of [-.231,-.22,.007,.016,.037]){
    stroke(-.325,y,.325,y,0,.98,.135,702);
  }
  for(let i=0;i<46;i++){
    const x=(i-22.5)*.0139;
    stroke(x,.016,x,.035,.008,.61,i%3===0?.81:.15,627)
  }
  function roof(y,width,height,z){
    const pitch=(q,f)=>y+height*(1-f)**1.48+(.062*f+.019)*height/.11*abs(q)**5;
    for(let j=0;j<Math.ceil(106*width/.37);j++){
      const q=R()*2-1;
      for(let i=0;i<40;i++){
        const f=R();
        dot(width*q*(.73+.27*f)+J()*.0014,pitch(q,f)+J()*.002,z+.094*f,.25+.34*R(),.12)
      }
    }
    for(let f of [0,.039,.91,1]){
      let n=floor(width*1540);
      for(let i=0;i<n;i++){
        const q=2*(i+R())/n-1;
        dot(width*q*(.73+.27*f),pitch(q,f)+J()*.00122,z+.094*f,1.15,f===0?.434:.12)
      }
    }
    for(let s of [-1,1]){
      for(let i=0;i<151;i++){
        const f=R();dot(s*width*(.73+.27*f)+J()*.002,pitch(s,f)+J()*.002,z+.094*f,1.14,.21)
      }
    }
  }
  roof(.037,.385,.095,-.117);
  // Clock lantern with advancing hands and an unfurling banner.
  for(let s of [-1,1]){
    for(let x of [.095,.084,.079])stroke(s*x,.088,s*x,.343,-.095,.96,.15,619);
    for(let k=0;k<5;k++){
      const y=.148+k*.013;
      stroke(.012*s,y,.072*s,y,-.096,.56,.54,534);
    }
  }
  for(let y of [.121,.135,.211,.323,.333,.342])stroke(-.102,y,.102,y,-.081,.94,.24,615);
  const clockY=.266;
  ring(0,clockY,.049,.049,-.068,1.29,.79,990);
  ring(0,clockY,.055,.055,-.074,.91,.23,694);
  for(let i=0;i<12;i++){
    const a=i*PI/6;stroke(.035*cos(a),clockY+.035*sin(a),.044*cos(a),clockY+.044*sin(a),-.067,1.27,.99,1271)
  }
  stroke(0,clockY,-.017,clockY+.018,-.056,1.4,.98,1260,.0014);
  stroke(0,clockY,.039,clockY,-.054,1.43,.97,1220,.00165,1);
  roof(.338,.145,.066,-.153);
  stroke(0,.407,0,.505,-.13,1.26,.56,704);
  for(let j=0;j<446;j++){
    const s=R();
    dot(.099*s,.458+.041*R()-.013*s,-.14,.88,.84,2)
  }
  // Branching jacarandas with clusters of suspended leaves.
  for(const s of [-1,1]){
    function branch(x,y,z,h,a,k){
      const xx=x+h*sin(a)*(abs(x)<.89?1:max(.08,1-(abs(x)-.89)*12)),yy=y+h*cos(a),zz=z+h*J()*.41;
      stroke(x,y,xx,yy,z,.59+.05*k,.37,334+k*65,.0011+k*.00118,0,zz);
      if(k>0){
        branch(xx,yy,zz,h*(.65+R()*.11),a-.27-R()*.58,k-1);
        branch(xx,yy,zz,h*(.61+R()*.12),a+.25+R()*.52,k-1);
      }else{
        for(let j=0;j<79;j++){
          const px=xx+.057*J(), py=yy+.052*J();
          if(abs(px)<.984)dot(px,py,zz+.064*J(),.39+R()*.54,R()<.41?.8:.07,3);
        }
      }
    }
    branch(.834*s,-.261,-.042,.128,s*.01,5);
  }
  // Glimmering lawns and grounded, curved reflections along the foot of the steps.
  behind=false;
  for(let s of [-1,1]){
    for(let k=0;k<1860;k++){
      const x=.245+.699*R(), edge=(x-.245)/.699, localY=.135*edge;
      const f=R(), y=-.475+localY+f*(.143-.033*edge);
      dot(x*s,y,.442-.25*f-.13*edge,.095+.28*R(),.22+.45*R())
    }
    for(let j=0;j<67;j++){
      const x=.745+R()*.205,y=-.356+(x-.745)*.27+R()*.048;
      const d=.028*J(),h=.02+.042*R();
      stroke(x*s,y,x*s+d,y+h,.132,.44,.09,273,.0014);
      dot(x*s+d,y+h,.132,1.04,.88,5)
    }
    for(let j=0;j<398;j++){
      const x=s*(.245+R()*.72),y=-.434+.111*abs(x)+.21*R();
      dot(x,y,.1+.19*R(),.53+R()*.6,.84,5)
    }
  }
  for(const [x,y,s] of graduates){
    for(let j=0;j<174;j++)dot(x+.082*J()*s,y-.003+J()*.005,.345,.44,.14);
  }
  const toss=[0,0,1,2];
  return function(x,y,z,g,t,beat,i,out){
    if(g===1){
      const a=1.18-t*.44;
      out[0]=x*cos(a);out[1]=clockY+x*sin(a);out[2]=z;
    }else if(g===2){
      const f=x/.099;
      out[0]=x;out[1]=y+.008*f*sin(7*f-t*3.8);out[2]=z+.021*f*cos(7*f-t*3.8);
    }else if(g===3){
      out[0]=x+.011*sin(t*1.21+y*19+z*14);out[1]=y+.004*sin(x*44+t);out[2]=z;
      out[3]=.76+beat*.39+.28*sin(2.6*t+i);
    }else if(g===4){
      out[0]=x;out[1]=y;out[2]=z;out[3]=.54+.66*(.5+.5*cos(t*4+y*88));
    }else if(g===5){
      const c=(i%473)*.13;
      out[0]=x+.019*sin(c+t*1.6);out[1]=y+.024*cos(c+t*1.2);
      out[2]=z+.021*sin(c+.55*t);
      out[3]=.64+.62*sin(c+t*3);
    }else if(g>=40){
      const k=g-40,[cx,cy,size]=graduates[k],a=hats[toss[k]];
      const p=(t/a[4]+a[5])%1,phase=6.283*p;
      const bend=.032*sin(phase+k)*(y-cy);
      const jump=k?max(0,1-90*(p-.086)**2)**2:0;
      out[0]=x+bend;
      out[1]=y+.024*size*jump+.0045*sin(phase)*max(0,(y-cy)*2.7);
      out[2]=z+.004*jump;
    }else{
      const a=hats[g%10],p=(t/a[4]+a[5])%1;
      const q=g>=30?max(0,p+y*.76):p;
      const h=4*q*(1-q),angle=1.05*sin(q*S+a[5]*8+.5)-.32;
      const swing=.023*sin(9*t+a[0]);
      let X=x,Y=y;
      if(g>=30){
        X=x*(.75-.66*q);Y=.01*cos(i);out[3]=.84*max(0,1+y*3.5)
      }else if(g>=20){
        X=x+swing*abs(y)*18;
      }
      out[0]=a[0]+a[2]*q+.064*sin(q*PI*1.55+a[5]*6)+a[6]*(X*cos(angle)-Y*sin(angle));
      out[1]=a[1]+a[3]*h+a[6]*(Y*cos(angle)+X*sin(angle));
      out[2]=z-.09*h+.02*X;
      out[3]*=min(1,p*8,(1-p)*8)*(.92+.15*beat);
    }
  };
}
