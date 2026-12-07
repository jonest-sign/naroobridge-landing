(() => {
  const recipient = 'dchseo@naroobridge.com';
  const service = document.querySelector('#consultation-service');
  const labels = {both:'경영컨설팅과 AI 함께 상담', consulting:'경영컨설팅', ai:'AI 기업운영시스템'};
  const subject = () => `나루브릿지 상담 문의 — ${labels[service.value]}`;
  const form = document.querySelector('#consultation-prep');
  const company = document.querySelector('#company-context');
  const concern = document.querySelector('#work-concern');
  const draft = document.querySelector('#consultation-mail-draft');
  const status = document.querySelector('#consultation-status');
  const fallback = document.querySelector('#consultation-copy-fallback');
  const fallbackText = document.querySelector('#consultation-fallback-text');
  const message = () => [
    '안녕하세요. 나루브릿지 상담을 문의합니다.', '',
    '[상담 분야]', labels[service.value], '',
    '[업종과 회사 인원]', company.value.trim() || '상담하며 말씀드리겠습니다.', '',
    '[가장 부담되는 업무]', concern.value.trim() || '현재 업무를 함께 살펴보고 정하고 싶습니다.', '',
    service.value === 'ai' ? 'AI에 맡길 업무, 구축 범위와 예상 운영비를 상담받고 싶습니다.' : service.value === 'consulting' ? '경영 개선 과제와 컨설팅 범위, 진행 비용을 상담받고 싶습니다.' : '경영 개선과 AI 업무 전환에 필요한 범위·비용을 상담받고 싶습니다.'
  ].join('\n');
  const refresh = () => {
    draft.href = `mailto:${recipient}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(message())}`;
    status.textContent = '';
    fallback.hidden = true;
  };
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', refresh);
  service.addEventListener('change', refresh);
  document.querySelectorAll('[data-contact-service]').forEach(link => link.addEventListener('click', () => { service.value = link.dataset.contactService; refresh(); }));
  const copy = async (text, emailOnly=false) => {
    fallback.hidden = true;
    let timer;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Clipboard timed out')), 1800); })
      ]);
      status.textContent = emailOnly ? '이메일 주소를 복사했습니다. 메일 앱의 받는 사람에 붙여넣으세요.' : '상담 내용을 복사했습니다. 이메일에 붙여넣어 보내주세요. 아직 상담이 접수된 것은 아닙니다.';
      if (emailOnly) {
        const button = document.querySelector('#copy-consultation-email');
        button.textContent = '복사 완료';
        setTimeout(() => { button.textContent = '주소 복사'; }, 2500);
      }
    } catch {
      fallbackText.value = text;
      fallback.hidden = false;
      fallbackText.focus();
      fallbackText.select();
      status.textContent = '자동 복사를 사용할 수 없어 복사할 내용을 아래에 표시했습니다.';
    } finally {
      clearTimeout(timer);
    }
  };
  document.querySelector('#copy-consultation-email').addEventListener('click', () => copy(recipient, true));
  document.querySelector('#copy-consultation-summary').addEventListener('click', () => copy(message()));
  draft.addEventListener('click', () => {
    status.textContent = '메일 앱에서 내용을 확인한 뒤 직접 보내주세요. 앱이 열리지 않으면 내용을 복사해 dchseo@naroobridge.com으로 보내면 됩니다.';
  });
  refresh();
})();
