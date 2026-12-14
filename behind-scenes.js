(() => {
  let items = [], expanded = false, active = false;
  const originalTitle = document.title;
  function hideGallery() {
    active = false;
    document.querySelector('.behind-scenes-grid')?.remove();
    document.querySelector('.behind-scenes-expand')?.remove();
    document.querySelector('.filter-row .behind-scenes-filter')?.classList.remove('active');
    const grid = document.querySelector('.work-grid');
    if (grid) grid.hidden = false;
    document.querySelectorAll('.behind-scenes-hidden').forEach(el => {
      el.hidden = false; el.classList.remove('behind-scenes-hidden');
    });
  }
  function showPhoto(photo) {
    const backdrop = document.createElement('div');
    backdrop.className = 'behind-scenes-viewer';
    backdrop.setAttribute('role','dialog');
    backdrop.setAttribute('aria-label', photo.title);
    const button = document.createElement('button');
    button.textContent = '关闭'; button.type = 'button';
    const img = document.createElement('img');
    img.src = photo.imageUrl; img.alt = photo.title;
    function close() { backdrop.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    button.onclick=close;
    backdrop.onclick=e=>{ if(e.target===backdrop)close(); };
    document.addEventListener('keydown', onKey);
    backdrop.append(button,img); document.body.append(backdrop); button.focus();
  }
  function render() {
    const works = document.querySelector('#works');
    const main = works?.querySelector('.work-grid');
    if (!main || !active) return;
    main.hidden=true;
    works.querySelectorAll('.behind-scenes-grid,.behind-scenes-expand').forEach(el=>el.remove());
    const grid=document.createElement('div');
    grid.className='behind-scenes-grid wrap';
    (expanded ? items : items.slice(0,10)).forEach((photo, index)=>{
      const button=document.createElement('button'); button.type='button';
      button.className='behind-scenes-photo';
      button.setAttribute('aria-label','查看照片：'+photo.title);
      const img=document.createElement('img'); img.src=photo.imageUrl; img.alt=photo.title;
      img.loading=index < 10 ? 'eager' : 'lazy'; img.decoding='async'; button.append(img);
      button.onclick=()=>showPhoto(photo); grid.append(button);
    });
    main.after(grid);
    if(items.length>10) {
      const more=document.createElement('button');more.type='button';more.className='behind-scenes-expand';
      more.textContent=expanded?'收起花絮':'展开花絮 + '+(items.length-10);
      more.onclick=()=>{expanded=!expanded;render();};
      grid.after(more);
    }
  }
  function install() {
    const row=document.querySelector('.filter-row');
    if(!row || row.querySelector('.behind-scenes-filter'))return;
    const button=document.createElement('button'); button.type='button';button.className='behind-scenes-filter';button.textContent='拍摄花絮';
    button.onclick=()=>{
      active=true;expanded=false;
      row.querySelectorAll('button').forEach(el=>el.classList.remove('active'));
      button.classList.add('active');
      const works=document.querySelector('#works');
      works.querySelectorAll('button').forEach(el=>{
        if(el!==button && /展开影像集|收起影像集/.test(el.textContent)){el.hidden=true;el.classList.add('behind-scenes-hidden');}
      });
      render();
    };
    row.append(button);
    row.addEventListener('click',e=>{if(active && e.target.closest('button')!==button)hideGallery();},true);
  }
  fetch('/payphone-expedition/portfolio.json?view='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(photos=>{items=photos.filter(p=>p.category==='拍摄花絮'&&p.kind==='photo'); if(active)render();});
  install(); new MutationObserver(install).observe(document.body,{childList:true,subtree:true});
})();