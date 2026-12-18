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

  /* ---------- Портфолио ---------- */
  var works = (Array.isArray(window.LENA_WORKS) ? window.LENA_WORKS : []).filter(function (w) {
    return w && w.title && (w.image || w.audio || w.video);
  });
  var worksGrid = doc.getElementById('worksGrid');
  var worksToolbar = doc.getElementById('worksToolbar');
  var worksEmpty = doc.getElementById('worksEmpty');

  if (worksGrid && works.length) {
    if (worksEmpty) worksEmpty.hidden = true;
    worksGrid.hidden = false;

    var cats = ['Все'];
    works.forEach(function (w) {
      var c = w.category || 'Работы';
      if (cats.indexOf(c) === -1) cats.push(c);
    });

    function renderWorks(cat) {
      worksGrid.textContent = '';
      works.forEach(function (w) {
        if (cat !== 'Все' && (w.category || 'Работы') !== cat) return;

        var isAudio = !!w.audio;
        var isVideo = !!w.video;
        var card = doc.createElement(isAudio || isVideo ? 'div' : 'a');
        card.className = 'work' + (isAudio ? ' work--audio' : '') + (isVideo ? ' work--video' : '') + (isVideo && w.wide ? ' work--video-wide' : '');
        if (!isAudio && !isVideo) {
          card.href = w.link || w.image;
          if (w.link) { card.target = '_blank'; card.rel = 'noopener'; }
        }

        var media = doc.createElement('div');
        media.className = 'work-media';
        if (isVideo) {
          var vid = doc.createElement('video');
          vid.className = 'work-video';
          vid.controls = true;
          vid.playsInline = true;
          vid.preload = 'none';
          vid.src = w.video;
          if (w.poster) vid.poster = w.poster;
          if (w.alt) vid.setAttribute('aria-label', w.alt);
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
        }

        var cap = doc.createElement('div');
        cap.className = 'work-caption';
        var catEl = doc.createElement('span');
        catEl.className = 'work-cat';
        catEl.textContent = w.category || 'Работы';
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
          var audio = doc.createElement('audio');
          audio.className = 'work-audio';
          audio.controls = true;
          audio.preload = 'none';
          audio.src = w.audio;
          if (w.alt) audio.setAttribute('aria-label', w.alt);
          card.appendChild(audio);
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

    renderWorks('Все');
  }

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
