const fs=require('fs'), assert=require('assert');
const get=x=>fs.readFileSync('src/'+x+'.js','utf8');
const body=get('app'),dreams=get('dreams');
const st=body.slice(body.indexOf('const samples'),body.indexOf('const keys='))+body.slice(body.indexOf('const keys='),body.indexOf('const aboutZh'))+body.slice(body.indexOf('const duration='),body.indexOf('let letter='))+body.slice(body.indexOf('function seedWord('),body.indexOf('let lock='))+dreams.slice(0,dreams.indexOf('let currentKind'));
const code=['campus','lands','sky','memory','extras','garden'].map(get).join('\n');
const {samples,identify,makeModel,compose}=new Function(code+st+';return {samples,identify,makeModel,compose}')();
const custom=['世界和平','给我一间大学','I wish to see a whale','一座钢琴','我想去看烟花','我想和你在一起','你还记得故乡的夏天吗','星星照亮我的梦','出海远航','旅行飞翔','小小花园','我想去火星','寄给未来的我'];
const o=new Float64Array(4);
for(let i=0;i<samples.length;i++){
 for(const msg of samples[i]){ assert.strictEqual(identify(msg),i,msg); assert.strictEqual(identify(msg.normalize("NFKC")),i,msg); }
}
const expected=[12,3,0,9,8,11,5,6,1,7,10,4,2];
custom.forEach((msg,i)=>assert.strictEqual(identify(msg),expected[i],msg));
for(let msg of [...samples.map(s=>s[0]),...custom]){
 let id=identify(msg);
 for(const e of compose(msg))assert(Number.isFinite(e.midi)||Number.isFinite(e.root));
 const model=makeModel(id,msg);if(!model)continue;
 let {anim,n,pts}=model;let bound=0,lum=0;let dx=0;
 for(let t of [0,3.2,13,21,27.9]){
  for(let i=0;i<n;i++){
    const j=i*6;o[0]=pts[j];o[1]=pts[j+1];o[2]=pts[j+2];o[3]=1;
    if(pts[j+5])anim(o[0],o[1],o[2],pts[j+5],t,.8,i,o)
    bound=Math.max(bound,Math.abs(o[0]),Math.abs(o[1]*2))
    lum+=o[3]*pts[j+3];
    dx+=Math.abs(o[0]-pts[j])+Math.abs(o[1]-pts[j+1]);
  }
 }
 assert(Number.isFinite(bound)&&Number.isFinite(lum)&&dx>0);
 console.log(msg,' -> ',id,n,bound.toFixed(2),(lum/n/5).toFixed(2))
}

const page=fs.readFileSync('index.html','utf8');
for(const match of page.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(match[1]);
assert(!page.includes('@@'));
assert.strictEqual(samples.length,12);
for(const asset of ['film.mp4','poster.jpg','captions.vtt']) assert(fs.statSync('assets/'+asset).size>0);
console.log('12 scenes / 24 presets, custom prompts, animation bounds and playback assets OK');
