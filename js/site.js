// Swap a video preview for the YouTube player when it is clicked.
document.addEventListener('click', (event) => {
  const button = event.target.closest('.video');
  if (!button) return;
  const [id, query = ''] = button.dataset.youtube.split('?');
  const player = document.createElement('iframe');
  player.className = 'player';
  player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1${query ? '&' + query : ''}`;
  player.title = button.getAttribute('aria-label').replace('Play video: ', '');
  player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  button.replaceWith(player);
  player.focus();
});

// When index.html is opened straight from a folder, point links at the real files.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href$="/"]')) {
    if (link.protocol === 'file:') link.href += 'index.html';
  }
}
