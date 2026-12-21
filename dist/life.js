(() => {
  const input = document.getElementById('fame-value');
  const result = document.getElementById('fame-result');
  const tiers = [...document.querySelectorAll('.fame-table tbody tr')].map(row => ({
    cap: parseInt(row.cells[0].textContent, 10),
    thresholds: [1, 2].map(col => Number(row.cells[col].textContent.replaceAll(',', '')) || 0)
  }));
  function updateCaps() {
    const value = input.value.normalize('NFKC').trim();
    const fame = Number(value.replaceAll(',', ''));
    if (!/^-?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(value) || !Number.isSafeInteger(fame)) {
      result.value = '請輸入整數聲望，例如 12,000。';
      return;
    }
    const caps = [0, 1].map(col => tiers.reduce((cap, tier) =>
      fame >= tier.thresholds[col] ? tier.cap : cap, tiers[0].cap));
    result.value = '採集上限 ' + caps[0] + ' 級　製作上限 ' + caps[1] + ' 級';
  }
  input.addEventListener('input', updateCaps);
  input.closest('.fame-check').hidden = false;
  updateCaps();

  const plates = [...document.querySelectorAll('.plate')];
  const viewer = document.getElementById('viewer');
  if (typeof viewer.showModal !== 'function') return;
  const frame = viewer.querySelector('.frame');
  const image = frame.querySelector('img');
  const label = viewer.querySelector('#picture-label');
  const note = viewer.querySelector('#picture-note');
  const zoom = viewer.querySelector('#zoom');
  const prev = viewer.querySelector('#prev');
  const next = viewer.querySelector('#next');
  const close = viewer.querySelector('#close-view');
  let current = 0;

  function scale(large) {
    frame.classList.toggle('actual', large);
    zoom.textContent = large ? '適合畫面' : '原尺寸';
    zoom.setAttribute('aria-pressed', String(large));
    frame.scrollTo(0, 0);
  }
  function show(index) {
    if (!plates[index]) return;
    current = index;
    const plate = plates[index];
    image.src = plate.href;
    image.alt = plate.querySelector('img').alt;
    label.textContent = '圖 ' + plate.dataset.num + ' / ' + String(plates.length).padStart(2, '0');
    note.textContent = plate.dataset.note;
    prev.disabled = index === 0;
    next.disabled = index === plates.length - 1;
    scale(false);
  }

  plates.forEach((a, index) => a.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
    close.focus({preventScroll: true});
  }));
  const toggleZoom = () => scale(!frame.classList.contains('actual'));
  zoom.addEventListener('click', toggleZoom);
  image.addEventListener('click', toggleZoom);
  close.addEventListener('click', () => viewer.close());
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  viewer.addEventListener('keydown', event => {
    if (frame.classList.contains('actual')) return;
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
