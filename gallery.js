(() => {
  'use strict';

  const categories = { tattoo: '客製刺青', smp: 'SMP 紋髮', portrait: '人物紀念畫' };
  const works = [
    { slug: 'dragon', type: 'tattoo', title: '龍', detail: '手臂・黑灰專屬設計' },
    { slug: 'tattoo-video-01', type: 'tattoo', title: '刺青作品影片 01', detail: '實際作品紀錄' },
    { slug: 'tattoo-video-02', type: 'tattoo', title: '刺青作品影片 02', detail: '實際作品紀錄' },
    { slug: 'lion', type: 'tattoo', title: '獅頭', detail: '下背・彩色專屬設計' },
    { slug: 'rider', type: 'tattoo', title: '重機騎士', detail: '上臂・故事刺青' },
    { slug: 'fearless', type: 'tattoo', title: 'Fearless', detail: '手臂・字體設計定位' },
    { slug: 'scorpio', type: 'tattoo', title: '天蠍座星象', detail: '前臂・細線專屬設計' },
    { slug: 'crown-density', type: 'smp', title: '頭頂稀疏', detail: '髮量視覺加密' },
    { slug: 'hairline', type: 'smp', title: '髮際線修飾', detail: '髮際線紋髮' },
    { slug: 'crown-whorl', type: 'smp', title: '後髮旋填補', detail: '頭頂稀疏處加密' },
    { slug: 'women-crown', type: 'smp', title: '女性頭頂紋髮', detail: '頭頂紋髮施作紀錄' },
    { slug: 'buzz-cut', type: 'smp', title: '帥氣平頭', detail: '髮際線重塑' },
    { slug: 'hair-part', type: 'smp', title: '女性分線填補', detail: '分線處自然加密' },
    { slug: 'brightest-star', type: 'portrait', title: '最美的一顆星', detail: '退伍紀念' },
    { slug: 'songshan', type: 'portrait', title: '松山國寶', detail: '退伍紀念' },
    { slug: 'pilot', type: 'portrait', title: '飛行員', detail: 'Q 版人物' },
    { slug: 'golden-eagle', type: 'portrait', title: '金鷹將軍', detail: '榮退紀念' },
    { slug: 'service-portrait', type: 'portrait', title: '任職紀念', detail: '卸任贈禮' },
    { slug: 'no-fear', type: 'portrait', title: 'No Fear', detail: '政治人物' },
    { slug: 'soar', type: 'portrait', title: '萬里迎翔', detail: '政治人物' },
    { slug: 'onward', type: 'portrait', title: '衝衝衝', detail: '政治人物' },
    { slug: 'love-peace', type: 'portrait', title: 'Love and Peace', detail: '政治人物' }
  ];
  const featured = { tattoo: 'dragon', smp: 'hairline', portrait: 'pilot' };
  const rootAssets = new Set(['brightest-star','buzz-cut','crown-density','crown-whorl','golden-eagle','hair-part','hairline','love-peace','no-fear','onward','pilot','women-crown']);
  const asset = (slug, extension) => (rootAssets.has(slug) ? 'assets/' : 'assets/work/') + slug + '.' + extension;

  function initialize() {
    const section = document.getElementById('works');
    if (!section || !section.classList.contains('fa-gallery')) return;
    const grid = section.querySelector('#fa-work-grid');
    const filters = section.querySelector('.fa-gallery__filters');
    const buttons = [...filters.querySelectorAll('[data-work-category]')];
    const status = section.querySelector('#fa-works-status');
    const dialog = section.querySelector('dialog');
    const media = section.querySelector('.fa-gallery__media');
    const close = section.querySelector('.fa-gallery__close');
    const switcher = section.querySelector('.fa-gallery__switch');
    const counter = section.querySelector('.fa-gallery__counter');
    const title = section.querySelector('#fa-dialog-title');
    const caption = section.querySelector('#fa-dialog-caption');
    const modalStatus = section.querySelector('[data-lightbox-status]');
    const available = new Set(Array.isArray(window.FLIGHT_WORKS) ? window.FLIGHT_WORKS : works.map(work => work.slug));
    const videos = new Set(Array.isArray(window.FLIGHT_VIDEOS) ? window.FLIGHT_VIDEOS : []);
    let category = 'selected';
    let displayed = [];
    let index = 0;
    let trigger;
    let priorOverflow = '';
    let swipe;

    function newElement(tag, className, content) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (content !== undefined) element.textContent = content;
      return element;
    }

    function makeCard(work, cardIndex) {
      const button = newElement('button', 'fa-gallery__card');
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-label', '查看' + categories[work.type] + '作品「' + work.title + '」');
      const thumb = newElement('span', 'fa-gallery__thumb');
      const image = newElement('img');
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.addEventListener('error', () => {
        if (available.delete(work.slug)) render();
      }, { once: true });
      image.src = asset(work.slug, 'webp');
      thumb.append(image);
      if (videos.has(work.slug)) thumb.append(newElement('span', 'fa-gallery__video-tag', '影片'));
      const info = newElement('span', 'fa-gallery__card-text');
      const titles = newElement('span', 'fa-gallery__card-titles');
      const tag = category === 'selected' ? categories[work.type] : work.detail;
      titles.append(newElement('span', 'fa-gallery__kind', tag), newElement('strong', 'fa-gallery__name', work.title));
      const zoom = newElement('span', 'fa-gallery__open', '+');
      zoom.setAttribute('aria-hidden', 'true');
      info.append(titles, zoom);
      button.append(thumb, info);
      button.addEventListener('click', () => openWork(cardIndex, button));
      return button;
    }

    function render() {
      const enabledWorks = works.filter(work => available.has(work.slug));
      if (category !== 'selected' && !enabledWorks.some(work => work.type === category)) category = 'selected';
      for (const button of buttons) {
        const key = button.dataset.workCategory;
        button.hidden = key !== 'selected' && !enabledWorks.some(work => work.type === key);
        button.setAttribute('aria-pressed', String(key === category));
      }
      filters.hidden = !enabledWorks.length;
      if (category === 'selected') {
        const groups = Object.keys(categories).map(key => enabledWorks.filter(work => work.type === key));
        displayed = [];
        for (let i = 0; i < Math.max(...groups.map(group => group.length)); i++) for (const group of groups) if (group[i]) displayed.push(group[i]);
      } else {
        displayed = enabledWorks.filter(work => work.type === category);
      }
      grid.replaceChildren(...displayed.map(makeCard));
      status.textContent = displayed.length ? (categories[category] || '全部作品') + '，共 ' + displayed.length + ' 件。' : '';
    }

    function selectCategory(key) {
      if (key !== 'selected' && !Object.hasOwn(categories, key)) return;
      category = key;
      render();
    }

    function showWork() {
      const work = displayed[index];
      if (!work) return;
      const isVideo = videos.has(work.slug);
      const image = newElement('img');
      image.alt = work.title + '，' + categories[work.type] + '，' + work.detail;
      image.src = asset(work.slug, 'webp');
      let item = image;
      if (isVideo) {
        const video = newElement('video');
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.poster = asset(work.slug, 'webp');
        video.setAttribute('aria-label', image.alt);
        video.addEventListener('error', () => {
          videos.delete(work.slug);
          if (video.isConnected) video.replaceWith(image);
        }, { once: true });
        video.src = asset(work.slug, 'mp4');
        item = video;
      }
      media.replaceChildren(item);
      title.textContent = work.title;
      caption.textContent = categories[work.type] + ' ｜ ' + work.detail;
      counter.textContent = (index + 1) + ' / ' + displayed.length;
      switcher.hidden = displayed.length < 2;
      modalStatus.textContent = '第 ' + (index + 1) + ' 件，共 ' + displayed.length + ' 件，' + work.title;
    }

    function openWork(cardIndex, button) {
      index = cardIndex;
      if (typeof dialog.showModal !== 'function') {
        window.open(asset(displayed[index].slug, 'webp'), '_blank', 'noopener');
        return;
      }
      trigger = button;
      priorOverflow = document.documentElement.style.overflow;
      showWork();
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
      close.focus({ preventScroll: true });
    }

    function move(delta) {
      if (!displayed.length) return;
      index = (index + delta + displayed.length) % displayed.length;
      showWork();
    }
    for (const button of buttons) {
      button.addEventListener('click', () => selectCategory(button.dataset.workCategory));
    }
    document.addEventListener('click', event => {
      const link = event.target.closest?.('a[data-filter-works][href="#works"]');
      if (link) selectCategory(link.dataset.filterWorks);
    });
    close.addEventListener('click', () => dialog.close());
    switcher.addEventListener('click', event => {
      const button = event.target.closest('[data-lightbox-move]');
      if (button) move(Number(button.dataset.lightboxMove));
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      media.replaceChildren();
      document.documentElement.style.overflow = priorOverflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
    dialog.addEventListener('keydown', event => {
      if (event.target.tagName === 'VIDEO' || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    media.addEventListener('pointerdown', event => {
      if (event.isPrimary && event.pointerType === 'touch' && event.target.tagName === 'IMG') {
        swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }
    });
    media.addEventListener('pointercancel', () => { swipe = undefined; });
    media.addEventListener('pointerup', event => {
      if (!swipe || event.pointerId !== swipe.id) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      swipe = undefined;
      if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
    });
    render();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
