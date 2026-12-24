(() => {
  const notice = document.getElementById('seasonal-christmas-2026');
  if (!notice) return;
  const start = Date.parse('2026-12-24T16:00:00Z');
  const end = Date.parse('2026-12-25T16:00:00Z');
  let timer;
  function update() {
    const now = Date.now();
    const active = now >= start && now < end;
    notice.hidden = !active;
    const image = notice.querySelector('img[data-seasonal-src]');
    if (active && image && !image.getAttribute('src')) image.setAttribute('src', image.getAttribute('data-seasonal-src'));
    if (!active && image) image.removeAttribute('src');
    if (timer) window.clearTimeout(timer);
    const remaining = now < start ? start - now : end - now;
    if (remaining > 0) timer = window.setTimeout(update, Math.min(remaining, 2147483647));
  }
  update();
  document.addEventListener('visibilitychange', update);
})();
