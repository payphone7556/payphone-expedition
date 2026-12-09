(() => {
  const reportTitle = '九海子卫峰攀登报告';
  function openReport(trigger) {
    const overlay = document.createElement('div');
    overlay.className = 'original-report';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', reportTitle);
    const close = document.createElement('button');
    close.className = 'original-report-close';
    close.type = 'button';
    close.textContent = '关闭';
    const article = document.createElement('article');
    article.className = 'original-report-content';
    for (const [name, alt] of [
      ['jiuhaizi-report-start.jpg', '九海子卫峰攀登报告与路线信息'],
      ['jiuhaizi-report-body.jpg', '九海子卫峰攀登过程和照片']
    ]) {
      const image = document.createElement('img');
      image.src = '/payphone-expedition/payphone/' + name;
      image.alt = alt;
      image.decoding = 'async';
      article.append(image);
    }
    const credit = document.createElement('p');
    credit.className = 'original-report-credit';
    credit.textContent = '转载于“珠穆朗玛”公众号';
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
  }
  document.addEventListener('click', event => {
    const card = event.target.closest('.expedition');
    if (!card || card.querySelector('h3')?.textContent.trim() !== reportTitle) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openReport(card.querySelector('button') || card);
  }, true);
})();
