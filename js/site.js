// ---------- Bottom bar on small screens ----------
const sidebar = document.querySelector('.sidebar');
const menuButton = document.querySelector('.menu-button');
function setMenu(open) {
  sidebar.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => setMenu(!sidebar.classList.contains('menu-open')));
sidebar.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.querySelector('.backdrop').addEventListener('click', () => setMenu(false));
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !sidebar.classList.contains('menu-open')) return;
  setMenu(false);
  menuButton.focus();
});

// ---------- Light/dark toggle ----------
const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const otherTheme = () => (root.dataset.theme === 'dark' ? 'light' : 'dark');
function labelToggle() {
  themeToggle.textContent = otherTheme() === 'light' ? 'Light mode' : 'Dark mode';
}
themeToggle.addEventListener('click', () => {
  root.dataset.theme = otherTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  labelToggle();
});
labelToggle();

// ---------- Highlight the project on screen ----------
// A link can cover several sections: list their ids in data-covers.
const links = new Map();
for (const a of document.querySelectorAll('nav li a, nav .nav-project')) {
  for (const id of (a.dataset.covers ?? a.hash.slice(1)).split(' ')) links.set(id, a);
}
const nowViewing = document.querySelector('.now-viewing');
const sections = [...document.querySelectorAll('main section')];

// Show only the current game's projects. The short wait stops lists from
// flickering open while the page scrolls past them.
const folds = [...document.querySelectorAll('.fold')];
let foldFor, foldTimer;
function foldOthers(active) {
  const open = active.closest('.fold');
  if (open === foldFor) return;
  const wait = foldFor === undefined ? 0 : 180;
  foldFor = open;
  clearTimeout(foldTimer);
  foldTimer = setTimeout(() => {
    for (const fold of folds) fold.classList.toggle('closed', fold !== open);
  }, wait);
}

function highlight() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const line = innerHeight * 0.35;
  const current = atEnd ? sections.at(-1)
    : sections.findLast((s) => s.getBoundingClientRect().top <= line) ?? sections[0];
  const active = links.get(current.id);
  for (const link of links.values()) {
    if (link === active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  foldOthers(active);
  nowViewing.textContent = active.textContent;
}
addEventListener('scroll', highlight, { passive: true });
addEventListener('resize', highlight);
highlight();

// ---------- Videos: swap the preview for the YouTube player ----------
document.addEventListener('click', (event) => {
  const button = event.target.closest('.video');
  if (!button) return;
  const [id, query = ''] = button.dataset.youtube.split('?');
  const player = document.createElement('iframe');
  player.className = 'player';
  player.style.cssText = button.style.cssText;
  player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1${query ? '&' + query : ''}`;
  player.title = button.getAttribute('aria-label').replace('Play video: ', '');
  player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  button.replaceWith(player);
  player.focus();
});

// ---------- Locked games ----------
const nda = document.querySelector('.nda');
for (const locked of document.querySelectorAll('.nav-locked')) {
  locked.addEventListener('click', () => {
    const game = locked.dataset.game;
    nda.querySelector('h2').textContent = game;
    nda.querySelector('a').href = `mailto:joshcookfair@gmail.com?subject=${encodeURIComponent(`Access to ${game}`)}`;
    nda.showModal();
  });
}
// Close from the button or by clicking outside the box.
nda.addEventListener('click', (event) => {
  if (event.target === nda) {
    const box = nda.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) nda.close();
  } else if (event.target.closest('button')) nda.close();
});

// ---------- Full-size images ----------
const lightbox = document.querySelector('.lightbox');
const fullImage = lightbox.querySelector('img');
document.addEventListener('click', (event) => {
  const shot = event.target.closest('.shot');
  if (!shot || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  fullImage.src = shot.href;
  fullImage.alt = shot.querySelector('img').alt;
  lightbox.showModal();
  lightbox.scrollTop = 0;
});
lightbox.addEventListener('click', () => lightbox.close());
