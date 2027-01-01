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
const links = new Map([...document.querySelectorAll('nav li a')].map((a) => [a.hash.slice(1), a]));
const nowViewing = document.querySelector('.now-viewing');
const sections = [...document.querySelectorAll('main section')];
function highlight() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const line = innerHeight * 0.35;
  const current = atEnd ? sections.at(-1)
    : sections.findLast((s) => s.getBoundingClientRect().top <= line) ?? sections[0];
  for (const [id, link] of links) {
    if (id === current.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  nowViewing.textContent = links.get(current.id).textContent;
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
