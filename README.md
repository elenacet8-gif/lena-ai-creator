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
- `lead.js` — остаток прошлой версии (Cloudflare Pages Function), GitHub Pages его не использует.
- `image0.png` — исходный портрет; на сайте используются его сжатые копии из `assets/img/`.

## Заявки

Форма `#leadForm` отправляет JSON (name, contact, service, details, website) на Google Apps Script
(`APPS_SCRIPT_URL` в `assets/js/site.js`), откуда заявка приходит в Telegram.
**Адрес и состав полей не менять** — это действующая рабочая связка.

## Как добавить работу в портфолио

1. Положить файл в `assets/img/works/`.
2. В `assets/js/works.js` добавить объект `{ title, category, image, alt, note }`.
3. Категории: «Портреты», «Семья», «Видео», «Бизнес», «Музыка», «Креатив».

## Как добавить контакты

В `assets/js/site.js` заполнить массив `CONTACTS` — блок «Контакты» обновится сам.
