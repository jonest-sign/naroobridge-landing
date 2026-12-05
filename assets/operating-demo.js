(()=>{
  const section=document.querySelector('[data-nb-demo]');
  if(section){
    const tabs=[...section.querySelectorAll('[data-nb-film]')];
    const panel=section.querySelector('#nb-demo-panel');
    const video=section.querySelector('video');
    const error=section.querySelector('[data-nb-error]');
    const data={
      buyer:{title:'문의 한 건에서, 견적과 영문 회신까지.',file:'01-buyer-2x.mp4',poster:'buyer-poster.jpg',seconds:'36.5',result:'quote.html',command:'“이 문의에 맞는 견적과 영문 회신을 준비해줘.”',outputs:'견적서 · 영문 회신 · 상담 기록 · 검수 기록 · 대표 보고',tasks:'제품·가격표 확인, 견적 계산, 영문 회신 작성, 상담 기록 정리',review:'할인·재고·출고·도착·결제 등 미확정 조건. 거래조건 확정과 외부 발송은 대표가 결정합니다.',metric:'두 품목의 상품 소계 USD 1,980 · 미발송 초안',resultLabel:'실제 생성된 견적서 열기 ↗'},
      content:{title:'상품표를 읽고, 소개 자료와 홍보문을 만듭니다.',file:'02-content-2x.mp4',poster:'content-poster.jpg',seconds:'33.4',result:'product-sheet.html',command:'“이 두 제품의 소개 자료와 홍보문을 만들어줘.”',outputs:'상품 소개 HTML · 한국어 홍보문 · 영문 소개문 · 검수 기록',tasks:'제품정보 정리, 상품설명 작성, 홍보 문안 작성, 소개 문서 배치',review:'상품 사실과 표현을 확인합니다. 이 영상은 사진 미제공 상태의 문구·레이아웃 제작이며 이미지 생성이나 광고 집행을 한 것은 아닙니다.',metric:'가상 상품 2종 · 문구·레이아웃 제작 · 게시 전 검토용',resultLabel:'실제 생성된 상품 소개서 열기 ↗'},
      report:{title:'판매와 입금을 대조해, 확인할 거래를 찾습니다.',file:'03-report-2x.mp4',poster:'report-poster.jpg',seconds:'31.4',result:'report.html',command:'“판매·입금 자료를 대조하고 확인할 사항을 보고해줘.”',outputs:'판매·입금 대조표 · 중복 후보 · 청구별 잠정잔액 · 대표 보고',tasks:'거래자료 집계, 입금 대조, 중복 후보 확인, 보고서 작성',review:'중복 후보가 실제 중복인지 확인합니다. 원본 전체 집계와 중복을 한 번만 반영한 가정값을 구분하며 회계 결산 결과로 사용하지 않습니다.',metric:'가상 거래 6행 · 중복 후보 1건 · 검토용 잠정 집계',resultLabel:'실제 생성된 판매·입금 보고서 열기 ↗'}
    };
    function select(key){
      const item=data[key];
      if(!item||!video||!panel)return;
      video.pause();
      tabs.forEach(tab=>{const active=tab.dataset.nbFilm===key;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
      panel.setAttribute('aria-labelledby','nb-film-'+key);
      for(const field of ['title','command','outputs','tasks','review','metric'])section.querySelector('[data-nb-'+field+']').textContent=item[field];
      section.querySelector('[data-nb-duration]').textContent=item.seconds+'초 · 2배속 편집';
      const result=section.querySelector('[data-nb-result]');
      result.href='assets/workflow/results/'+item.result;result.textContent=item.resultLabel;
      section.querySelector('[data-nb-download]').href='assets/workflow/'+item.file;
      const fallback=video.querySelector('a');if(fallback)fallback.href='assets/workflow/'+item.file;
      error.hidden=true;
      video.poster='assets/workflow/'+item.poster;
      video.src='assets/workflow/'+item.file;
      video.setAttribute('aria-label',item.title+' 실제 실행 영상, 2배속 편집');
      video.load();
    }
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',()=>select(tab.dataset.nbFilm));
      tab.addEventListener('keydown',event=>{
        let n;
        if(event.key==='ArrowRight'||event.key==='ArrowDown')n=(i+1)%tabs.length;
        if(event.key==='ArrowLeft'||event.key==='ArrowUp')n=(i+tabs.length-1)%tabs.length;
        if(event.key==='Home')n=0;if(event.key==='End')n=tabs.length-1;
        if(n!==undefined){event.preventDefault();select(tabs[n].dataset.nbFilm);tabs[n].focus();}
      });
    });
    video.addEventListener('error',()=>{error.hidden=false;});
    video.addEventListener('loadedmetadata',()=>{if(Number.isFinite(video.duration))section.querySelector('[data-nb-duration]').textContent=video.duration.toFixed(1)+'초 · 2배속 편집';});
    // The MP4 is already encoded at 2×. Keep the browser's default playback speed.
  }
  const diagrams=document.querySelector('[data-nb-diagrams]');
  if(diagrams){
    const buttons=[...diagrams.querySelectorAll('[data-nb-diagram]')];
    const data={
      operations:{file:'operating-model.png',alt:'대표·운영자의 업무 지시를 총괄 AI가 업무별 AI에 배분하고 사람이 검수한 결과를 회사 자료에 저장하는 표준 운영 구성도',description:'대표의 지시부터 업무 배분·검수·저장까지',items:[['대표·운영자','목표와 사용할 자료를 정하고, 결과와 예외를 확인합니다.'],['총괄·업무별 AI','회사 자료를 읽어 일을 배분하고, 회신·견적·콘텐츠·보고를 만듭니다.'],['회사에 남는 기록','결과물과 확인사항, 변경 이력이 다음 업무의 기준이 됩니다.']]},
      environment:{file:'system-environment.png',alt:'대표·운영자 PC의 Claude Code, 회사 공통 작업폴더, Claude 모델 서비스와 선택 연동 업무 도구를 연결한 표준 설치환경 구성도',description:'회사 PC·공유자료·AI·업무 도구의 연결',items:[['회사 PC','대표와 운영자가 Claude Code에서 업무를 요청하고 결과를 확인합니다.'],['회사 공통 자료','상품·가격·거래처·업무 지침을 공통 작업폴더에서 관리합니다.'],['선택하는 업무 도구','메일·자사몰·디자인·회계 연결과 별도 사용료는 회사 환경에 맞춰 정합니다.']]}
    };
    buttons.forEach(button=>button.addEventListener('click',()=>{
      const item=data[button.dataset.nbDiagram];if(!item)return;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      const url='assets/workflow/'+item.file;
      const img=diagrams.querySelector('[data-nb-diagram-img]');img.src=url;img.alt=item.alt;
      diagrams.querySelectorAll('[data-nb-diagram-full]').forEach(a=>a.href=url);
      diagrams.querySelector('[data-nb-diagram-description]').textContent=item.description;
      const cards=diagrams.querySelectorAll('[data-nb-diagram-summary] article');
      cards.forEach((card,i)=>{card.querySelector('h3').textContent=item.items[i][0];card.querySelector('p').textContent=item.items[i][1];});
    }));
  }
})();
