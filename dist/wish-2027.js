(() => {
  const copy = {
    gift: document.getElementById('gift-value').textContent,
    location: '法蘭城（236，84）跨年籌備官・星辰',
    link: document.querySelector('link[rel="canonical"]').href
  };
  const confirmation = { gift: '已複製禮包碼', location: '已複製任務座標', link: '已複製活動連結' };
  const feedback = document.getElementById('feedback');
  let timer;
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const key = button.dataset.copy;
      const text = copy[key];
      try {
        await navigator.clipboard.writeText(text);
        feedback.textContent = confirmation[key];
        clearTimeout(timer);
        timer = setTimeout(() => { feedback.textContent = ''; }, 2600);
      } catch {
        window.prompt('請複製下方文字', text);
      }
    });
  }
  const end = Date.parse(document.querySelector('.dates time[datetime*="T"]').dateTime);
  const opens = Date.parse(document.querySelector('#gift-code time').dateTime);
  let statusTimer;
  function updateStatus() {
    clearTimeout(statusTimer);
    const now = Date.now();
    document.querySelector('.voucher-hint').hidden = now >= opens;
    document.querySelector('.ended').hidden = now < end;
    const next = now < opens ? opens : end;
    if (now < next) statusTimer = setTimeout(updateStatus, Math.min(next - now, 86400000));
  }
  document.addEventListener('visibilitychange', updateStatus);
  window.addEventListener('pageshow', updateStatus);
  updateStatus();
})();
