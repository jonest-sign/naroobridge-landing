(()=>{
 const root=document.querySelector('[data-ns-showcase]');if(!root)return;
 const tabs=[...root.querySelectorAll('[data-ns-tab]')];
 const panels=[...root.querySelectorAll('.ns-panel')];
 function stop(panel){panel.querySelectorAll('iframe').forEach(f=>f.remove());panel.querySelector('[data-ns-media]').classList.remove('is-playing');panel.querySelector('[data-ns-stop]').hidden=true;}
 function select(key,updateHash=false){
  const target=tabs.find(t=>t.dataset.nsTab===key);if(!target)return;
  panels.forEach(p=>{stop(p);p.hidden=p.id!=='ns-panel-'+key});
  tabs.forEach(t=>{const chosen=t===target;t.setAttribute('aria-selected',String(chosen));t.tabIndex=chosen?0:-1});
  if(updateHash)history.replaceState(null,'','#showcase-'+key);
 }
 function play(panel,video,start){
  stop(panel);
  const frame=document.createElement('iframe');
  const params=new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',cc_load_policy:'1',cc_lang_pref:'ko',start:String(start)});
  if(location.protocol==='https:'||location.protocol==='http:')params.set('origin',location.origin);
  frame.src='https://www.youtube-nocookie.com/embed/'+video+'?'+params;
  frame.title=panel.querySelector('h3').textContent+' — 제작자 공개 YouTube 영상';
  frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
  const media=panel.querySelector('[data-ns-media]');media.appendChild(frame);media.classList.add('is-playing');
  panel.querySelector('[data-ns-stop]').hidden=false;
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>select(tab.dataset.nsTab,true));
  tab.addEventListener('keydown',event=>{
   let next;if(event.key==='ArrowRight')next=(i+1)%tabs.length;if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;
   if(next!==undefined){event.preventDefault();select(tabs[next].dataset.nsTab,true);tabs[next].focus();}
  });
 });
 root.querySelectorAll('[data-ns-play]').forEach(link=>link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();play(link.closest('.ns-panel'),link.dataset.video,Number(link.dataset.start));}));
 root.querySelectorAll('[data-ns-chapter]').forEach(button=>button.addEventListener('click',()=>play(button.closest('.ns-panel'),button.dataset.nsVideo,Number(button.dataset.nsChapter))));
 root.querySelectorAll('[data-ns-stop]').forEach(button=>button.addEventListener('click',()=>{const panel=button.closest('.ns-panel');stop(panel);panel.querySelector('[data-ns-play]').focus();}));
 function fromHash(){const key=location.hash.replace('#showcase-','');if(tabs.some(t=>t.dataset.nsTab===key)){select(key);requestAnimationFrame(()=>root.scrollIntoView({block:'start',behavior:'instant'}));}}
 window.addEventListener('hashchange',fromHash);fromHash();
 root.querySelectorAll('.ns-cover img').forEach(img=>img.addEventListener('error',()=>{if(img.srcset){img.removeAttribute('srcset');}else{img.style.visibility='hidden';}}));
})();
