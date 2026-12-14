(() => {
 const title='贡嘎西北——隐海子冰川的探索';
 const parts=[{"name":"glacier-01","width":1204,"height":3000},{"name":"glacier-02","width":1204,"height":3000},{"name":"glacier-03","width":1204,"height":3000},{"name":"glacier-04","width":1204,"height":3000},{"name":"glacier-05","width":1204,"height":3000},{"name":"glacier-06","width":1204,"height":3000},{"name":"glacier-07","width":1204,"height":3000},{"name":"glacier-08","width":1204,"height":2010},{"name":"glacier-09","width":1204,"height":3000},{"name":"glacier-10","width":1204,"height":3000},{"name":"glacier-11","width":1204,"height":3000},{"name":"glacier-12","width":1204,"height":3000},{"name":"glacier-13","width":1204,"height":3000},{"name":"glacier-14","width":1204,"height":3000},{"name":"glacier-15","width":1204,"height":3000},{"name":"glacier-16","width":1204,"height":3000},{"name":"glacier-17","width":1204,"height":2140},{"name":"glacier-18","width":1204,"height":3000},{"name":"glacier-19","width":1204,"height":3000},{"name":"glacier-20","width":1204,"height":3000},{"name":"glacier-21","width":1204,"height":3000},{"name":"glacier-22","width":1204,"height":3000},{"name":"glacier-23","width":1204,"height":2214}];
 const hiddenTitles=new Set(['瓦屋山冰瀑布探索','大瓦山溶洞冰瀑布首攀']);
 function refresh() {
  const list=document.querySelector('.expedition-list'); if(!list)return;
  list.querySelectorAll('.expedition').forEach(card=>{if(hiddenTitles.has(card.querySelector('h3')?.textContent.trim())) card.hidden=true;});
  if(Array.from(list.querySelectorAll('h3')).some(h=>h.textContent.trim()===title))return;
  const card=document.createElement('article');card.className='expedition';card.style.backgroundImage='linear-gradient(90deg,rgba(5,7,13,.92),rgba(5,7,13,.2)),url(/payphone-expedition/payphone/glacier.jpeg)';
  card.innerHTML='<div class="wrap expedition-row"><span class="ex-num">03</span><div><p>GLACIER EXPLORATION</p><h3>贡嘎西北——隐海子冰川的探索</h3><small>四川 · 贡嘎山域</small></div><p class="ex-desc">一次关于隐海子冰川、山谷路线与高山环境的探索。</p><time>2023 / 10</time><button aria-label="查看贡嘎西北——隐海子冰川的探索">↗</button></div>';
  list.append(card);
 }
 function open(trigger){
  const overlay=document.createElement('div');overlay.className='yinhaizi-report';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',title);
  const close=document.createElement('button');close.className='yinhaizi-close';close.type='button';close.textContent='关闭';
  const article=document.createElement('article');article.className='yinhaizi-article';const h=document.createElement('h1');h.textContent=title;article.append(h);
  parts.forEach((p,i)=>{const img=document.createElement('img');img.src='/payphone-expedition/uploads/yinhaizi-glacier/'+p.name+'.webp';img.alt=title+'，第 '+(i+1)+' 部分';img.width=p.width;img.height=p.height;img.loading=i?'lazy':'eager';img.decoding='async';article.append(img)});
  function onkey(e){if(e.key==='Escape')dismiss()}function dismiss(){document.removeEventListener('keydown',onkey);overlay.remove();trigger.focus()}
  close.onclick=dismiss;overlay.onclick=e=>{if(e.target===overlay)dismiss()};document.addEventListener('keydown',onkey);overlay.append(close,article);document.body.append(overlay);close.focus();
 }
 document.addEventListener('click',e=>{const card=e.target.closest('.expedition');if(card?.querySelector('h3')?.textContent.trim()!==title)return;e.preventDefault();e.stopImmediatePropagation();open(card.querySelector('button')||card)},true);
 refresh();new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true});
})();