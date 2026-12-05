(()=>{
 const video=document.getElementById('ns-home-own-video');
 const button=document.querySelector('[data-ns-home-play]');
 const error=document.querySelector('[data-ns-home-error]');
 if(!video||!button)return;
 button.hidden=false;
 button.addEventListener('click',async()=>{try{await video.play();button.hidden=true;if(error)error.hidden=true;}catch{button.hidden=false;if(error)error.hidden=false;}});
 video.addEventListener('play',()=>{button.hidden=true;if(error)error.hidden=true;});
 video.addEventListener('ended',()=>{button.hidden=false;});
 video.addEventListener('error',()=>{button.hidden=true;if(error)error.hidden=false;});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
 // The representative film contains its own speed edits; keep native playback at 1x.
})();
