(() => {
  const copy = {
    location: '法蘭城（236，84）跨年籌備官・星辰',
    link: document.querySelector('link[rel="canonical"]').href
  };
  const feedback = document.getElementById('feedback');
  let timer;
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const key = button.dataset.copy;
      const text = copy[key];
      try {
        await navigator.clipboard.writeText(text);
        feedback.textContent = key === 'location' ? '已複製任務座標' : '已複製活動連結';
        clearTimeout(timer);
        timer = setTimeout(() => { feedback.textContent = ''; }, 2600);
      } catch {
        window.prompt('請複製下方文字', text);
      }
    });
  }
  const end = Date.parse(document.querySelector('.dates time[datetime*="T"]').dateTime);
  function updateStatus() {
    const remaining = end - Date.now();
    if (remaining <= 0) document.querySelector('.ended').hidden = false;
    else setTimeout(updateStatus, Math.min(remaining, 86400000));
  }
  updateStatus();
})();
