(() => {
  const root = document.documentElement;
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    const favicon = document.getElementById('kiteFavicon');
    if (favicon) favicon.href = `assets/brand/kite-${dark ? 'dark' : 'light'}.webp`;
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = dark ? '#000019' : '#f5f6fa';
  };
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  sync();
})();
