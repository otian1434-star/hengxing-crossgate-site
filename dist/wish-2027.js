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
  // 僅在瀏覽器試算名額，不送出金額或建立訂單。
  const amount = document.getElementById('amount');
  const slots = document.getElementById('slots');
  const defaultText = slots.textContent;
  function estimate() {
    const raw = amount.value.normalize('NFKC').trim();
    const value = Number(raw.replaceAll(',', ''));
    const valid = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw) && Number.isSafeInteger(value);
    amount.setAttribute('aria-invalid', String(!!raw && !valid));
    if (!raw) slots.textContent = defaultText;
    else if (!valid) slots.textContent = '請輸入整數金額';
    else if (value < 299) slots.textContent = '單筆未滿 299 元，尚無名額';
    else slots.textContent = '可指定 ' + Math.floor(value / 299).toLocaleString('zh-TW') + ' 隻角色，各領 1 份';
  }
  amount.addEventListener('input', estimate);
  estimate();
  document.querySelector('.estimate').hidden = false;
  const links = window.HENGXING_LINKS || {};
  for (const a of document.querySelectorAll('[data-support]')) {
    const key = a.dataset.support;
    const host = key === 'sponsor' ? 'https://web-hosts.net' : 'https://lin.ee';
    try {
      const url = new URL(links[key]);
      if (url.origin !== host || url.username || url.password) continue;
      a.href = url.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    } catch { /* 缺少設定時，保留官網的贊助及客服入口。 */ }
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
