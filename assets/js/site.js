/* =============================================================
   LENA AI CREATOR — логика страницы
   • шапка и мобильное меню
   • подсветка активного раздела
   • плавное появление блоков
   • портфолио из assets/js/works.js
   • контакты (заполняются ниже, в CONTACTS)
   • форма заявок → Google Apps Script → Telegram
   ============================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     КОНТАКТЫ
     Добавьте строки — блок «Контакты» обновится сам.
     Пример:
       { label: 'Telegram', value: '@username', href: 'https://t.me/username' },
       { label: 'Телефон',  value: '+7 900 000-00-00', href: 'tel:+79000000000' },
       { label: 'Email',    value: 'name@mail.ru', href: 'mailto:name@mail.ru' }
     --------------------------------------------------------- */
  var CONTACTS = [
    { label: 'ВКонтакте', value: 'Группа «Искусственный интеллект»', href: 'https://vk.ru/club243040549' },
  ];

  /* ---------------------------------------------------------
     ФОРМА ЗАЯВОК — адрес НЕ МЕНЯТЬ.
     Это действующая связка Google Apps Script → Telegram.
     --------------------------------------------------------- */
  var APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw7QhMBwJ9OvWx_YtF3fqis9x7EFFRDdo3nuFwVwnr1hdByTpC4Vv8HOg1Lk6Z15wEnLQ/exec';

  var doc = document;
  var body = doc.body;

  /* ---------- Первый экран: появление заголовка по буквам ---------- */
  (function splitHeroTitle() {
    var title = doc.getElementById('hero-title');
    if (!title) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim());
    var i = 0;
    [].forEach.call(title.children, function (line) {
      var words = line.textContent.trim().split(/\s+/);
      line.textContent = '';
      line.setAttribute('aria-hidden', 'true');
      words.forEach(function (word, wi) {
        if (wi) line.appendChild(doc.createTextNode(' '));
        var w = doc.createElement('span');
        w.className = 'tw';
        word.split('').forEach(function (ch) {
          var l = doc.createElement('span');
          l.className = 'tl';
          l.style.setProperty('--i', i++);
          l.textContent = ch;
          w.appendChild(l);
        });
        line.appendChild(w);
      });
    });
    title.classList.add('is-split');
  })();

  /* ---------- Шапка: фон при прокрутке ---------- */
  var header = doc.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Мобильное меню ---------- */
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('mainNav');

  function setNav(open) {
    body.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(!body.classList.contains('nav-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
    var mq = window.matchMedia('(min-width: 961px)');
    var onMq = function (e) { if (e.matches) setNav(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

  /* ---------- Подсветка активного раздела ---------- */
  var navLinks = [].slice.call(doc.querySelectorAll('.main-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return doc.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Плавное появление блоков ---------- */
  if ('IntersectionObserver' in window) {
    var items = [].slice.call(doc.querySelectorAll('[data-reveal]'));
    var io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) {
      var siblings = el.parentElement ? [].slice.call(el.parentElement.children).filter(function (c) {
        return c.hasAttribute && c.hasAttribute('data-reveal');
      }) : [];
      var idx = siblings.indexOf(el);
      var delay = Math.min(Math.max(idx, 0) * 70, 280);
      el.style.setProperty('--d', delay + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- Контакты ---------- */
  var contactList = doc.getElementById('contactList');
  if (contactList && CONTACTS.length) {
    CONTACTS.forEach(function (c) {
      var li = doc.createElement('li');
      var small = doc.createElement('small');
      small.textContent = c.label || '';
      var b = doc.createElement('b');
      b.textContent = c.value || '';
      if (c.href) {
        var a = doc.createElement('a');
        a.href = c.href;
        a.appendChild(small);
        a.appendChild(b);
        if (/^https?:/.test(c.href)) { a.target = '_blank'; a.rel = 'noopener'; }
        li.appendChild(a);
      } else {
        li.appendChild(small);
        li.appendChild(b);
      }
      contactList.appendChild(li);
    });
    contactList.hidden = false;
  }

  /* ---------- Лайтбокс для фото ---------- */
  var lightbox = null, lbImg, lbCap, lbCount, lbPrev, lbNext, lbClose;
  var lbList = [], lbIndex = 0, lbLastFocus = null;

  function ensureLightbox() {
    if (lightbox) return;
    lightbox = doc.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Просмотр фотографии');
    lightbox.innerHTML =
      '<button type="button" class="lightbox-btn lightbox-close" aria-label="Закрыть"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Предыдущее фото"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<figure class="lightbox-figure">' +
        '<img class="lightbox-img" alt="">' +
        '<figcaption class="lightbox-cap"></figcaption>' +
      '</figure>' +
      '<button type="button" class="lightbox-btn lightbox-next" aria-label="Следующее фото"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<span class="lightbox-count" aria-live="polite"></span>';
    doc.body.appendChild(lightbox);

    lbImg = lightbox.querySelector('.lightbox-img');
    lbCap = lightbox.querySelector('.lightbox-cap');
    lbCount = lightbox.querySelector('.lightbox-count');
    lbPrev = lightbox.querySelector('.lightbox-prev');
    lbNext = lightbox.querySelector('.lightbox-next');
    lbClose = lightbox.querySelector('.lightbox-close');

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { lbStep(-1); });
    lbNext.addEventListener('click', function () { lbStep(1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    lbImg.addEventListener('click', function () {
      if (!lightbox.classList.contains('lightbox--doc')) return;
      lbImg.parentNode.classList.toggle('is-zoomed');
    });

    var touchX = null;
    lightbox.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 48) lbStep(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function lbShow() {
    var w = lbList[lbIndex];
    if (!w) return;
    lbImg.src = w.image;
    lbImg.parentNode.classList.remove('is-zoomed');
    lbImg.alt = w.alt || w.title;
    lbCap.textContent = '';
    var b = doc.createElement('strong');
    b.textContent = w.title;
    lbCap.appendChild(b);
    if (w.note) {
      var sm = doc.createElement('small');
      sm.textContent = w.note;
      lbCap.appendChild(sm);
    }
    lbCount.textContent = (lbIndex + 1) + ' / ' + lbList.length;
    lightbox.classList.toggle('lightbox--doc', !!w.doc);
    var many = lbList.length > 1;
    lbPrev.hidden = !many;
    lbNext.hidden = !many;
  }

  function lbStep(dir) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    lbShow();
  }

  function onLbKey(e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') lbStep(-1);
    else if (e.key === 'ArrowRight') lbStep(1);
    else if (e.key === 'Tab') {
      // удерживаем фокус внутри лайтбокса
      var f = [lbClose, lbPrev, lbNext].filter(function (b) { return !b.hidden; });
      if (!f.length) return;
      var i = f.indexOf(doc.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }

  function openLightbox(list, index) {
    ensureLightbox();
    lbList = list;
    lbIndex = index;
    lbLastFocus = doc.activeElement;
    lbShow();
    lightbox.hidden = false;
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');
    body.classList.add('lightbox-open');
    lightbox.scrollTop = 0;
    doc.addEventListener('keydown', onLbKey);
    // фокус — после того как лайтбокс станет видимым (иначе visibility:hidden не даёт сфокусировать)
    window.setTimeout(function () { if (lightbox && !lightbox.hidden) lbClose.focus(); }, 40);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    body.classList.remove('lightbox-open');
    doc.removeEventListener('keydown', onLbKey);
    var t = lightbox;
    window.setTimeout(function () { if (!t.classList.contains('is-open')) t.hidden = true; }, 280);
    if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }

  /* ---------- Баннер с прайсом в разделе «Что я создаю» ---------- */
  var priceLinks = doc.querySelectorAll('#priceBanner, [data-price-open]');
  Array.prototype.forEach.call(priceLinks, function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
      var href = link.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      openLightbox([{
        image: href,
        alt: 'Прайс LENA AI CREATOR: фото, видео, музыка и подарки',
        title: 'Прайс',
        note: 'Фото \u00b7 видео \u00b7 музыка \u00b7 подарки',
        doc: true
      }], 0);
    });
  });

  /* ---------- Портфолио ---------- */
  var works = (Array.isArray(window.LENA_WORKS) ? window.LENA_WORKS : []).filter(function (w) {
    return w && w.title && (w.image || w.audio || w.video);
  });
  var worksGrid = doc.getElementById('worksGrid');
  var worksToolbar = doc.getElementById('worksToolbar');
  var worksEmpty = doc.getElementById('worksEmpty');
  var audioPlayers = [];

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    var m = Math.floor(sec / 60), ss = sec % 60;
    return m + ':' + (ss < 10 ? '0' : '') + ss;
  }

  /* Свой аудиоплеер для песен: золотая кнопка, шкала и время */
  function buildAudioPlayer(w, card) {
    var wrap = doc.createElement('div');
    wrap.className = 'audio-player';

    var btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'audio-btn';
    btn.setAttribute('aria-label', 'Слушать: ' + w.title);
    btn.innerHTML =
      '<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>' +
      '<svg class="ico-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5.5" width="3.6" height="13" rx="1" fill="currentColor"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1" fill="currentColor"/></svg>';

    var range = doc.createElement('input');
    range.type = 'range';
    range.className = 'audio-range';
    range.min = '0'; range.max = '100'; range.step = '0.1'; range.value = '0';
    range.setAttribute('aria-label', 'Позиция: ' + w.title);

    var time = doc.createElement('span');
    time.className = 'audio-time';
    time.textContent = w.note ? '0:00 / ' + w.note : '0:00';

    wrap.appendChild(btn);
    wrap.appendChild(range);
    wrap.appendChild(time);

    var audio = new Audio();
    audio.preload = 'metadata';
    audio.src = w.audio;

    var player = { audio: audio, card: card, ready: false };
    audioPlayers.push(player);

    function onMeta() {
      if (isFinite(audio.duration) && audio.duration > 0) {
        player.ready = true;
        time.textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
      }
    }
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('durationchange', onMeta);

    audio.addEventListener('play', function () {
      audioPlayers.forEach(function (p) { if (p !== player && !p.audio.paused) p.audio.pause(); });
      [].forEach.call(doc.querySelectorAll('video'), function (v) { if (!v.paused) v.pause(); });
      card.classList.add('is-playing');
      wrap.classList.add('is-playing');
      btn.setAttribute('aria-label', 'Пауза: ' + w.title);
    });
    audio.addEventListener('pause', function () {
      card.classList.remove('is-playing');
      wrap.classList.remove('is-playing');
      btn.setAttribute('aria-label', 'Слушать: ' + w.title);
    });
    audio.addEventListener('timeupdate', function () {
      var d = audio.duration;
      var p = (isFinite(d) && d > 0) ? (audio.currentTime / d) * 100 : 0;
      range.value = p;
      range.style.setProperty('--p', p.toFixed(1) + '%');
      var total = player.ready ? fmtTime(d) : (w.note || '');
      time.textContent = fmtTime(audio.currentTime) + (total ? ' / ' + total : '');
    });
    audio.addEventListener('ended', function () {
      audio.currentTime = 0;
      range.value = 0;
      range.style.setProperty('--p', '0%');
      time.textContent = '0:00 / ' + (player.ready ? fmtTime(audio.duration) : (w.note || ''));
    });
    audio.addEventListener('error', function () {
      time.textContent = w.note || '';
    });

    btn.addEventListener('click', function () {
      if (audio.paused) {
        var pr = audio.play();
        if (pr && pr.catch) pr.catch(function () { time.textContent = 'Не удалось воспроизвести'; });
      } else {
        audio.pause();
      }
    });
    range.addEventListener('input', function () {
      if (!isFinite(audio.duration) || !audio.duration) return;
      audio.currentTime = (range.value / 100) * audio.duration;
      range.style.setProperty('--p', range.value + '%');
      time.textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
    });

    return wrap;
  }

  if (worksGrid && works.length) {
    if (worksEmpty) worksEmpty.hidden = true;
    worksGrid.hidden = false;

    var cats = ['\u0412\u0441\u0435'];
    works.forEach(function (w) {
      var c = w.category || '\u0420\u0430\u0431\u043e\u0442\u044b';
      if (cats.indexOf(c) === -1) cats.push(c);
    });

    function renderWorks(cat) {
      worksGrid.textContent = '';
      var photoList = [];
      works.forEach(function (w) {
        if (cat !== '\u0412\u0441\u0435' && (w.category || '\u0420\u0430\u0431\u043e\u0442\u044b') !== cat) return;

        var isAudio = !!w.audio;
        var isVideo = !!w.video;
        var isPhoto = !isAudio && !isVideo;
        var card = doc.createElement(isAudio || isVideo ? 'div' : 'a');
        card.className = 'work' + (isAudio ? ' work--audio' : '') + (isVideo ? ' work--video' : '') +
          (isVideo && w.wide ? ' work--video-wide' : '') + (isPhoto ? ' work--photo' : '');
        if (isPhoto) {
          card.href = w.link || w.image;
          if (w.link) { card.target = '_blank'; card.rel = 'noopener'; }
        }

        var media = doc.createElement('div');
        media.className = 'work-media';
        if (w.ratio) media.style.aspectRatio = w.ratio;
        if (isVideo) {
          var vid = doc.createElement('video');
          vid.className = 'work-video';
          vid.controls = true;
          vid.playsInline = true;
          vid.preload = 'none';
          vid.src = w.video;
          if (w.poster) vid.poster = w.poster;
          if (w.alt) vid.setAttribute('aria-label', w.alt);
          vid.addEventListener('play', function () {
            audioPlayers.forEach(function (p) { if (!p.audio.paused) p.audio.pause(); });
          });
          media.appendChild(vid);
        } else if (isAudio) {
          media.setAttribute('aria-hidden', 'true');
          var ico = doc.createElement('span');
          ico.className = 'work-ico';
          ico.textContent = '\u266A';
          media.appendChild(ico);
        } else {
          var img = doc.createElement('img');
          img.src = w.image;
          img.alt = w.alt || w.title;
          img.loading = 'lazy';
          img.decoding = 'async';
          if (w.imageWebp) {
            var picture = doc.createElement('picture');
            var source = doc.createElement('source');
            source.type = 'image/webp';
            source.srcset = w.imageWebp;
            picture.appendChild(source);
            picture.appendChild(img);
            media.appendChild(picture);
          } else {
            media.appendChild(img);
          }
          if (!w.link) {
            var zoom = doc.createElement('span');
            zoom.className = 'work-zoom';
            zoom.setAttribute('aria-hidden', 'true');
            zoom.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3M11 8v6M8 11h6"/></svg>';
            media.appendChild(zoom);
          }
        }

        var cap = doc.createElement('div');
        cap.className = 'work-caption';
        var catEl = doc.createElement('span');
        catEl.className = 'work-cat';
        catEl.textContent = w.category || '\u0420\u0430\u0431\u043e\u0442\u044b';
        var h = doc.createElement('h3');
        h.textContent = w.title;
        cap.appendChild(catEl);
        cap.appendChild(h);
        if (w.note) {
          var note = doc.createElement('p');
          note.className = 'work-note';
          note.textContent = w.note;
          cap.appendChild(note);
        }

        card.appendChild(media);
        card.appendChild(cap);

        if (isAudio) {
          card.appendChild(buildAudioPlayer(w, card));
        }

        if (isPhoto && !w.link) {
          var idx = photoList.length;
          photoList.push(w);
          (function (list, index) {
            card.addEventListener('click', function (e) {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
              e.preventDefault();
              openLightbox(list, index);
            });
          })(photoList, idx);
        }

        worksGrid.appendChild(card);
      });
    }

    if (worksToolbar && cats.length > 2) {
      worksToolbar.hidden = false;
      cats.forEach(function (c, i) {
        var btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.textContent = c;
        btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
        btn.addEventListener('click', function () {
          [].forEach.call(worksToolbar.children, function (b) {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          renderWorks(c);
        });
        worksToolbar.appendChild(btn);
      });
    }

    renderWorks('\u0412\u0441\u0435');
  }

  /* ---------- Портфолио в цифрах ---------- */
  (function initStats() {
    var stats = [].slice.call(doc.querySelectorAll('[data-stat]'));
    if (!stats.length) return;
    var counts = {
      songs: works.filter(function (w) { return w.audio; }).length,
      videos: works.filter(function (w) { return w.video; }).length,
      photos: works.filter(function (w) { return w.image && !w.audio && !w.video; }).length,
      services: doc.querySelectorAll('#services .svc').length
    };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function animate(el, to) {
      if (reduce || !to) { el.textContent = to; return; }
      var start = null, dur = 1100;
      function tick(ts) {
        if (!start) start = ts;
        var k = Math.min((ts - start) / dur, 1);
        var e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(to * e);
        if (k < 1) window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    }
    stats.forEach(function (el) {
      var key = el.getAttribute('data-stat');
      if (typeof counts[key] !== 'number') return;
      el.textContent = '0';
      if ('IntersectionObserver' in window) {
        var ob = new IntersectionObserver(function (entries, o) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            animate(el, counts[key]);
            o.unobserve(el);
          });
        }, { threshold: 0.4 });
        ob.observe(el);
      } else {
        animate(el, counts[key]);
      }
    });
  })();

  /* ---------- Отзывы (assets/js/reviews.js) ---------- */
  (function initReviews() {
    var sec = doc.getElementById('reviews');
    var grid = doc.getElementById('reviewsGrid');
    var list = Array.isArray(window.LENA_REVIEWS) ? window.LENA_REVIEWS.filter(function (r) {
      return r && r.text && r.name;
    }) : [];
    if (!sec || !grid || !list.length) return;

    list.forEach(function (r) {
      var card = doc.createElement('figure');
      card.className = 'review';
      var q = doc.createElement('blockquote');
      q.className = 'review-quote';
      q.textContent = '\u00ab' + r.text + '\u00bb';
      var meta = doc.createElement('figcaption');
      meta.className = 'review-meta';
      var av = doc.createElement('span');
      av.className = 'review-avatar';
      av.setAttribute('aria-hidden', 'true');
      av.textContent = r.name.trim().charAt(0).toUpperCase();
      var who = doc.createElement('span');
      var nm = doc.createElement('span');
      nm.className = 'review-name';
      nm.textContent = r.name;
      who.appendChild(nm);
      if (r.role) {
        var rl = doc.createElement('span');
        rl.className = 'review-role';
        rl.textContent = r.role;
        who.appendChild(rl);
      }
      meta.appendChild(av);
      meta.appendChild(who);
      card.appendChild(q);
      card.appendChild(meta);
      grid.appendChild(card);
    });
    sec.hidden = false;
  })();


  /* ---------- Актуальные новости (assets/js/news.js) ---------- */
  (function initNews() {
    var sec = doc.getElementById('news');
    var grid = doc.getElementById('newsGrid');
    if (!sec || !grid) return;

    var list = Array.isArray(window.LENA_NEWS) ? window.LENA_NEWS.filter(function (n) {
      return n && n.image && (n.caption || n.title);
    }) : [];

    if (!list.length) {
      sec.hidden = true;
      [].forEach.call(doc.querySelectorAll('a[href="#news"]'), function (a) {
        if (a.parentNode) a.parentNode.removeChild(a);
      });
      return;
    }

    var lbItems = list.map(function (n) {
      return {
        image: n.image,
        title: n.caption || n.title,
        note: n.date || '',
        alt: n.alt || n.caption || n.title || ''
      };
    });

    list.forEach(function (n, i) {
      var card = doc.createElement('article');
      card.className = 'news-item';

      var media = doc.createElement('a');
      media.className = 'news-media';
      media.href = n.image;
      if (n.ratio) media.style.aspectRatio = n.ratio;
      media.setAttribute('aria-label', 'Открыть фото: ' + (n.caption || n.title));

      var img = doc.createElement('img');
      img.src = n.image;
      img.alt = n.alt || n.caption || n.title || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      if (n.imageWebp) {
        var picture = doc.createElement('picture');
        var source = doc.createElement('source');
        source.type = 'image/webp';
        source.srcset = n.imageWebp;
        picture.appendChild(source);
        picture.appendChild(img);
        media.appendChild(picture);
      } else {
        media.appendChild(img);
      }
      media.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
        e.preventDefault();
        openLightbox(lbItems, i);
      });

      var bodyEl = doc.createElement('div');
      bodyEl.className = 'news-body';
      if (n.date) {
        var dt = doc.createElement('span');
        dt.className = 'news-date';
        dt.textContent = n.date;
        bodyEl.appendChild(dt);
      }
      var cap = doc.createElement('p');
      cap.className = 'news-caption';
      cap.textContent = n.caption || n.title;
      bodyEl.appendChild(cap);
      if (n.text) {
        var tx = doc.createElement('p');
        tx.className = 'news-text';
        tx.textContent = n.text;
        bodyEl.appendChild(tx);
      }
      if (n.link) {
        var lk = doc.createElement('a');
        lk.className = 'news-link';
        lk.href = n.link;
        lk.textContent = n.linkText || 'Подробнее';
        if (/^https?:/.test(n.link)) { lk.target = '_blank'; lk.rel = 'noopener'; }
        bodyEl.appendChild(lk);
      }

      card.appendChild(media);
      card.appendChild(bodyEl);
      grid.appendChild(card);
    });

    sec.hidden = false;
  })();

  /* ---------- Форма заявок ---------- */
  var form = doc.getElementById('leadForm');
  var statusBox = doc.getElementById('status');
  var submitBtn = doc.getElementById('submitBtn');
  var sending = false;

  if (form && statusBox && submitBtn) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (sending) return;
      sending = true;

      var label = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправляем…';
      statusBox.dataset.state = '';
      statusBox.textContent = 'Отправляем заявку…';

      var data = Object.fromEntries(new FormData(form).entries());

      try {
        // text/plain убирает предварительный CORS-запрос браузера:
        // Apps Script принимает JSON в doPost(e).  Режим no-cors — как в рабочей версии.
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(data)
        });
        form.reset();
        statusBox.dataset.state = 'ok';
        statusBox.textContent = 'Заявка отправлена. Я получу её в Telegram и свяжусь с вами.';
      } catch (err) {
        statusBox.dataset.state = 'error';
        statusBox.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз через минуту.';
      } finally {
        sending = false;
        submitBtn.disabled = false;
        submitBtn.textContent = label;
      }
    });
  }
})();
