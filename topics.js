(()=>{const base='/payphone-expedition/';const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};let stories=[],photos=[],expanded=false,randomStories=[];const escClose=e=>{if(e.key==='Escape'){const viewer=document.querySelector('.topic-lightbox');if(viewer)viewer.remove();else document.querySelector('.topic-overlay')?.remove()}};document.addEventListener('keydown',escClose);
 function showImage(photo){const viewer=make('div','topic-lightbox');viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');viewer.setAttribute('aria-label',photo.title||'查看照片');const close=make('button','topic-lightbox-close','关闭');close.type='button';close.onclick=()=>viewer.remove();const img=make('img');img.src=photo.imageUrl;img.alt=photo.title||'专题照片';viewer.append(close,img);viewer.onclick=e=>{if(e.target===viewer)viewer.remove()};document.body.append(viewer);close.focus()} 
 const editions = {"shitiaoshan-trad":{"title":"Shitiaoshan","sub":"Traditional climbing","theme":"night","note":"After dusk","copy":"Tape around the fingers. Metal at the waist. A headlamp picks out a seam in the rock.","rows":[[2],[1,3,5],[4],[6,7],[8]],"ids":["restored-40","restored-41","restored-42","restored-43","restored-44","ef8bd1d1-84c4-40a9-8546-992c6b58f8d1","96865b7b-13bc-465e-b345-a8dff9fa3375","c526d0b7-2c48-4586-9832-a276cec0f28d"],"originalTitle":"石条山传统攀","brand":null},"brand-pelliot-anyemaqin":{"title":"Anyemaqen","sub":"Alpine field notes","theme":"alpine","note":"Glacier traverse","copy":"A rope hangs between the climbers. Behind them, the ridge disappears into cloud.","rows":[[3],[2,15,1],[4,6],[5,13,14],[8,11],[7,9,10],[12]],"ids":["brand-pelliot-anyemaqin-01","brand-pelliot-anyemaqin-02","brand-pelliot-anyemaqin-03","brand-pelliot-anyemaqin-04","brand-pelliot-anyemaqin-05","brand-pelliot-anyemaqin-06","brand-pelliot-anyemaqin-07","brand-pelliot-anyemaqin-08","brand-pelliot-anyemaqin-09","brand-pelliot-anyemaqin-10","brand-pelliot-anyemaqin-11","brand-pelliot-anyemaqin-12","brand-pelliot-anyemaqin-13","brand-pelliot-anyemaqin-14","brand-pelliot-anyemaqin-15"],"originalTitle":"伯希和 · 阿尼玛卿","brand":"pelliot"},"brand-pelliot-yunnan":{"title":"Yunnan","sub":"Trail running","theme":"trail","note":"On the ridge","copy":"Two runners cross the loose scree. Further along the ridge, the rock gives way to open sky.","rows":[[2],[1,3],[4,5],[6,7,8],[9,10],[11,12],[16,17,18],[14,15],[13]],"ids":["brand-pelliot-yunnan-01","brand-pelliot-yunnan-02","brand-pelliot-yunnan-03","brand-pelliot-yunnan-04","brand-pelliot-yunnan-05","brand-pelliot-yunnan-06","brand-pelliot-yunnan-07","brand-pelliot-yunnan-08","brand-pelliot-yunnan-09","brand-pelliot-yunnan-10","brand-pelliot-yunnan-11","brand-pelliot-yunnan-12","brand-pelliot-yunnan-13","brand-pelliot-yunnan-14","brand-pelliot-yunnan-15","brand-pelliot-yunnan-16","brand-pelliot-yunnan-17","brand-pelliot-yunnan-18"],"originalTitle":"伯希和 · 云南","brand":"pelliot"},"brand-dengxian-dongshan":{"title":"Dongshan","sub":"Coastal field notes","theme":"coast","note":"Along the shore","copy":"Dark rock breaks the surface. The path follows the water around the headland.","rows":[[4],[1,2,3],[5,6],[7,9,10],[11,12],[14,15,13],[8]],"ids":["brand-dengxian-dongshan-01","brand-dengxian-dongshan-02","brand-dengxian-dongshan-03","brand-dengxian-dongshan-04","brand-dengxian-dongshan-05","brand-dengxian-dongshan-06","brand-dengxian-dongshan-07","brand-dengxian-dongshan-08","brand-dengxian-dongshan-09","brand-dengxian-dongshan-10","brand-dengxian-dongshan-11","brand-dengxian-dongshan-12","brand-dengxian-dongshan-13","brand-dengxian-dongshan-14","brand-dengxian-dongshan-15"],"originalTitle":"等线 · 福建东山","brand":"octerra"}};
 const ratios = {"restored-40":0.75,"restored-41":1.49953,"restored-42":0.66687,"restored-43":0.75,"restored-44":0.75,"ef8bd1d1-84c4-40a9-8546-992c6b58f8d1":0.75,"96865b7b-13bc-465e-b345-a8dff9fa3375":1.49966,"c526d0b7-2c48-4586-9832-a276cec0f28d":1.49966,"brand-pelliot-anyemaqin-01":0.66636,"brand-pelliot-anyemaqin-02":0.66682,"brand-pelliot-anyemaqin-03":1.49966,"brand-pelliot-anyemaqin-04":1.49966,"brand-pelliot-anyemaqin-05":1.49966,"brand-pelliot-anyemaqin-06":0.75,"brand-pelliot-anyemaqin-07":0.66682,"brand-pelliot-anyemaqin-08":0.75,"brand-pelliot-anyemaqin-09":1.49966,"brand-pelliot-anyemaqin-10":1.49966,"brand-pelliot-anyemaqin-11":1.49966,"brand-pelliot-anyemaqin-12":1.49966,"brand-pelliot-anyemaqin-13":0.75,"brand-pelliot-anyemaqin-14":0.75,"brand-pelliot-anyemaqin-15":1.33333,"brand-pelliot-yunnan-01":0.66682,"brand-pelliot-yunnan-02":1.49966,"brand-pelliot-yunnan-03":0.66636,"brand-pelliot-yunnan-04":1.49966,"brand-pelliot-yunnan-05":0.66682,"brand-pelliot-yunnan-06":0.66682,"brand-pelliot-yunnan-07":0.66682,"brand-pelliot-yunnan-08":1.49966,"brand-pelliot-yunnan-09":1.49966,"brand-pelliot-yunnan-10":1.49966,"brand-pelliot-yunnan-11":1.49966,"brand-pelliot-yunnan-12":0.66682,"brand-pelliot-yunnan-13":1.49966,"brand-pelliot-yunnan-14":0.75,"brand-pelliot-yunnan-15":1.49966,"brand-pelliot-yunnan-16":1.49966,"brand-pelliot-yunnan-17":0.75,"brand-pelliot-yunnan-18":0.75,"brand-dengxian-dongshan-01":0.66682,"brand-dengxian-dongshan-02":0.64818,"brand-dengxian-dongshan-03":0.66682,"brand-dengxian-dongshan-04":1.49966,"brand-dengxian-dongshan-05":1.49966,"brand-dengxian-dongshan-06":0.66682,"brand-dengxian-dongshan-07":1.49966,"brand-dengxian-dongshan-08":1.49966,"brand-dengxian-dongshan-09":0.66091,"brand-dengxian-dongshan-10":0.66682,"brand-dengxian-dongshan-11":0.66682,"brand-dengxian-dongshan-12":1.49966,"brand-dengxian-dongshan-13":1.49966,"brand-dengxian-dongshan-14":0.63864,"brand-dengxian-dongshan-15":0.66682};
 function showWildlifeStory(story) {
   const assetDir = base + 'uploads/siguniang-wildlife-2025/';
   const memberIds = new Set(story.photoIds);
   const byId = new Map(photos.filter(photo => memberIds.has(photo.id)).map(photo => [photo.id, photo]));
   const cover = byId.get(story.coverId) || byId.values().next().value;
   const displayed = new Set();
   const chapters = [
     { key: 'habitat', title: '走进高山栖息地', english: 'Alpine habitat',
       note: '从山脊俯看冰湖，再沿水线回到森林和草地。',
       rows: [[1, 2], [3, 4], [9, 11], [17]] },
     { key: 'journey', title: '调查队进山', english: 'Approach',
       note: '沿溪谷进山，跟随驮队和调查人员走向观测样地。',
       rows: [[7, 27], [13, 5], [10, 29]] },
     { key: 'team', title: '同行的人', english: 'The field team',
       note: '白天在山谷间行走，入夜后在木屋里休整。',
       rows: [[12, 16], [19, 6], [26, 15]] },
     { key: 'tracks', title: '雪豹线索', english: 'Snow leopard signs',
       note: '从雪豹粪便到红外相机，追踪野生动物在山谷里留下的线索。',
       rows: [[21], [22, 30, 20]] },
     { key: 'life', title: '沿途生物', english: 'Along the trail',
       note: '视线从雪线落回地面，记录岩缝、苔藓和倒木间的植物与菌类。',
       rows: [[24, 23], [28, 8, 32]] },
     { key: 'night', title: '山谷入夜', english: 'Nightfall',
       note: '山谷里最后的光，与夜间逐渐显露的星空。',
       rows: [[31, 18], [14]] },
   ];

   const origin = document.activeElement;
   const overlay = make('div', 'topic-overlay wildlife-overlay');
   overlay.setAttribute('role', 'dialog');
   overlay.setAttribute('aria-modal', 'true');
   overlay.setAttribute('aria-label', story.title);
   const close = make('button', 'topic-close wildlife-close', '关闭专题');
   close.type = 'button';
   close.onclick = () => { overlay.remove(); if (origin instanceof HTMLElement) origin.focus(); };
   const article = make('article', 'wildlife-report');
   const header = make('header', 'wildlife-header');
   const labels = make('div', 'wildlife-masthead');
   labels.append(make('span', '', 'Payphone Expedition'), make('span', '', '2025 · Sichuan'));
   const intro = make('div', 'wildlife-intro');
   const title = make('div');
   title.append(
     make('p', 'wildlife-kicker', 'Wildlife Survey / Mount Siguniang'),
     make('h1', '', story.title),
     make('p', 'wildlife-description', story.description)
   );
   const ridge = make('img', 'wildlife-ridge');
   ridge.src = assetDir + 'snow-ridge.webp';
   ridge.alt = '';
   intro.append(title, ridge);
   header.append(labels, intro);
   article.append(header);

   function photoFigure(photo, eager = false) {
     displayed.add(photo.id);
     const figure = make('figure', 'wildlife-photo');
     figure.style.setProperty('--wildlife-ratio', photo.width && photo.height ? photo.width / photo.height : 16 / 9);
     const button = make('button', 'wildlife-photo-button');
     button.type = 'button';
     button.setAttribute('aria-label', '查看照片：' + photo.title);
     button.onclick = () => showImage(photo);
     const img = make('img');
     img.src = photo.imageUrl;
     img.alt = photo.title;
     if (photo.width && photo.height) { img.width = photo.width; img.height = photo.height; }
     img.loading = eager ? 'eager' : 'lazy';
     img.decoding = 'async';
     button.append(img);
     figure.append(button);
     return figure;
   }

   if (cover) {
     const hero = make('div', 'wildlife-hero');
     const frame = photoFigure(cover, true);
     frame.append(make('figcaption', 'wildlife-bridge', 'In search of the snow leopard'));
     hero.append(frame);
     article.append(hero);
   }

   const nav = make('nav', 'wildlife-index');
   nav.setAttribute('aria-label', '专题章节');
   article.append(nav);

   for (const chapter of chapters) {
     const section = make('section', 'wildlife-chapter wildlife-' + chapter.key);
     const copy = make('header', 'wildlife-chapter-head');
     const name = make('div');
     name.append(make('p', 'wildlife-kicker', chapter.english), make('h2', '', chapter.title));
     copy.append(name, make('p', 'wildlife-chapter-note', chapter.note));
     section.append(copy);
     let rowCount = 0;
     for (const group of chapter.rows) {
       const members = group.map(index => byId.get(story.id + '-' + String(index).padStart(2, '0')))
         .filter(photo => photo && !displayed.has(photo.id));
       if (!members.length) continue;
       const evidence = chapter.key === 'tracks' && members[0].id.endsWith('-21');
       const row = make('div', 'wildlife-row' + (evidence ? ' wildlife-evidence' : ''));
       for (const photo of members) row.append(photoFigure(photo));
       if (evidence) {
         const aside = make('aside', 'wildlife-specimen');
         const leopard = make('img');
         leopard.src = assetDir + 'snow-leopard.webp';
         leopard.alt = '雪豹线描插图';
         leopard.loading = 'lazy';
         aside.append(
           leopard,
           make('p', 'wildlife-kicker', 'Snow leopard scat'),
           make('h3', '', '雪豹粪便'),
           make('p', 'wildlife-chapter-note', '野外痕迹记录')
         );
         row.append(aside);
       }
       section.append(row);
       rowCount++;
     }
     if (!rowCount) continue;
     const link = make('button', 'wildlife-index-link', chapter.title);
     link.type = 'button';
     link.onclick = () => section.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
     nav.append(link);
     article.append(section);
   }

   const additional = [...byId.values()].filter(photo => !displayed.has(photo.id));
   if (additional.length) {
     const section = make('section', 'wildlife-chapter');
     section.append(make('h2', '', '补充观察'));
     while (additional.length) {
       const row = make('div', 'wildlife-row');
       row.append(...additional.splice(0, 3).map(photo => photoFigure(photo)));
       section.append(row);
     }
     article.append(section);
   }
   article.append(make('footer', 'wildlife-masthead wildlife-credit', 'Payphone Expedition · Mount Siguniang'));
   overlay.append(close, article);
   overlay.onclick = event => { if (event.target === overlay) close.click(); };
   document.body.append(overlay);
   close.focus();
 }
  const infraredPlates = [{"name":"plate-01","width":1440,"photos":[{"y":284,"width":1316,"x":62,"height":740,"number":30}],"height":1334},{"name":"plate-02","width":1440,"photos":[{"y":23,"width":650,"x":62,"height":419,"number":22},{"y":241,"width":644,"x":734,"height":362,"number":21},{"y":751,"width":644,"x":90,"height":369,"number":27},{"y":751,"width":603,"x":748,"height":369,"number":7},{"y":1132,"width":296,"x":90,"height":177,"number":13},{"y":1132,"width":300,"x":398,"height":177,"number":12},{"y":1132,"width":314,"x":710,"height":177,"number":16},{"y":1132,"width":315,"x":1036,"height":177,"number":29}],"height":1373},{"name":"plate-03","width":1440,"photos":[{"y":45,"width":840,"x":62,"height":472,"number":9},{"y":45,"width":460,"x":917,"height":257,"number":11},{"y":315,"width":460,"x":917,"height":264,"number":31},{"y":594,"width":411,"x":62,"height":251,"number":5},{"y":594,"width":432,"x":486,"height":251,"number":10},{"y":594,"width":447,"x":931,"height":251,"number":32},{"y":858,"width":322,"x":62,"height":169,"number":20},{"y":858,"width":330,"x":397,"height":169,"number":8},{"y":858,"width":325,"x":740,"height":169,"number":23},{"y":858,"width":300,"x":1078,"height":169,"number":28}],"height":1096},{"name":"plate-04","width":1440,"photos":[{"y":31,"width":791,"x":62,"height":454,"number":24},{"y":538,"width":1440,"x":0,"height":810,"number":25},{"y":1360,"width":413,"x":62,"height":310,"number":1},{"y":1360,"width":412,"x":487,"height":309,"number":2},{"y":1360,"width":467,"x":911,"height":310,"number":4}],"height":1694},{"name":"plate-05","width":1440,"photos":[{"y":24,"width":1316,"x":62,"height":736,"number":17},{"y":772,"width":476,"x":62,"height":263,"number":18},{"y":772,"width":350,"x":550,"height":262,"number":3},{"y":772,"width":466,"x":912,"height":263,"number":19}],"height":1059},{"name":"plate-06","width":1440,"photos":[{"y":24,"width":910,"x":62,"height":480,"number":14},{"y":81,"width":381,"x":997,"height":214,"number":15},{"y":307,"width":381,"x":997,"height":210,"number":6},{"y":530,"width":553,"x":825,"height":311,"number":26}],"height":943}];
  const infraredDescriptions = [
    '红外相机取景框与调查导语',
    '布设红外相机、雪豹粪便、雪豹线描与调查队进山',
    '山谷、观测样地与沿途发现的花草菌类',
    '兰花线描、云雾中的雪山与高山湖泊',
    '雪峰、湖面倒影和湖畔的调查队员',
    '山谷夜空、头灯与木屋休整'
  ];
  const infraredNotes = {
    0: 'On Mount Siguniang, the team looks for signs of snow leopards. Camera traps extend the survey beyond the hours the team can spend in the field.',
    3: 'Flowers and fungi form a quieter record of the journey, alongside the search for snow leopard signs.'
  };

  function showInfraredStory(story) {
    const photoDirectory = base + 'uploads/siguniang-wildlife-2025/';
    const editionsDirectory = photoDirectory + 'infrared-notes/';
    const members = new Set(story.photoIds);
    const byId = new Map(photos.filter(photo => members.has(photo.id)).map(photo => [photo.id, photo]));
    const photoFor = number => byId.get(story.id + '-' + String(number).padStart(2, '0'));
    const platePhotos = infraredPlates.flatMap(plate => plate.photos);

    // A changed set of photos falls back to the existing editable collection layout.
    if (members.size !== platePhotos.length || platePhotos.some(region => {
      const number = String(region.number).padStart(2, '0');
      return photoFor(region.number)?.imageUrl !== photoDirectory + 'field-' + number + '.webp';
    })) return showWildlifeStory(story);

    const origin = document.activeElement;
    const overlay = make('div', 'topic-overlay wildlife-overlay wildlife-infrared');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'wildlife-infrared-title');
    const close = make('button', 'topic-close wildlife-close', '关闭专题');
    close.type = 'button';
    close.onclick = () => {
      overlay.remove();
      if (origin instanceof HTMLElement) origin.focus();
    };
    overlay.onclick = event => { if (event.target === overlay) close.click(); };
    overlay.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close.click();
      }
    });
    const page = make('article', 'wildlife-plates');
    const title = make('h1', 'wildlife-plate-transcript', story.title);
    title.id = 'wildlife-infrared-title';
    page.append(title);
    infraredPlates.forEach((plate, index) => {
      const panel = make('section', 'wildlife-plate');
      const art = make('img', 'wildlife-plate-art');
      const stem = editionsDirectory + plate.name;
      art.width = plate.width;
      art.height = plate.height;
      art.alt = infraredDescriptions[index];
      art.loading = index === 0 ? 'eager' : 'lazy';
      art.decoding = 'async';
      if (index === 0) {
        art.fetchPriority = 'high';
        art.addEventListener('error', () => {
          if (!overlay.isConnected) return;
          close.click();
          showWildlifeStory(story);
        }, { once: true });
      }
      art.sizes = '(max-width: 1180px) 100vw, 1180px';
      art.srcset = stem + '-900.webp 900w, ' + stem + '-1440.webp 1440w';
      art.src = stem + '-1440.webp';
      panel.append(art);
      if (infraredNotes[index]) {
        const note = make('p', 'wildlife-plate-transcript', infraredNotes[index]);
        note.lang = 'en';
        panel.append(note);
      }
      plate.photos.forEach(region => {
        const photo = photoFor(region.number);
        const button = make('button', 'wildlife-plate-photo');
        button.type = 'button';
        button.setAttribute('aria-label', '查看照片：' + photo.title);
        button.style.left = region.x / plate.width * 100 + '%';
        button.style.top = region.y / plate.height * 100 + '%';
        button.style.width = region.width / plate.width * 100 + '%';
        button.style.height = region.height / plate.height * 100 + '%';
        button.onclick = () => showImage(photo);
        panel.append(button);
      });
      page.append(panel);
    });
    overlay.append(close, page);
    document.body.append(overlay);
    close.focus();
  }
 function showStory(story) {
   if (story.id === 'siguniang-wildlife-2025') return showInfraredStory(story);
   const style = editions[story.id];
   if (!style) return showStandardStory(story);
   const byId = new Map(photos.map(photo => [photo.id, photo]));
   const ids = story.photoIds.filter(id => byId.has(id));
   const rows = [];
   // Keep the curated sequence while the editor's original relative order is intact.
   const original = style.ids.filter(id => ids.includes(id));
   const existing = ids.filter(id => style.ids.includes(id));
   const curated = existing.every((id, i) => id === original[i]);
   if (curated) {
     style.rows.forEach(row => {
       const group = row.map(number => style.ids[number - 1]).filter(id => ids.includes(id));
       if (group.length) rows.push(group);
     });
   }
   const extra = curated ? ids.filter(id => !style.ids.includes(id)) : ids.slice();
   while (extra.length) rows.push(extra.splice(0, rows.length ? 3 : 1));
   const overlay = make('div', 'topic-overlay');
   overlay.setAttribute('role', 'dialog');
   overlay.setAttribute('aria-modal', 'true');
   overlay.setAttribute('aria-label', story.title);
   const trigger = document.activeElement;
   const close = make('button', 'topic-close', '关闭');
   close.type = 'button';
   close.onclick = () => { overlay.remove(); trigger?.focus(); };
   const page = make('article', 'field-edition '+style.theme);
   const wordmark = place => {
     if (!style.brand) return make('span', 'field-sign '+place, 'Payphone Expedition');
     const img = make('img', 'field-logo '+place);
     img.src = base+'field-assets/'+style.brand+(style.brand === 'pelliot' ? '-trim' : '')+'.png';
     img.alt = style.brand === 'pelliot' ? 'PELLIOT' : 'OC TERRA';
     return img;
   };
   const title = story.title === style.originalTitle ? style.title : story.title;
   const endGroup = rows[rows.length - 1] || [];
   const closingId = endGroup[endGroup.length - 1];
   const middleLandscape = rows.slice(1,-1).flat().find(id => ratios[id] > 1.3);
   const mainMarkId = ratios[closingId] >= 1.2 ? closingId : middleLandscape || closingId;
   // Place the secondary mark in negative space opposite the portrait.
   const accentFrame = {night: 4, alpine: 9, trail: 11, coast: 5}[style.theme];
   const accentId = style.ids[accentFrame - 1];
   rows.forEach((group, index) => {
     const strip = make('div','field-strip');
     const mid = Math.floor(rows.length / 2);
     if (index === 1) {
       const imprint = make('div','field-imprint');
       for (let i=0;i<5;i++) imprint.append(make('span','','Payphone Expedition'));
       imprint.setAttribute('aria-hidden','true');
       page.append(imprint);
       if (story.description) page.append(make('p','field-description',story.description));
     }
     if (index === mid && mid > 0) {
       const note = make('aside','field-note');
       note.append(wordmark('minor'), make('span','',style.note),make('p','',style.copy));
       page.append(note);
     }
     group.forEach(id => {
       const photo = byId.get(id);
       const button = make('button','field-frame');
       const ratio = ratios[id] || 1;
       button.style.flexGrow = ratio;
       button.type = 'button';
       button.onclick = () => showImage(photo);
       const img = make('img');
       img.alt = photo.title || story.title;
       img.style.aspectRatio = String(ratio);
       img.loading = index === 0 ? 'eager' : 'lazy';
       img.onload = () => {
         const actual = img.naturalWidth/img.naturalHeight;
         button.style.flexGrow = actual;
         img.style.aspectRatio = String(actual);
       };
       img.src = photo.imageUrl;
       button.append(img);
       if (id === mainMarkId) button.append(wordmark('center-mark'));
       else if (id === accentId) button.append(wordmark('accent-mark'));
       strip.append(button);
     });
     if (index === 0 || index === rows.length-1) {
       const top = index === 0;
       const rule = make('div','field-rule '+(top?'opening':'closing'));
       if(top) rule.append(wordmark('opening-mark'),make('i'),make('h2','',title));
       else rule.append(make('span','',style.sub),make('i'));
       strip.append(rule);
     }
     page.append(strip);
   });
   if(rows.length < 2 && story.description) page.append(make('p','field-description',story.description));
   overlay.append(close,page);
   overlay.onclick = e => { if(e.target===overlay) close.click(); };
   document.body.append(overlay);
   close.focus();
 }

 function showStandardStory(story){const map=new Map(photos.map(p=>[p.id,p]));const members=story.photoIds.map(id=>map.get(id)).filter(Boolean);const cover=map.get(story.coverId)||members[0];const overlay=make('div','topic-overlay');overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',story.title);const close=make('button','topic-close','关闭');close.onclick=()=>overlay.remove();const page=make('article','topic-page');const hero=make('div','topic-cover');if(cover){const img=make('img');img.src=cover.imageUrl;img.alt=cover.title||story.title;hero.append(img)}const heading=make('div','topic-cover-text');heading.append(make('p','topic-kicker','PAYPHONE PHOTOGRAPH  /  FIELD STORY'),make('h2','',story.title));if(story.description)heading.append(make('p','topic-intro',story.description));hero.append(heading);page.append(hero);const intro=make('div','topic-editorial');intro.append(make('span','topic-side','PHOTO ESSAY\nA STORY TOLD IN IMAGES'),make('div','topic-editorial-copy',story.description||'一组关于攀登与山野的影像记录。'));page.append(intro);const grid=make('div','topic-grid');members.forEach((p,i)=>{const figure=make('figure','topic-figure topic-frame-'+(i%10));const img=make('img');img.src=p.imageUrl;img.alt=p.title||story.title;img.loading='lazy';const markWide=()=>{if(i%6===0&&img.naturalWidth/img.naturalHeight>=1.3)figure.classList.add('topic-wide')};img.addEventListener('load',markWide);if(img.complete&&img.naturalWidth)markWide();const imageButton=make('button','topic-image-button');imageButton.type='button';imageButton.setAttribute('aria-label','查看完整照片：'+(p.title||story.title));imageButton.onclick=()=>showImage(p);imageButton.append(img);figure.append(imageButton);grid.append(figure)});page.append(grid,make('footer','topic-end','PAYPHONE PHOTOGRAPH  /  '+story.title));overlay.append(close,page);overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};document.body.append(overlay);close.focus();}
 function render(){const old=document.querySelector('#field-stories');if(old)old.remove();const works=document.querySelector('#works');if(!works||!stories.length)return;const section=make('section','topics-section');section.id='field-stories';const wrap=make('div','topics-wrap');const heading=make('div','topics-heading');const label=make('div');label.append(make('p','topic-kicker','FIELD STORIES / PHOTO ESSAYS'),make('h2','','专题合集'));heading.append(label,make('p','topics-heading-note','以影像串联山野中的每一段故事'));wrap.append(heading);const cards=make('div','topics-cards'+(expanded?'':' topics-preview'));const map=new Map(photos.map(p=>[p.id,p]));(expanded?stories:randomStories.slice(0,3)).forEach(story=>{const members=story.photoIds.map(id=>map.get(id)).filter(Boolean),cover=map.get(story.coverId)||members[0];const b=make('button','topic-card');b.type='button';if(cover){let image=make('img');image.src=cover.imageUrl;image.alt='';image.loading='lazy';b.append(image)}const info=make('div','topic-card-info');info.append(make('p','topic-kicker','PHOTO ESSAY  /  '+members.length+' 张照片'),make('h3','',story.title));if(story.description)info.append(make('p','topic-card-desc',story.description));info.append(make('span','topic-open','查看专题'));b.append(info);b.onclick=()=>showStory(story);cards.append(b)});wrap.append(cards);if(stories.length>3){const more=make('button','topics-more',expanded?'收起专题':'查看更多专题（'+(stories.length-3)+'）');more.type='button';more.setAttribute('aria-expanded',String(expanded));more.onclick=()=>{expanded=!expanded;render();document.querySelector('.topics-more')?.focus()};wrap.append(more)}section.append(wrap);works.insertAdjacentElement('afterend',section)}
 Promise.all([fetch(base+'stories.json?view='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():[]),fetch(base+'portfolio.json?view='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():[])]).then(([s,p])=>{stories=s;randomStories=s.map(story=>({story,rank:Math.random()})).sort((a,b)=>a.rank-b.rank).map(x=>x.story);photos=p;render();const linked=stories.find(story=>story.id==='siguniang-wildlife-2025'&&location.hash==='#siguniang-wildlife-2025');if(linked)showStory(linked);new MutationObserver(()=>{if(!document.querySelector("#field-stories"))render()}).observe(document.body,{childList:true,subtree:true})}).catch(console.error);
})();
