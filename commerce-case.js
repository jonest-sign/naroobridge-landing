(()=>{
 const scenes={home:{file:'store-home.png',alt:'AI가 만든 가상 브랜드 자사몰의 첫 화면',description:'상품 사진과 소개 문구를 배치한 자사몰 첫 화면입니다.'},buy:{file:'store-buy.png',alt:'AI가 만든 상품 선택 화면: 기본 가격 39,000원, 선물포장 옵션, 수량 선택',description:'제공한 가격·포장 옵션·배송 기준을 실제 선택 화면에 반영했습니다.'},cart:{file:'store-cart.png',alt:'선물포장 1개를 담은 실제 장바구니 시연 화면. 상품 42,000원과 배송비 3,000원, 합계 45,000원',description:'선물포장 1개: 상품 42,000원 + 배송 3,000원 = 45,000원. 가상상품 기능 시연입니다.'}};
 const image=document.querySelector('#commerce-store-image'),caption=document.querySelector('#commerce-scene-description');
 document.querySelectorAll('[data-commerce-scene]').forEach(button=>button.addEventListener('click',()=>{const scene=scenes[button.dataset.commerceScene];image.src='commerce-assets/'+scene.file;image.alt=scene.alt;caption.textContent=scene.description;document.querySelectorAll('[data-commerce-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))}));
 const detail=document.querySelector('#commerce-detail-scroll'),jump=document.querySelector('#commerce-detail-jump');
 const detailImage=detail.querySelector('img');
 detailImage.decode().then(()=>{detail.scrollTop=1132*detailImage.getBoundingClientRect().width/1080}).catch(()=>{});
 jump.addEventListener('click',()=>{const bottom=detail.scrollTop>detail.clientHeight;detail.scrollTo({top:bottom?0:detail.scrollHeight-detail.clientHeight,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
 detail.addEventListener('scroll',()=>{jump.textContent=detail.scrollTop>detail.clientHeight?'첫 화면으로 ↑':'소재·크기 보기 ↓'},{passive:true});
 const film=document.querySelector('#commerce-film'),video=document.querySelector('#commerce-case-video');
 film.addEventListener('toggle',()=>{if(film.open&&video.preload==='none'){video.preload='metadata';video.load()}if(!film.open)video.pause()});
})();
