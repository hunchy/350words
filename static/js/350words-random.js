(() => {
  const link = document.querySelector('[data-random-index]');
  if (!link || !window.fetch) return;
  link.hidden = false;
  let loading = false;
  link.addEventListener('click', async (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (loading) return;
    loading = true;
    try {
      const response = await fetch(link.dataset.randomIndex, { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Index unavailable');
      const paths = await response.json();
      const choices = paths.filter(path => path !== link.dataset.currentPost);
      if (!choices.length) throw new Error('No other article');
      const destination = new URL(choices[Math.floor(Math.random() * choices.length)], location.origin);
      if (destination.origin !== location.origin) throw new Error('Invalid article URL');
      location.assign(destination.href);
    } catch {
      location.assign(link.href);
    } finally {
      loading = false;
    }
  });
})();
