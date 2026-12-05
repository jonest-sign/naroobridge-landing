(()=>{
 const video=document.getElementById('nb-home-video');
 const button=document.getElementById('nb-home-play');
 const fallback=document.getElementById('nb-home-fallback');
 if(!video||!button)return;
 button.hidden=false;
 button.addEventListener('click',async()=>{
  try{await video.play();button.hidden=true;}catch{button.hidden=false;}
 });
 video.addEventListener('play',()=>{button.hidden=true;});
 video.addEventListener('ended',()=>{button.hidden=false;});
 video.addEventListener('error',()=>{button.hidden=true;if(fallback)fallback.hidden=false;});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
})();
