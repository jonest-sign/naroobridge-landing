(() => {
 const video=document.querySelector('#buyer-case-video'),videoStatus=document.querySelector('#case-video-status');
 const chapters=[...document.querySelectorAll('[data-case-time]')];
 let chapterRequest=0;
 chapters.forEach(button=>button.addEventListener('click',async()=>{
   const request=++chapterRequest;
   chapters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   const go=async()=>{if(request!==chapterRequest)return;video.currentTime=Number(button.dataset.caseTime);try{await video.play();if(request===chapterRequest)videoStatus.textContent='';}catch(error){if(request===chapterRequest&&error.name!=='AbortError'&&video.paused)videoStatus.textContent='선택한 장면으로 이동했습니다. 영상의 재생 버튼을 눌러 주세요.'}};
   if(video.readyState>=1)await go();else{video.addEventListener('loadedmetadata',go,{once:true});video.load();}
 }));
 video.addEventListener('error',()=>{videoStatus.textContent='영상을 불러오지 못했습니다. 옆의 실제 결과 파일을 확인해 주세요.'});
 const form=document.querySelector('#case-time-form'),result=document.querySelector('#case-time-result');
 const before=document.querySelector('#case-time-before'),after=document.querySelector('#case-time-after'),volume=document.querySelector('#case-time-volume');
 const initial=()=>{result.removeAttribute('data-state');result.replaceChildren();const title=document.createElement('span');title.textContent='비교할 작업시간을 입력해 주세요.';const note=document.createElement('p');note.textContent='샘플 절감 수치가 미리 채워져 있지 않습니다.';result.append(title,note);};
 const error=text=>{result.dataset.state='error';result.replaceChildren();const s=document.createElement('span');s.textContent=text;result.append(s);};
 const fmt=n=>new Intl.NumberFormat('ko-KR',{maximumFractionDigits:1}).format(n);
 form.addEventListener('submit',event=>{
   event.preventDefault();
   if(!before.value.trim()||!after.value.trim()){error('기존과 AI 도입 후의 직원 직접 작업시간을 모두 입력해 주세요.');return;}
   const b=Number(before.value),a=Number(after.value),hasVolume=volume.value.trim()!=='';const n=hasVolume?Number(volume.value):null;
   if(!Number.isFinite(b)||!Number.isFinite(a)||b<=0||a<0){error('기존 시간은 0보다 크게, 도입 후 시간은 0 이상으로 입력해 주세요.');return;}
   if(hasVolume&&(!Number.isFinite(n)||n<0||!Number.isInteger(n))){error('월 처리량은 0 이상의 정수로 입력해 주세요.');return;}
   const delta=b-a,abs=Math.abs(delta),direction=delta>0?'줄어듦':delta<0?'늘어남':'변화 없음';
   result.dataset.state='calculated';result.replaceChildren();
   const title=document.createElement('span');title.textContent='입력값 기준 계산 · 이번 시연의 실측 성과 아님';
   const grid=document.createElement('div');grid.className='case-time-metrics';
   const metric=(label,value)=>{const block=document.createElement('div'),l=document.createElement('span'),v=document.createElement('strong');l.textContent=label;v.textContent=value;block.append(l,v);return block;};
   grid.append(metric('1건당 직원 직접 작업시간',delta===0?'변화 없음':`${fmt(abs)}분 ${direction}`));
   grid.append(metric('월 직원 작업시간 변화',hasVolume?(delta===0||n===0?'변화 없음':`${fmt(abs*n/60)}시간 ${direction}`):'월 처리량 입력 필요'));
   const note=document.createElement('p');note.textContent=delta<0?'현재 입력에서는 직원 작업시간이 늘어납니다. 검수·수정 부담과 적용 업무를 다시 확인해 주세요.':delta===0?'현재 입력에서는 직원 작업시간의 차이가 없습니다.':'동일한 업무·품질 기준의 실측값으로 확인하세요. 확보된 시간은 감원 인원이나 급여 절감액으로 바로 환산하지 않습니다.';
   result.append(title,grid,note);
 });
 form.addEventListener('reset',initial);form.addEventListener('input',()=>{if(result.dataset.state)initial()});
})();
