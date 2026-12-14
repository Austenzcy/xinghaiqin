/* 星海琴 · StarlightPiano — modal piano, bowed strings and a stereo hall.
   Synthesized locally. No samples or network access. */
(()=>{
  'use strict';
  const tau=2*Math.PI, hz=m=>440*2**((m-69)/12);
  const clip=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
  const noise=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)/2147483648);
  function gain(c,v,to){const g=c.createGain();g.gain.value=v;if(to)g.connect(to);return g}
  function stereo(c,p,to){
    if(!c.createStereoPanner)return to;
    const n=c.createStereoPanner(); n.pan.value=clip(p,-1,1);n.connect(to);return n;
  }

  // A struck, slightly stiff string. The soundboard decays first, leaving a
  // pair of coupled strings beating slowly under the sustain pedal.
  function string(c,m){
    const sr=24000,f=hz(m),lifetime=clip((330/f)**.31,.62,1.27);
    const len=Math.floor(sr*5.65*lifetime),buf=c.createBuffer(1,len,sr);
    const y=buf.getChannelData(0),rnd=noise(1439+m);
    function mode(ratio,amp,decay,phi){
      const fr=ratio*f;if(fr>8600)return;
      const e=Math.exp(-1/(sr*lifetime*decay)), w=tau*fr/sr;
      const a=2*e*Math.cos(w),b=e*e;
      let n1=amp*Math.sin(phi),n2=amp*Math.sin(phi-w)/e;
      const until=Math.min(len,Math.ceil(9*decay*lifetime*sr));
      for(let i=0;i<until;i++){y[i]+=n1;const u=a*n1-b*n2;n2=n1;n1=u}
    }
    const stiffness=.000095+.00025*(f/1300)**2;
    mode(1,.46,.96,.04);mode(1+.49/f,.255,1.22,.31);
    mode(.9983,.45,.122,-.52);
    for(const [p,amp,dec] of [[2,.415,.36],[3,.26,.21],[4,.183,.14],[5,.123,.09],[6,.155,.061],[8,.099,.047],[9,.08,.031],[12,.064,.023]]){
      const r=p*Math.sqrt(1+stiffness*(p*p-1));
      mode(r,amp/(1+(f*p/3800)**2),dec,rnd()*1.6);
    }
    mode(2.0061,.118,.93,1.8);mode(4.018,.068,.59,-1.6);
    mode(5.39,.022,.22,.21);mode(8.17,.016,.19,.6);
    let felt=0,att=1,hit=1;
    const slow=Math.exp(-1/(.0017*sr)),fast=Math.exp(-1/(.009*sr));
    for(let i=0;i<len;i++){
      felt+=.37*(rnd()-felt);
      y[i]=(y[i]+.159*felt*hit)*(1-att)*Math.min(1,(len-i)/(.25*sr));
      att*=slow;hit*=fast;
    }
    return buf;
  }

  // Independent reflection patterns, with progressively darker diffusion.
  function hall(c){
    const sr=c.sampleRate,ir=c.createBuffer(2,Math.floor(sr*3.85),sr);
    for(let j=0;j<2;j++){
      const rnd=noise(12799+591*j),out=ir.getChannelData(j);
      let a=0,b=0,d=1;
      const fall=Math.exp(-1/(.63*sr)), level=Math.sqrt(6/(.63*sr));
      for(let i=Math.floor(sr*.021);i<out.length;i++){
        const t=i/sr;
        a+=(.14+.47*d)*(rnd()-a);b+=.013*(a-b);
        out[i]=(a-.57*b)*level*d*Math.min(1,(t-.021)*25);
        d*=fall;
      }
      for(const t of [.025,.042,.065,.087,.143])out[Math.floor(sr*(t+.003*rnd()))]+=.16*rnd();
    }
    return ir;
  }

  function wav(buf){
    const n=buf.length,sr=buf.sampleRate,mem=new ArrayBuffer(44+n*4),v=new DataView(mem);
    const word=(i,x)=>v.setUint16(i,x,true),dword=(i,x)=>v.setUint32(i,x,true);
    function ascii(i,s){for(let k=0;k<s.length;k++)v.setUint8(i+k,s.charCodeAt(k))}
    ascii(0,'RIFF');dword(4,n*4+36);ascii(8,'WAVEfmt ');dword(16,16);
    word(20,1);word(22,2);dword(24,sr);dword(28,sr*4);word(32,4);word(34,16);
    ascii(36,'data');dword(40,n*4);
    const l=buf.getChannelData(0),r=buf.getChannelData(1),tail=Math.min(sr*1.1,n*.27);
    let peak=.001;
    for(let i=0;i<n;i++){
      const k=Math.min(1,(n-1-i)/tail),f=k*k*(3-2*k);
      l[i]*=f;r[i]*=f;peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
    }
    const vol=29600/peak;
    for(let i=0;i<n;i++){
      v.setInt16(44+i*4,Math.round(l[i]*vol),true);
      v.setInt16(46+i*4,Math.round(r[i]*vol),true);
    }
    return new Blob([mem],{type:'audio/wav'});
  }

  class StarlightPiano{
    constructor(){this.ctx=null;this.muted=false;this.notes=new Map()}
    get time(){return this.ctx?this.ctx.currentTime:0}
    async start(){
      if(!this.ctx){
        const AC=window.AudioContext||window.webkitAudioContext;
        this.ctx=new AC({latencyHint:'interactive'});
      }
      const ready=this.ctx.state==='running'?Promise.resolve():this.ctx.resume();
      if(!this.master)this._init();
      await ready;
    }
    _init(){
      const c=this.ctx;
      this.master=gain(c,this.muted?0:1,c.destination);
      const comp=c.createDynamicsCompressor();
      comp.threshold.value=-12;comp.knee.value=9;comp.ratio.value=5;
      comp.attack.value=.003;comp.release.value=.21;
      // Only densely superimposed attacks reach the soft peak guard.
      const limiter=c.createWaveShaper();
      limiter.curve=Float32Array.from({length:2049},(_,i)=>{
        const x=i/1024-1, a=Math.abs(x);
        return a<.64?x:Math.sign(x)*(.64+.31*Math.tanh((a-.64)/.31));
      });
      comp.connect(limiter);limiter.connect(this.master);this.bus=gain(c,1.12,comp);
      this.ir=hall(c);
      this.wave=c.createPeriodicWave(new Float32Array(14),
        Float32Array.of(0,1,.445,.31,.163,.151,.086,.054,.049,.027,.026,.021,.016,.009));
      this._room();
    }
    _room(){
      const c=this.ctx;
      this.voices=new Set();
      const output=this.out=gain(c,1,this.bus);
      const dry=this.dry=gain(c,1,output);
      const space=c.createConvolver();space.normalize=false;space.buffer=this.ir;
      space.connect(gain(c,.64,output));dry.connect(space);
      const shade=c.createBiquadFilter();shade.type='lowpass';shade.frequency.value=2350;
      shade.Q.value=-3;dry.connect(shade);
      for(const [seconds,level,side] of [[.5625,.139,-.64],[.75,.098,.69],[1.3125,.050,-.14]]){
        const echo=c.createDelay(1.5);echo.delayTime.value=seconds;shade.connect(echo);
        const tap=gain(c,level,output);tap.connect(space);
        echo.connect(stereo(c,side,tap));
      }
    }
    _track(src,t,stop){
      const pool=this.voices;pool.add(src);
      src.onended=()=>pool.delete(src);
      src.start(t);if(stop!=null)src.stop(stop);
    }
    play(midi,velocity=.7,pan=0,delaySeconds=0){
      if(!this.dry||velocity<=0||!Number.isFinite(midi))return;
      const c=this.ctx,m=clip(midi,25,106),key=Math.round(m/4)*4;
      if(!this.notes.has(key))this.notes.set(key,string(c,key));
      const src=c.createBufferSource();src.buffer=this.notes.get(key);
      src.playbackRate.value=2**((m-key)/12);
      const level=clip(velocity,0,1.25)**1.22*.255*clip((330/hz(m))**.18,.67,1.32);
      src.connect(gain(c,level,stereo(c,pan,this.dry)));
      this._track(src,this.time+Math.max(0,delaySeconds));
    }
    chord(rootMidi,thirdOffset=4,delaySeconds=0){
      if(!this.dry||!Number.isFinite(rootMidi))return;
      const c=this.ctx,t=this.time+Math.max(0,delaySeconds);
      const root=35+((rootMidi-35)%12+12)%12;
      const filter=c.createBiquadFilter(),cut=filter.frequency;
      filter.type='lowpass';filter.Q.value=-2;
      cut.setValueAtTime(280,t);cut.linearRampToValueAtTime(1290,t+1.28);
      cut.exponentialRampToValueAtTime(405,t+4);filter.connect(this.dry);
      // Bow the bass, fifth and upper third with separate stereo desks.
      for(const [i,interval] of [0,7,12,12+thirdOffset,19].entries()){
        const freq=hz(root+interval),v=[.051,.022,.016,.026,.011][i];
        const voice=gain(c,0,filter),g=voice.gain;
        g.setValueAtTime(0,t);g.linearRampToValueAtTime(v,t+.53+.11*i);
        g.linearRampToValueAtTime(.74*v,t+2.72);
        g.setTargetAtTime(0,t+2.72,.39);g.setValueAtTime(0,t+5.55);
        for(const sign of [-1,1]){
          const osc=c.createOscillator();osc.setPeriodicWave(this.wave);
          osc.frequency.value=freq;
          const w=sign*(1.54+i*1.16),drift=osc.detune;
          drift.setValueAtTime(w,t);drift.linearRampToValueAtTime(w*1.35+1.52,t+1.4);
          drift.linearRampToValueAtTime(w*.75-.97,t+3.85);
          osc.connect(stereo(c,sign*(.11+.137*i),voice));
          this._track(osc,t,t+5.58);
        }
      }
    }
    setMuted(flag){
      this.muted=!!flag;if(!this.master)return;
      this.master.gain.setTargetAtTime(this.muted?0:1,this.time,.012);
    }
    hush(){
      if(!this.dry)return;
      const old=this.out,t=this.time;
      old.gain.setTargetAtTime(0,t,.012);
      for(const src of this.voices){try{src.stop(t+.095)}catch(_){}}
      this._room();
      setTimeout(()=>old.disconnect(),180);
    }
    static async render(events,duration){
      const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
      const rate=44100,s=new StarlightPiano();
      s.ctx=new Offline(2,Math.max(1,Math.round(duration*rate)),rate);
      s._init();
      for(const ev of events){
        const t=ev.t||0;if(t>=duration)continue;
        if(ev.midi!=null)s.play(ev.midi,ev.v,ev.pan,t);
        if(ev.root!=null)s.chord(ev.root,ev.third,t);
      }
      return wav(await s.ctx.startRendering());
    }
  }
  window.StarlightPiano=StarlightPiano;
})();
