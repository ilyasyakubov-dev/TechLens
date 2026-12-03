(() => {
  'use strict';

  const KEYS = {
    theme: 'catalog:theme',
    favorites: 'catalog:favorites',
    compare: 'catalog:compare',
    saved: 'catalog:saved',
    updates: 'catalog:updates',
    lang: 'catalog:lang'
  };
  const MAX_COMPARE = 3;
  const TABS = ['catalog', 'compare', 'favorites', 'saved'];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {}
    }
  };

  /* ================= I18N: RU | UZ | EN ================= */
  const LANGS = ['ru', 'uz', 'en'];
  const LOCALES = { ru: 'ru-RU', uz: 'uz-UZ', en: 'en-US' };

  const I18N = {
    ru: {
      docTitle: 'Каталог-TechLens',
      metaDesc: 'Каталог смартфонов, ноутбуков и наушников с удобным сравнением характеристик.',
      skip: 'Перейти к каталогу',
      logoAria: 'Каталог-TechLens — на главную',
      logoText: 'TechLens',
      langAria: 'Язык интерфейса',
      skyAria: 'Сменить тему: Солнце и Луна',
      searchLabel: 'Поиск по названию',
      searchPh: 'Найти устройство по названию',
      navAria: 'Основная навигация',
      tabCatalog: 'Каталог',
      tabCompare: 'Сравнение',
      tabFavorites: 'Избранное',
      tabSaved: 'Сохранённые подборки',
      compareCounterAria: 'Выбрано для сравнения',
      favCounterAria: 'Товаров в избранном',
      catsAria: 'Категории',
      all: 'Все',
      smartphones: 'Смартфоны',
      laptops: 'Ноутбуки',
      headphones: 'Наушники',
      sortLabel: 'Сортировка',
      sortPopular: 'По популярности',
      sortAsc: 'Дешевле',
      sortDesc: 'Дороже',
      pageTitle: 'Каталог техники',
      found: 'Найдено: {n} {u}',
      emptyTitle: 'Ничего не найдено',
      emptyText: 'Измените запрос или выберите другую категорию.',
      resetFilters: 'Сбросить фильтры',
      cat_smartphones: 'Смартфон',
      cat_laptops: 'Игровой ноутбук',
      cat_headphones: 'Наушники',
      cardCompare: 'К сравнению',
      updateBadge: 'Вышло обновление!',
      updateBadgeAria: 'Вышло обновление для {name}. Открыть описание',
      favAdd: 'Добавить в избранное: {name}',
      favRemove: 'Убрать из избранного: {name}',
      compareTitle: 'Сравнение устройств',
      compareHint: 'Выберите от 2 до 3 устройств в каталоге.',
      clearSel: 'Очистить выбор',
      compareEmptyTitle: 'Пока нечего сравнивать',
      compareEmptyText: 'Отметьте «К сравнению» минимум у двух устройств.',
      goCatalog: 'Перейти в каталог',
      tableCaption: 'Сравнение характеристик выбранных устройств',
      rowSpec: 'Характеристика',
      rowPrice: 'Цена',
      rowDisplay: 'Экран / излучатели',
      rowProcessor: 'Процессор / чип',
      rowRam: 'Оперативная память',
      rowStorage: 'Накопитель',
      rowBattery: 'Батарея',
      rowWeight: 'Вес',
      rowFeatures: 'Особенности',
      remove: 'Убрать',
      removeAria: 'Убрать из сравнения: {name}',
      saveLabel: 'Название подборки',
      saveNamePh: 'Например, «Флагманы осени»',
      saveBtn: 'Сохранить сравнение',
      favTitle: 'Избранное',
      favEmptyTitle: 'В избранном пусто',
      favEmptyText: 'Нажмите на сердечко на карточке, чтобы сохранить устройство.',
      savedTitle: 'Сохранённые подборки',
      savedEmptyTitle: 'Подборок пока нет',
      savedEmptyText: 'Сравните устройства и сохраните результат под своим названием.',
      load: 'Загрузить',
      del: 'Удалить',
      savedAt: 'Сохранено: {date}',
      devGone: 'Устройства недоступны',
      footer: '© Каталог-TechLens. Демонстрационный проект.',
      close: 'Закрыть',
      modalOk: 'Понятно',
      updDate: 'Дата выхода: {date}',
      compareMax: 'Можно сравнивать не более {n} устройств',
      favAdded: '«{name}» добавлен в избранное',
      favRemoved: '«{name}» удалён из избранного',
      needTwo: 'Выберите минимум два устройства для сравнения.',
      needName: 'Введите название подборки.',
      savedUpd: 'Подборка «{name}» обновлена.',
      savedNew: 'Подборка «{name}» сохранена.',
      toastSaved: 'Сохранено',
      toastSavedMsg: 'Подборка «{name}» доступна во вкладке «Сохранённые подборки»',
      partialGone: 'Часть устройств из подборки больше недоступна',
      loaded: 'Загружена подборка «{name}»',
      deleted: 'Подборка «{name}» удалена'
    },
    uz: {
      docTitle: 'TechLens — katalog',
      metaDesc: 'Smartfonlar, noutbuklar va quloqchinlar katalogi: xususiyatlarni qulay taqqoslash.',
      skip: 'Katalogga oʻtish',
      logoAria: 'Texnika TechLens katalogi — bosh sahifa',
      logoText: 'TechLens',
      langAria: 'Interfeys tili',
      skyAria: 'Mavzuni almashtirish: Quyosh va Oy',
      searchLabel: 'Nomi boʻyicha qidirish',
      searchPh: 'Qurilmani nomi boʻyicha toping',
      navAria: 'Asosiy navigatsiya',
      tabCatalog: 'Katalog',
      tabCompare: 'Taqqoslash',
      tabFavorites: 'Sevimlilar',
      tabSaved: 'Saqlangan tanlovlar',
      compareCounterAria: 'Taqqoslash uchun tanlangan',
      favCounterAria: 'Sevimlilardagi mahsulotlar',
      catsAria: 'Toifalar',
      all: 'Barchasi',
      smartphones: 'Smartfonlar',
      laptops: 'Noutbuklar',
      headphones: 'Quloqchinlar',
      sortLabel: 'Tartiblash',
      sortPopular: 'Mashhurligi boʻyicha',
      sortAsc: 'Arzonroq',
      sortDesc: 'Qimmatroq',
      pageTitle: 'Texnika katalogi',
      found: 'Topildi: {n} ta {u}',
      emptyTitle: 'Hech narsa topilmadi',
      emptyText: 'Qidiruv soʻrovini oʻzgartiring yoki boshqa toifani tanlang.',
      resetFilters: 'Filtrlarni tozalash',
      cat_smartphones: 'Smartfon',
      cat_laptops: 'Oʻyin noutbuki',
      cat_headphones: 'Quloqchin',
      cardCompare: 'Taqqoslashga',
      updateBadge: 'Yangilanish chiqdi!',
      updateBadgeAria: '{name} uchun yangilanish chiqdi. Tavsifni ochish',
      favAdd: 'Sevimlilarga qoʻshish: {name}',
      favRemove: 'Sevimlilardan olib tashlash: {name}',
      compareTitle: 'Qurilmalarni taqqoslash',
      compareHint: 'Katalogdan 2 tadan 3 tagacha qurilmani tanlang.',
      clearSel: 'Tanlovni tozalash',
      compareEmptyTitle: 'Hozircha taqqoslaydigan narsa yoʻq',
      compareEmptyText: 'Kamida ikkita qurilmaga «Taqqoslashga» belgisini qoʻying.',
      goCatalog: 'Katalogga oʻtish',
      tableCaption: 'Tanlangan qurilmalar xususiyatlarini taqqoslash',
      rowSpec: 'Xususiyat',
      rowPrice: 'Narxi',
      rowDisplay: 'Ekran / dinamiklar',
      rowProcessor: 'Protsessor / chip',
      rowRam: 'Operativ xotira',
      rowStorage: 'Doimiy xotira',
      rowBattery: 'Batareya',
      rowWeight: 'Ogʻirligi',
      rowFeatures: 'Xususiyatlari',
      remove: 'Olib tashlash',
      removeAria: 'Taqqoslashdan olib tashlash: {name}',
      saveLabel: 'Tanlov nomi',
      saveNamePh: 'Masalan, «Kuz flagmanlari»',
      saveBtn: 'Taqqoslashni saqlash',
      favTitle: 'Sevimlilar',
      favEmptyTitle: 'Sevimlilar boʻsh',
      favEmptyText: 'Qurilmani sevimlilarga qoʻshish uchun kartochkadagi yurakchani bosing.',
      savedTitle: 'Saqlangan tanlovlar',
      savedEmptyTitle: 'Tanlovlar hozircha yoʻq',
      savedEmptyText: 'Qurilmalarni taqqoslang va natijani oʻz nomingiz bilan saqlang.',
      load: 'Yuklash',
      del: 'Oʻchirish',
      savedAt: 'Saqlangan: {date}',
      devGone: 'Qurilmalar mavjud emas',
      footer: '© TechLens katalogi. Demo loyiha.',
      close: 'Yopish',
      modalOk: 'Tushunarli',
      updDate: 'Chiqarilgan sana: {date}',
      compareMax: 'Bir vaqtda {n} tadan ortiq qurilmani taqqoslab boʻlmaydi',
      favAdded: '«{name}» sevimlilarga qoʻshildi',
      favRemoved: '«{name}» sevimlilardan olib tashlandi',
      needTwo: 'Taqqoslash uchun kamida ikkita qurilmani tanlang.',
      needName: 'Tanlov nomini kiriting.',
      savedUpd: '«{name}» tanlovi yangilandi.',
      savedNew: '«{name}» tanlovi saqlandi.',
      toastSaved: 'Saqlandi',
      toastSavedMsg: '«{name}» tanlovi «Saqlangan tanlovlar» boʻlimida mavjud',
      partialGone: 'Tanlovdagi ayrim qurilmalar endi mavjud emas',
      loaded: 'Tanlov yuklandi: «{name}»',
      deleted: '«{name}» tanlovi oʻchirildi'
    },
    en: {
      docTitle: 'TechLens Catalog',
      metaDesc: 'A catalog of smartphones, laptops and headphones with easy spec comparison.',
      skip: 'Skip to catalog',
      logoAria: 'TechLens Catalog — home',
      logoText: 'TechLens',
      langAria: 'Interface language',
      skyAria: 'Switch theme: Sun and Moon',
      searchLabel: 'Search by name',
      searchPh: 'Find a device by name',
      navAria: 'Main navigation',
      tabCatalog: 'Catalog',
      tabCompare: 'Compare',
      tabFavorites: 'Favorites',
      tabSaved: 'Saved sets',
      compareCounterAria: 'Selected for comparison',
      favCounterAria: 'Items in favorites',
      catsAria: 'Categories',
      all: 'All',
      smartphones: 'Smartphones',
      laptops: 'Laptops',
      headphones: 'Headphones',
      sortLabel: 'Sort by',
      sortPopular: 'Popularity',
      sortAsc: 'Price: low to high',
      sortDesc: 'Price: high to low',
      pageTitle: 'Tech catalog',
      found: 'Found: {n} {u}',
      emptyTitle: 'Nothing found',
      emptyText: 'Change your search or pick another category.',
      resetFilters: 'Reset filters',
      cat_smartphones: 'Smartphone',
      cat_laptops: 'Gaming laptop',
      cat_headphones: 'Headphones',
      cardCompare: 'Compare',
      updateBadge: 'Update available!',
      updateBadgeAria: 'An update is available for {name}. Open details',
      favAdd: 'Add to favorites: {name}',
      favRemove: 'Remove from favorites: {name}',
      compareTitle: 'Device comparison',
      compareHint: 'Pick 2 to 3 devices in the catalog.',
      clearSel: 'Clear selection',
      compareEmptyTitle: 'Nothing to compare yet',
      compareEmptyText: 'Tick “Compare” on at least two devices.',
      goCatalog: 'Go to catalog',
      tableCaption: 'Specification comparison of the selected devices',
      rowSpec: 'Specification',
      rowPrice: 'Price',
      rowDisplay: 'Display / drivers',
      rowProcessor: 'Processor / chip',
      rowRam: 'Memory (RAM)',
      rowStorage: 'Storage',
      rowBattery: 'Battery',
      rowWeight: 'Weight',
      rowFeatures: 'Features',
      remove: 'Remove',
      removeAria: 'Remove from comparison: {name}',
      saveLabel: 'Set name',
      saveNamePh: 'For example, “Autumn flagships”',
      saveBtn: 'Save comparison',
      favTitle: 'Favorites',
      favEmptyTitle: 'Favorites are empty',
      favEmptyText: 'Tap the heart on a card to save a device.',
      savedTitle: 'Saved sets',
      savedEmptyTitle: 'No saved sets yet',
      savedEmptyText: 'Compare devices and save the result under your own name.',
      load: 'Load',
      del: 'Delete',
      savedAt: 'Saved: {date}',
      devGone: 'Devices unavailable',
      footer: '© Tech Comparison Catalog. Demo project.',
      close: 'Close',
      modalOk: 'Got it',
      updDate: 'Release date: {date}',
      compareMax: 'You can compare up to {n} devices',
      favAdded: '“{name}” added to favorites',
      favRemoved: '“{name}” removed from favorites',
      needTwo: 'Select at least two devices to compare.',
      needName: 'Enter a name for the set.',
      savedUpd: 'Set “{name}” updated.',
      savedNew: 'Set “{name}” saved.',
      toastSaved: 'Saved',
      toastSavedMsg: 'Set “{name}” is available in the “Saved sets” tab',
      partialGone: 'Some devices from this set are no longer available',
      loaded: 'Set “{name}” loaded',
      deleted: 'Set “{name}” deleted'
    }
  };

  /* Переводы данных товара: ключ — исходная русская строка, значение — [en, uz]. */
  const TR = {
    'До 23 ч видео': ['Up to 23 h video', '23 soatgacha video'],
    'До 30 ч': ['Up to 30 h', '30 soatgacha'],
    'До 20 ч': ['Up to 20 h', '20 soatgacha'],
    'До 24 ч': ['Up to 24 h', '24 soatgacha'],
    'Процессоры V1 и QN1': ['V1 and QN1 processors', 'V1 va QN1 protsessorlari'],
    'Динамики 30 мм': ['30 mm drivers', '30 mm dinamiklar'],
    'Драйверы 40 мм': ['40 mm drivers', '40 mm drayverlar'],
    'Чип Apple H1': ['Apple H1 chip', 'Apple H1 chipi'],
    'Динамики закрытого типа': ['Closed-back drivers', 'Yopiq turdagi dinamiklar'],
    'Динамики 30 мм, закрытые': ['30 mm drivers, closed-back', '30 mm dinamiklar, yopiq'],
    'Динамики Apple 40 мм, закрытые': ['Apple 40 mm drivers, closed-back', 'Apple 40 mm dinamiklar, yopiq'],
    'Динамики с расширенной акустикой, закрытые': ['Drivers with enhanced acoustics, closed-back', 'Kengaytirilgan akustikali dinamiklar, yopiq'],
    'Apple A17 Pro (3 нм), 6 ядер': ['Apple A17 Pro (3 nm), 6 cores', 'Apple A17 Pro (3 nm), 6 yadroli'],
    'Процессоры V1 и QN1, 8 микрофонов': ['V1 and QN1 processors, 8 microphones', 'V1 va QN1 protsessorlari, 8 ta mikrofon'],
    'Чип Apple H1 в каждом амбушюре': ['Apple H1 chip in each ear cup', 'Har bir quloqchada Apple H1 chipi'],
    'Bose Immersive Audio, 8 микрофонов': ['Bose Immersive Audio, 8 microphones', 'Bose Immersive Audio, 8 ta mikrofon'],
    '3274 мА·ч, до 23 ч видео': ['3274 mAh, up to 23 h video', '3274 mAh, 23 soatgacha video'],
    '5000 мА·ч, зарядка 45 Вт': ['5000 mAh, 45 W charging', '5000 mAh, 45 Vt zaryadlash'],
    '5050 мА·ч, до 24 ч работы': ['5050 mAh, up to 24 h runtime', '5050 mAh, 24 soatgacha ishlash'],
    '73 Вт·ч, до 10 ч в офисе': ['73 Wh, up to 10 h office use', '73 Wh, ofisda 10 soatgacha'],
    '99,9 Вт·ч, до 6 ч': ['99.9 Wh, up to 6 h', '99.9 Wh, 6 soatgacha'],
    '68,1 Вт·ч, до 8 ч': ['68.1 Wh, up to 8 h', '68.1 Wh, 8 soatgacha'],
    'До 30 ч с шумоподавлением': ['Up to 30 h with noise cancelling', 'Shovqinni bostirish bilan 30 soatgacha'],
    'До 20 ч с шумоподавлением': ['Up to 20 h with noise cancelling', 'Shovqinni bostirish bilan 20 soatgacha'],
    'До 24 ч с шумоподавлением': ['Up to 24 h with noise cancelling', 'Shovqinni bostirish bilan 24 soatgacha'],
    'Титановый корпус': ['Titanium body', 'Titan korpus'],
    'Кнопка действия': ['Action button', 'Amal tugmasi'],
    'Камера 48 Мп с 3× зумом': ['48 MP camera with 3× zoom', '48 MP kamera, 3× zum'],
    'Стилус S Pen в корпусе': ['Built-in S Pen stylus', 'Korpusga oʻrnatilgan S Pen stilusi'],
    'Камера 200 Мп': ['200 MP camera', '200 MP kamera'],
    'Функции Galaxy AI': ['Galaxy AI features', 'Galaxy AI funksiyalari'],
    'Титановая рамка': ['Titanium frame', 'Titan ramka'],
    '7 лет обновлений': ['7 years of updates', '7 yillik yangilanishlar'],
    '7 лет обновлений ОС': ['7 years of OS updates', 'OT uchun 7 yillik yangilanishlar'],
    'Камера 50 Мп с ИИ-обработкой': ['50 MP camera with AI processing', 'AI qayta ishlashli 50 MP kamera'],
    'Датчик температуры': ['Temperature sensor', 'Harorat datchigi'],
    'Алюминиевый корпус': ['Aluminium body', 'Alyuminiy korpus'],
    'Дисплей Nebula OLED, 100 % DCI-P3': ['Nebula OLED display, 100% DCI-P3', 'Nebula OLED displey, 100% DCI-P3'],
    'Переключатель MUX': ['MUX switch', 'MUX almashtirgich'],
    'Компактный формат 14"': ['Compact 14" form factor', 'Ixcham 14" format'],
    'Система охлаждения Coldfront Hyper': ['Coldfront Hyper cooling system', 'Coldfront Hyper sovutish tizimi'],
    'Клавиатура TrueStrike': ['TrueStrike keyboard', 'TrueStrike klaviaturasi'],
    'Графика до 175 Вт': ['Graphics up to 175 W', '175 Vt gacha grafika'],
    'Цельный алюминиевый корпус': ['Unibody aluminium chassis', 'Yaxlit alyuminiy korpus'],
    'Испарительная камера охлаждения': ['Vapour chamber cooling', 'Bugʻlatish kamerali sovutish'],
    'RGB-подсветка Razer Chroma': ['Razer Chroma RGB lighting', 'Razer Chroma RGB yoritish'],
    'Порт USB4': ['USB4 port', 'USB4 porti'],
    'Стеклянный тачпад': ['Glass touchpad', 'Shisha tachpad'],
    'Адаптивное шумоподавление': ['Adaptive noise cancelling', 'Moslashuvchan shovqinni bostirish'],
    'Кодек LDAC': ['LDAC codec', 'LDAC kodeki'],
    'Подключение к двум устройствам': ['Dual-device connection', 'Ikki qurilmaga ulanish'],
    'Режим Speak-to-Chat': ['Speak-to-Chat mode', 'Speak-to-Chat rejimi'],
    'Пространственное аудио': ['Spatial audio', 'Fazoviy audio'],
    'Цифровая корона': ['Digital Crown', 'Raqamli toj'],
    'Алюминиевые чашки': ['Aluminium ear cups', 'Alyuminiy quloqchalar'],
    'Режим прозрачности': ['Transparency mode', 'Shaffoflik rejimi'],
    'Автопереключение между устройствами Apple': ['Auto-switching between Apple devices', 'Apple qurilmalari oʻrtasida avtomatik almashish'],
    'Лучшее в классе шумоподавление': ['Class-leading noise cancelling', 'Sinfdagi eng yaxshi shovqinni bostirish'],
    'Bluetooth 5.3 и aptX Adaptive': ['Bluetooth 5.3 and aptX Adaptive', 'Bluetooth 5.3 va aptX Adaptive'],
    'Складная конструкция': ['Foldable design', 'Buklanadigan konstruksiya'],
    'Режим Aware': ['Aware mode', 'Aware rejimi'],

    'Зарядка 90 Вт': ['90 W charging', '90 Vt zaryadlash'],
    '6500 мА·ч, зарядка 90 Вт': ['6500 mAh, 90 W charging', '6500 mAh, 90 Vt zaryadlash'],
    'Камера 50 Мп с OIS': ['50 MP camera with OIS', '50 MP kamera, OIS'],
    'Вибромотор X-axis': ['X-axis vibration motor', 'X-axis vibromotori'],
    'Защита IP68': ['IP68 protection', 'IP68 himoyasi'],
    'Стереодинамики': ['Stereo speakers', 'Stereo dinamiklar'],
    'Зарядка 120 Вт': ['120 W charging', '120 Vt zaryadlash'],
    '6500 мА·ч, зарядка 120 Вт': ['6500 mAh, 120 W charging', '6500 mAh, 120 Vt zaryadlash'],
    'Датчик отпечатка в экране': ['In-display fingerprint sensor', 'Ekranga oʻrnatilgan barmoq izi skaneri'],
    '5000 мА·ч, зарядка 60 Вт': ['5000 mAh, 60 W charging', '5000 mAh, 60 Vt zaryadlash'],
    '6100 мА·ч, зарядка 90 Вт': ['6100 mAh, 90 W charging', '6100 mAh, 90 Vt zaryadlash'],
    'Оптика Leica': ['Leica optics', 'Leica optikasi'],
    'Беспроводная зарядка 50 Вт': ['50 W wireless charging', '50 Vt simsiz zaryadlash'],
    'Apple A18 Pro (3 нм), 6 ядер': ['Apple A18 Pro (3 nm), 6 cores', 'Apple A18 Pro (3 nm), 6 yadroli'],
    '4685 мА·ч, до 33 ч видео': ['4685 mAh, up to 33 h video', '4685 mAh, 33 soatgacha video'],
    'До 33 ч видео': ['Up to 33 h video', '33 soatgacha video'],
    'Камера 48 Мп с 5× зумом': ['48 MP camera with 5× zoom', '48 MP kamera, 5× zum'],
    'Зарядка 100 Вт': ['100 W charging', '100 Vt zaryadlash'],
    '6000 мА·ч, зарядка 100 Вт': ['6000 mAh, 100 W charging', '6000 mAh, 100 Vt zaryadlash'],
    'Защита IP68 и IP69': ['IP68 and IP69 protection', 'IP68 va IP69 himoyasi'],

    'iOS 17.6: безопасность и энергоэффективность': ['iOS 17.6: security and energy efficiency', 'iOS 17.6: xavfsizlik va energiya tejamkorligi'],
    'Плановое обновление системы закрывает уязвимости, повышает стабильность Face ID и снижает расход заряда в режиме ожидания.': ['A scheduled system update closes vulnerabilities, improves Face ID stability and reduces standby battery drain.', 'Rejalashtirilgan tizim yangilanishi zaifliklarni bartaraf etadi, Face ID barqarorligini oshiradi va kutish rejimida zaryad sarfini kamaytiradi.'],
    'Исправлены критические уязвимости безопасности': ['Critical security vulnerabilities fixed', 'Jiddiy xavfsizlik zaifliklari tuzatildi'],
    'Повышена скорость и стабильность распознавания Face ID': ['Face ID recognition is faster and more stable', 'Face ID tanib olish tezligi va barqarorligi oshirildi'],
    'Оптимизировано энергопотребление в фоновом режиме': ['Background power consumption optimised', 'Fon rejimida energiya sarfi optimallashtirildi'],
    'Улучшена работа USB-C при быстрой зарядке': ['Improved USB-C behaviour during fast charging', 'Tez zaryadlashda USB-C ishlashi yaxshilandi'],
    'Расход за ночь в ожидании': ['Overnight standby drain', 'Tunda kutish rejimida sarf'],
    'Разблокировка Face ID': ['Face ID unlock', 'Face ID orqali ochish'],

    'One UI 6.1.1: новые функции Galaxy AI': ['One UI 6.1.1: new Galaxy AI features', 'One UI 6.1.1: yangi Galaxy AI funksiyalari'],
    'Свежая прошивка расширяет возможности Galaxy AI, ускоряет камеру и улучшает управление зарядкой аккумулятора.': ['The new firmware expands Galaxy AI capabilities, speeds up the camera and improves battery charging management.', 'Yangi proshivka Galaxy AI imkoniyatlarini kengaytiradi, kamerani tezlashtiradi va batareya zaryadlanishini boshqarishni yaxshilaydi.'],
    'Новые инструменты Galaxy AI для редактирования фото': ['New Galaxy AI tools for photo editing', 'Foto tahrirlash uchun yangi Galaxy AI vositalari'],
    'Ускорен запуск камеры и серийной съёмки': ['Faster camera launch and burst shooting', 'Kamera va ketma-ket suratga olish tezlashtirildi'],
    'Режим защиты батареи с ограничением зарядки до 80 %': ['Battery protection mode limits charging to 80%', 'Batareyani himoya qilish rejimi zaryadlashni 80% gacha cheklaydi'],
    'Улучшена работа S Pen в заметках': ['Improved S Pen performance in Notes', 'Qaydlarda S Pen ishlashi yaxshilandi'],
    'Запуск камеры': ['Camera launch', 'Kamerani ishga tushirish'],
    'Износ батареи за год': ['Battery wear per year', 'Batareyaning yillik eskirishi'],

    'Ежемесячное обновление Pixel: камера и связь': ['Monthly Pixel update: camera and connectivity', 'Pixelning oylik yangilanishi: kamera va aloqa'],
    'Обновление улучшает ночную съёмку, стабильность связи в 5G и скорость отклика интерфейса.': ['The update improves night photography, 5G connection stability and interface responsiveness.', 'Yangilanish tungi suratga olish, 5G aloqa barqarorligi va interfeys javob tezligini yaxshilaydi.'],
    'Улучшена цветопередача в режиме «Ночное видение»': ['Better colour reproduction in Night Sight mode', '«Tungi koʻrish» rejimida ranglar tiniqligi yaxshilandi'],
    'Повышена стабильность 5G в движении': ['More stable 5G while on the move', 'Harakatda 5G barqarorligi oshirildi'],
    'Исправлены задержки при открытии камеры': ['Fixed delays when opening the camera', 'Kamerani ochishdagi kechikishlar tuzatildi'],
    'Обновлены патчи безопасности': ['Security patches updated', 'Xavfsizlik yamoqlari yangilandi'],
    'Обработка ночного кадра': ['Night shot processing', 'Tungi kadrni qayta ishlash'],
    'Скорость 5G в движении': ['5G speed on the move', 'Harakatdagi 5G tezligi'],

    'Обновление BIOS и Armoury Crate': ['BIOS and Armoury Crate update', 'BIOS va Armoury Crate yangilanishi'],
    'Новая прошивка оптимизирует охлаждение и профили производительности, а также повышает автономность в офисных сценариях.': ['The new firmware optimises cooling and performance profiles and improves battery life in office scenarios.', 'Yangi proshivka sovutish va unumdorlik profillarini optimallashtiradi hamda ofis rejimida avtonomlikni oshiradi.'],
    'Новые профили вентиляторов «Тихий» и «Турбо»': ['New “Silent” and “Turbo” fan profiles', 'Ventilyatorning yangi «Sokin» va «Turbo» profillari'],
    'Снижено энергопотребление дисплея OLED на 8 %': ['OLED display power consumption reduced by 8%', 'OLED displey energiya sarfi 8% ga kamaytirildi'],
    'Исправлены просадки частоты в играх': ['Fixed frequency drops in games', 'Oʻyinlarda chastota pasayishi tuzatildi'],
    'Улучшена совместимость с Thunderbolt-док-станциями': ['Improved compatibility with Thunderbolt docks', 'Thunderbolt dok-stansiyalari bilan moslik yaxshilandi'],
    'Температура GPU в играх': ['GPU temperature in games', 'Oʻyinlarda GPU harorati'],
    'Автономность (офис)': ['Battery life (office)', 'Avtonomlik (ofis)'],

    'Lenovo Vantage 10.2: новые режимы производительности': ['Lenovo Vantage 10.2: new performance modes', 'Lenovo Vantage 10.2: yangi unumdorlik rejimlari'],
    'Обновление добавляет гибкую настройку мощности, улучшает охлаждение и ускоряет загрузку профилей.': ['The update adds flexible power tuning, improves cooling and speeds up profile loading.', 'Yangilanish quvvatni moslashuvchan sozlashni qoʻshadi, sovutishni yaxshilaydi va profillar yuklanishini tezlashtiradi.'],
    'Добавлен режим «Баланс-ИИ» с адаптивной мощностью': ['Added “AI Balance” mode with adaptive power', 'Moslashuvchan quvvatli «AI-balans» rejimi qoʻshildi'],
    'Расширена кривая вентиляторов': ['Extended fan curve', 'Ventilyator egri chizigʻi kengaytirildi'],
    'Исправлено мерцание дисплея на 240 Гц': ['Fixed display flicker at 240 Hz', '240 Hz da displey miltillashi tuzatildi'],
    'Ускорена загрузка игровых профилей': ['Faster loading of game profiles', 'Oʻyin profillarini yuklash tezlashtirildi'],
    'Шум под нагрузкой': ['Noise under load', 'Yuklama ostida shovqin'],
    'Загрузка профиля': ['Profile loading', 'Profil yuklanishi'],

    'Razer Synapse 4.1: подсветка и охлаждение': ['Razer Synapse 4.1: lighting and cooling', 'Razer Synapse 4.1: yoritish va sovutish'],
    'Обновление приносит новые эффекты Chroma, тонкую настройку вентиляторов и стабильность профилей.': ['The update brings new Chroma effects, fine fan tuning and more stable profiles.', 'Yangilanish yangi Chroma effektlari, ventilyatorlarni nozik sozlash va profillar barqarorligini taqdim etadi.'],
    'Новые эффекты подсветки клавиатуры': ['New keyboard lighting effects', 'Klaviatura yoritishining yangi effektlari'],
    'Тонкая настройка кривой вентиляторов': ['Fine-tuning of the fan curve', 'Ventilyator egri chizigʻini nozik sozlash'],
    'Исправлены сбои переключения профилей': ['Fixed profile switching failures', 'Profillarni almashtirishdagi nosozliklar tuzatildi'],
    'Улучшена работа сна и гибернации': ['Improved sleep and hibernation', 'Uyqu va gibernatsiya ishlashi yaxshilandi'],
    'Выход из сна': ['Wake from sleep', 'Uyqudan chiqish'],
    'Температура корпуса': ['Chassis temperature', 'Korpus harorati'],

    'Прошивка 2.0.1: звук и шумоподавление': ['Firmware 2.0.1: sound and noise cancelling', 'Proshivka 2.0.1: tovush va shovqinni bostirish'],
    'Обновление улучшает работу адаптивного шумоподавления, стабильность соединения и точность эквалайзера.': ['The update improves adaptive noise cancelling, connection stability and equaliser accuracy.', 'Yangilanish moslashuvchan shovqinni bostirish, ulanish barqarorligi va ekvalayzer aniqligini yaxshilaydi.'],
    'Улучшено шумоподавление при ветре': ['Improved noise cancelling in wind', 'Shamolda shovqinni bostirish yaxshilandi'],
    'Стабильнее мультиподключение к двум устройствам': ['More stable dual-device multipoint connection', 'Ikki qurilmaga multiulanish barqarorroq'],
    'Обновлён алгоритм Speak-to-Chat': ['Speak-to-Chat algorithm updated', 'Speak-to-Chat algoritmi yangilandi'],
    'Добавлены новые пресеты эквалайзера': ['New equaliser presets added', 'Yangi ekvalayzer presetlari qoʻshildi'],
    'Задержка соединения': ['Connection latency', 'Ulanish kechikishi'],
    'Автономность с ANC': ['Battery life with ANC', 'ANC bilan avtonomlik'],

    'Прошивка 6F8: шумоподавление и связь': ['Firmware 6F8: noise cancelling and connectivity', 'Proshivka 6F8: shovqinni bostirish va aloqa'],
    'Обновление улучшает адаптивное шумоподавление, пространственное аудио и устойчивость соединения.': ['The update improves adaptive noise cancelling, spatial audio and connection stability.', 'Yangilanish moslashuvchan shovqinni bostirish, fazoviy audio va ulanish barqarorligini yaxshilaydi.'],
    'Повышена точность отслеживания головы': ['Improved head tracking accuracy', 'Bosh harakatini kuzatish aniqligi oshirildi'],
    'Улучшен режим прозрачности': ['Improved transparency mode', 'Shaffoflik rejimi yaxshilandi'],
    'Стабильнее автоматическое переключение устройств': ['More stable automatic device switching', 'Qurilmalarni avtomatik almashtirish barqarorroq'],
    'Исправлены редкие обрывы Bluetooth': ['Fixed rare Bluetooth dropouts', 'Bluetooth ulanishidagi kamdan-kam uzilishlar tuzatildi'],
    'Подавление низких частот': ['Low-frequency suppression', 'Past chastotalarni bostirish'],
    'Обрывы соединения': ['Connection dropouts', 'Ulanish uzilishlari'],
    '2 в день': ['2 per day', 'kuniga 2 marta'],
    '0 в день': ['0 per day', 'kuniga 0 marta'],

    'Прошивка 1.3.0: Immersive Audio и приложение Bose': ['Firmware 1.3.0: Immersive Audio and the Bose app', 'Proshivka 1.3.0: Immersive Audio va Bose ilovasi'],
    'Прошивка делает объёмный звук точнее, ускоряет подключение и расширяет настройки режима Aware.': ['The firmware makes surround sound more precise, speeds up pairing and expands Aware mode settings.', 'Proshivka hajmli tovushni aniqroq qiladi, ulanishni tezlashtiradi va Aware rejimi sozlamalarini kengaytiradi.'],
    'Улучшена пространственная обработка звука': ['Improved spatial sound processing', 'Fazoviy tovushni qayta ishlash yaxshilandi'],
    'Быстрое подключение при включении': ['Fast connection on power-up', 'Yoqilganda tez ulanish'],
    'Новые настройки режима Aware': ['New Aware mode settings', 'Aware rejimining yangi sozlamalari'],
    'Исправлены щелчки при переключении ANC': ['Fixed clicks when switching ANC', 'ANC almashtirilganda chiqadigan chertishlar tuzatildi'],
    'Время подключения': ['Connection time', 'Ulanish vaqti'],

    'Прошивка 3.1: камера и энергосбережение': ['Firmware 3.1: camera and power saving', 'Proshivka 3.1: kamera va energiya tejash'],
    'Обновление улучшает обработку ночных снимков, снижает расход батареи в фоне и ускоряет отклик интерфейса.': ['The update improves night shot processing, reduces background battery use and speeds up interface response.', 'Yangilanish tungi suratlarni qayta ishlashni yaxshilaydi, fon rejimida batareya sarfini kamaytiradi va interfeys javobini tezlashtiradi.'],
    'Улучшена обработка ночных снимков': ['Improved night shot processing', 'Tungi suratlarni qayta ishlash yaxshilandi'],
    'Снижен расход батареи в фоновом режиме': ['Reduced background battery use', 'Fon rejimida batareya sarfi kamaytirildi'],
    'Ускорен отклик интерфейса': ['Faster interface response', 'Interfeys javobi tezlashtirildi'],
    'Расход батареи в фоне за ночь': ['Overnight background battery use', 'Tunda fon rejimida batareya sarfi'],
    'Открытие камеры': ['Opening the camera', 'Kamerani ochish'],

    'iOS 18.7: безопасность и стабильность': ['iOS 18.7: security and stability', 'iOS 18.7: xavfsizlik va barqarorlik'],
    'Обновление закрывает уязвимости, исправляет сбои камеры при записи видео и ускоряет запуск приложений.': ['The update closes vulnerabilities, fixes camera crashes during video recording and speeds up app launches.', 'Yangilanish zaifliklarni bartaraf etadi, video yozishda kamera nosozliklarini tuzatadi va ilovalarni ishga tushirishni tezlashtiradi.'],
    'Устранены сбои камеры при записи видео': ['Camera crashes during video recording fixed', 'Video yozishda kamera nosozliklari bartaraf etildi'],
    'Ускорен запуск приложений': ['Faster app launch', 'Ilovalar ishga tushishi tezlashtirildi'],
    'Улучшена работа Face ID при ярком свете': ['Improved Face ID in bright light', 'Yorugʻ joyda Face ID ishlashi yaxshilandi'],
    'Задержка камеры при запуске': ['Camera launch delay', 'Kamerani ishga tushirish kechikishi']
  };

  const UNITS = {
    en: { 'ч': 'h', 'с': 's', 'мс': 'ms', 'мин': 'min', 'дБ': 'dB', 'Мбит/с': 'Mbps', 'Вт·ч': 'Wh', 'мА·ч': 'mAh', 'Гц': 'Hz', 'ГБ': 'GB', 'ТБ': 'TB', 'кг': 'kg', 'г': 'g', 'Вт': 'W', 'нм': 'nm', 'мм': 'mm', 'Мп': 'MP' },
    uz: { 'ч': 'soat', 'с': 's', 'мс': 'ms', 'мин': 'daq', 'дБ': 'dB', 'Мбит/с': 'Mbit/s', 'Вт·ч': 'Wh', 'мА·ч': 'mAh', 'Гц': 'Hz', 'ГБ': 'GB', 'ТБ': 'TB', 'кг': 'kg', 'г': 'g', 'Вт': 'Vt', 'нм': 'nm', 'мм': 'mm', 'Мп': 'MP' }
  };
  const UNIT_RE = /(\d)(\s?)(Мбит\/с|Вт·ч|мА·ч|мин|мс|кг|дБ|Гц|ГБ|ТБ|Вт|нм|мм|Мп|ч|с|г)(?![А-Яа-яЁёA-Za-z])/g;

  let lang = (() => {
    const saved = store.get(KEYS.lang, null);
    return LANGS.includes(saved) ? saved : 'ru';
  })();

  const t = (key, vars) => {
    let s = (I18N[lang] && I18N[lang][key]) ?? I18N.ru[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    return s;
  };

  /* Перевод строк данных товара (характеристики, обновления). */
  const tx = (s) => {
    if (s == null || lang === 'ru') return s;
    const hit = TR[s];
    if (hit) return hit[lang === 'en' ? 0 : 1];
    return String(s)
      .replace(/Прошивка/g, lang === 'en' ? 'Firmware' : 'Proshivka')
      .replace(UNIT_RE, (m, d, sp, u) => d + sp + UNITS[lang][u])
      .replace(/(\d),(\d)/g, '$1.$2');
  };
  const U = (ruUnit) => (lang === 'ru' ? ruUnit : UNITS[lang][ruUnit]);

  const plural = (n, forms) => {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return forms[1];
    return forms[2];
  };
  const foundText = (n) => {
    const u = lang === 'ru'
      ? plural(n, ['устройство', 'устройства', 'устройств'])
      : lang === 'en' ? (n === 1 ? 'device' : 'devices') : 'qurilma';
    return t('found', { n, u });
  };

  const priceFormatters = {};
  const formatPrice = (value) => {
    const f = priceFormatters[lang] || (priceFormatters[lang] = new Intl.NumberFormat(LOCALES[lang], {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }));
    return f.format(value);
  };
  const formatStorage = (gb) => (gb >= 1024 ? `${gb / 1024} ${U('ТБ')}` : `${gb} ${U('ГБ')}`);
  const formatWeight = (g) =>
    g >= 1000 ? `${(g / 1000).toLocaleString(LOCALES[lang])} ${U('кг')}` : `${g} ${U('г')}`;
  const formatDate = (iso) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
      ? ''
      : d.toLocaleDateString(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric' });
  };
  const formatDateTime = (iso) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
      ? ''
      : d.toLocaleString(LOCALES[lang], { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };
  const normalize = (s) => String(s).toLowerCase().replace(/ё/g, 'е').trim();

  const update = (hasUpdate, version, date, title, description, changes, diff) => ({
    hasUpdate,
    fresh: false,
    version,
    date,
    title,
    description,
    changes,
    diff
  });

  const products = [
    {
      id: 'iphone-15-pro',
      name: 'Apple iPhone 15 Pro',
      category: 'smartphones',
      price: 999,
      popularity: 98,
      palette: ['#3b4a6b', '#9fb4e6'],
      shortSpecs: ['6,1" OLED, 120 Гц', 'Apple A17 Pro', 'До 23 ч видео'],
      specs: {
        display: '6,1" OLED Super Retina XDR, 120 Гц',
        displayInch: 6.1,
        processor: 'Apple A17 Pro (3 нм), 6 ядер',
        ram: 8,
        storage: 128,
        battery: '3274 мА·ч, до 23 ч видео',
        batteryHours: 23,
        weight: 187,
        features: ['Титановый корпус', 'USB-C (USB 3)', 'Кнопка действия', 'Камера 48 Мп с 3× зумом', 'Face ID']
      },
      updateInfo: update(
        true,
        'iOS 17.6',
        '2026-11-18',
        'iOS 17.6: безопасность и энергоэффективность',
        'Плановое обновление системы закрывает уязвимости, повышает стабильность Face ID и снижает расход заряда в режиме ожидания.',
        [
          'Исправлены критические уязвимости безопасности',
          'Повышена скорость и стабильность распознавания Face ID',
          'Оптимизировано энергопотребление в фоновом режиме',
          'Улучшена работа USB-C при быстрой зарядке'
        ],
        [
          { label: 'Расход за ночь в ожидании', old: '4 %', new: '2 %' },
          { label: 'Разблокировка Face ID', old: '0,6 с', new: '0,4 с' }
        ]
      )
    },
    {
      id: 'galaxy-s24-ultra',
      name: 'Samsung Galaxy S24 Ultra',
      category: 'smartphones',
      price: 1299,
      popularity: 95,
      palette: ['#5a4a6e', '#d2b8ee'],
      shortSpecs: ['6,8" AMOLED, 120 Гц', 'Snapdragon 8 Gen 3', '5000 мА·ч'],
      specs: {
        display: '6,8" Dynamic AMOLED 2X, 120 Гц',
        displayInch: 6.8,
        processor: 'Snapdragon 8 Gen 3 for Galaxy',
        ram: 12,
        storage: 256,
        battery: '5000 мА·ч, зарядка 45 Вт',
        batteryHours: 28,
        weight: 232,
        features: ['Стилус S Pen в корпусе', 'Камера 200 Мп', 'Функции Galaxy AI', 'Титановая рамка', '7 лет обновлений']
      },
      updateInfo: update(
        false,
        'One UI 6.1.1',
        '2026-11-20',
        'One UI 6.1.1: новые функции Galaxy AI',
        'Свежая прошивка расширяет возможности Galaxy AI, ускоряет камеру и улучшает управление зарядкой аккумулятора.',
        [
          'Новые инструменты Galaxy AI для редактирования фото',
          'Ускорен запуск камеры и серийной съёмки',
          'Режим защиты батареи с ограничением зарядки до 80 %',
          'Улучшена работа S Pen в заметках'
        ],
        [
          { label: 'Запуск камеры', old: '0,9 с', new: '0,6 с' },
          { label: 'Износ батареи за год', old: '9 %', new: '6 %' }
        ]
      )
    },
    {
      id: 'pixel-8-pro',
      name: 'Google Pixel 8 Pro',
      category: 'smartphones',
      price: 999,
      popularity: 82,
      palette: ['#2f6f73', '#a8e3d8'],
      shortSpecs: ['6,7" LTPO OLED, 120 Гц', 'Google Tensor G3', '5050 мА·ч'],
      specs: {
        display: '6,7" LTPO OLED Super Actua, 120 Гц',
        displayInch: 6.7,
        processor: 'Google Tensor G3',
        ram: 12,
        storage: 128,
        battery: '5050 мА·ч, до 24 ч работы',
        batteryHours: 24,
        weight: 213,
        features: ['7 лет обновлений ОС', 'Камера 50 Мп с ИИ-обработкой', 'Датчик температуры', 'Magic Editor', 'Wi‑Fi 7']
      },
      updateInfo: update(
        false,
        'Android 14 QPR3',
        '2026-11-12',
        'Ежемесячное обновление Pixel: камера и связь',
        'Обновление улучшает ночную съёмку, стабильность связи в 5G и скорость отклика интерфейса.',
        [
          'Улучшена цветопередача в режиме «Ночное видение»',
          'Повышена стабильность 5G в движении',
          'Исправлены задержки при открытии камеры',
          'Обновлены патчи безопасности'
        ],
        [
          { label: 'Обработка ночного кадра', old: '2,8 с', new: '1,9 с' },
          { label: 'Скорость 5G в движении', old: '210 Мбит/с', new: '260 Мбит/с' }
        ]
      )
    },
    {
      id: 'poco-x8-pro-max',
      name: 'POCO X8 Pro Max',
      category: 'smartphones',
      price: 549,
      popularity: 78,
      palette: ['#1c3d5a', '#7cc4ff'],
      shortSpecs: ['6,9" AMOLED, 120 Гц', 'MediaTek Dimensity 9500', '6500 мА·ч'],
      specs: {
        display: '6,9" AMOLED, 120 Гц',
        displayInch: 6.9,
        processor: 'MediaTek Dimensity 9500',
        ram: 12,
        storage: 256,
        battery: '6500 мА·ч, зарядка 90 Вт',
        batteryHours: 26,
        weight: 229,
        features: ['Зарядка 90 Вт', 'Камера 50 Мп с OIS', 'Вибромотор X-axis', 'Защита IP68', 'Стереодинамики']
      }
    },
    {
      id: 'poco-f8-pro',
      name: 'POCO F8 Pro',
      category: 'smartphones',
      price: 599,
      popularity: 80,
      palette: ['#2a1f3d', '#b58cff'],
      shortSpecs: ['6,83" AMOLED, 120 Гц', 'Snapdragon 8 Elite Gen 5', '6500 мА·ч'],
      specs: {
        display: '6,83" AMOLED, 120 Гц',
        displayInch: 6.83,
        processor: 'Qualcomm Snapdragon 8 Elite Gen 5',
        ram: 12,
        storage: 256,
        battery: '6500 мА·ч, зарядка 120 Вт',
        batteryHours: 24,
        weight: 218,
        features: ['Зарядка 120 Вт', 'Камера 50 Мп с OIS', 'Датчик отпечатка в экране', 'Защита IP68', 'Стереодинамики']
      },
      updateInfo: update(
        false,
        'HyperOS 3.1',
        '2026-11-14',
        'Прошивка 3.1: камера и энергосбережение',
        'Обновление улучшает обработку ночных снимков, снижает расход батареи в фоне и ускоряет отклик интерфейса.',
        [
          'Улучшена обработка ночных снимков',
          'Снижен расход батареи в фоновом режиме',
          'Ускорен отклик интерфейса',
          'Обновлены патчи безопасности'
        ],
        [
          { label: 'Расход батареи в фоне за ночь', old: '3 %', new: '2 %' },
          { label: 'Открытие камеры', old: '0,8 с', new: '0,5 с' }
        ]
      )
    },
    {
      id: 'galaxy-s26-ultra',
      name: 'Samsung Galaxy S26 Ultra',
      category: 'smartphones',
      price: 1299,
      popularity: 93,
      palette: ['#2e2f3a', '#c9ccd8'],
      shortSpecs: ['6,9" AMOLED 2X, 120 Гц', 'Snapdragon 8 Elite Gen 5 for Galaxy', '5000 мА·ч'],
      specs: {
        display: '6,9" Dynamic AMOLED 2X, 120 Гц',
        displayInch: 6.9,
        processor: 'Snapdragon 8 Elite Gen 5 for Galaxy',
        ram: 12,
        storage: 256,
        battery: '5000 мА·ч, зарядка 60 Вт',
        batteryHours: 30,
        weight: 214,
        features: ['Стилус S Pen в корпусе', 'Камера 200 Мп', 'Функции Galaxy AI', 'Титановая рамка', '7 лет обновлений']
      }
    },
    {
      id: 'xiaomi-15-pro',
      name: 'Xiaomi 15 Pro',
      category: 'smartphones',
      price: 899,
      popularity: 84,
      palette: ['#3c2a1e', '#f0b98a'],
      shortSpecs: ['6,73" LTPO AMOLED, 120 Гц', 'Snapdragon 8 Elite', '6100 мА·ч'],
      specs: {
        display: '6,73" LTPO AMOLED 2K, 120 Гц',
        displayInch: 6.73,
        processor: 'Qualcomm Snapdragon 8 Elite',
        ram: 16,
        storage: 512,
        battery: '6100 мА·ч, зарядка 90 Вт',
        batteryHours: 26,
        weight: 213,
        features: ['Оптика Leica', 'Камера 50 Мп с ИИ-обработкой', 'Беспроводная зарядка 50 Вт', 'Защита IP68', 'Датчик температуры']
      }
    },
    {
      id: 'iphone-16-pro-max',
      name: 'Apple iPhone 16 Pro Max',
      category: 'smartphones',
      price: 1199,
      popularity: 92,
      palette: ['#4a4f58', '#c9ccd3'],
      shortSpecs: ['6,9" OLED, 120 Гц', 'Apple A18 Pro', 'До 33 ч видео'],
      specs: {
        display: '6,9" OLED Super Retina XDR, 120 Гц',
        displayInch: 6.9,
        processor: 'Apple A18 Pro (3 нм), 6 ядер',
        ram: 8,
        storage: 256,
        battery: '4685 мА·ч, до 33 ч видео',
        batteryHours: 33,
        weight: 227,
        features: ['Титановый корпус', 'Кнопка действия', 'Камера 48 Мп с 5× зумом', 'Face ID', 'USB-C (USB 3)']
      },
      updateInfo: update(
        true,
        'iOS 18.7',
        '2026-11-25',
        'iOS 18.7: безопасность и стабильность',
        'Обновление закрывает уязвимости, исправляет сбои камеры при записи видео и ускоряет запуск приложений.',
        [
          'Исправлены критические уязвимости безопасности',
          'Устранены сбои камеры при записи видео',
          'Ускорен запуск приложений',
          'Улучшена работа Face ID при ярком свете'
        ],
        [
          { label: 'Задержка камеры при запуске', old: '0,7 с', new: '0,4 с' },
          { label: 'Расход за ночь в ожидании', old: '3 %', new: '2 %' }
        ]
      )
    },
    {
      id: 'oneplus-13',
      name: 'OnePlus 13',
      category: 'smartphones',
      price: 899,
      popularity: 86,
      palette: ['#23403a', '#7fd1b9'],
      shortSpecs: ['6,82" LTPO AMOLED, 120 Гц', 'Snapdragon 8 Elite', '6000 мА·ч'],
      specs: {
        display: '6,82" LTPO AMOLED 2K, 120 Гц',
        displayInch: 6.82,
        processor: 'Qualcomm Snapdragon 8 Elite',
        ram: 12,
        storage: 256,
        battery: '6000 мА·ч, зарядка 100 Вт',
        batteryHours: 27,
        weight: 210,
        features: ['Зарядка 100 Вт', 'Камера 50 Мп с ИИ-обработкой', 'Беспроводная зарядка 50 Вт', 'Защита IP68 и IP69', 'Датчик отпечатка в экране']
      }
    },
    {
      id: 'rog-zephyrus-g14',
      name: 'ASUS ROG Zephyrus G14 (2024)',
      category: 'laptops',
      price: 1799,
      popularity: 90,
      palette: ['#1f2a44', '#5a7bff'],
      shortSpecs: ['14" OLED 3K, 120 Гц', 'Ryzen 9 8945HS + RTX 4070', '73 Вт·ч'],
      specs: {
        display: '14" OLED 3K (2880×1800), 120 Гц',
        displayInch: 14,
        processor: 'AMD Ryzen 9 8945HS + NVIDIA GeForce RTX 4070',
        ram: 16,
        storage: 1024,
        battery: '73 Вт·ч, до 10 ч в офисе',
        batteryHours: 10,
        weight: 1500,
        features: ['Алюминиевый корпус', 'Дисплей Nebula OLED, 100 % DCI-P3', 'Переключатель MUX', 'Wi‑Fi 6E', 'Компактный формат 14"']
      },
      updateInfo: update(
        true,
        'BIOS 308 / Armoury Crate 6.0',
        '2026-11-15',
        'Обновление BIOS и Armoury Crate',
        'Новая прошивка оптимизирует охлаждение и профили производительности, а также повышает автономность в офисных сценариях.',
        [
          'Новые профили вентиляторов «Тихий» и «Турбо»',
          'Снижено энергопотребление дисплея OLED на 8 %',
          'Исправлены просадки частоты в играх',
          'Улучшена совместимость с Thunderbolt-док-станциями'
        ],
        [
          { label: 'Температура GPU в играх', old: '81 °C', new: '76 °C' },
          { label: 'Автономность (офис)', old: '9 ч', new: '10 ч' }
        ]
      )
    },
    {
      id: 'legion-pro-7i',
      name: 'Lenovo Legion Pro 7i Gen 9',
      category: 'laptops',
      price: 2999,
      popularity: 80,
      palette: ['#3a1f4a', '#ff5a9d'],
      shortSpecs: ['16" IPS, 240 Гц', 'Core i9-14900HX + RTX 4080', '99,9 Вт·ч'],
      specs: {
        display: '16" WQXGA (2560×1600) IPS, 240 Гц',
        displayInch: 16,
        processor: 'Intel Core i9-14900HX + NVIDIA GeForce RTX 4080',
        ram: 32,
        storage: 1024,
        battery: '99,9 Вт·ч, до 6 ч',
        batteryHours: 6,
        weight: 2700,
        features: ['Система охлаждения Coldfront Hyper', 'Клавиатура TrueStrike', 'Wi‑Fi 7', 'Thunderbolt 4', 'Графика до 175 Вт']
      },
      updateInfo: update(
        false,
        'Vantage 10.2',
        '2026-11-10',
        'Lenovo Vantage 10.2: новые режимы производительности',
        'Обновление добавляет гибкую настройку мощности, улучшает охлаждение и ускоряет загрузку профилей.',
        [
          'Добавлен режим «Баланс-ИИ» с адаптивной мощностью',
          'Расширена кривая вентиляторов',
          'Исправлено мерцание дисплея на 240 Гц',
          'Ускорена загрузка игровых профилей'
        ],
        [
          { label: 'Шум под нагрузкой', old: '49 дБ', new: '45 дБ' },
          { label: 'Загрузка профиля', old: '4 с', new: '1,5 с' }
        ]
      )
    },
    {
      id: 'blade-14-2024',
      name: 'Razer Blade 14 (2024)',
      category: 'laptops',
      price: 2399,
      popularity: 74,
      palette: ['#0c2a1b', '#31e07a'],
      shortSpecs: ['14" QHD+ IPS, 240 Гц', 'Ryzen 9 8945HS + RTX 4070', '68,1 Вт·ч'],
      specs: {
        display: '14" QHD+ (2560×1600) IPS, 240 Гц',
        displayInch: 14,
        processor: 'AMD Ryzen 9 8945HS + NVIDIA GeForce RTX 4070',
        ram: 16,
        storage: 1024,
        battery: '68,1 Вт·ч, до 8 ч',
        batteryHours: 8,
        weight: 1840,
        features: ['Цельный алюминиевый корпус', 'Испарительная камера охлаждения', 'RGB-подсветка Razer Chroma', 'Порт USB4', 'Стеклянный тачпад']
      },
      updateInfo: update(
        false,
        'Synapse 4.1',
        '2026-11-08',
        'Razer Synapse 4.1: подсветка и охлаждение',
        'Обновление приносит новые эффекты Chroma, тонкую настройку вентиляторов и стабильность профилей.',
        [
          'Новые эффекты подсветки клавиатуры',
          'Тонкая настройка кривой вентиляторов',
          'Исправлены сбои переключения профилей',
          'Улучшена работа сна и гибернации'
        ],
        [
          { label: 'Выход из сна', old: '3,2 с', new: '1,8 с' },
          { label: 'Температура корпуса', old: '44 °C', new: '41 °C' }
        ]
      )
    },
    {
      id: 'sony-wh-1000xm5',
      name: 'Sony WH-1000XM5',
      category: 'headphones',
      price: 399,
      popularity: 96,
      palette: ['#2b2f3a', '#9aa6c8'],
      shortSpecs: ['Динамики 30 мм', 'Процессоры V1 и QN1', 'До 30 ч'],
      specs: {
        display: 'Динамики 30 мм, закрытые',
        displayInch: null,
        processor: 'Процессоры V1 и QN1, 8 микрофонов',
        ram: null,
        storage: null,
        battery: 'До 30 ч с шумоподавлением',
        batteryHours: 30,
        weight: 250,
        features: ['Адаптивное шумоподавление', 'Кодек LDAC', 'Подключение к двум устройствам', 'Режим Speak-to-Chat', 'Bluetooth 5.2']
      },
      updateInfo: update(
        true,
        'Прошивка 2.0.1',
        '2026-11-21',
        'Прошивка 2.0.1: звук и шумоподавление',
        'Обновление улучшает работу адаптивного шумоподавления, стабильность соединения и точность эквалайзера.',
        [
          'Улучшено шумоподавление при ветре',
          'Стабильнее мультиподключение к двум устройствам',
          'Обновлён алгоритм Speak-to-Chat',
          'Добавлены новые пресеты эквалайзера'
        ],
        [
          { label: 'Задержка соединения', old: '210 мс', new: '160 мс' },
          { label: 'Автономность с ANC', old: '28 ч', new: '30 ч' }
        ]
      )
    },
    {
      id: 'airpods-max',
      name: 'Apple AirPods Max',
      category: 'headphones',
      price: 549,
      popularity: 85,
      palette: ['#4a6b8a', '#d7e6f5'],
      shortSpecs: ['Драйверы 40 мм', 'Чип Apple H1', 'До 20 ч'],
      specs: {
        display: 'Динамики Apple 40 мм, закрытые',
        displayInch: null,
        processor: 'Чип Apple H1 в каждом амбушюре',
        ram: null,
        storage: null,
        battery: 'До 20 ч с шумоподавлением',
        batteryHours: 20,
        weight: 385,
        features: ['Пространственное аудио', 'Цифровая корона', 'Алюминиевые чашки', 'Режим прозрачности', 'Автопереключение между устройствами Apple']
      },
      updateInfo: update(
        false,
        'Прошивка 6F8',
        '2026-11-05',
        'Прошивка 6F8: шумоподавление и связь',
        'Обновление улучшает адаптивное шумоподавление, пространственное аудио и устойчивость соединения.',
        [
          'Повышена точность отслеживания головы',
          'Улучшен режим прозрачности',
          'Стабильнее автоматическое переключение устройств',
          'Исправлены редкие обрывы Bluetooth'
        ],
        [
          { label: 'Подавление низких частот', old: '−28 дБ', new: '−32 дБ' },
          { label: 'Обрывы соединения', old: '2 в день', new: '0 в день' }
        ]
      )
    },
    {
      id: 'bose-qc-ultra',
      name: 'Bose QuietComfort Ultra Headphones',
      category: 'headphones',
      price: 429,
      popularity: 88,
      palette: ['#3d2f24', '#e5c9a8'],
      shortSpecs: ['Динамики закрытого типа', 'Immersive Audio', 'До 24 ч'],
      specs: {
        display: 'Динамики с расширенной акустикой, закрытые',
        displayInch: null,
        processor: 'Bose Immersive Audio, 8 микрофонов',
        ram: null,
        storage: null,
        battery: 'До 24 ч с шумоподавлением',
        batteryHours: 24,
        weight: 250,
        features: ['Лучшее в классе шумоподавление', 'Immersive Audio', 'Bluetooth 5.3 и aptX Adaptive', 'Складная конструкция', 'Режим Aware']
      },
      updateInfo: update(
        false,
        'Прошивка 1.3.0',
        '2026-11-02',
        'Прошивка 1.3.0: Immersive Audio и приложение Bose',
        'Прошивка делает объёмный звук точнее, ускоряет подключение и расширяет настройки режима Aware.',
        [
          'Улучшена пространственная обработка звука',
          'Быстрое подключение при включении',
          'Новые настройки режима Aware',
          'Исправлены щелчки при переключении ANC'
        ],
        [
          { label: 'Время подключения', old: '5 с', new: '2 с' },
          { label: 'Автономность с ANC', old: '22 ч', new: '24 ч' }
        ]
      )
    }
  ];

  const byId = new Map(products.map((p) => [p.id, p]));

  const makeImage = (category, [c1, c2]) => {
    const shapes = {
      smartphones:
        '<rect x="145" y="22" width="110" height="216" rx="24" fill="#0f1325"/>' +
        '<rect x="152" y="30" width="96" height="200" rx="18" fill="url(#screen)"/>' +
        '<rect x="186" y="38" width="28" height="8" rx="4" fill="#05070f"/>' +
        '<path d="M152 120 L248 60 V30 Q248 30 230 30 H170 Q152 30 152 48 Z" fill="#fff" opacity=".14"/>',
      laptops:
        '<rect x="92" y="38" width="216" height="140" rx="10" fill="#0f1325"/>' +
        '<rect x="101" y="47" width="198" height="122" rx="5" fill="url(#screen)"/>' +
        '<path d="M66 186 H334 L348 206 Q350 216 338 216 H62 Q50 216 52 206 Z" fill="#c8cee2"/>' +
        '<rect x="170" y="188" width="60" height="6" rx="3" fill="#8f98b8"/>' +
        '<path d="M101 150 L240 47 H299 V60 L160 169 H101 Z" fill="#fff" opacity=".12"/>',
      headphones:
        '<path d="M108 150 C108 36 292 36 292 150" fill="none" stroke="#0f1325" stroke-width="16" stroke-linecap="round"/>' +
        '<rect x="82" y="128" width="50" height="92" rx="24" fill="url(#screen)"/>' +
        '<rect x="268" y="128" width="50" height="92" rx="24" fill="url(#screen)"/>' +
        '<rect x="96" y="144" width="22" height="60" rx="11" fill="#0f1325" opacity=".45"/>' +
        '<rect x="282" y="144" width="22" height="60" rx="11" fill="#0f1325" opacity=".45"/>'
    };
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">' +
      '<defs>' +
      `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>` +
      `<linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient>` +
      '</defs>' +
      '<rect width="400" height="260" fill="url(#bg)"/>' +
      '<circle cx="60" cy="50" r="70" fill="#fff" opacity=".1"/>' +
      '<circle cx="350" cy="230" r="90" fill="#fff" opacity=".1"/>' +
      '<ellipse cx="200" cy="240" rx="110" ry="9" fill="#000" opacity=".18"/>' +
      (shapes[category] || '') +
      '</svg>';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  const productImages = {
    'iphone-15-pro': 'img/iphone15promax.png',
    'galaxy-s24-ultra': 'img/s24ultra.png',
    'pixel-8-pro': 'img/google pixel.png',
    'poco-x8-pro-max': 'img/poco x8 pro max.png',
    'poco-f8-pro': 'img/poco f8 pro.png',
    'galaxy-s26-ultra': 'img/s26ultra.png',
    'xiaomi-15-pro': 'img/Xiaomi 15 Pro.png',
    'iphone-16-pro-max': 'img/iphone 16 pro max.png',
    'oneplus-13': 'img/OnePlus 13.png',
    'rog-zephyrus-g14': 'img/asusrogzephyrus.png',
    'legion-pro-7i': 'img/lenovo legion.png',
    'blade-14-2024': 'img/Razer Blade 14 (2024).png',
    'sony-wh-1000xm5': 'img/Sony WH-1000XM5.png',
    'airpods-max': 'img/airpods max.png',
    'bose-qc-ultra': 'img/Bose QuietComfort Ultra Headphones.png'
  };

  products.forEach((p) => {
    p.image = productImages[p.id] || makeImage(p.category, p.palette);
  });

  try { localStorage.removeItem(KEYS.updates); } catch {}

  const cleanIds = (value, max) =>
    (Array.isArray(value) ? value : []).filter((id, i, arr) => byId.has(id) && arr.indexOf(id) === i).slice(0, max || Infinity);

  const rawSaved = store.get(KEYS.saved, []);
  const state = {
    category: 'all',
    query: '',
    sort: 'popular',
    tab: 'catalog',
    favorites: cleanIds(store.get(KEYS.favorites, [])),
    compare: cleanIds(store.get(KEYS.compare, []), MAX_COMPARE),
    saved: (Array.isArray(rawSaved) ? rawSaved : []).filter((s) => s && s.id && s.name && Array.isArray(s.ids))
  };

  const el = {
    body: document.body,
    root: document.documentElement,
    logo: $('#logo'),
    searchInput: $('#search-input'),
    suggestions: $('#search-suggestions'),
    tabs: $$('.nav-tab'),
    compareCounter: $('#compare-counter'),
    favoritesCounter: $('#favorites-counter'),
    langBtns: $$('.lang-btn'),
    categoryFilters: $('#category-filters'),
    sortSelect: $('#sort-select'),
    resultsCount: $('#results-count'),
    grid: $('#catalog-grid'),
    template: $('#product-card-template'),
    catalogEmpty: $('#catalog-empty'),
    resetFilters: $('#reset-filters-btn'),
    compareClear: $('#compare-clear-btn'),
    compareEmpty: $('#compare-empty'),
    goCatalog: $('#go-catalog-btn'),
    compareWrapper: $('#compare-wrapper'),
    compareThead: $('#compare-thead'),
    compareTbody: $('#compare-tbody'),
    compareName: $('#compare-name-input'),
    saveCompare: $('#save-compare-btn'),
    saveMsg: $('#compare-save-msg'),
    favoritesList: $('#favorites-list'),
    favoritesEmpty: $('#favorites-empty'),
    savedList: $('#saved-list'),
    savedEmpty: $('#saved-empty'),
    modal: $('#update-modal'),
    modalHead: $('#update-modal .modal-head'),
    modalBody: $('#update-modal .modal-body'),
    modalTitle: $('#update-modal-title'),
    modalSubtitle: $('#update-modal-subtitle'),
    modalDate: $('#update-modal-date'),
    modalChanges: $('#update-modal-changes'),
    modalDiff: $('#update-modal-diff'),
    modalOk: $('#update-modal-ok'),
    toasts: $('#toast-container')
  };

  let lastFocus = null;
  let openModalId = null;
  let suggestionIndex = -1;

  const isFavorite = (id) => state.favorites.includes(id);
  const isUpdateActive = (p) => Boolean(p.updateInfo && p.updateInfo.hasUpdate && (isFavorite(p.id) || p.updateInfo.fresh));

  /* ================= SKY SLINGSHOT: Солнце / Луна ================= */
  const sky = (() => {
    const root = $('#sky-slingshot');
    const orb = $('#sky-orb');
    const bar = $('#tension-bar');
    const night = $('#bg-night');
    const sun = $('.orb-sun', orb);
    const moon = $('.orb-moon', orb);

    const ORB = 44;            // диаметр шара, px
    const PAD = 10;            // отступ шара от краёв дорожки (запас для «заряда»)
    const MAX_PULL = 150;      // оттягивание (px), дающее 100 % натяжения
    const CHARGE = 10;         // насколько шар «заряжается» в обратную сторону, px
    const V_MIN = 1000;        // скорость полёта при слабом натяжении, px/с
    const V_MAX = 3400;        // скорость полёта при максимальном натяжении, px/с
    const GRAVITY = 3400;      // возврат к краю после отскока, px/с²
    const RESTITUTION = 0.36;  // упругость единственного отскока

    let H = 0;                 // высота дорожки
    let T = 1;                 // ход шара внутри дорожки
    let VH = window.innerHeight;
    let pos = 0;               // текущая позиция шара: 0..T
    let side = 0;              // 0 — наверху (день), 1 — внизу (ночь)
    let theme = 'light';
    let dragging = false;
    let flying = false;
    let startY = 0;
    let pull = 0;

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    const applyTheme = (next) => {
      theme = next;
      el.body.setAttribute('data-theme', next);
      el.root.setAttribute('data-theme', next);
      root.setAttribute('aria-checked', String(next === 'dark'));
    };

    const measure = () => {
      H = root.clientHeight;
      T = Math.max(1, H - ORB - PAD * 2);
      VH = window.innerHeight;
    };

    // Только transform: translate3d для шара; остальное — CSS-переменные на дорожке и шторке.
    const render = (p) => {
      const k = clamp(p / T, 0, 1);
      orb.style.transform = `translate3d(0, ${(PAD + p).toFixed(2)}px, 0)`;
      root.style.setProperty('--orb-local-y', `${(k * H).toFixed(1)}px`);
      night.style.setProperty('--curtain-y', `${(k * VH).toFixed(1)}px`);
      const m = clamp((k - 0.4) / 0.2, 0, 1);
      sun.style.opacity = String(1 - m);
      moon.style.opacity = String(m);
      const next = k >= 0.5 ? 'dark' : 'light';
      if (next !== theme) applyTheme(next);
    };

    const renderBar = (p, tension) => {
      const y = PAD + p + ORB / 2 - 50;
      bar.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scaleY(${(0.15 + 0.85 * tension).toFixed(3)})`;
      bar.style.background = `hsl(${(48 - 48 * tension).toFixed(0)} 96% ${(56 - 6 * tension).toFixed(0)}%)`;
    };

    const land = (target) => {
      pos = target;
      side = target > 0 ? 1 : 0;
      flying = false;
      render(pos);
      store.set(KEYS.theme, theme);
    };

    const fire = (strength) => {
      if (flying) return;
      flying = true;
      const dir = side === 0 ? 1 : -1;
      const target = dir > 0 ? T : 0;
      let v = dir * (V_MIN + strength * (V_MAX - V_MIN));
      let bounced = false;
      let last = performance.now();

      const step = (now) => {
        const dt = Math.min((now - last) / 1000, 1 / 30);
        last = now;
        if (!bounced) {
          pos += v * dt;
          if ((dir > 0 && pos >= T) || (dir < 0 && pos <= 0)) {
            pos = target;
            bounced = true;
            // ровно один упругий отскок
            v = -dir * Math.min(Math.abs(v) * RESTITUTION, Math.sqrt(2 * GRAVITY * 0.28 * T));
          }
        } else {
          v += dir * GRAVITY * dt;
          pos += v * dt;
          if ((dir > 0 && pos >= T) || (dir < 0 && pos <= 0)) {
            land(target);
            return;
          }
        }
        render(pos);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const onDown = (e) => {
      if (flying) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      startY = e.clientY;
      pull = 0;
      root.classList.add('is-dragging');
      renderBar(pos, 0);
      e.preventDefault();
    };

    const onMove = (e) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      pull = clamp(Math.abs(dy) / MAX_PULL, 0, 1);
      const base = side ? T : 0;
      // тянем вниз — шар заряжается вверх, тянем вверх — вниз
      pos = clamp(base - Math.sign(dy) * pull * CHARGE, -PAD + 2, T + PAD - 2);
      render(pos);
      renderBar(pos, pull);
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      root.classList.remove('is-dragging');
      fire(pull < 0.06 ? 0.45 : pull);
    };

    const refreshLabel = () => root.setAttribute('aria-label', t('skyAria'));

    const init = () => {
      measure();
      const stored = store.get(KEYS.theme, null);
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = stored === 'dark' || stored === 'light' ? stored : prefersDark ? 'dark' : 'light';
      side = initial === 'dark' ? 1 : 0;
      pos = side ? T : 0;
      applyTheme(initial);
      render(pos);
      refreshLabel();

      root.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      root.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fire(0.5);
        }
      });
      window.addEventListener('resize', () => {
        measure();
        render(pos);
      });
    };

    return { init, refreshLabel };
  })();

  const dismissToast = (toast) => {
    if (!toast || toast.dataset.leaving) return;
    toast.dataset.leaving = '1';
    toast.classList.add('is-hiding');
    const remove = () => toast.remove();
    toast.addEventListener('animationend', remove, { once: true });
    setTimeout(remove, 600);
  };

  const showToast = ({ title, message, type = 'success', onClick = null, duration = 5000 }) => {
    const toast = document.createElement('div');
    toast.className = `toast is-${type}`;
    if (title) {
      const strong = document.createElement('strong');
      strong.textContent = title;
      strong.style.display = 'block';
      toast.appendChild(strong);
    }
    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);
    if (onClick) {
      toast.style.cursor = 'pointer';
      toast.tabIndex = 0;
      toast.addEventListener('click', () => {
        dismissToast(toast);
        onClick();
      });
      toast.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dismissToast(toast);
          onClick();
        }
      });
    }
    el.toasts.appendChild(toast);
    const active = $$('.toast', el.toasts).filter((t) => !t.dataset.leaving);
    if (active.length > 4) dismissToast(active[0]);
    setTimeout(() => dismissToast(toast), duration);
  };

  const updateCounters = () => {
    el.compareCounter.textContent = String(state.compare.length);
    el.favoritesCounter.textContent = String(state.favorites.length);
  };

  const syncCard = (card) => {
    const p = byId.get(card.dataset.id);
    if (!p) return;
    const fav = isFavorite(p.id);
    const favBtn = $('.fav-btn', card);
    favBtn.classList.toggle('is-active', fav);
    favBtn.setAttribute('aria-pressed', String(fav));
    favBtn.setAttribute('aria-label', t(fav ? 'favRemove' : 'favAdd', { name: p.name }));
    favBtn.textContent = fav ? '♥' : '♡';
    const input = $('.compare-input', card);
    input.checked = state.compare.includes(p.id);
    const active = isUpdateActive(p);
    card.classList.toggle('has-update', active);
    const badge = $('.update-badge', card);
    badge.hidden = !active;
    badge.textContent = t('updateBadge');
    badge.setAttribute('aria-label', t('updateBadgeAria', { name: p.name }));
  };

  const syncAllCards = () => $$('.product-card').forEach(syncCard);

  const buildCard = (p) => {
    const card = el.template.content.firstElementChild.cloneNode(true);
    card.dataset.id = p.id;
    card.dataset.category = p.category;
    const media = $('.card-media', card);
    const img = document.createElement('img');
    img.className = 'card-image';
    img.src = p.image;
    img.alt = p.name;
    img.loading = 'lazy';
    media.prepend(img);
    $('.card-category', card).textContent = t(`cat_${p.category}`);
    $('.card-title', card).textContent = p.name;
    const specs = $('.card-specs', card);
    p.shortSpecs.forEach((s) => {
      const li = document.createElement('li');
      li.textContent = tx(s);
      specs.appendChild(li);
    });
    $('.card-price', card).textContent = formatPrice(p.price);
    const label = $('.compare-check span', card);
    if (label) label.textContent = t('cardCompare');
    syncCard(card);
    return card;
  };

  const getVisibleProducts = () => {
    const q = normalize(state.query);
    const list = products.filter((p) => {
      const categoryOk = state.category === 'all' || p.category === state.category;
      const queryOk = !q || normalize(p.name).includes(q);
      return categoryOk && queryOk;
    });
    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.popularity - a.popularity);
    return list;
  };

  const renderCatalog = () => {
    $$('.product-card', el.grid).forEach((n) => n.remove());
    const list = getVisibleProducts();
    const fragment = document.createDocumentFragment();
    list.forEach((p) => fragment.appendChild(buildCard(p)));
    el.grid.appendChild(fragment);
    el.grid.hidden = list.length === 0;
    el.catalogEmpty.hidden = list.length !== 0;
    el.resultsCount.textContent = list.length
      ? foundText(list.length)
      : t('emptyTitle');
  };

  const renderFavorites = () => {
    el.favoritesList.replaceChildren();
    const items = state.favorites.map((id) => byId.get(id)).filter(Boolean);
    const fragment = document.createDocumentFragment();
    items.forEach((p) => fragment.appendChild(buildCard(p)));
    el.favoritesList.appendChild(fragment);
    el.favoritesList.hidden = items.length === 0;
    el.favoritesEmpty.hidden = items.length !== 0;
  };

  const COMPARE_ROWS = [
    { key: 'rowPrice', num: (p) => p.price, text: (p) => formatPrice(p.price), best: 'min' },
    { key: 'rowDisplay', num: (p) => p.specs.displayInch, text: (p) => tx(p.specs.display), best: 'max' },
    { key: 'rowProcessor', text: (p) => tx(p.specs.processor) },
    { key: 'rowRam', num: (p) => p.specs.ram, text: (p) => (p.specs.ram ? `${p.specs.ram} ${U('ГБ')}` : null), best: 'max' },
    { key: 'rowStorage', num: (p) => p.specs.storage, text: (p) => (p.specs.storage ? formatStorage(p.specs.storage) : null), best: 'max' },
    { key: 'rowBattery', num: (p) => p.specs.batteryHours, text: (p) => tx(p.specs.battery), best: 'max' },
    { key: 'rowWeight', num: (p) => p.specs.weight, text: (p) => formatWeight(p.specs.weight), best: 'min' },
    { key: 'rowFeatures', list: (p) => p.specs.features.map(tx) }
  ];

  const renderCompare = () => {
    const items = state.compare.map((id) => byId.get(id)).filter(Boolean);
    const ready = items.length >= 2;
    el.compareWrapper.hidden = !ready;
    el.compareEmpty.hidden = ready;
    el.compareClear.disabled = items.length === 0;
    if (!ready) {
      el.compareThead.replaceChildren();
      el.compareTbody.replaceChildren();
      return;
    }

    const headRow = document.createElement('tr');
    const corner = document.createElement('th');
    corner.scope = 'col';
    corner.textContent = t('rowSpec');
    headRow.appendChild(corner);
    items.forEach((p) => {
      const th = document.createElement('th');
      th.scope = 'col';
      const img = document.createElement('img');
      img.src = p.image;
      img.alt = '';
      const name = document.createElement('div');
      name.textContent = p.name;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-ghost';
      remove.dataset.removeCompare = p.id;
      remove.textContent = t('remove');
      remove.setAttribute('aria-label', t('removeAria', { name: p.name }));
      th.append(img, name, remove);
      headRow.appendChild(th);
    });
    el.compareThead.replaceChildren(headRow);

    const fragment = document.createDocumentFragment();
    COMPARE_ROWS.forEach((row) => {
      const cells = items.map((p) => ({
        num: row.num ? row.num(p) : null,
        text: row.text ? row.text(p) : null,
        list: row.list ? row.list(p) : null
      }));
      const hasData = cells.some((c) => c.num != null || c.text || (c.list && c.list.length));
      if (!hasData) return;

      const keys = cells.map((c) => (c.list ? c.list.join('|') : c.text || ''));
      const differs = new Set(keys).size > 1;
      let bestValue = null;
      if (row.best) {
        const nums = cells.map((c) => c.num).filter((n) => n != null);
        if (nums.length >= 2 && new Set(nums).size > 1) {
          bestValue = row.best === 'min' ? Math.min(...nums) : Math.max(...nums);
        }
      }

      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = t(row.key);
      tr.appendChild(th);
      cells.forEach((c) => {
        const td = document.createElement('td');
        if (c.list) {
          c.list.forEach((f) => {
            const d = document.createElement('div');
            d.textContent = f;
            td.appendChild(d);
          });
        } else {
          td.textContent = c.text || '—';
        }
        if (differs) td.classList.add('is-diff');
        if (bestValue !== null && c.num === bestValue) td.classList.add('is-best');
        tr.appendChild(td);
      });
      fragment.appendChild(tr);
    });
    el.compareTbody.replaceChildren(fragment);
  };

  const renderSaved = () => {
    el.savedList.replaceChildren();
    el.savedEmpty.hidden = state.saved.length !== 0;
    el.savedList.hidden = state.saved.length === 0;
    const fragment = document.createDocumentFragment();
    state.saved.forEach((s) => {
      const names = cleanIds(s.ids).map((id) => byId.get(id).name);
      const li = document.createElement('li');
      li.className = 'saved-item';
      li.dataset.id = s.id;
      const title = document.createElement('h3');
      title.className = 'saved-name';
      title.textContent = s.name;
      const devices = document.createElement('p');
      devices.className = 'saved-meta';
      devices.textContent = names.join(' · ') || t('devGone');
      const date = document.createElement('p');
      date.className = 'saved-meta';
      date.textContent = t('savedAt', { date: formatDateTime(s.createdAt) });
      const actions = document.createElement('div');
      actions.className = 'saved-actions';
      const load = document.createElement('button');
      load.type = 'button';
      load.className = 'btn btn-primary';
      load.dataset.action = 'load';
      load.textContent = t('load');
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn btn-outline';
      del.dataset.action = 'delete';
      del.textContent = t('del');
      actions.append(load, del);
      li.append(title, devices, date, actions);
      fragment.appendChild(li);
    });
    el.savedList.appendChild(fragment);
  };

  const switchTab = (name) => {
    if (!TABS.includes(name)) return;
    state.tab = name;
    TABS.forEach((t) => {
      const tab = $(`#tab-${t}`);
      const view = $(`#view-${t}`);
      const active = t === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      view.classList.toggle('is-active', active);
      view.hidden = !active;
    });
    if (name === 'compare') renderCompare();
    if (name === 'favorites') renderFavorites();
    if (name === 'saved') renderSaved();
    if (name === 'catalog') renderCatalog();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setCategory = (category) => {
    state.category = category;
    $$('.chip', el.categoryFilters).forEach((chip) => {
      const active = chip.dataset.category === category;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  };

  const resetFilters = () => {
    state.query = '';
    state.sort = 'popular';
    el.searchInput.value = '';
    el.sortSelect.value = 'popular';
    setCategory('all');
    hideSuggestions();
    renderCatalog();
  };

  const hideSuggestions = () => {
    el.suggestions.hidden = true;
    el.suggestions.replaceChildren();
    el.searchInput.setAttribute('aria-expanded', 'false');
    el.searchInput.removeAttribute('aria-activedescendant');
    suggestionIndex = -1;
  };

  const setActiveSuggestion = (index) => {
    const items = $$('li', el.suggestions);
    if (!items.length) return;
    suggestionIndex = (index + items.length) % items.length;
    items.forEach((li, i) => {
      const active = i === suggestionIndex;
      li.classList.toggle('is-active', active);
      li.setAttribute('aria-selected', String(active));
    });
    el.searchInput.setAttribute('aria-activedescendant', items[suggestionIndex].id);
    items[suggestionIndex].scrollIntoView({ block: 'nearest' });
  };

  const showSuggestions = () => {
    const q = normalize(el.searchInput.value);
    if (!q) {
      hideSuggestions();
      return;
    }
    const matches = products.filter((p) => normalize(p.name).includes(q)).slice(0, 6);
    el.suggestions.replaceChildren();
    suggestionIndex = -1;
    if (!matches.length) {
      el.suggestions.hidden = true;
      el.searchInput.setAttribute('aria-expanded', 'false');
      return;
    }
    matches.forEach((p, i) => {
      const li = document.createElement('li');
      li.id = `suggestion-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.dataset.name = p.name;
      li.textContent = p.name;
      el.suggestions.appendChild(li);
    });
    el.suggestions.hidden = false;
    el.searchInput.setAttribute('aria-expanded', 'true');
  };

  const pickSuggestion = (name) => {
    el.searchInput.value = name;
    state.query = name;
    hideSuggestions();
    renderCatalog();
  };

  const toggleFavorite = (id) => {
    const p = byId.get(id);
    if (!p) return;
    const wasFav = isFavorite(id);
    state.favorites = wasFav ? state.favorites.filter((x) => x !== id) : [...state.favorites, id];
    store.set(KEYS.favorites, state.favorites);
    updateCounters();
    syncAllCards();
    if (state.tab === 'favorites') renderFavorites();
    showToast({
      type: 'success',
      message: t(wasFav ? 'favRemoved' : 'favAdded', { name: p.name }),
      duration: 2500
    });
  };

  const persistCompare = () => {
    store.set(KEYS.compare, state.compare);
    updateCounters();
    syncAllCards();
    renderCompare();
  };

  const setCompare = (id, checked, input) => {
    const p = byId.get(id);
    if (!p) return;
    if (checked) {
      if (state.compare.includes(id)) return;
      if (state.compare.length >= MAX_COMPARE) {
        if (input) input.checked = false;
        showToast({ type: 'error', message: t('compareMax', { n: MAX_COMPARE }), duration: 3000 });
        return;
      }
      state.compare.push(id);
    } else {
      state.compare = state.compare.filter((x) => x !== id);
    }
    persistCompare();
  };

  const setSaveMessage = (text, isError) => {
    el.saveMsg.textContent = text;
    el.saveMsg.classList.toggle('is-error', Boolean(isError));
  };

  const saveCurrentCompare = () => {
    const name = el.compareName.value.trim();
    if (state.compare.length < 2) {
      setSaveMessage(t('needTwo'), true);
      return;
    }
    if (!name) {
      setSaveMessage(t('needName'), true);
      el.compareName.focus();
      return;
    }
    const existing = state.saved.find((s) => normalize(s.name) === normalize(name));
    const entry = {
      id: existing ? existing.id : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      name,
      ids: [...state.compare],
      createdAt: new Date().toISOString()
    };
    state.saved = existing ? state.saved.map((s) => (s.id === existing.id ? entry : s)) : [entry, ...state.saved];
    store.set(KEYS.saved, state.saved);
    el.compareName.value = '';
    setSaveMessage(t(existing ? 'savedUpd' : 'savedNew', { name }), false);
    showToast({ type: 'success', title: t('toastSaved'), message: t('toastSavedMsg', { name }), duration: 3500 });
    renderSaved();
  };

  const loadSaved = (id) => {
    const saved = state.saved.find((s) => s.id === id);
    if (!saved) return;
    const ids = cleanIds(saved.ids, MAX_COMPARE);
    state.compare = ids;
    persistCompare();
    switchTab('compare');
    if (ids.length < 2) {
      showToast({ type: 'error', message: t('partialGone'), duration: 3500 });
    } else {
      showToast({ type: 'success', message: t('loaded', { name: saved.name }), duration: 2500 });
    }
  };

  const deleteSaved = (id) => {
    const saved = state.saved.find((s) => s.id === id);
    if (!saved) return;
    state.saved = state.saved.filter((s) => s.id !== id);
    store.set(KEYS.saved, state.saved);
    renderSaved();
    showToast({ type: 'success', message: t('deleted', { name: saved.name }), duration: 2500 });
  };

  const ensureModalExtras = () => {
    let img = $('#update-modal-image');
    if (!img) {
      img = document.createElement('img');
      img.id = 'update-modal-image';
      img.alt = '';
      el.modalHead.prepend(img);
    }
    let desc = $('#update-modal-description');
    if (!desc) {
      desc = document.createElement('p');
      desc.id = 'update-modal-description';
      desc.style.marginBottom = '14px';
      desc.style.color = 'var(--text-soft)';
      el.modalBody.insertBefore(desc, el.modalDate);
    }
    return { img, desc };
  };

  const openUpdateModal = (id, trigger) => {
    const p = byId.get(id);
    if (!p || !p.updateInfo || !p.updateInfo.hasUpdate) return;
    const info = p.updateInfo;
    const { img, desc } = ensureModalExtras();
    lastFocus = trigger || document.activeElement;
    openModalId = id;
    img.src = p.image;
    img.alt = p.name;
    el.modalTitle.textContent = tx(info.title);
    el.modalSubtitle.textContent = `${p.name} · ${tx(info.version)}`;
    desc.textContent = tx(info.description);
    el.modalDate.textContent = t('updDate', { date: formatDate(info.date) });
    el.modalChanges.replaceChildren();
    info.changes.forEach((c) => {
      const li = document.createElement('li');
      li.textContent = tx(c);
      el.modalChanges.appendChild(li);
    });
    el.modalDiff.replaceChildren();
    info.diff.forEach((d) => {
      const row = document.createElement('div');
      row.className = 'diff-row';
      const label = document.createElement('strong');
      label.textContent = `${tx(d.label)}:`;
      const oldV = document.createElement('del');
      oldV.className = 'old';
      oldV.textContent = tx(d.old);
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      const newV = document.createElement('ins');
      newV.className = 'new';
      newV.textContent = tx(d.new);
      row.append(label, oldV, arrow, newV);
      el.modalDiff.appendChild(row);
    });
    el.modal.hidden = false;
    el.body.classList.add('modal-open');
    requestAnimationFrame(() => el.modalOk.focus());
  };

  const closeUpdateModal = () => {
    if (el.modal.hidden) return;
    el.modal.hidden = true;
    openModalId = null;
    el.body.classList.remove('modal-open');
    if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === 'function') lastFocus.focus();
    lastFocus = null;
  };

  const applyStaticI18n = () => {
    document.documentElement.lang = lang;
    document.title = t('docTitle');
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDesc'));
    $$('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach((n) => n.setAttribute('placeholder', t(n.dataset.i18nPlaceholder)));
    $$('[data-i18n-aria]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
    el.langBtns.forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    sky.refreshLabel();
  };

  const setLang = (next) => {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    store.set(KEYS.lang, lang);
    applyStaticI18n();
    hideSuggestions();
    setSaveMessage('', false);
    renderCatalog();
    renderFavorites();
    renderCompare();
    renderSaved();
    if (!el.modal.hidden && openModalId) openUpdateModal(openModalId, lastFocus);
  };

  const bindEvents = () => {
    el.langBtns.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

    el.tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = el.tabs[(index + dir + el.tabs.length) % el.tabs.length];
        next.focus();
        switchTab(next.dataset.tab);
      });
    });

    el.logo.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('catalog');
    });

    el.searchInput.addEventListener('input', () => {
      state.query = el.searchInput.value;
      if (state.tab !== 'catalog') switchTab('catalog');
      else renderCatalog();
      showSuggestions();
    });
    el.searchInput.addEventListener('focus', showSuggestions);
    el.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (el.suggestions.hidden) showSuggestions();
        setActiveSuggestion(suggestionIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSuggestion(suggestionIndex - 1);
      } else if (e.key === 'Enter') {
        const items = $$('li', el.suggestions);
        if (suggestionIndex >= 0 && items[suggestionIndex]) {
          e.preventDefault();
          pickSuggestion(items[suggestionIndex].dataset.name);
        } else {
          hideSuggestions();
        }
      }
    });
    el.suggestions.addEventListener('mousedown', (e) => e.preventDefault());
    el.suggestions.addEventListener('click', (e) => {
      const li = e.target.closest('li');
      if (li) pickSuggestion(li.dataset.name);
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#search-box')) hideSuggestions();
    });

    el.categoryFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      setCategory(chip.dataset.category);
      renderCatalog();
    });
    el.sortSelect.addEventListener('change', () => {
      state.sort = el.sortSelect.value;
      renderCatalog();
    });
    el.resetFilters.addEventListener('click', resetFilters);

    document.addEventListener('click', (e) => {
      const fav = e.target.closest('.fav-btn');
      if (fav) {
        const card = fav.closest('.product-card');
        if (card) toggleFavorite(card.dataset.id);
        return;
      }
      const badge = e.target.closest('.update-badge');
      if (badge) {
        const card = badge.closest('.product-card');
        if (card) openUpdateModal(card.dataset.id, badge);
        return;
      }
      const remove = e.target.closest('[data-remove-compare]');
      if (remove) {
        setCompare(remove.dataset.removeCompare, false);
        return;
      }
      if (e.target.closest('[data-close-modal]')) closeUpdateModal();
    });

    document.addEventListener('change', (e) => {
      const input = e.target.closest('.compare-input');
      if (!input) return;
      const card = input.closest('.product-card');
      if (card) setCompare(card.dataset.id, input.checked, input);
    });

    el.compareClear.addEventListener('click', () => {
      state.compare = [];
      persistCompare();
      setSaveMessage('', false);
    });
    el.goCatalog.addEventListener('click', () => switchTab('catalog'));
    el.saveCompare.addEventListener('click', saveCurrentCompare);
    el.compareName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveCurrentCompare();
      }
    });
    el.compareName.addEventListener('input', () => setSaveMessage('', false));

    el.savedList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const item = btn.closest('.saved-item');
      if (!item) return;
      if (btn.dataset.action === 'load') loadSaved(item.dataset.id);
      else if (btn.dataset.action === 'delete') deleteSaved(item.dataset.id);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.modal.hidden) closeUpdateModal();
        else if (!el.suggestions.hidden) hideSuggestions();
        return;
      }
      if (e.key === 'Tab' && !el.modal.hidden) {
        const focusable = $$('button:not([hidden]):not([disabled])', el.modal);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  };

  const init = () => {
    applyStaticI18n();
    sky.init();
    setCategory('all');
    el.sortSelect.value = state.sort;
    updateCounters();
    renderCatalog();
    renderFavorites();
    renderCompare();
    renderSaved();
    bindEvents();
    switchTab('catalog');
    window.scrollTo(0, 0);
  };

  init();
})();