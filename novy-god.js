/* =============================================================
   Новогодний декор LENA AI CREATOR — всё в одном файле.
   Что делает: снежинки на фоне, гирлянда-огоньки по верхнему краю,
   праздничный слоган в шапке (первый экран).
   Чтобы убрать декор — достаточно удалить строку
   <script src="novy-god.js" defer></script> из index.html.
   ============================================================= */
(function () {
  var d = document;
  if (d.documentElement.classList.contains('ny-decor-on')) return;
  d.documentElement.classList.add('ny-decor-on');

  /* ---------- Стили ---------- */
  var st = d.createElement('style');
  st.id = 'ny-decor-style';
  st.textContent = [
    /* Гирлянда по верхнему краю: не ловит клики, не мешает шапке */
    '.ny-garland{position:fixed;inset:0 0 auto 0;height:26px;z-index:85;pointer-events:none;display:flex;justify-content:space-around;align-items:flex-start;overflow:hidden}',
    '.ny-garland::before{content:"";position:absolute;top:7px;left:0;right:0;height:1px;background:rgba(255,255,255,.22)}',
    '.ny-garland i{width:9px;height:13px;margin-top:7px;border-radius:50% 50% 45% 45%;background:#ffd166;box-shadow:0 0 8px 2px rgba(255,209,102,.55);animation:nyTw 1.9s ease-in-out infinite}',
    '.ny-garland i:nth-child(3n+2){background:#7ee787;box-shadow:0 0 8px 2px rgba(126,231,135,.55);animation-delay:-.6s}',
    '.ny-garland i:nth-child(3n){background:#ff6b6b;box-shadow:0 0 8px 2px rgba(255,107,107,.55);animation-delay:-1.2s}',
    '@keyframes nyTw{0%,100%{opacity:.35}50%{opacity:1}}',
    /* Снежинки: три разреженных слоя, нарисованы градиентами (без сотен элементов) */
    '.ny-snow,.ny-snow::before,.ny-snow::after{position:fixed;left:0;top:-100vh;width:100%;height:200vh;pointer-events:none;z-index:55;opacity:.32;background-repeat:repeat;animation:nyFall linear infinite}',
    '.ny-snow{background-image:radial-gradient(2px 2px at 20px 30px,#fff 50%,transparent 55%);background-size:130px 130px;animation-duration:22s;animation-delay:-7s}',
    '.ny-snow::before{content:"";background-image:radial-gradient(2px 2px at 40px 60px,#fff 50%,transparent 55%),radial-gradient(1px 1px at 90px 20px,#fff 50%,transparent 55%);background-size:190px 190px;opacity:.7;animation-duration:31s;animation-delay:-13s}',
    '.ny-snow::after{content:"";background-image:radial-gradient(1px 1px at 70px 80px,#fff 50%,transparent 55%);background-size:95px 95px;opacity:.5;animation-duration:40s;animation-delay:-19s}',
    '@keyframes nyFall{from{transform:translate3d(0,0,0)}to{transform:translate3d(14px,200vh,0)}}',
    /* Праздничный слоган в шапке первого экрана */
    '.ny-slogan{margin:0 0 14px;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:clamp(15px,2vw,20px);line-height:1.35;letter-spacing:.02em;color:#f0d49a;text-align:left}',
    /* Уважаем «уменьшить движение» в системе */
    '@media (prefers-reduced-motion:reduce){.ny-garland i,.ny-snow,.ny-snow::before,.ny-snow::after{animation:none}.ny-snow,.ny-snow::before,.ny-snow::after{opacity:.18}}',
    /* На телефонах — потише */
    '@media (max-width:640px){.ny-snow{opacity:.22}.ny-garland{height:20px}.ny-garland i{width:7px;height:10px;margin-top:5px}.ny-slogan{font-size:14px;text-align:center}}',
    /* Печать: декор убираем */
    '@media print{.ny-garland,.ny-snow{display:none}}'
  ].join('');
  d.head.appendChild(st);

  /* ---------- Гирлянда ---------- */
  var garland = d.createElement('div');
  garland.className = 'ny-garland';
  garland.setAttribute('aria-hidden', 'true');
  var count = 18;
  for (var i = 0; i < count; i++) garland.appendChild(d.createElement('i'));
  d.body.appendChild(garland);

  /* ---------- Снег ---------- */
  var snow = d.createElement('div');
  snow.className = 'ny-snow';
  snow.setAttribute('aria-hidden', 'true');
  d.body.appendChild(snow);

  /* ---------- Слоган: в первый экран, над «Music • Visuals • Emotions» ---------- */
  var slogan = d.createElement('p');
  slogan.className = 'ny-slogan';
  slogan.textContent = 'Зима создана для красивых историй — и волшебных кадров';
  var eyebrow = d.querySelector('.hero .eyebrow');
  if (eyebrow && eyebrow.parentNode) {
    eyebrow.parentNode.insertBefore(slogan, eyebrow);
  } else {
    var hero = d.querySelector('.hero .wrap') || d.querySelector('main') || d.body;
    hero.insertBefore(slogan, hero.firstChild);
  }
})();
