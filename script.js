/* =========================================================
   Селигер для Вас — Интерактив, плавное появление карточек,
   свайп-галерея и адаптивный виджет Bnovo
   ========================================================= */

const HOUSES = [
  {
    id: 'dom1',
    name: 'Дом с камином (№1)',
    category: '6+',
    capacity: 'До 6 гостей (до 10 по запросу)',
    shortCap: 'До 6 гостей · 3 комнаты',
    summary: 'Тёплый двухэтажный сруб с душой: живой дровяной камин, вид на озеро со второго этажа, своя беседка, казан и коптильня.',
    desc: 'Место, где домашний уют встречается с современным комфортом. Дом отлично хранит тепло зимой за счёт водяного отопления и камина, а летом дарит прохладу. Три отдельные комнаты, в которых комфортно разместятся 6 человек (а при желании — до 10).',
    floors: [
      { title: '1 этаж — сердце дома', text: 'Просторная спальня-гостиная с камином и диваном, кухня (газовая плита, холодильник, СВЧ, чайник, полный набор посуды), раздельный санузел.' },
      { title: '2 этаж — две спальни', text: 'Спальня с большой двуспальной кроватью и видом на озеро + вторая комната с удобным диваном и ТВ.' }
    ],
    tags: ['Живой камин', 'Вид на озеро', 'Беседка и мангал', 'Можно с питомцем'],
    note: 'По запросу ставим детскую кроватку, стульчик, духовку и тостер. На всех окнах москитные сетки.',
    photos: [
      'images/dom1/01.jpg', 'images/dom1/02.jpg', 'images/dom1/03.jpg', 'images/dom1/04.jpg',
      'images/dom1/05.jpg', 'images/dom1/06.jpg', 'images/dom1/07.jpg', 'images/dom1/08.jpg'
    ]
  },
  {
    id: 'dom3',
    name: 'Лесной дом (№3)',
    category: '6+',
    capacity: 'До 8 гостей (+2 доп. места)',
    shortCap: 'До 8 гостей · 3 комнаты',
    summary: 'Самый просторный двухэтажный коттедж на берегу озера для большой семьи или компании с печью-камином и духовкой.',
    desc: 'Большой уютный дом прямо на берегу Селигера — идеальное место для рыбалки, купания и отдыха компанией. Комбинированное отопление (водяное + печь-камин). Возможна аренда в 4-местном формате (используются спальни 2-го этажа).',
    floors: [
      { title: '1 этаж', text: 'Просторная кухня (газовая плита с духовкой, СВЧ, холодильник, ТВ), санузел с душевой кабиной, спальня-гостиная с двумя двуспальными кроватями, печью-камином и диваном.' },
      { title: '2 этаж', text: 'Спальня №1 с двуспальной кроватью и ТВ; спальня №2 с односпальной и полутораспальной кроватями.' }
    ],
    tags: ['До 8–10 гостей', 'Печь-камин', 'Плита с духовкой', 'Можно с питомцем'],
    note: 'Рядом с домом — собственная беседка с мангальной зоной, казан и коптильня.',
    photos: [
      'images/dom3/01.jpg', 'images/dom3/02.jpg', 'images/dom3/03.jpg', 'images/dom3/04.jpg',
      'images/dom3/05.jpg', 'images/dom3/06.jpg', 'images/dom3/07.jpg', 'images/dom3/08.jpg'
    ]
  },
  {
    id: 'dom5',
    name: 'Дом с балконом (№5)',
    category: '6+',
    capacity: 'До 6 гостей (до 7 по запросу)',
    shortCap: 'До 6 гостей · Балкон',
    summary: 'Двухэтажный бревенчатый коттедж с балконом для утреннего кофе с видом на спокойную гладь Селигера.',
    desc: 'Уютный дом из натурального бревна, где пахнет деревом и тишиной. Создан для душевного семейного отдыха на полуострове в окружении берёз.',
    floors: [
      { title: '1 этаж', text: 'Кухня-гостиная с индукционной плитой, холодильником, СВЧ, ТВ, обеденной зоной и двуспальным диваном; санузел с душевой кабиной.' },
      { title: '2 этаж — выход на балкон', text: 'Спальня с двуспальной кроватью, креслом-кроватью и ТВ + вторая спальня с двумя односпальными кроватями и балконом с видом на озеро.' }
    ],
    tags: ['Балкон с видом', 'Индукционная плита', 'Натуральное бревно', 'Можно с питомцем'],
    note: 'У дома своя мангальная зона и беседка. Духовку и тостер приносим по вашему желанию.',
    photos: [
      'images/dom5/01.jpg', 'images/dom5/02.jpg', 'images/dom5/03.jpg', 'images/dom5/04.jpg',
      'images/dom5/05.jpg', 'images/dom5/06.jpg', 'images/dom5/07.jpg', 'images/dom5/08.jpg'
    ]
  },
  {
    id: 'dom2',
    name: 'Дом с двумя спальнями (№2)',
    category: '4',
    capacity: 'До 4 гостей (+1 ребёнок)',
    shortCap: 'До 4 гостей · 2 спальни',
    summary: 'Комфортный двухэтажный семейный коттедж с водяным отоплением, кухней-гостиной и двумя изолированными спальнями.',
    desc: 'Отличный вариант для семьи с детьми или пары друзей в любое время года: зимой тепло благодаря водяному отоплению, а летом приятно свежо от близости озера.',
    floors: [
      { title: '1 этаж', text: 'Кухня-гостиная (газовая плита, холодильник, СВЧ, чайник, посуда), обеденный стол, диван, ТВ Триколор, санузел с душевой кабиной.' },
      { title: '2 этаж', text: 'Спальня 1: двуспальная кровать + детская кровать 160 см и ТВ. Спальня 2: односпальная и полутораспальная кровати.' }
    ],
    tags: ['2 спальни', 'Детское место', 'Водяное отопление', 'Можно с питомцем'],
    note: 'Рядом своя беседка, мангал, казан и коптильня. Москитные сетки на всех окнах.',
    photos: [
      'images/dom2/01.jpg', 'images/dom2/02.jpg', 'images/dom2/03.jpg', 'images/dom2/04.jpg',
      'images/dom2/05.jpg', 'images/dom2/06.jpg', 'images/dom2/07.jpg', 'images/dom2/08.jpg'
    ]
  },
  {
    id: 'dom4',
    name: 'Дом Шале (№4)',
    category: '4',
    capacity: 'До 4 гостей',
    shortCap: 'До 4 гостей · Шале',
    summary: 'Атмосферное бревенчатое шале у воды с печью-камином, уютной кроватью в нише и видом на зеркальную гладь озера.',
    desc: 'Сруб из натурального бревна с живой печью-камином — идеально для романтического уик-энда или камерного семейного отдыха вдали от суеты.',
    floors: [
      { title: 'Планировка шале', text: 'Двуспальная кровать в уютной нише, зона отдыха с диваном, печью-камином и ТВ, обеденный стол для настольных игр.' },
      { title: 'Кухня и удобства', text: 'Газовая плита, холодильник, СВЧ, электрочайник, полный набор посуды, санузел с душевой кабиной и горячей водой.' }
    ],
    tags: ['Печь-камин', 'У самого озера', 'Кровать в нише', 'Можно с питомцем'],
    note: 'Важно: в доме Шале нет возможности установить детскую кроватку.',
    photos: [
      'images/dom4/01.jpg', 'images/dom4/02.jpg', 'images/dom4/03.jpg', 'images/dom4/04.jpg',
      'images/dom4/05.jpg', 'images/dom4/06.jpg', 'images/dom4/07.jpg', 'images/dom4/08.jpg'
    ]
  },
  {
    id: 'dom6',
    name: 'Дом «Орех» (№6)',
    category: '4',
    capacity: 'До 4 гостей · 1 спальня',
    shortCap: 'До 4 гостей · 1 этаж',
    summary: 'Тёплый одноэтажный бревенчатый дом рядом с водой — без лестниц, с отдельной спальней и гостиной с диваном.',
    desc: 'Одноэтажный дом в стиле шале действительно напоминает орех — всё самое уютное и ценное внутри. Удобен для семей с малышами или гостей, которым комфортнее без лестниц.',
    floors: [
      { title: 'Спальня и гостиная', text: 'Отдельная спальня с двуспальной кроватью и ТВ + гостиная с обеденной зоной и раскладным двуспальным диваном.' },
      { title: 'Кухня и санузел', text: 'Газовая плита, холодильник, СВЧ, чайник, полный комплект посуды, санузел с душевой кабиной и горячей водой.' }
    ],
    tags: ['Один этаж', 'Отдельная спальня', 'Рядом с водой', 'Можно с питомцем'],
    note: 'У дома своя беседка с мангалом, казан и коптильня. Москитные сетки на окнах.',
    photos: [
      'images/dom6/01.jpg', 'images/dom6/02.jpg', 'images/dom6/03.jpg', 'images/dom6/04.jpg',
      'images/dom6/05.jpg', 'images/dom6/06.jpg', 'images/dom6/07.jpg', 'images/dom6/08.jpg'
    ]
  },
  {
    id: 'loft',
    name: 'Двухместный лофт',
    category: '2',
    capacity: 'Для 2 гостей',
    shortCap: 'На двоих · Свой вход',
    summary: 'Стильный камерный номер для двоих со своим отдельным входом, мини-кухней и панорамным ощущением уединения.',
    desc: 'Идеальный формат для романтической поездки на Селигер вдвоём или спокойного отдыха на рыбалке. Отдельный вход, уютный современный интерьер, мини-кухня и собственный санузел.',
    floors: [
      { title: 'Пространство для двоих', text: 'Удобная двуспальная кровать, зона отдыха с ТВ, собственный отдельный вход с территории.' },
      { title: 'Кухня и удобства', text: 'Оборудованная мини-кухня для завтраков и ужинов, холодильник, санузел с душем и горячей водой.' }
    ],
    tags: ['Для пары', 'Отдельный вход', 'Мини-кухня', 'Без питомцев'],
    note: 'Обратите внимание: в двухместных лофтах размещение с домашними животными не предусмотрено.',
    photos: [
      'images/loft/01.jpg', 'images/loft/02.jpg', 'images/loft/03.jpg', 'images/loft/04.jpg',
      'images/loft/05.jpg', 'images/loft/06.jpg', 'images/loft/07.jpg', 'images/loft/08.jpg'
    ]
  }
];

const SEASONS = {
  summer: {
    title: 'Лето на полуострове: вода, рыбалка и белые берёзы',
    desc: 'Селигерский край называют Карелией средней полосы. Проснуться под пение птиц, искупаться с собственного берега, выйти на лодке за судаком или щукой, а вечером закоптить свежий улов прямо у беседки.',
    bullets: [
      'Рыбалка на 30 видов рыб: лещ, судак, щука, окунь прямо с берега или лодки',
      'Купание на тихом полуострове, где вода с двух сторон',
      'Велопрогулки, походы в лес за грибами и ягодами, маршруты к Ниловой Пустыни и Истоку Волги',
      'Собственная беседка, мангал, казан и коптильня рядом с домом'
    ],
    photos: [
      'images/summer/01.jpg', 'images/summer/02.jpg', 'images/summer/03.jpg',
      'images/fishing/01.jpg', 'images/summer/04.jpg', 'images/summer/05.jpg'
    ]
  },
  winter: {
    title: 'Зима и межсезонье: треск камина и жаркая баня',
    desc: 'Когда город устаёт от серости и суеты, зимний Селигер дарит звенящую тишину, пушистый снег и особую магию тёплого бревенчатого дома. Все наши коттеджи с водяным отоплением и дровяными каминами.',
    bullets: [
      'Настоящие печи-камины и водяное отопление — в домах тепло даже в сильные морозы',
      'Русская баня на дровах с обтиранием свежим снегом и комнатой отдыха',
      'Подлёдная зимняя рыбалка на Селигере в шаговой доступности от крыльца',
      'Семейный Новый год, тихие выходные и полная цифровая перезагрузка'
    ],
    photos: [
      'images/winter/01.jpg', 'images/winter/02.jpg', 'images/winter/03.jpg',
      'images/winter/04.jpg', 'images/winter/05.jpg', 'images/winter/06.jpg'
    ]
  }
};

const BANYA_GALLERY = {
  name: 'Русская баня на дровах',
  capacity: 'Парная · Комната отдыха · Выход к озеру',
  desc: 'Традиционная русская баня на настоящих дровах. Для тела — мягкий пар, веники, теннисный стол и купание в Селигере (или растирание снегом зимой). Для души — уютная комната отдыха, тёплое общение и караоке.',
  floors: [
    { title: 'Что внутри', text: 'Настоящая дровяная печь, просторная парная, душевая, комната отдыха со столом, настольный теннис и караоке.' }
  ],
  tags: ['Дровяная печь', 'Настольный теннис', 'Караоке', 'Выход к воде'],
  note: 'Заказать растопку бани можно при бронировании дома или напрямую у администратора.',
  photos: [
    'images/banya/01.jpg', 'images/banya/02.jpg', 'images/banya/03.jpg',
    'images/banya/04.jpg', 'images/banya/05.jpg', 'images/banya/06.jpg'
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndDrawer();
  initHeroSlider();
  initQuickForm();
  initScrollReveal();
  initHousesCatalog();
  initSeasonsTabs();
  initBanyaSection();
  initModal();
  initBnovoWidget();
});

/* =========================================================
   ШАПКА И МОБИЛЬНОЕ МЕНЮ
   ========================================================= */
function initHeaderAndDrawer() {
  const header = document.getElementById('siteHeader');
  const burger = document.getElementById('burgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');
  const backdrop = document.getElementById('drawerBackdrop');

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggleDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  };

  burger.addEventListener('click', () => toggleDrawer(true));
  closeBtn.addEventListener('click', () => toggleDrawer(false));
  backdrop.addEventListener('click', () => toggleDrawer(false));
  drawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });
}

/* =========================================================
   СЛАЙДЕР НА ПЕРВОМ ЭКРАНЕ
   ========================================================= */
function initHeroSlider() {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const goTo = (index) => {
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');
  };

  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.slide));
      restart();
    });
  });

  restart();
}

/* =========================================================
   ПАНЕЛЬ БЫСТРОГО ПОДБОРА И СТЕППЕР ГОСТЕЙ
   ========================================================= */
let currentGuests = 4;

function pluralGuests(n) {
  if (n === 1) return '1 гость';
  if (n >= 2 && n <= 4) return `${n} гостя`;
  return `${n} гостей`;
}

function initQuickForm() {
  const checkin = document.getElementById('qCheckin');
  const checkout = document.getElementById('qCheckout');
  const minus = document.getElementById('guestMinus');
  const plus = document.getElementById('guestPlus');
  const valEl = document.getElementById('guestVal');
  const houseSel = document.getElementById('qHouse');
  const form = document.getElementById('heroQuickForm');

  // Ставим дефолтные даты (завтра + 3 ночи)
  const today = new Date();
  const d1 = new Date(today.getTime() + 86400000 * 3);
  const d2 = new Date(today.getTime() + 86400000 * 6);
  const fmt = (d) => d.toISOString().split('T')[0];

  checkin.min = fmt(today);
  checkin.value = fmt(d1);
  checkout.min = fmt(d1);
  checkout.value = fmt(d2);

  checkin.addEventListener('change', () => {
    if (checkout.value <= checkin.value) {
      const next = new Date(new Date(checkin.value).getTime() + 86400000 * 2);
      checkout.value = fmt(next);
    }
    checkout.min = checkin.value;
    updateDirectSummary();
  });

  checkout.addEventListener('change', updateDirectSummary);
  houseSel.addEventListener('change', updateDirectSummary);

  minus.addEventListener('click', () => {
    if (currentGuests > 1) {
      currentGuests -= 1;
      valEl.textContent = pluralGuests(currentGuests);
      updateDirectSummary();
    }
  });

  plus.addEventListener('click', () => {
    if (currentGuests < 10) {
      currentGuests += 1;
      valEl.textContent = pluralGuests(currentGuests);
      updateDirectSummary();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    updateDirectSummary();

    const chosen = houseSel.value;
    if (chosen === 'all') {
      // Фильтруем каталог под число гостей и мягко прокручиваем к домам или к бронированию
      let filterKey = 'all';
      if (currentGuests <= 2) filterKey = '2';
      else if (currentGuests <= 4) filterKey = '4';
      else filterKey = '6+';
      activateFilter(filterKey);
      document.getElementById('houses').scrollIntoView({ behavior: 'smooth' });
    } else {
      selectHouseForBooking(chosen);
    }
  });

  updateDirectSummary();
}

function formatRuDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

function updateDirectSummary(forcedHouseName) {
  const checkin = document.getElementById('qCheckin')?.value;
  const checkout = document.getElementById('qCheckout')?.value;
  const houseSel = document.getElementById('qHouse');
  const summaryEl = document.getElementById('requestSummary');
  const waBtn = document.getElementById('waDirectBtn');
  const hintEl = document.getElementById('selectedHouseHint');

  let houseLabel = forcedHouseName;
  if (!houseLabel && houseSel) {
    houseLabel = houseSel.value === 'all' ? 'подходящий дом' : houseSel.options[houseSel.selectedIndex].text;
  }

  const datesTxt = checkin && checkout ? `с ${formatRuDate(checkin)} по ${formatRuDate(checkout)}` : 'на удобные даты';
  const guestsTxt = pluralGuests(currentGuests);

  if (summaryEl) {
    summaryEl.innerHTML = `<strong>Ваш запрос:</strong> ${houseLabel}, ${guestsTxt}, ${datesTxt}`;
  }
  if (hintEl && forcedHouseName) {
    hintEl.textContent = forcedHouseName;
  }
  if (waBtn) {
    const msg = `Здравствуйте! Хотим уточнить свободные даты и стоимость в «Селигер для Вас»: ${houseLabel}, ${guestsTxt}, ${datesTxt}.`;
    waBtn.href = `https://wa.me/79251493738?text=${encodeURIComponent(msg)}`;
  }
}

function selectHouseForBooking(houseId) {
  const h = HOUSES.find((item) => item.id === houseId);
  const houseSel = document.getElementById('qHouse');
  if (houseSel && h) houseSel.value = h.id;
  updateDirectSummary(h ? h.name : undefined);
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

/* =========================================================
   КАТАЛОГ ДОМОВ С ПЛАВНЫМ КАСКАДНЫМ ПОЯВЛЕНИЕМ КАРТОЧЕК
   ========================================================= */
let catalogVisibleInViewport = false;
let currentFilter = 'all';

function initHousesCatalog() {
  const grid = document.getElementById('housesGrid');
  const pills = document.querySelectorAll('.filter-pill');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activateFilter(pill.dataset.filter);
    });
  });

  // Отслеживаем появление секции каталога в зоне видимости, чтобы карточки плавно выплыли по очереди
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          catalogVisibleInViewport = true;
          revealCardsInGrid();
          obs.disconnect();
        }
      });
    }, { threshold: 0.08 });
    obs.observe(grid);
  } else {
    catalogVisibleInViewport = true;
  }

  renderHouses('all', false);
}

function activateFilter(filterKey) {
  currentFilter = filterKey;
  document.querySelectorAll('.filter-pill').forEach((p) => {
    const active = p.dataset.filter === filterKey;
    p.classList.toggle('is-active', active);
    p.setAttribute('aria-selected', String(active));
  });
  renderHouses(filterKey, true);
}

function renderHouses(filterKey, animateImmediately) {
  const grid = document.getElementById('housesGrid');
  const items = filterKey === 'all' ? HOUSES : HOUSES.filter((h) => h.category === filterKey);

  grid.innerHTML = '';

  items.forEach((house, idx) => {
    const card = document.createElement('article');
    card.className = 'house-card';
    card.style.setProperty('--card-delay', `${idx * 85}ms`);

    const tagsHtml = house.tags
      .map((t, i) => `<span class="h-tag${i === 0 ? ' is-warm' : ''}">${t}</span>`)
      .join('');

    card.innerHTML = `
      <div class="house-media" data-open="${house.id}" role="button" tabindex="0" aria-label="Открыть фото и описание: ${house.name}">
        <img src="${house.photos[0]}" alt="${house.name}" class="house-img graded-photo" loading="lazy">
        <div class="house-media-grad"></div>
        <span class="house-cap-badge">${house.shortCap}</span>
        <span class="house-photo-count">${house.photos.length} фото ↗</span>
      </div>
      <div class="house-body">
        <h3 class="house-title">${house.name}</h3>
        <p class="house-summary">${house.summary}</p>
        <div class="house-tags">${tagsHtml}</div>
        <div class="house-footer">
          <button type="button" class="house-more-btn" data-open="${house.id}">Подробнее и фото →</button>
          <button type="button" class="btn btn-primary house-book-btn" data-book="${house.id}">Даты</button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Навешиваем клики на карточки
  grid.querySelectorAll('[data-open]').forEach((el) => {
    const open = () => openHouseModal(el.dataset.open);
    el.addEventListener('click', open);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    }
  });

  grid.querySelectorAll('[data-book]').forEach((btn) => {
    btn.addEventListener('click', () => selectHouseForBooking(btn.dataset.book));
  });

  if (animateImmediately || catalogVisibleInViewport) {
    requestAnimationFrame(() => revealCardsInGrid());
  }
}

function revealCardsInGrid() {
  document.querySelectorAll('#housesGrid .house-card').forEach((card) => {
    card.classList.add('is-visible');
  });
}

/* =========================================================
   ПЕРЕКЛЮЧАТЕЛЬ СЕЗОНОВ (ЛЕТО / ЗИМА)
   ========================================================= */
function initSeasonsTabs() {
  const tabs = document.querySelectorAll('.season-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderSeason(tab.dataset.season);
    });
  });
  renderSeason('summer');
}

function renderSeason(key) {
  const data = SEASONS[key];
  const stage = document.getElementById('seasonStage');
  if (!data || !stage) return;

  const bulletsHtml = data.bullets.map((b) => `<li>${b}</li>`).join('');
  const photosHtml = data.photos
    .map((src, i) => `
      <div class="season-photo-tile" data-season-idx="${i}">
        <img src="${src}" alt="${data.title} — фото ${i + 1}" class="graded-photo" loading="lazy">
      </div>
    `)
    .join('');

  stage.innerHTML = `
    <div class="season-copy">
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
      <ul class="season-bullets">${bulletsHtml}</ul>
      <a href="#booking" class="btn btn-primary">Выбрать даты отдыха</a>
    </div>
    <div class="season-mosaic">${photosHtml}</div>
  `;

  stage.querySelectorAll('.season-photo-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      openCustomGallery({
        name: data.title,
        capacity: key === 'summer' ? 'Летний сезон на Селигере' : 'Зима и межсезонье',
        desc: data.desc,
        floors: [],
        tags: key === 'summer' ? ['Рыбалка', 'Купание', 'Лодки', 'Полуостров'] : ['Камин', 'Баня на дровах', 'Зимняя рыбалка', 'Тишина'],
        note: 'Все коттеджи оборудованы водяным отоплением и принимают гостей круглый год.',
        photos: data.photos
      }, Number(tile.dataset.seasonIdx));
    });
  });
}

/* =========================================================
   СЕКЦИЯ БАНИ
   ========================================================= */
function initBanyaSection() {
  const mainImg = document.getElementById('banyaMainImg');
  const thumbs = document.querySelectorAll('.banya-thumb');
  let activeIdx = 0;

  thumbs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('is-active'));
      btn.classList.add('is-active');
      mainImg.src = btn.dataset.src;
      activeIdx = idx;
    });
  });

  document.getElementById('openBanyaLightbox')?.addEventListener('click', () => openCustomGallery(BANYA_GALLERY, activeIdx));
  document.getElementById('openBanyaGalleryBtn')?.addEventListener('click', () => openCustomGallery(BANYA_GALLERY, 0));
}

/* =========================================================
   МОДАЛЬНОЕ ОКНО + СВАЙП-ГАЛЕРЕЯ
   ========================================================= */
let modalPhotos = [];
let modalIndex = 0;
let modalHouseId = null;

function initModal() {
  const modal = document.getElementById('houseModal');
  const closeBtn = document.getElementById('modalClose');
  const backdrop = document.getElementById('modalBackdrop');
  const prevBtn = document.getElementById('lbPrev');
  const nextBtn = document.getElementById('lbNext');
  const stage = document.getElementById('lbStage');
  const bookBtn = document.getElementById('modalBookBtn');

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  prevBtn.addEventListener('click', () => setModalPhoto(modalIndex - 1));
  nextBtn.addEventListener('click', () => setModalPhoto(modalIndex + 1));

  bookBtn.addEventListener('click', () => {
    close();
    if (modalHouseId) selectHouseForBooking(modalHouseId);
    else document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') setModalPhoto(modalIndex - 1);
    if (e.key === 'ArrowRight') setModalPhoto(modalIndex + 1);
  });

  // Свайп на телефоне
  let startX = 0;
  stage.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      setModalPhoto(dx < 0 ? modalIndex + 1 : modalIndex - 1);
    }
  }, { passive: true });
}

function openHouseModal(houseId) {
  const house = HOUSES.find((h) => h.id === houseId);
  if (!house) return;
  modalHouseId = house.id;
  openCustomGallery(house, 0);
}

function openCustomGallery(item, startIndex = 0) {
  const modal = document.getElementById('houseModal');
  if (!item.id) modalHouseId = null;

  modalPhotos = item.photos;
  document.getElementById('modalBadge').textContent = item.capacity;
  document.getElementById('modalTitle').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalNote').textContent = item.note || '';

  const floorsEl = document.getElementById('modalFloors');
  floorsEl.innerHTML = (item.floors || [])
    .map((f) => `<div class="lb-floor-box"><strong>${f.title}</strong>${f.text}</div>`)
    .join('');

  const tagsEl = document.getElementById('modalTags');
  tagsEl.innerHTML = (item.tags || [])
    .map((t) => `<span class="h-tag">${t}</span>`)
    .join('');

  const thumbsEl = document.getElementById('lbThumbs');
  thumbsEl.innerHTML = modalPhotos
    .map((src, i) => `
      <button type="button" class="lb-thumb${i === startIndex ? ' is-active' : ''}" data-idx="${i}" aria-label="Фото ${i + 1}">
        <img src="${src}" alt="" class="graded-photo" loading="lazy">
      </button>
    `)
    .join('');

  thumbsEl.querySelectorAll('.lb-thumb').forEach((btn) => {
    btn.addEventListener('click', () => setModalPhoto(Number(btn.dataset.idx)));
  });

  setModalPhoto(startIndex);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function setModalPhoto(idx) {
  if (!modalPhotos.length) return;
  modalIndex = (idx + modalPhotos.length) % modalPhotos.length;
  const img = document.getElementById('lbMainImg');
  img.src = modalPhotos[modalIndex];
  img.alt = `${document.getElementById('modalTitle').textContent} — фото ${modalIndex + 1}`;
  document.getElementById('lbCounter').textContent = `${modalIndex + 1} / ${modalPhotos.length}`;

  document.querySelectorAll('#lbThumbs .lb-thumb').forEach((b, i) => {
    b.classList.toggle('is-active', i === modalIndex);
  });
}

/* =========================================================
   СКРОЛЛ-АНИМАЦИЯ СЕКЦИЙ
   ========================================================= */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  items.forEach((el) => observer.observe(el));
}

/* =========================================================
   ОФИЦИАЛЬНЫЙ ВИДЖЕТ BNOVO (С ПРАВИЛЬНЫМ МОБИЛЬНЫМ РЕЖИМОМ!)
   ========================================================= */
function initBnovoWidget() {
  const mount = () => {
    if (typeof window.BookingIframe !== 'function') return false;
    const isMob = window.innerWidth <= 768 ? '1' : '0';
    try {
      const widget = new window.BookingIframe({
        html_id: 'booking_iframe',
        uid: 'f79c0d51-bf98-4cee-b435-6e014db6ff08',
        lang: 'ru',
        width: 'auto',
        height: 'auto',
        rooms: '',
        IsMobile: isMob,
        scroll_to_rooms: '0'
      });
      widget.init();
      return true;
    } catch (e) {
      return false;
    }
  };

  if (!mount()) {
    let attempts = 0;
    const iv = setInterval(() => {
      attempts += 1;
      if (mount() || attempts > 20) clearInterval(iv);
    }, 300);
  }
}
