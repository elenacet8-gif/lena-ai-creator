/* =============================================================
   ПОРТФОЛИО — данные работ.
   Добавьте объект в массив — карточка появится на сайте сама.
   Если массив пустой, на сайте показывается блок «Портфолио пополняется».

   Поля:
     title       — название работы (обязательно)
     category    — категория: «Фотосессии» | «Портреты» | «Семья» | «Видео» | «Бизнес» | «Музыка» | «Креатив»
     image       — путь к файлу JPG, например: 'assets/img/works/portfolio-01.jpg'
     imageWebp   — тот же кадр в WebP (необязательно, но быстрее грузится)
     alt         — короткое описание изображения (для незрячих и поиска)
     note        — подпись под названием (необязательно)
     link        — ссылка на видео/работу (необязательно)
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
];
