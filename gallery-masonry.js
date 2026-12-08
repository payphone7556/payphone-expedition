(() => {
  if (!('ResizeObserver' in window)) return;
  let grid = null, children = [], frame = 0;
  const ranks = new Map();
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(layout);
  };
  function layout() {
    frame = 0;
    if (!grid || !grid.isConnected) return;
    const filter = document.querySelector('.filter-row .active');
    const toggle = document.querySelector('.top-control .collection-toggle');
    const preview = filter?.textContent.trim() === '全部' && toggle?.getAttribute('aria-expanded') === 'false';
    if (grid.classList.contains('featured-preview') !== preview) grid.classList.toggle('featured-preview', preview);
    if (preview) {
      grid.classList.remove('gallery-packed');
      const ordered = children.map(card => {
        const src = card.querySelector('img')?.getAttribute('src') || '';
        if (!ranks.has(src)) ranks.set(src, Math.random());
        return {card, rank:ranks.get(src)};
      }).sort((a,b) => a.rank-b.rank);
      ordered.forEach(({card}, i) => {
        card.style.gridRowEnd = '';
        card.style.display = i < 3 ? '' : 'none';
        card.style.order = i;
        card.classList.toggle('featured-lead', i === 0);
      });
      return;
    }
    children.forEach(card => { card.style.display = ''; card.style.order = ''; card.classList.remove('featured-lead'); });
    if (!grid.classList.contains('gallery-packed')) grid.classList.add('gallery-packed');
    const style = getComputedStyle(grid);
    const row = parseFloat(style.gridAutoRows), gap = parseFloat(style.rowGap);
    if (!row || !Number.isFinite(gap)) return;
    const spans = children.map(card => {
      const height = card.getBoundingClientRect().height;
      return height ? `span ${Math.ceil((height + gap) / (row + gap))}` : '';
    });
    children.forEach((card, i) => {
      if (spans[i] && card.style.gridRowEnd !== spans[i]) card.style.gridRowEnd = spans[i];
    });
  }
  const sizeObserver = new ResizeObserver(schedule);
  const gridObserver = new MutationObserver(() => { syncChildren(); schedule(); });
  function syncChildren() {
    if (!grid) return;
    const next = [...grid.children].filter(el => el.classList.contains('work-card'));
    if (next.length === children.length && next.every((el, i) => el === children[i])) return;
    sizeObserver.disconnect();
    children = next;
    children.forEach(el => sizeObserver.observe(el));
    schedule();
  }
  function syncGrid() {
    if (grid && grid.isConnected) return;
    gridObserver.disconnect();
    sizeObserver.disconnect();
    children = [];
    grid = document.querySelector('.work-grid');
    if (grid) {
      gridObserver.observe(grid, {childList: true, attributes: true, attributeFilter: ['class']});
      syncChildren();
    }
  }
  new MutationObserver(syncGrid).observe(document.body, {childList: true, subtree: true});
  window.addEventListener('resize', schedule, {passive: true});
  syncGrid();
})();
