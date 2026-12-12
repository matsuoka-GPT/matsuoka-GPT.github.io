(() => {
  const notice = document.getElementById('gpt-pause-notice');
  let active = null;

  function close() {
    if (!active) return;
    active.removeAttribute('aria-describedby');
    active = null;
    notice.hidden = true;
    notice.textContent = '';
  }

  function position() {
    if (!active) return;
    const anchor = active.getBoundingClientRect();
    if (anchor.bottom <= 0 || anchor.top >= window.innerHeight) {
      close();
      return;
    }
    const { width, height } = notice.getBoundingClientRect();
    const center = anchor.left + anchor.width / 2;
    const left = Math.max(12, Math.min(center - width / 2, document.documentElement.clientWidth - width - 12));
    const below = anchor.top < height + 20;
    notice.style.left = `${left}px`;
    notice.style.top = `${below ? anchor.bottom + 10 : anchor.top - height - 10}px`;
    notice.style.setProperty('--notice-arrow', `${Math.max(10, Math.min(center - left, width - 10))}px`);
    notice.toggleAttribute('data-below', below);
  }

  function show(trigger) {
    close();
    active = trigger;
    notice.hidden = false;
    notice.textContent = notice.dataset.message;
    trigger.setAttribute('aria-describedby', notice.id);
    position();
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-gpt-paused]');
    if (trigger) show(trigger);
    else close();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
    const trigger = event.target.closest('[data-gpt-paused]');
    if (!trigger || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    show(trigger);
  });

  window.addEventListener('scroll', position, { passive: true });
  window.addEventListener('resize', position);
  window.addEventListener('pagehide', close);
})();
