(()=>{
 const link=document.querySelector('[data-ns-home-play]');if(!link)return;
 const wrap=document.createElement('div');wrap.className='ns-home-player';link.before(wrap);wrap.appendChild(link);
 const close=document.createElement('button');close.type='button';close.className='ns-home-close';close.textContent='영상 닫기 ×';close.hidden=true;wrap.after(close);
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();if(wrap.querySelector('iframe'))return;
  const frame=document.createElement('iframe');const params=new URLSearchParams({start:'2670',autoplay:'1',playsinline:'1',cc_load_policy:'1',cc_lang_pref:'ko',rel:'0'});
  if(/^https?:$/.test(location.protocol))params.set('origin',location.origin);
  frame.src='https://www.youtube-nocookie.com/embed/HsMGvW2TE64?'+params;
  frame.title='Metics Media 공개 시연 — Claude Code와 Shopify 상품 화면';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
  wrap.appendChild(frame);wrap.classList.add('is-playing');close.hidden=false;
 });
 close.addEventListener('click',()=>{wrap.querySelector('iframe')?.remove();wrap.classList.remove('is-playing');close.hidden=true;link.focus();});
})();
