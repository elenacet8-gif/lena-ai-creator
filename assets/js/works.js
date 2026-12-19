/* =============================================================
   ПОРТФОЛИО — данные работ.
   Добавьте объект в массив — карточка появится на сайте сама.
   Если массив пустой, на сайте показывается блок «Портфолио пополняется».

   Поля:
     title       — название работы (обязательно). Для песен — название трека.
     category    — категория: «Фотосессии» | «Портреты» | «Семья» | «Видео» | «Бизнес» | «Песни» | «Креатив»
     image       — путь к файлу JPG, например: 'assets/img/works/portfolio-01.jpg'
     imageWebp   — тот же кадр в WebP (необязательно, но быстрее грузится)
     audio       — путь к файлу MP3: тогда карточка показывает плеер вместо фото
     alt         — короткое описание (для незрячих и поиска)
     note        — подпись под названием (необязательно)
     link        — ссылка на видео/работу (необязательно)
     ratio       — пропорции кадра, если карточка не 4:5, например '9 / 16' (необязательно)
   ============================================================= */
window.LENA_WORKS = [
  {
    title: 'Зимняя прогулка',
    category: 'Фотосессии',
    image: 'assets/img/works/01-zimnyaya-progulka.jpg',
    imageWebp: 'assets/img/works/01-zimnyaya-progulka.webp',
    alt: 'Коллаж: портрет женщины в меховой шубе и шапке с леденцовыми петушками на зимней улице',
    note: 'Меховая шуба, леденцовые петушки и огни фонарей'
  },
  {
    title: 'Время желанных подарков',
    category: 'Фотосессии',
    image: 'assets/img/works/02-vremya-zhelannyh-podarkov.jpg',
    imageWebp: 'assets/img/works/02-vremya-zhelannyh-podarkov.webp',
    alt: 'Новогодняя открытка: девушка с подарком у ёлки, надпись «Время желанных подарков!»',
    note: 'Новогодняя открытка с подарком, ёлкой и снеговиком'
  },
  {
    title: 'Новогодний портрет с козочкой',
    category: 'Фотосессии',
    image: 'assets/img/works/03-novogodniy-portret-s-kozochkoy.jpg',
    imageWebp: 'assets/img/works/03-novogodniy-portret-s-kozochkoy.webp',
    alt: 'Портрет девушки в жемчугах рядом с белой козочкой на фоне ёлки и снега',
    note: 'Жемчуг, мех и снег — настроение зимней сказки'
  },
  {
    title: 'Белое платье и снегопад',
    category: 'Фотосессии',
    image: 'assets/img/works/04-beloe-plate-i-sneg.jpg',
    imageWebp: 'assets/img/works/04-beloe-plate-i-sneg.webp',
    alt: 'Девушка в белом платье на снегу среди заснеженных елей',
    note: 'Съёмка в зимнем лесу у заснеженных елей'
  },
  {
    title: 'Тёплый свет среди елей',
    category: 'Фотосессии',
    image: 'assets/img/works/05-teplyy-svet-sredi-eley.jpg',
    imageWebp: 'assets/img/works/05-teplyy-svet-sredi-eley.webp',
    alt: 'Портрет девушки в белой шубе у заснеженной ели в тёплом свете',
    note: 'Белый мех и мягкое солнце зимнего утра'
  },
  {
    title: 'Кофе у окна',
    category: 'Фотосессии',
    image: 'assets/img/works/06-kofe-u-okna.jpg',
    imageWebp: 'assets/img/works/06-kofe-u-okna.webp',
    alt: 'Девушка в белом вязаном свитере и джинсах сидит у окна кофейни с чашкой кофе',
    note: 'Тёплый дневной свет, вязаный свитер и чашка кофе'
  },
  {
    title: 'Чёрное атласное платье',
    category: 'Фотосессии',
    image: 'assets/img/works/07-chernoe-atlasnoe-plate.jpg',
    imageWebp: 'assets/img/works/07-chernoe-atlasnoe-plate.webp',
    ratio: '9 / 16',
    alt: 'Девушка в чёрном атласном платье на тонких бретелях на тёмном фоне',
    note: 'Студийный портрет в полный рост'
  },
  {
    title: 'Плащ и город',
    category: 'Фотосессии',
    image: 'assets/img/works/08-plashch-i-gorod.jpg',
    imageWebp: 'assets/img/works/08-plashch-i-gorod.webp',
    ratio: '9 / 16',
    alt: 'Девушка в бежевом плаще, белом свитере и чёрных брюках идёт по улице',
    note: 'Прогулка по осенней улице в бежевом плаще'
  },
  {
    title: 'Серьга с жёлтым камнем',
    category: 'Фотосессии',
    image: 'assets/img/works/09-serezhka-s-zheltym-kamnem.jpg',
    imageWebp: 'assets/img/works/09-serezhka-s-zheltym-kamnem.webp',
    alt: 'Крупный план: профиль девушки и длинная серьга с жёлтым бриллиантом',
    note: 'Крупный план: блеск и детали'
  },
  {
    title: 'Neon Show',
    category: 'Фотосессии',
    image: 'assets/img/works/10-neon-show.jpg',
    imageWebp: 'assets/img/works/10-neon-show.webp',
    alt: 'Девушка в яркой розовой куртке и салатовых брюках на заснеженной улице, надпись Neon Show Pink Mood',
    note: 'Неон, снег и настроение Pink Mood'
  },
  {
    title: 'Улыбка крупным планом',
    category: 'Фотосессии',
    image: 'assets/img/works/11-ulybka-krupnym-planom.jpg',
    imageWebp: 'assets/img/works/11-ulybka-krupnym-planom.webp',
    alt: 'Крупный план улыбающейся девушки со светлыми волосами в белом топе',
    note: 'Тёплый свет и мягкая улыбка'
  },
  {
    title: 'Саня, с днём рождения!',
    category: 'Песни',
    audio: 'assets/audio/01-sanya-s-dnem-rozhdeniya.mp3',
    alt: 'Песня «Саня, с днём рождения!»',
    note: '3:08'
  },
  {
    title: 'Всё ради нас',
    category: 'Песни',
    audio: 'assets/audio/02-vse-radi-nas.mp3',
    alt: 'Песня «Всё ради нас»',
    note: '5:07'
  },
  {
    title: 'Мы громче грома',
    category: 'Песни',
    audio: 'assets/audio/03-my-gromche-groma.mp3',
    alt: 'Песня «Мы громче грома»',
    note: '4:15'
  },
  {
    title: 'В его глаза',
    category: 'Песни',
    audio: 'assets/audio/04-v-ego-glaza.mp3',
    alt: 'Песня «В его глаза»',
    note: '3:50'
  },
  {
    title: 'Аист летит',
    category: 'Песни',
    audio: 'assets/audio/05-aist-letit.mp3',
    alt: 'Песня «Аист летит»',
    note: '0:44'
  },
  {
    title: 'Трансформация кухни',
    category: 'Видео',
    video: 'assets/video/02-koncert.mp4',
    poster: 'assets/img/works/video-02-poster.jpg',
    alt: 'Трансформация кухни: видео до и после, 15 секунд',
    note: '0:15 · вертикальный формат'
  },
  {
    title: 'Концерт',
    category: 'Видео',
    video: 'assets/video/03-prezentaciya.mp4',
    poster: 'assets/img/works/video-03-poster.jpg',
    alt: 'Концертный видеоролик, 30 секунд',
    note: '0:30 · вертикальный формат'
  },
  {
    title: 'Реклама бренда',
    category: 'Видео',
    video: 'assets/video/04-reklama.mp4',
    poster: 'assets/img/works/video-04-poster.jpg',
    alt: 'Рекламный ролик бренда, 30 секунд',
    note: '0:30 · вертикальный формат'
  },
  {
    title: 'Презентация',
    category: 'Видео',
    video: 'assets/video/05-kuhnya.mp4',
    poster: 'assets/img/works/video-05-poster.jpg',
    wide: true,
    alt: 'Видеопрезентация, горизонтальное видео 31 секунда',
    note: '0:31 · горизонтальный формат'
  },
  {
    title: 'Короткое видео',
    category: 'Видео',
    video: 'assets/video/01-video.mp4',
    poster: 'assets/img/works/video-01-poster.jpg',
    alt: 'Вертикальный видеоролик LENA AI CREATOR, 30 секунд',
    note: '0:30 · вертикальный формат'
  },
];
