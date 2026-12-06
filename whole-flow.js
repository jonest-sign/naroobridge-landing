(() => {
  const library = document.querySelector('#work-cases');
  const tabs = [...library.querySelectorAll('[data-work-case]')];
  const panels = [...library.querySelectorAll('.work-case-panel')];
  let active;
  let commerceInitialized = false;
  const reveal = (tab, {focus = false, updateHistory = false} = {}) => {
    if (!tab) return;
    active = tab.dataset.workCase;
    tabs.forEach(t => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => {
      panel.hidden = panel.id !== tab.getAttribute('aria-controls');
      if (panel.hidden) panel.querySelectorAll('video').forEach(video => video.pause());
    });
    if (active === 'commerce-case' && !commerceInitialized) {
      const detail = document.querySelector('#commerce-detail-scroll');
      const image = detail.querySelector('img');
      image.decode().then(() => {
        if (active !== 'commerce-case' || commerceInitialized) return;
        detail.scrollTop = 1132 * image.getBoundingClientRect().width / 1080;
        commerceInitialized = true;
      }).catch(() => {});
    }
    if (updateHistory && location.hash !== '#' + active) history.pushState(null, '', '#' + active);
    if (focus) tab.focus({preventScroll:true});
  };
  const hashTarget = () => {
    try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch { return null; }
  };
  const revealTarget = (target, scroll = false) => {
    const panel = target?.closest('.work-case-panel');
    if (!panel) return false;
    reveal(tabs.find(t => t.getAttribute('aria-controls') === panel.id));
    if (scroll) requestAnimationFrame(() => target.scrollIntoView({block:'start',behavior:'instant'}));
    return true;
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => reveal(tab, {updateHistory:true}));
    tab.addEventListener('keydown', e => {
      let n;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i+1)%tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i-1+tabs.length)%tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length-1;
      else return;
      e.preventDefault();
      reveal(tabs[n], {focus:true, updateHistory:true});
    });
  });
  // A pending chapter request must not restart a video inside a hidden case.
  library.addEventListener('play', e => {
    if (e.target instanceof HTMLVideoElement && e.target.closest('.work-case-panel')?.hidden) e.target.pause();
  }, true);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    let target;
    try { target = document.getElementById(decodeURIComponent(link.hash.slice(1))); } catch { return; }
    if (revealTarget(target)) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  });
  window.addEventListener('hashchange', () => revealTarget(hashTarget(), true));
  window.addEventListener('popstate', () => {
    if (!revealTarget(hashTarget(), true)) reveal(tabs[0]);
  });
  if (!revealTarget(hashTarget(), true)) reveal(tabs[0]);
})();
