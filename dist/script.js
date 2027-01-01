// Preserve the source records and skill ranks such as R3 in player-facing text.
function playerReferenceText(value) {
  return String(value).replace(/本服 r[0-9]+\b ?/g, '本服')
    .replace(/須將版本更新至Ver[0-9]+\.[0-9]+才能進入/g, '須更新遊戲後才能進入');
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '開啟選單');
}));
const slides = [...document.querySelectorAll('.hero-art')];
const dots = [...document.querySelectorAll('.slide-dot')];
let current = 0;
let timer;
function showSlide(index) {
  current = index;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
    if (i === index) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}
function startSlides() {
  if (!slides.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(() => showSlide((current + 1) % slides.length), 6500);
}
dots.forEach((dot, i) => dot.addEventListener('click', () => { clearInterval(timer); showSlide(i); startSlides(); }));
startSlides();
const socialLinks = window.HENGXING_LINKS || {};
function setSocialLink(link, url) {
  if (!url) return;
  try {
    const parsed = new URL(url);
    if (!['https:', 'http:'].includes(parsed.protocol)) return;
    if (link.dataset.social === 'sponsor' && parsed.origin !== 'https://web-hosts.net') return;
    link.href = parsed.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
    const status = link.querySelector('.social-state');
    if (status) status.textContent = link.dataset.social === 'lineOfficial' ? '加入官方好友' : link.dataset.social === 'lineCommunity' ? '加入玩家社群' : '前往社群';
  } catch { /* An incomplete URL stays unavailable. */ }
}

document.querySelectorAll('[data-social]').forEach(link => {
  setSocialLink(link, socialLinks[link.dataset.social]);
});

// 首頁與特色頁共用邀請。跨過有效期的分頁或從瀏覽器快取返回時也要更新。
const discordLinks = document.querySelectorAll('[data-social="discord"]');
const inviteEnd = Date.parse(socialLinks.discordExpiresAt);
if (discordLinks.length && Number.isFinite(inviteEnd) && socialLinks.discordFallback) {
  let expiryTimer;
  function syncInvite() {
    clearTimeout(expiryTimer);
    const remaining = inviteEnd - Date.now();
    const href = remaining > 0 ? socialLinks.discord : socialLinks.discordFallback;
    discordLinks.forEach(a => setSocialLink(a, href));
    if (remaining > 0) expiryTimer = setTimeout(syncInvite, Math.min(remaining, 86400000));
  }
  syncInvite();
  window.addEventListener('pageshow', syncInvite);
  document.addEventListener('visibilitychange', syncInvite);
}
if (window.HENGXING_VERSION) {
  document.querySelectorAll('[data-game-version]').forEach(el => {
    el.textContent = window.HENGXING_VERSION;
  });
}
const downloadLinks = window.HENGXING_DOWNLOADS || {};
document.querySelectorAll('[data-download]').forEach(link => {
  const url = downloadLinks[link.dataset.download];
  if (!url) return;
  try {
    const parsed = new URL(url, window.location.href);
    if (!['https:', 'http:', 'file:'].includes(parsed.protocol)) return;
    link.href = parsed.href;
    if (!link.hasAttribute('download') && ['https:', 'http:'].includes(parsed.protocol)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.removeAttribute('aria-disabled');
    link.querySelector('.download-status').textContent = link.dataset.action || '點我下載';
  } catch { /* An incomplete download address stays unavailable. */ }
});
// Open the matching platform instructions, including repeat clicks on the same hash.
function openInstallGuide(hash) {
  if (!hash) return;
  const guide = document.getElementById(hash.slice(1));
  if (guide?.matches('.install details')) guide.open = true;
}
openInstallGuide(location.hash);
window.addEventListener('hashchange', () => openInstallGuide(location.hash));
document.querySelectorAll('.download a[href^="#"]').forEach(link =>
  link.addEventListener('click', () => openInstallGuide(link.hash)));
document.getElementById('year').textContent = new Date().getFullYear();

// Both directories use the same server evidence and profession names.
function serverQuestStatus(entry) {
  if (entry.serverStatus) return entry.serverStatus;
  const evidence = entry.serverEvidence || '';
  if (evidence.includes('已核對部分互動')) return '本服有互動點';
  if (evidence.includes('結案人')) return '本服有結案紀錄';
  if (evidence.includes('已對到')) return '本服有任務追蹤';
  return '';
}
function jobGuideURL(title) {
  const job = title.replace(/就職$/, '');
  if (['武器製造工','防具製造工'].includes(job)) return './jobs.html#group-craft';
  const names = { 格鬥士:'格鬥家', 訓獸師:'馴獸師', 武器修理工:'武器修理師', 防具修理工:'防具修理師' };
  return './jobs.html#job-' + encodeURIComponent(names[job] || job);
}

function matchesTrainingLevel(query, range) {
  const level = query.match(/^(?:lv\.?\s*)?(\d{1,3})\s*級?$/i);
  if (!level) return null;
  const [low,high] = range.match(/\d+/g).map(Number);
  return low <= Number(level[1]) && Number(level[1]) <= high;
}
