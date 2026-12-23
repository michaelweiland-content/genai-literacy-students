document.querySelectorAll('.video').forEach(figure=>{
 const video=figure.querySelector('video'), play=figure.querySelector('.play'), track=video.querySelector('track');
 const blob=(text,type)=>URL.createObjectURL(new Blob([text],{type}));
 const file=location.protocol==='file:';
 track.src=file?blob(JSON.parse(figure.querySelector('.cues').textContent),'text/vtt'):track.dataset.src;
 if(file)for(const link of figure.querySelectorAll('a[download]')){
   const name=link.pathname.split('/').pop();
   link.download=name;
   if(name.endsWith('.vtt'))link.href=track.src;
   if(name.endsWith('.txt'))link.href=blob(JSON.parse(figure.querySelector('.words').textContent),'text/plain;charset=utf-8');
   if(name.endsWith('.md'))link.href=blob(JSON.parse(figure.querySelector('.outline').textContent),'text/markdown;charset=utf-8');
 }
 play.hidden=false;
 play.addEventListener('click',async()=>{
   try{await video.play();video.focus({preventScroll:true})}catch{play.hidden=true;video.controls=true}
 });
 video.addEventListener('play',()=>{
   document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause()});
   play.hidden=true;
 });
 const panel=figure.querySelector('.reveal');
 if(panel)panel.addEventListener('toggle',()=>{if(!panel.open)video.pause()});
});
document.querySelectorAll('.work').forEach(work=>{
 const fields=[...work.querySelectorAll('textarea')],status=work.querySelector('output');
 const key='student-genai-v1-'+work.dataset.id;
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved)fields.forEach((el,i)=>el.value=saved[i]||'');
 }catch{}
 work.querySelector('.save').onclick=()=>{
  try{localStorage.setItem(key,JSON.stringify(fields.map(el=>el.value)));status.textContent='Saved in this browser.'}
  catch{status.textContent='Browser storage unavailable. Download your notes instead.'}
 };
 fields.forEach(el=>el.oninput=()=>status.textContent='Unsaved changes');
 work.querySelector('.export').onclick=()=>{
  const text=document.title+'\n\n'+fields.map(el=>el.labels[0].textContent+'\n'+el.value).join('\n\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download=work.dataset.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 };
 work.querySelector('.clear').onclick=()=>{
  if(!confirm('Clear these responses and remove the saved copy from this browser?'))return;
  try{localStorage.removeItem(key)}catch{}
  fields.forEach(el=>el.value='');status.textContent='Responses cleared.';
 };
});
