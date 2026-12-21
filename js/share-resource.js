const shareButton = document.querySelector('[data-share-resource]');
if (shareButton && (navigator.share || navigator.clipboard)) {
  shareButton.hidden = false;
  shareButton.addEventListener('click', async () => {
    const message = document.querySelector('[data-share-message]');
    const url = new URL(document.querySelector('link[rel="canonical"]').href);
    const tool = document.querySelector('[data-tool][aria-pressed="true"]')?.dataset.tool;
    if (url.pathname === '/ogren/index.html' && tool && /^[a-z0-9-]+$/i.test(tool)) {
      url.searchParams.set('arac', tool);
    }
    message.textContent = '';
    try {
      if (navigator.share) await navigator.share({title:document.title, url:url.href});
      else {
        await navigator.clipboard.writeText(url.href);
        message.textContent = ' Bağlantı kopyalandı.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') message.textContent = ' ' + url.href;
    }
  });
}
