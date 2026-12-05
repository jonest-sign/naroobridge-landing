(()=>{
  function openLinkedDetails(){
    const id=location.hash.slice(1);if(!id)return;
    let target;try{target=document.getElementById(decodeURIComponent(id));}catch{return;}
    if(!target)return;
    let parent=target.parentElement,opened=false;
    while(parent){if(parent.matches('details.ne-more')&&!parent.open){parent.open=true;opened=true;}parent=parent.parentElement;}
    if(opened)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
  }
  openLinkedDetails();window.addEventListener('hashchange',openLinkedDetails);
  document.querySelectorAll('details.ne-more').forEach(detail=>detail.addEventListener('toggle',()=>{
    if(!detail.open)detail.querySelectorAll('video').forEach(video=>video.pause());
  }));
})();
