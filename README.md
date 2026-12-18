# LENA AI CREATOR

Сайт-портфолио: https://elenacet8-gif.github.io/lena-ai-creator/
GitHub Pages, ветка `main`, корень репозитория.

## Структура

- `index.html` — главная: первый экран, услуги (9 направлений), стоимость, портфолио, обо мне, как заказать, контакты и форма заявки.
- `assets/css/style.css` — оформление (чёрный / графит / золото).
- `assets/css/fonts.css` + `assets/fonts/` — локальные шрифты Playfair Display и Manrope (без внешних запросов).
- `assets/js/site.js` — меню, подсветка разделов, портфолио, контакты, отправка заявки.
- `assets/js/works.js` — список работ для портфолио (пустой — показывается блок «Портфолио пополняется»).
- `assets/img/` — оптимизированный портрет (WebP + JPG).
- `assets/img/works/` — кадры портфолио (4:5, WebP + JPG).
- `assets/audio/` — песни портфолио (MP3, 128 кбит/с).
- `assets/video/` — видеоролики портфолио (MP4, H.264 + AAC, обложка в `assets/img/works/`).
- `lead.js` — остаток прошлой версии (Cloudflare Pages Function), GitHub Pages его не использует.
- `image0.png` — исходный портрет; на сайте используются его сжатые копии из `assets/img/`.

## Заявки

Форма `#leadForm` отправляет JSON (name, contact, service, details, website) на Google Apps Script
(`APPS_SCRIPT_URL` в `assets/js/site.js`), откуда заявка приходит в Telegram.
**Адрес и состав полей не менять** — это действующая рабочая связка.

## Как добавить работу в портфолио

1. Фото — положить файл в `assets/img/works/`, в `assets/js/works.js` добавить объект `{ title, category, image, imageWebp, alt, note }`.
2. Песня — положить MP3 в `assets/audio/`, в `works.js` добавить объект `{ title, category: 'Песни', audio, alt, note }` — карточка покажет плеер.
3. Видео — положить MP4 в `assets/video/` (до ~20–30 МБ, H.264, 720p), обложку — в `assets/img/works/`, в `works.js` добавить объект `{ title, category: 'Видео', video, poster, alt, note }` (для горизонтального ролика добавить `wide: true` — карточка станет 16:9).
4. Категории: «Фотосессии», «Портреты», «Семья», «Видео», «Бизнес», «Песни», «Креатив». Фильтры появляются, когда категорий две и больше.

## Как добавить контакты

В `assets/js/site.js` заполнить массив `CONTACTS` — блок «Контакты» обновится сам.

Сейчас добавлена группа ВКонтакте: `{ label: 'ВКонтакте', value: 'Группа «Искусственный интеллект»', href: 'https://vk.ru/club243040549' }` — и ссылка в подвале сайта.
