// Базовый путь к иконкам карт (открытый репозиторий RoyaleAPI)
const CARD_IMG_URL = "https://royaleapi.github.io/cr-api-assets/cards-150/";

// 1. СПРАВОЧНИК КАРТ (ключ: { название, стоимость эликсира })
const cardsDB = {
  "hog-rider":      { name: "Всадник на кабане", elixir: 4 },
  "musketeer":      { name: "Мушкетёр", elixir: 4 },
  "ice-golem":      { name: "Ледяной голем", elixir: 2 },
  "skeletons":      { name: "Скелеты", elixir: 1 },
  "ice-spirit":     { name: "Ледяной дух", elixir: 1 },
  "cannon":         { name: "Пушка", elixir: 3 },
  "fireball":       { name: "Огненный шар", elixir: 4 },
  "the-log":        { name: "Бревно", elixir: 2 },
  "goblin-barrel":  { name: "Гоблинская бочка", elixir: 3 },
  "princess":       { name: "Принцесса", elixir: 3 },
  "goblin-gang":    { name: "Банда гоблинов", elixir: 3 },
  "knight":         { name: "Рыцарь", elixir: 3 },
  "inferno-tower":  { name: "Адская башня", elixir: 5 },
  "rocket":         { name: "Ракета", elixir: 6 },
  "pekka":          { name: "П.Е.К.К.А.", elixir: 7 },
  "battle-ram":     { name: "Боевой таран", elixir: 4 },
  "bandit":         { name: "Бандитка", elixir: 3 },
  "royal-ghost":    { name: "Королевский призрак", elixir: 3 },
  "electro-wizard": { name: "Громовержец", elixir: 4 },
  "magic-archer":   { name: "Магический лучник", elixir: 4 },
  "poison":         { name: "Яд", elixir: 4 },
  "zap":            { name: "Разряд", elixir: 2 },
  "royal-giant":      { name: "Королевский гигант", elixir: 6 },
  "fisherman":        { name: "Рыбак", elixir: 3 },
  "hunter":           { name: "Охотник", elixir: 4 },
  "electro-spirit":   { name: "Электродух", elixir: 1 },
  "lava-hound":       { name: "Адская гончая", elixir: 7 },
  "balloon":          { name: "Воздушный шар", elixir: 5 },
  "barbarians":       { name: "Варвары", elixir: 5 },
  "skeleton-dragons": { name: "Драконы-скелеты", elixir: 4 },
  "mega-minion":      { name: "Мегаминьон", elixir: 3 },
  "tombstone":        { name: "Надгробие", elixir: 3 },
  "graveyard":        { name: "Кладбище", elixir: 5 },
  "baby-dragon":      { name: "Маленький дракон", elixir: 4 },
  "ice-wizard":       { name: "Ледяной колдун", elixir: 3 },
  "tornado":          { name: "Торнадо", elixir: 3 },
  "barbarian-barrel": { name: "Бочка с варваром", elixir: 2 },
  "giant":            { name: "Гигант", elixir: 5 },
  "bowler":           { name: "Вышибала", elixir: 5 },
  "dark-prince":      { name: "Тёмный принц", elixir: 4 },
  "bats":             { name: "Летучие мыши", elixir: 2 },
  "arrows":           { name: "Стрелы", elixir: 3 },
  "freeze":           { name: "Заморозка", elixir: 4 },
  "inferno-dragon":   { name: "Пламенный дракон", elixir: 4 },
  "valkyrie":         { name: "Валькирия", elixir: 4 },
  "goblin-giant":     { name: "Гоблин-гигант", elixir: 6 },
  "sparky":           { name: "Спарки", elixir: 6 },
  "mini-pekka":       { name: "Мини-П.Е.К.К.А.", elixir: 4 },
  "rage":             { name: "Ярость", elixir: 2 },
  "tesla":            { name: "Тесла", elixir: 4 },
  "dart-goblin":      { name: "Гоблин с дротиками", elixir: 3 },
  "guards":           { name: "Стражи", elixir: 3 },
  "mighty-miner":     { name: "Могучий шахтёр", elixir: 4 },
  "firecracker":      { name: "Огненная лучница", elixir: 3 },
  "earthquake":       { name: "Землетрясение", elixir: 3 },
  "mother-witch":     { name: "Мать ведьм", elixir: 4 },
  "phoenix":          { name: "Феникс", elixir: 4 },
  "goblin-cage":      { name: "Клетка с гоблином", elixir: 4 },
  "lightning":        { name: "Молния", elixir: 6 },
  "monk":             { name: "Монах", elixir: 5 },
  "ram-rider":        { name: "Всадница на баране", elixir: 5 },
  "giant-skeleton":   { name: "Гигантский скелет", elixir: 6 },
  "x-bow":            { name: "Арбалет", elixir: 6 },
  "archers":          { name: "Лучницы", elixir: 3 },
  "mortar":           { name: "Мортира", elixir: 4 },
  "miner":            { name: "Шахтёр", elixir: 3 },
  "spear-goblins":    { name: "Гоблины-копейщики", elixir: 2 },
  "furnace":         { name: "Печь", elixir: 4 },
  "goblin-hut":      { name: "Хижина гоблинов", elixir: 5 },
  "witch":           { name: "Ведьма", elixir: 5 },
  "giant-snowball":  { name: "Гигантский снежок", elixir: 2 },
  "minions":         { name: "Миньоны", elixir: 3 },
  "zappies":         { name: "Мини-генераторы", elixir: 4 },
  "mega-knight":     { name: "Мегарыцарь", elixir: 7 },
  "skeleton-barrel": { name: "Бочка со скелетами", elixir: 3 },
  "archer-queen":    { name: "Королева лучниц", elixir: 5 },
  "royal-hogs":      { name: "Королевские кабаны", elixir: 5 },
  "royal-delivery":  { name: "Королевская почта", elixir: 3 },
  "wall-breakers":   { name: "Стенобои", elixir: 2 },
  "prince":          { name: "Принц", elixir: 5 }
};

// 2. БАЗА КОЛОД (archetype пригодится на следующем шаге для фильтров)
const decks = [
  {
    name: "Хог 2.6 (Классика)",
    archetype: "cycle",
    tip: "Быстро прокручивай Хога и отбивайся дешёвыми картами через Пушку и Мушкетёра.",
    cards: ["hog-rider", "musketeer", "ice-golem", "skeletons", "ice-spirit", "cannon", "fireball", "the-log"]
  },
  {
    name: "Классический Логбейт",
    archetype: "control",
    tip: "Выманивай Бревно Принцессой или Бандой, а затем сразу кидай Гоблинскую бочку.",
    cards: ["goblin-barrel", "princess", "goblin-gang", "knight", "inferno-tower", "ice-spirit", "rocket", "the-log"]
  },
  {
    name: "Пекка Бриджспам",
    archetype: "aggro",
    tip: "Защищайся Пеккой от тяжёлых танков и дави по обеим линиям через Таран и Бандитку.",
    cards: ["pekka", "battle-ram", "bandit", "royal-ghost", "electro-wizard", "magic-archer", "poison", "zap"]
  },
  {
    name: "Коргиг 3.0",
    archetype: "control",
    tip: "Притягивай Рыбаком защитников соперника от Королевского гиганта и добивай их Охотником в упор.",
    cards: ["royal-giant", "fisherman", "hunter", "royal-ghost", "electro-spirit", "skeletons", "fireball", "the-log"]
  },
  {
    name: "Классический Лавалун",
    archetype: "aggro",
    tip: "Запускай Гончую от короля в двойном эликсире, а когда она примет урон башни — выпускай Шар и поддерживай заклинаниями.",
    cards: ["lava-hound", "balloon", "barbarians", "skeleton-dragons", "mega-minion", "tombstone", "fireball", "zap"]
  },
  // --- КЛАДБИЩЕ (5 вариаций) ---
  {
    name: "Классическое Кладбище (Сплэшъярд)",
    archetype: "control",
    tip: "Глухо обороняйся Ледяным колдуном, Драконом и Торнадо, а выживших юнитов отправляй в контратаку под Кладбище.",
    cards: ["graveyard", "baby-dragon", "ice-wizard", "knight", "tombstone", "poison", "tornado", "barbarian-barrel"]
  },
  {
    name: "Гигант + Кладбище",
    archetype: "aggro",
    tip: "Копи мощный пуш с Гигантом и Вышибалой, а как только Гигант перейдёт мост — накрывай башню Кладбищем и Стрелами.",
    cards: ["giant", "graveyard", "bowler", "dark-prince", "mega-minion", "bats", "arrows", "barbarian-barrel"]
  },
  {
    name: "Кладбище с Заморозкой",
    archetype: "control",
    tip: "Не свети Заморозку до двойного эликсира — прибереги её на один неожиданный пуш с Кладбищем и Вышибалой.",
    cards: ["graveyard", "freeze", "bowler", "inferno-dragon", "baby-dragon", "valkyrie", "tornado", "barbarian-barrel"]
  },
  {
    name: "Кладбище с Печью и Хижиной",
    archetype: "control",
    tip: "Постоянно дави на башню спавнерами (Печь и Хижина), защищайся Ледяным колдуном с Рыцарем и добивай связкой Кладбище + Яд.",
    cards: ["furnace", "ice-wizard", "knight", "goblin-hut", "skeletons", "poison", "the-log", "graveyard"]
  },
  {
    name: "Гигант + Кладбище (Ведьма и Мини-генераторы)",
    archetype: "aggro",
    tip: "Разделяй Мини-генераторов для контроля обеих линий, прикрывай Ведьму Гигантом и отбрасывай защитников Снежком под Кладбище.",
    cards: ["witch", "bowler", "giant-snowball", "graveyard", "giant", "minions", "zappies", "arrows"]
  },

  // --- ГОБЛИН-ГИГАНТ + СПАРКИ ---
  {
    name: "Гоблин-гигант + Спарки",
    archetype: "aggro",
    tip: "Ставь Спарки за главной башней, прикрывай её Гоблин-гигантом у моста и ускоряй пуш Яростью.",
    cards: ["goblin-giant", "sparky", "dark-prince", "mini-pekka", "electro-wizard", "mega-minion", "rage", "zap"]
  },

  // --- ЛОГБЕЙТ (2 вариации) ---
  {
    name: "Логбейт (Валькирия + Тесла)",
    archetype: "control",
    tip: "Играй от надёжной защиты через Валькирию и Теслу, постоянно поддавливая Принцессой у моста и Бочкой.",
    cards: ["goblin-barrel", "princess", "valkyrie", "tesla", "goblin-gang", "ice-spirit", "rocket", "the-log"]
  },
  {
    name: "Быстрый Логбейт с Дротиком",
    archetype: "cycle",
    tip: "Перекручивай соперника дешёвыми картами и постоянно выманивай мелкие заклинания на Дротика и Принцессу.",
    cards: ["goblin-barrel", "princess", "dart-goblin", "guards", "knight", "cannon", "fireball", "the-log"]
  },

  // --- ХОГ 2.8 ---
  {
    name: "Хог 2.8 (Огненная лучница + Могучий шахтёр)",
    archetype: "cycle",
    tip: "Пробивай здания Землетрясением, используй ускоренный цикл чемпиона и защищайся Теслой с Лучницей.",
    cards: ["hog-rider", "mighty-miner", "firecracker", "earthquake", "tesla", "ice-spirit", "skeletons", "the-log"]
  },

  // --- КОРГИГ (2 вариации) ---
  {
    name: "Коргиг с Матерью ведьм",
    archetype: "control",
    tip: "Превращай мелких защитников соперника в кабанчиков Матерью ведьм и прикрывай ими Королевского гиганта.",
    cards: ["royal-giant", "mother-witch", "fisherman", "royal-ghost", "electro-spirit", "skeletons", "fireball", "barbarian-barrel"]
  },
  {
    name: "Коргиг (Феникс + Клетка)",
    archetype: "control",
    tip: "Останавливай танки Клеткой и Рыбаком, а в атаке сноси здания соперника Молнией.",
    cards: ["royal-giant", "phoenix", "goblin-cage", "fisherman", "royal-ghost", "electro-spirit", "lightning", "barbarian-barrel"]
  },

  // --- БРИДЖСПАМЫ (2 вариации) ---
  {
    name: "Бриджспам (Монах + Всадница)",
    archetype: "aggro",
    tip: "Прожимай способность Монаха против заклинаний и стрелков, параллельно продавливая вторую линию Всадницей и Бандиткой.",
    cards: ["monk", "ram-rider", "bandit", "royal-ghost", "electro-wizard", "barbarian-barrel", "fireball", "ice-spirit"]
  },
  {
    name: "Бриджспам с Гигантским скелетом",
    archetype: "aggro",
    tip: "Забирай крупные пуши соперника бомбой Гигантского скелета и сразу наказывай по обеим линиям Тараном и Бандиткой.",
    cards: ["giant-skeleton", "battle-ram", "bandit", "royal-ghost", "mother-witch", "electro-wizard", "fireball", "zap"]
  },

  // --- АТАКУЮЩИЕ ЗДАНИЯ / ОСАДА (2 вариации) ---
  {
    name: "Арбалет 3.0",
    archetype: "siege",
    tip: "Ставь Арбалет с Теслой, когда у соперника нет танка в руке, и перекручивай его защиту быстрым циклом.",
    cards: ["x-bow", "tesla", "archers", "knight", "skeletons", "electro-spirit", "fireball", "the-log"]
  },
  {
    name: "Мортира + Шахтёр",
    archetype: "siege",
    tip: "Прикрывай Мортиру роем и Рыцарем, а если башня хорошо защищена — дожимайте её связкой Шахтёр + Летучие мыши.",
    cards: ["mortar", "miner", "knight", "goblin-gang", "spear-goblins", "bats", "fireball", "the-log"]
  }, 
  // --- МЕГАРЫЦАРЬ И КОРОЛЕВА ЛУЧНИЦ ---
  {
    name: "Мегарыцарь Запбейт",
    archetype: "aggro",
    tip: "Выманивай Разряд и Стрелы на рой, падай Мегарыцарем на пуш соперника и сразу добавляй Бочку со скелетами с Шахтёром.",
    cards: ["mega-knight", "skeleton-barrel", "miner", "inferno-dragon", "goblin-gang", "bats", "spear-goblins", "zap"]
  },
  {
    name: "Королевские кабаны + Королева лучниц",
    archetype: "cycle",
    tip: "Разделяй Кабанов по двум линиям, сноси здания Землетрясением и забирай защиту соперника способностью Королевы.",
    cards: ["archer-queen", "royal-hogs", "royal-delivery", "earthquake", "cannon", "skeletons", "ice-spirit", "the-log"]
  },
  {
    name: "Мегарыцарь + Королева и Стенобои",
    archetype: "aggro",
    tip: "Забирай атаки соперника Мегарыцарем и Принцем, а в контратаку сразу дави по обеим линиям Стенобоями, Бандиткой и Королевой.",
    cards: ["wall-breakers", "archer-queen", "mega-knight", "prince", "bandit", "arrows", "bats", "zap"]
  }
];

// 3. ПОИСК ЭЛЕМЕНТОВ ИЗ HTML
const generateBtn = document.getElementById('generate-btn');
const deckPlaceholder = document.getElementById('deck-placeholder');
const deckGrid = document.getElementById('deck-grid');
const deckName = document.getElementById('deck-name');
const deckMeta = document.getElementById('deck-meta');
const deckElixir = document.getElementById('deck-elixir');
const deckTip = document.getElementById('deck-tip');
const filterButtons = document.querySelectorAll('.filter-btn');
const historySection = document.getElementById('history-section');
const historyList = document.getElementById('history-list');
const shareBtn = document.getElementById('share-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const excludeToggleBtn = document.getElementById('exclude-toggle');
const excludeCount = document.getElementById('exclude-count');
const excludePanel = document.getElementById('exclude-panel');
const excludeGrid = document.getElementById('exclude-grid');
const excludeResetBtn = document.getElementById('exclude-reset');

// Set хранит только уникальные ключи карт (удобнее обычного массива)
let excludedCards = new Set();

// Состояние приложения
let currentArchetype = 'all';
let lastDeckName = '';
let deckHistory = []; // Массив для хранения до 5 последних колод
let currentDeck = null; // Храним объект текущей колоды для кнопки «Поделиться»

// 4. ПЕРЕКЛЮЧЕНИЕ ФИЛЬТРОВ
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    currentArchetype = btn.dataset.archetype;
  });
});

// 5. ОТРИСОВКА КОНКРЕТНОЙ КОЛОДЫ НА ЭКРАНЕ
function renderDeck(selectedDeck) {
  currentDeck = selectedDeck;
  shareBtn.classList.remove('is-hidden');
  lastDeckName = selectedDeck.name;

  // Прячем заглушку и очищаем сетку от прошлой колоды
  deckPlaceholder.classList.add('is-hidden');
  deckGrid.innerHTML = '';

  let totalElixir = 0;

  // Создаём 8 карточек и суммируем их стоимость
  selectedDeck.cards.forEach((cardKey) => {
    const card = cardsDB[cardKey];
    totalElixir += card.elixir;

    const cardEl = document.createElement('div');
    cardEl.className = 'card-item';
    cardEl.innerHTML = `
      <span class="card-item__elixir">${card.elixir}</span>
      <img src="${CARD_IMG_URL}${cardKey}.png" alt="${card.name}" title="${card.name}" class="card-item__img">
    `;

    deckGrid.appendChild(cardEl);
  });

  // Считаем средний эликсир
  const avgElixir = (totalElixir / selectedDeck.cards.length).toFixed(1);

  // Выводим название, эликсир и совет
  deckName.textContent = selectedDeck.name;
  deckElixir.textContent = `💧 Средний эликсир: ${avgElixir}`;
  deckTip.textContent = selectedDeck.tip;

  // Показываем сетку и блок мета-информации + перезапускаем анимацию
  deckGrid.classList.remove('is-hidden');
  deckMeta.classList.remove('is-hidden');
  deckGrid.style.animation = 'none';
  deckGrid.offsetHeight;
  deckGrid.style.animation = '';

  // Обновляем подсветку активной колоды в истории
  renderHistory();
}

// 6. ДОБАВЛЕНИЕ В ИСТОРИЮ (МАКСИМУМ 5 УНИКАЛЬНЫХ КОЛОД)
function addToHistory(deck) {
  // Убираем дубликат, если такая колода уже была в списке
  deckHistory = deckHistory.filter((item) => item.name !== deck.name);

  // Добавляем свежую колоду в начало списка
  deckHistory.unshift(deck);

  // Оставляем только последние 5
  if (deckHistory.length > 5) {
    deckHistory.pop();
  }
}

// 7. ОТРИСОВКА СПИСКА ИСТОРИИ
function renderHistory() {
  if (deckHistory.length === 0) return;

  historySection.classList.remove('is-hidden');
  historyList.innerHTML = '';

  deckHistory.forEach((deck) => {
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'history__item';
    itemBtn.textContent = deck.name;

    if (deck.name === lastDeckName) {
      itemBtn.classList.add('is-active');
    }

    // По клику возвращаем эту колоду на экран
    itemBtn.addEventListener('click', () => {
      renderDeck(deck);
    });

    historyList.appendChild(itemBtn);
  });
}

// ГЕНЕРАЦИЯ СЛУЧАЙНОЙ КОЛОДЫ С УЧЁТОМ ФИЛЬТРА И ИСКЛЮЧЕНИЙ
function showRandomDeck() {
  const filteredDecks = decks.filter((deck) => {
    // 1. Проверка архетипа
    const matchesArchetype = currentArchetype === 'all' || deck.archetype === currentArchetype;
    // 2. Проверка: нет ли среди 8 карт колоды хотя бы одной исключённой
    const hasExcludedCard = deck.cards.some((cardKey) => excludedCards.has(cardKey));

    return matchesArchetype && !hasExcludedCard;
  });

  // Если все колоды отсеялись — сообщаем об этом пользователю
  if (filteredDecks.length === 0) {
    deckGrid.classList.add('is-hidden');
    deckPlaceholder.classList.remove('is-hidden');
    shareBtn.classList.add('is-hidden');
    deckName.textContent = 'Подходящих колод не найдено 😕';
    deckMeta.classList.remove('is-hidden');
    deckElixir.textContent = 'Попробуй убрать часть исключений';
    deckTip.textContent = 'Или выбери архетип «Все», чтобы расширить поиск.';
    return;
  }

  let selectedDeck;

  do {
    const randomIndex = Math.floor(Math.random() * filteredDecks.length);
    selectedDeck = filteredDecks[randomIndex];
  } while (selectedDeck.name === lastDeckName && filteredDecks.length > 1);

  addToHistory(selectedDeck);
  renderDeck(selectedDeck);
}

// 9. КОПИРОВАНИЕ ССЫЛКИ НА ТЕКУЩУЮ КОЛОДУ
async function shareDeck() {
  if (!currentDeck) return;

  const deckIndex = decks.indexOf(currentDeck);
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set('deck', deckIndex);

  try {
    await navigator.clipboard.writeText(shareUrl.toString());

    // Показываем обратную связь на 2 секунды
    shareBtn.textContent = 'Скопировано ✓';
    shareBtn.classList.add('is-copied');

    setTimeout(() => {
      shareBtn.textContent = 'Поделиться';
      shareBtn.classList.remove('is-copied');
    }, 2000);
  } catch (err) {
    // Запасной вариант, если браузер не дал доступ к буферу (например, при открытии локального файла)
    prompt('Скопируй ссылку на колоду:', shareUrl.toString());
  }
}

// 10. ОТКРЫТИЕ КОЛОДЫ ПО ССЫЛКЕ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
function loadDeckFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const deckParam = params.get('deck');

  if (deckParam !== null) {
    const index = Number(deckParam);
    // Проверяем, что индекс — реальное число и такая колода есть в базе
    if (!Number.isNaN(index) && decks[index]) {
      addToHistory(decks[index]);
      renderDeck(decks[index]);
    }
  }
}

// 12. ИСКЛЮЧЕНИЕ КАРТ
function saveExcludedCards() {
  localStorage.setItem('clashExcludedCards', JSON.stringify([...excludedCards]));
}

function updateExcludeCounter() {
  excludeCount.textContent = `(${excludedCards.size})`;
}

function renderExcludeGrid() {
  excludeGrid.innerHTML = '';

  // Сортируем все карты из cardsDB по русскому названию
  const sortedKeys = Object.keys(cardsDB).sort((a, b) =>
    cardsDB[a].name.localeCompare(cardsDB[b].name, 'ru')
  );

  sortedKeys.forEach((cardKey) => {
    const card = cardsDB[cardKey];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'exclude-card';
    btn.title = card.name;

    if (excludedCards.has(cardKey)) {
      btn.classList.add('is-excluded');
    }

    btn.innerHTML = `<img src="${CARD_IMG_URL}${cardKey}.png" alt="${card.name}" loading="lazy">`;

    btn.addEventListener('click', () => {
      if (excludedCards.has(cardKey)) {
        excludedCards.delete(cardKey);
        btn.classList.remove('is-excluded');
      } else {
        excludedCards.add(cardKey);
        btn.classList.add('is-excluded');
      }

      updateExcludeCounter();
      saveExcludedCards();
    });

    excludeGrid.appendChild(btn);
  });
}

function loadExcludedCards() {
  const saved = localStorage.getItem('clashExcludedCards');
  if (saved) {
    try {
      excludedCards = new Set(JSON.parse(saved));
    } catch (e) {
      excludedCards = new Set();
    }
  }
  updateExcludeCounter();
  renderExcludeGrid();
}

// 13. ПЕРЕКЛЮЧЕНИЕ И СОХРАНЕНИЕ ТЕМЫ
function applyTheme(isDark) {
  document.body.classList.toggle('dark-theme', isDark);
  themeToggleBtn.textContent = isDark ? '☀️ Закат Vice' : '🌙 Ночной режим';
}

function toggleTheme() {
  const isDarkNow = !document.body.classList.contains('dark-theme');
  applyTheme(isDarkNow);
  localStorage.setItem('clashDeckTheme', isDarkNow ? 'dark' : 'vice');
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem('clashDeckTheme');
  applyTheme(savedTheme === 'dark');
}

// 14. ЗАПУСК ВСЕХ СОБЫТИЙ И ИНИЦИАЛИЗАЦИЯ
generateBtn.addEventListener('click', showRandomDeck);
shareBtn.addEventListener('click', shareDeck);
themeToggleBtn.addEventListener('click', toggleTheme);

excludeToggleBtn.addEventListener('click', () => {
  excludePanel.classList.toggle('is-hidden');
});

excludeResetBtn.addEventListener('click', () => {
  excludedCards.clear();
  saveExcludedCards();
  updateExcludeCounter();
  renderExcludeGrid();
});

loadSavedTheme();
loadExcludedCards();
loadDeckFromUrl();