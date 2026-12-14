const gallery=$('gallery'),cinema=$('cinema'),film=$('film'),sharing=$('sharing');
const webRoot='https://austenzcy.github.io/xinghaiqin/';
const fileEdition=location.protocol==='file:'||!!document.querySelector('meta[name=dedication]').content;
const mediaURL=name=>new URL('assets/'+name,fileEdition?webRoot:location.href).href;
function pageLanguage(){
 const tr=(zh,us)=>en?us:zh;
 $('brand').querySelector('span').textContent=tr('星海琴','Star Piano');
 $('filmButton').querySelector('span').textContent=tr('观看短片','Film');
 $('newText').textContent=tr('选择梦境','Explore dreams');
 $('pickHeading').textContent=tr('选择梦境','Choose a dream');
 $('screenTitle').textContent=tr('第 89 键','The 89th Key');
 $('shareHeading').textContent=tr('分享星海琴','Share Star Piano');
 $('returnToPiano').textContent=tr('回到星海琴','Back to the piano');
 $('directMovie').textContent=tr('单独打开视频','Open video');
 label('filmButton',tr('观看短片，1 分 12 秒','Watch the film, 72 seconds'));
 label('share',tr('分享','Share'));
 for(const id of ['dismissShare','dismissGallery','dismissMovie'])label(id,tr('关闭','Close'));
}
function bindDialog(dialog,id){
 $(id).onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const b=dialog.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
 });
}
bindDialog(gallery,'dismissGallery');bindDialog(cinema,'dismissMovie');bindDialog(sharing,'dismissShare');
$('filmButton').onclick=()=>openCinema(true);
function openCinema(autoplay){
 if(cinema.open)return;
 if(playing)resetPlay(position(),false);
 if(audio.ctx)audio.hush();
 if(!film.getAttribute('src')){
   film.poster=mediaURL('poster.jpg');film.src=mediaURL('film.mp4');
   $('directMovie').href=film.src;
   if(location.protocol!=='file:'){
     const track=document.createElement('track');track.kind='captions';track.srclang='zh';track.label='中文 / English';track.src=mediaURL('captions.vtt');film.append(track);
   }
 }
 film.muted=muted;
 cinema.showModal();
 if(film.ended)film.currentTime=0;
 if(autoplay){const promise=film.play();if(promise)promise.catch(()=>{})}
}
film.addEventListener('volumechange',()=>{if(cinema.open&&muted!==film.muted){muted=film.muted;audio.setMuted(muted);syncLang()}});
cinema.addEventListener('close',()=>{
 film.pause();
 if(location.hash==='#film')try{history.replaceState(null,'',location.pathname+location.search)}catch{}
});
$('returnToPiano').onclick=()=>cinema.close();
film.addEventListener('ended',()=>{$('returnToPiano').focus()});
function getLinkText(){
 if(!location.hash.startsWith('#dream='))return '';
 try{return decodeURIComponent(location.hash.slice(7)).trim().slice(0,36)}catch{return ''}
}
function openLink(){
 const receivedText=getLinkText();
 if(location.hash==='#film')openCinema(false);
 else if(receivedText){
  if(view)leave();
  if(cinema.open)cinema.close();
  received=true;dream.value=receivedText;syncLang();previewDream(dream.value);
 }
}
window.addEventListener('hashchange',openLink);
async function copyLink(url){
 try{
  await navigator.clipboard.writeText(url);
  sharing.close();say(en?'Link copied':'链接已复制');
 }catch{
  $('fallback').hidden=false;$('copyValue').value=url;$('copyValue').select();
 }
}
$('share').onclick=()=>{
 const tr=(zh,us)=>en?us:zh;
 const w=view?composition:displayName();
 const home=webRoot+(en?'?lang=en':'');
 const links=[
 [tr('复制首页链接','Copy home link'),tr('星海琴 · 第 89 键','Star Piano · The 89th Key'),home],
 [tr('复制短片链接','Copy film link'),tr('打开即显示影片播放器','Open directly in the film player'),home+'#film'],
 [tr('复制这个梦的链接','Copy the dream link'),tr('含原句 · ','Includes your words · ')+w,home+'#dream='+encodeURIComponent(Array.from(w).map(ch=>ch.length===1&&/[\uD800-\uDFFF]/.test(ch)?'�':ch).join(''))]
 ];
 $('shares').replaceChildren();
 for(const [name,detail,url] of links){
  const b=document.createElement('button'),s=document.createElement('small');
  s.textContent=detail;b.textContent=name;b.appendChild(s);b.onclick=()=>copyLink(url);$('shares').append(b);
 }
 $('fallback').hidden=true;sharing.showModal();
};
