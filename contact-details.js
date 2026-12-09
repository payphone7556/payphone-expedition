(() => {
  function addContact() {
    const links = document.querySelector('footer#contact .contact-links');
    if (!links || links.querySelector('[data-owner-contact]')) return;
    const email = document.createElement('a');
    email.href = 'mailto:18782960698@163.com';
    email.dataset.ownerContact = 'email';
    email.textContent = '18782960698@163.com';
    const arrow = document.createElement('span');
    arrow.textContent = ' ↗';
    email.append(arrow);
    const wechat = document.createElement('span');
    wechat.dataset.ownerContact = 'wechat';
    wechat.className = 'contact-wechat';
    wechat.textContent = '微信  /  payphone7556';
    links.append(email, wechat);
  }
  new MutationObserver(addContact).observe(document.body, {childList:true, subtree:true});
  addContact();
})();
