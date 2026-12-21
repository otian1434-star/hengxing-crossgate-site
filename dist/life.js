(() => {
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
    label.textContent = '圖 ' + plate.dataset.num + ' / 07';
    note.textContent = (index >= 3 && index <= 5)
      ? '材料存入角色銀行須先開通隨身銀行'
      : document.querySelectorAll('.life-toc a')[index].lastChild.textContent;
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
