(() => {
  if (!('ResizeObserver' in window)) return;
  let grid = null, children = [], frame = 0;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(layout);
  };
  function layout() {
    frame = 0;
    if (!grid || !grid.isConnected) return;
    if (grid.classList.contains('featured-preview')) {
      grid.classList.remove('gallery-packed');
      children.forEach(card => { if (card.style.gridRowEnd) card.style.gridRowEnd = ''; });
      return;
    }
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
