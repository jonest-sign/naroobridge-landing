(()=>{
 const root=document.querySelector('[data-ns-showcase]');if(!root)return;
 const tabs=[...root.querySelectorAll('[data-ns-tab]')];
 const panels=[...root.querySelectorAll('.ns-panel')];
 const videos=[...root.querySelectorAll('[data-ns-own-video]')];
 function select(key,updateHash=false){
  const target=tabs.find(t=>t.dataset.nsTab===key);if(!target)return;
  panels.forEach(panel=>{const active=panel.id==='ns-panel-'+key;if(!active)panel.querySelector('video')?.pause();panel.hidden=!active;});
  tabs.forEach(tab=>{const active=tab===target;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
  if(updateHash)history.replaceState(null,'','#showcase-'+key);
 }
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>select(tab.dataset.nsTab,true));
  tab.addEventListener('keydown',event=>{
   let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;
   if(next!==undefined){event.preventDefault();select(tabs[next].dataset.nsTab,true);tabs[next].focus();}
  });
 });
 panels.forEach(panel=>{
  const video=panel.querySelector('video');const button=panel.querySelector('[data-ns-play]');const error=panel.querySelector('[data-ns-error]');const duration=panel.querySelector('[data-ns-duration]');
  if(!video||!button)return;
  button.hidden=false;
  button.addEventListener('click',async()=>{try{await video.play();button.hidden=true;error.hidden=true;}catch{error.hidden=false;button.hidden=false;}});
  video.addEventListener('play',()=>{button.hidden=true;error.hidden=true;document.querySelectorAll('video').forEach(other=>{if(other!==video&&!other.autoplay)other.pause();});});
  video.addEventListener('ended',()=>{button.hidden=false;});
  video.addEventListener('error',()=>{button.hidden=true;error.hidden=false;});
  video.addEventListener('loadedmetadata',()=>{if(Number.isFinite(video.duration))duration.textContent=Math.ceil(video.duration)+'초 · 실제 화면 발췌';error.hidden=true;});
  // The local MP4 is already edited at the stated speed; do not double the player rate.
 });
 function fromHash(){const key=location.hash.replace('#showcase-','');if(tabs.some(tab=>tab.dataset.nsTab===key)){select(key);requestAnimationFrame(()=>root.scrollIntoView({block:'start',behavior:'instant'}));}}
 window.addEventListener('hashchange',fromHash);fromHash();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)videos.forEach(video=>video.pause());});
})();
