(() => {
  const title = '竹庆山域5546峰、5590峰攀登报告';
  const parts = [{"name":"report-01","width":1132,"height":3000},{"name":"report-02","width":1132,"height":3000},{"name":"report-03","width":1132,"height":3000},{"name":"report-04","width":1132,"height":3000},{"name":"report-05","width":1132,"height":3000},{"name":"report-06","width":1132,"height":3000},{"name":"report-07","width":1132,"height":3000},{"name":"report-08","width":1132,"height":3000},{"name":"report-09","width":1132,"height":1550},{"name":"report-10","width":1132,"height":3000},{"name":"report-11","width":1132,"height":3000},{"name":"report-12","width":1132,"height":3000},{"name":"report-13","width":1132,"height":3000},{"name":"report-14","width":1132,"height":2587}];
  document.addEventListener('click', event => {
    const card = event.target.closest('.expedition');
    if (!card || card.querySelector('h3')?.textContent.trim() !== title) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const trigger = card.querySelector('button') || card;
    const overlay = document.createElement('div');
    overlay.className = 'zhuching-report';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', title);
    const close = document.createElement('button');
    close.className = 'zhuching-close';
    close.type = 'button';
    close.textContent = '关闭';
    const article = document.createElement('article');
    article.className = 'zhuching-article';
    const heading = document.createElement('h1');
    heading.textContent = title;
    article.append(heading);
    parts.forEach((part, index) => {
      const img = document.createElement('img');
      img.src = '/payphone-expedition/uploads/zhuching-report/' + part.name + '.webp';
      img.alt = title + '，第 ' + (index + 1) + ' 部分';
      img.width = part.width;
      img.height = part.height;
      img.loading = index ? 'lazy' : 'eager';
      img.decoding = 'async';
      article.append(img);
    });
    const credit = document.createElement('p');
    credit.className = 'zhuching-credit';
    credit.textContent = '转载于户外探险outdoor';
    article.append(credit);
    function dismiss() {
      document.removeEventListener('keydown', onKey);
      overlay.remove();
      trigger.focus();
    }
    function onKey(event) { if (event.key === 'Escape') dismiss(); }
    close.addEventListener('click', dismiss);
    overlay.addEventListener('click', event => { if (event.target === overlay) dismiss(); });
    document.addEventListener('keydown', onKey);
    overlay.append(close, article);
    document.body.append(overlay);
    close.focus();
  }, true);
})();