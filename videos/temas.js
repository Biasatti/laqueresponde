const player = document.querySelector('#player');
const embed = new URL(player.src);

for (const chapter of document.querySelectorAll('[data-start]')) {
  chapter.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    embed.searchParams.set('start', chapter.dataset.start);
    embed.searchParams.set('autoplay', '1');
    player.src = embed.href;
    player.focus({ preventScroll: true });
    player.scrollIntoView({ block: 'start' });
  });
}
