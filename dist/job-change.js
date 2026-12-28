(() => {
  const byId = id => document.getElementById(id);
  const input = byId('initial');
  const buttons = [...document.querySelectorAll('.presets button')];
  const format = n => n.toLocaleString('zh-TW');
  const targets = [['bow', 33000], ['wood', 8000]];

  function calculate() {
    const text = input.value.normalize('NFKC').trim();
    const fame = Number(text.replaceAll(',', ''));
    const valid = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text) && Number.isSafeInteger(fame);
    const half = Math.floor(fame / 2);
    input.setAttribute('aria-invalid', String(!!text && !valid));
    byId('step').textContent = valid ? '減半後為 ' + format(half) + '，再依職業上限計算。'
      : text ? '請輸入 0 以上的整數。' : '請輸入轉職前的名聲。';
    for (const [id, cap] of targets) {
      byId(id).value = valid ? format(Math.min(half, cap)) : '—';
    }
    for (const btn of buttons) {
      btn.setAttribute('aria-pressed', String(valid && format(fame) === btn.textContent));
    }
  }

  input.addEventListener('input', calculate);
  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      input.value = btn.textContent;
      calculate();
    });
  }
  calculate();
  document.querySelector('.calc').hidden = false;

  const share = byId('share');
  const url = document.querySelector('link[rel=canonical]').href;
  let reset;
  share.hidden = false;
  share.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      const label = share.querySelector('span');
      label.textContent = '已複製連結';
      clearTimeout(reset);
      reset = setTimeout(() => { label.textContent = '複製連結'; }, 2500);
    } catch {
      window.prompt('請複製攻略連結', url);
    }
  });
})();
