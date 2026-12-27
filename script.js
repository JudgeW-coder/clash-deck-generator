// Базовые пути к ассетам и данным RoyaleAPI
const CARD_IMG_URL = "https://royaleapi.github.io/cr-api-assets/cards-150/";
const CARDS_DATA_URL = "https://royaleapi.github.io/cr-api-data/json/cards.json";

const ARCHETYPE_LABELS = {
  cycle: "Цикл",
  control: "Контроль",
  aggro: "Агро",
  siege: "Осада"
};

// 1. СПРАВОЧНИК КАРТ
const cardsDB = {
  "hog-rider":        { name: "Всадник на кабане", elixir: 4 },
  "musketeer":        { name: "Мушкетёр", elixir: 4 },
  "ice-golem":        { name: "Ледяной голем", elixir: 2 },
  "skeletons":        { name: "Скелеты", elixir: 1 },
  "ice-spirit":       { name: "Ледяной дух", elixir: 1 },
  "cannon":           { name: "Пушка", elixir: 3 },
  "fireball":         { name: "Огненный шар", elixir: 4 },
  "the-log":          { name: "Бревно", elixir: 2 },
  "goblin-barrel":    { name: "Гоблинская бочка", elixir: 3 },
  "princess":         { name: "Принцесса", elixir: 3 },
  "goblin-gang":      { name: "Банда гоблинов", elixir: 3 },
  "knight":           { name: "Рыцарь", elixir: 3 },
  "inferno-tower":    { name: "Адская башня", elixir: 5 },
  "rocket":           { name: "Ракета", elixir: 6 },
  "pekka":            { name: "П.Е.К.К.А.", elixir: 7 },
  "battle-ram":       { name: "Боевой таран", elixir: 4 },
  "bandit":           { name: "Бандитка", elixir: 3 },
  "royal-ghost":      { name: "Королевский призрак", elixir: 3 },
  "electro-wizard":   { name: "Громовержец", elixir: 4 },
  "magic-archer":     { name: "Магический лучник", elixir: 4 },
  "poison":           { name: "Яд", elixir: 4 },
  "zap":              { name: "Разряд", elixir: 2 },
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
  "furnace":          { name: "Печь", elixir: 4 },
  "goblin-hut":       { name: "Хижина гоблинов", elixir: 5 },
  "witch":            { name: "Ведьма", elixir: 5 },
  "giant-snowball":   { name: "Гигантский снежок", elixir: 2 },
  "minions":          { name: "Миньоны", elixir: 3 },
  "zappies":          { name: "Мини-генераторы", elixir: 4 },
  "mega-knight":      { name: "Мегарыцарь", elixir: 7 },
  "skeleton-barrel":  { name: "Бочка со скелетами", elixir: 3 },
  "archer-queen":     { name: "Королева лучниц", elixir: 5 },
  "royal-hogs":       { name: "Королевские кабаны", elixir: 5 },
  "royal-delivery":   { name: "Королевская почта", elixir: 3 },
  "wall-breakers":    { name: "Стенобои", elixir: 2 },
  "prince":           { name: "Принц", elixir: 5 }
};

// 2. БАЗА КОЛОД (evos — эволюции, heroes — героизм; если карта в обоих — комбо-подсветка)
const decks = [
  {
    name: "Хог 2.6 (Классика)",
    archetype: "cycle",
    evos: ["musketeer", "skeletons"],
    heroes: [],
    tip: "Быстро прокручивай Хога и отбивайся дешёвыми картами через Пушку и Мушкетёра.",
    cards: ["hog-rider", "musketeer", "ice-golem", "skeletons", "ice-spirit", "cannon", "fireball", "the-log"]
  },
  {
    name: "Классический Логбейт",
    archetype: "control",
    evos: ["goblin-barrel", "knight"],
    heroes: ["knight"],
    tip: "Выманивай Бревно Принцессой или Бандой, а затем сразу кидай Гоблинскую бочку.",
    cards: ["goblin-barrel", "princess", "goblin-gang", "knight", "inferno-tower", "ice-spirit", "rocket", "the-log"]
  },
  {
    name: "Пекка Бриджспам",
    archetype: "aggro",
    evos: ["pekka", "battle-ram"],
    heroes: [],
    tip: "Защищайся Пеккой от тяжёлых танков и дави по обеим линиям через Таран и Бандитку.",
    cards: ["pekka", "battle-ram", "bandit", "royal-ghost", "electro-wizard", "magic-archer", "poison", "zap"]
  },
  {
    name: "Коргиг 3.0",
    archetype: "control",
    evos: ["royal-giant", "skeletons"],
    heroes: [],
    tip: "Притягивай Рыбаком защитников соперника от Королевского гиганта и добивай их Охотником в упор.",
    cards: ["royal-giant", "fisherman", "hunter", "royal-ghost", "electro-spirit", "skeletons", "fireball", "the-log"]
  },
  {
    name: "Классический Лавалун",
    archetype: "aggro",
    evos: ["barbarians", "zap"],
    heroes: [],
    tip: "Запускай Гончую от короля в двойном эликсире, а когда она примет урон башни — выпускай Шар и поддерживай заклинаниями.",
    cards: ["lava-hound", "balloon", "barbarians", "skeleton-dragons", "mega-minion", "tombstone", "fireball", "zap"]
  },
  {
    name: "Классическое Кладбище (Сплэшъярд)",
    archetype: "control",
    evos: ["knight"],
    heroes: ["ice-wizard"],
    tip: "Глухо обороняйся Ледяным колдуном, Драконом и Торнадо, а выживших юнитов отправляй в контратаку под Кладбище.",
    cards: ["graveyard", "baby-dragon", "ice-wizard", "knight", "tombstone", "poison", "tornado", "barbarian-barrel"]
  },
  {
    name: "Гигант + Кладбище",
    archetype: "aggro",
    evos: ["bats"],
    heroes: ["bowler"],
    tip: "Копи мощный пуш с Гигантом и Вышибалой, а как только Гигант перейдёт мост — накрывай башню Кладбищем и Стрелами.",
    cards: ["giant", "graveyard", "bowler", "dark-prince", "mega-minion", "bats", "arrows", "barbarian-barrel"]
  },
  {
    name: "Кладбище с Заморозкой",
    archetype: "control",
    evos: ["valkyrie"],
    heroes: ["bowler"],
    tip: "Не свети Заморозку до двойного эликсира — прибереги её на один неожиданный пуш с Кладбищем и Вышибалой.",
    cards: ["graveyard", "freeze", "bowler", "inferno-dragon", "baby-dragon", "valkyrie", "tornado", "barbarian-barrel"]
  },
  {
    name: "Кладбище с Печью и Хижиной",
    archetype: "control",
    evos: ["furnace", "knight"],
    heroes: ["ice-wizard"],
    tip: "Постоянно дави на башню спавнерами (Печь и Хижина), защищайся Ледяным колдуном с Рыцарем и добивай связкой Кладбище + Яд.",
    cards: ["furnace", "ice-wizard", "knight", "goblin-hut", "skeletons", "poison", "the-log", "graveyard"]
  },
  {
    name: "Гигант + Кладбище (Ведьма и Мини-генераторы)",
    archetype: "aggro",
    evos: ["witch", "giant-snowball"],
    heroes: ["bowler"],
    tip: "Разделяй Мини-генераторов для контроля обеих линий, прикрывай Ведьму Гигантом и отбрасывай защитников Снежком под Кладбище.",
    cards: ["witch", "bowler", "giant-snowball", "graveyard", "giant", "minions", "zappies", "arrows"]
  },
  {
    name: "Гоблин-гигант + Спарки",
    archetype: "aggro",
    evos: ["goblin-giant", "zap"],
    heroes: [],
    tip: "Ставь Спарки за главной башней, прикрывай её Гоблин-гигантом у моста и ускоряй пуш Яростью.",
    cards: ["goblin-giant", "sparky", "dark-prince", "mini-pekka", "electro-wizard", "mega-minion", "rage", "zap"]
  },
  {
    name: "Логбейт (Валькирия + Тесла)",
    archetype: "control",
    evos: ["valkyrie", "tesla"],
    heroes: [],
    tip: "Играй от надёжной защиты через Валькирию и Теслу, постоянно поддавливая Принцессой у моста и Бочкой.",
    cards: ["goblin-barrel", "princess", "valkyrie", "tesla", "goblin-gang", "ice-spirit", "rocket", "the-log"]
  },
  {
    name: "Быстрый Логбейт с Дротиком",
    archetype: "cycle",
    evos: ["goblin-barrel", "knight"],
    heroes: [],
    tip: "Перекручивай соперника дешёвыми картами и постоянно выманивай мелкие заклинания на Дротика и Принцессу.",
    cards: ["goblin-barrel", "princess", "dart-goblin", "guards", "knight", "cannon", "fireball", "the-log"]
  },
  {
    name: "Хог 2.8 (Огненная лучница + Могучий шахтёр)",
    archetype: "cycle",
    evos: ["firecracker", "tesla"],
    heroes: ["mighty-miner"],
    tip: "Пробивай здания Землетрясением, используй ускоренный цикл чемпиона и защищайся Теслой с Лучницей.",
    cards: ["hog-rider", "mighty-miner", "firecracker", "earthquake", "tesla", "ice-spirit", "skeletons", "the-log"]
  },
  {
    name: "Коргиг с Матерью ведьм",
    archetype: "control",
    evos: ["royal-giant", "skeletons"],
    heroes: [],
    tip: "Превращай мелких защитников соперника в кабанчиков Матерью ведьм и прикрывай ими Королевского гиганта.",
    cards: ["royal-giant", "mother-witch", "fisherman", "royal-ghost", "electro-spirit", "skeletons", "fireball", "barbarian-barrel"]
  },
  {
    name: "Коргиг (Феникс + Клетка)",
    archetype: "control",
    evos: ["royal-giant", "goblin-cage"],
    heroes: [],
    tip: "Останавливай танки Клеткой и Рыбаком, а в атаке сноси здания соперника Молнией.",
    cards: ["royal-giant", "phoenix", "goblin-cage", "fisherman", "royal-ghost", "electro-spirit", "lightning", "barbarian-barrel"]
  },
  {
    name: "Бриджспам (Монах + Всадница)",
    archetype: "aggro",
    evos: ["ice-spirit"],
    heroes: ["monk"],
    tip: "Прожимай способность Монаха против заклинаний и стрелков, параллельно продавливая вторую линию Всадницей и Бандиткой.",
    cards: ["monk", "ram-rider", "bandit", "royal-ghost", "electro-wizard", "barbarian-barrel", "fireball", "ice-spirit"]
  },
  {
    name: "Бриджспам с Гигантским скелетом",
    archetype: "aggro",
    evos: ["battle-ram", "zap"],
    heroes: [],
    tip: "Забирай крупные пуши соперника бомбой Гигантского скелета и сразу наказывай по обеим линиям Тараном и Бандиткой.",
    cards: ["giant-skeleton", "battle-ram", "bandit", "royal-ghost", "mother-witch", "electro-wizard", "fireball", "zap"]
  },
  {
    name: "Арбалет 3.0",
    archetype: "siege",
    evos: ["tesla", "archers"],
    heroes: [],
    tip: "Ставь Арбалет с Теслой, когда у соперника нет танка в руке, и перекручивай его защиту быстрым циклом.",
    cards: ["x-bow", "tesla", "archers", "knight", "skeletons", "electro-spirit", "fireball", "the-log"]
  },
  {
    name: "Мортира + Шахтёр",
    archetype: "siege",
    evos: ["mortar", "bats"],
    heroes: [],
    tip: "Прикрывай Мортиру роем и Рыцарем, а если башня хорошо защищена — дожимай её связкой Шахтёр + Летучие мыши.",
    cards: ["mortar", "miner", "knight", "goblin-gang", "spear-goblins", "bats", "fireball", "the-log"]
  },
  {
    name: "Мегарыцарь Запбейт",
    archetype: "aggro",
    evos: ["mega-knight", "bats"],
    heroes: [],
    tip: "Выманивай Разряд и Стрелы на рой, падай Мегарыцарем на пуш соперника и сразу добавляй Бочку со скелетами с Шахтёром.",
    cards: ["mega-knight", "skeleton-barrel", "miner", "inferno-dragon", "goblin-gang", "bats", "spear-goblins", "zap"]
  },
  {
    name: "Королевские кабаны + Королева лучниц",
    archetype: "cycle",
    evos: ["cannon", "skeletons"],
    heroes: ["archer-queen"],
    tip: "Разделяй Кабанов по двум линиям, сноси здания Землетрясением и забирай защиту соперника способностью Королевы.",
    cards: ["archer-queen", "royal-hogs", "royal-delivery", "earthquake", "cannon", "skeletons", "ice-spirit", "the-log"]
  },
  {
    name: "Мегарыцарь + Королева и Стенобои",
    archetype: "aggro",
    evos: ["wall-breakers", "mega-knight"],
    heroes: ["archer-queen"],
    tip: "Забирай атаки соперника Мегарыцарем и Принцем, а в контратаку сразу дави по обеим линиям Стенобоями, Бандиткой и Королевой.",
    cards: ["wall-breakers", "archer-queen", "mega-knight", "prince", "bandit", "arrows", "bats", "zap"]
  }
];

// 3. ЭЛЕМЕНТЫ DOM
const brandBtn = document.getElementById('brand-btn');
const navTabs = document.querySelectorAll('.nav-tab');
const navFavCount = document.getElementById('nav-fav-count');

const viewGenerator = document.getElementById('view-generator');
const viewFavorites = document.getElementById('view-favorites');

const generateBtn = document.getElementById('generate-btn');
const deckPlaceholder = document.getElementById('deck-placeholder');
const deckGrid = document.getElementById('deck-grid');
const deckName = document.getElementById('deck-name');
const deckArchetype = document.getElementById('deck-archetype');
const deckElixir = document.getElementById('deck-elixir');
const deckTip = document.getElementById('deck-tip');
const filterButtons = document.querySelectorAll('.filter-btn');
const historySection = document.getElementById('history-section');
const historyList = document.getElementById('history-list');
const favBtn = document.getElementById('fav-btn');
const shareBtn = document.getElementById('share-btn');
const copyGameBtn = document.getElementById('copy-game-btn');
const excludeToggleBtn = document.getElementById('exclude-toggle');
const excludeCount = document.getElementById('exclude-count');
const excludePanel = document.getElementById('exclude-panel');
const excludeGrid = document.getElementById('exclude-grid');
const excludeResetBtn = document.getElementById('exclude-reset');

const favoritesPageGrid = document.getElementById('favorites-page-grid');
const favoritesEmpty = document.getElementById('favorites-empty');
const clearFavoritesBtn = document.getElementById('clear-favorites-btn');
const goGeneratorBtn = document.getElementById('go-generator-btn');

// 4. СОСТОЯНИЕ ПРИЛОЖЕНИЯ
let activeView = 'generator';
let currentArchetype = 'all';
let lastDeckName = '';
let currentDeck = null;
let deckHistory = [];
let excludedCards = new Set();
let favoriteDeckNames = new Set();
let cardIdsMap = {};

// 5. УТИЛИТЫ
function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}

function calcAvgElixir(deck) {
  const sum = deck.cards.reduce((acc, key) => acc + (cardsDB[key]?.elixir || 0), 0);
  return (sum / deck.cards.length).toFixed(1);
}

function buildDeepLink(deck) {
  const cardIds = deck.cards.map((key) => cardIdsMap[key]).filter(Boolean);
  if (cardIds.length !== deck.cards.length) return null;
  return `https://link.clashroyale.com/deck/ru?deck=${cardIds.join(';')}`;
}

function buildShareUrl(deck) {
  const deckIndex = decks.indexOf(deck);
  const url = new URL(window.location.href);
  url.searchParams.set('deck', deckIndex);
  return url.toString();
}

async function copyTextWithFeedback(text, buttonEl, defaultLabel) {
  try {
    await navigator.clipboard.writeText(text);
    buttonEl.textContent = 'Скопировано ✓';
    buttonEl.classList.add('is-copied');
    setTimeout(() => {
      buttonEl.textContent = defaultLabel;
      buttonEl.classList.remove('is-copied');
    }, 2000);
  } catch (err) {
    prompt('Скопируй ссылку на колоду:', text);
  }
}

// Сборка HTML для одной карты с учётом Эволюции, Героизма и их комбо
function createCardElement(cardKey, evoList = [], heroList = []) {
  const card = cardsDB[cardKey];
  const isEvo = evoList.includes(cardKey);
  const isHero = heroList.includes(cardKey);

  let extraClass = '';
  let badgeHtml = '';
  let titleSuffix = '';

  if (isEvo && isHero) {
    extraClass = ' card-item--evo-hero';
    badgeHtml = '<span class="card-item__badge card-item__badge--combo" title="Эволюция + Героизм">◆★</span>';
    titleSuffix = ' (Эволюция + Героизм)';
  } else if (isEvo) {
    extraClass = ' card-item--evo';
    badgeHtml = '<span class="card-item__badge card-item__badge--evo" title="Эволюция">◆</span>';
    titleSuffix = ' (Эволюция)';
  } else if (isHero) {
    extraClass = ' card-item--hero';
    badgeHtml = '<span class="card-item__badge card-item__badge--hero" title="Героизм">★</span>';
    titleSuffix = ' (Героизм)';
  }

  const cardEl = document.createElement('div');
  cardEl.className = `card-item${extraClass}`;
  cardEl.innerHTML = `
    <span class="card-item__elixir">${card.elixir}</span>
    ${badgeHtml}
    <img src="${CARD_IMG_URL}${cardKey}.png" alt="${card.name}" title="${card.name}${titleSuffix}" class="card-item__img" loading="lazy">
  `;
  return cardEl;
}

// 6. ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ (SPA)
function switchView(viewName) {
  activeView = viewName;

  navTabs.forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.view === viewName);
  });

  viewGenerator.classList.toggle('is-hidden', viewName !== 'generator');
  viewFavorites.classList.toggle('is-hidden', viewName !== 'favorites');

  if (viewName === 'favorites') {
    renderFavoritesPage();
  } else {
    updateFavButton();
  }
}

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});
brandBtn.addEventListener('click', () => switchView('generator'));
goGeneratorBtn.addEventListener('click', () => switchView('generator'));

// 8. ФИЛЬТРЫ ПО АРХЕТИПАМ
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    currentArchetype = btn.dataset.archetype;
  });
});

// 9. ГЕНЕРАТОР И ОТРИСОВКА КОЛОДЫ
function updateFavButton() {
  if (!currentDeck) return;
  const isFav = favoriteDeckNames.has(currentDeck.name);
  favBtn.textContent = isFav ? '❤️' : '🤍';
  favBtn.classList.toggle('is-active', isFav);
  favBtn.title = isFav ? 'Убрать из избранного' : 'Добавить в избранное';
}

function updateCopyGameLink(deck) {
  if (!deck) {
    copyGameBtn.classList.add('is-hidden');
    return;
  }
  const link = buildDeepLink(deck);
  if (link) {
    copyGameBtn.href = link;
    copyGameBtn.classList.remove('is-hidden');
  } else {
    copyGameBtn.classList.add('is-hidden');
  }
}

function renderDeck(selectedDeck) {
  currentDeck = selectedDeck;
  lastDeckName = selectedDeck.name;

  shareBtn.classList.remove('is-hidden');
  favBtn.classList.remove('is-hidden');
  updateFavButton();
  updateCopyGameLink(selectedDeck);

  deckPlaceholder.classList.add('is-hidden');
  deckGrid.innerHTML = '';

  selectedDeck.cards.forEach((cardKey) => {
    deckGrid.appendChild(createCardElement(cardKey, selectedDeck.evos, selectedDeck.heroes));
  });

  deckName.textContent = selectedDeck.name;
  deckArchetype.textContent = ARCHETYPE_LABELS[selectedDeck.archetype] || selectedDeck.archetype;
  deckArchetype.classList.remove('is-hidden');
  deckElixir.textContent = calcAvgElixir(selectedDeck);
  deckTip.textContent = selectedDeck.tip;

  deckGrid.classList.remove('is-hidden');
  deckGrid.style.animation = 'none';
  deckGrid.offsetHeight;
  deckGrid.style.animation = '';

  renderHistory();
}

function addToHistory(deck) {
  deckHistory = deckHistory.filter((item) => item.name !== deck.name);
  deckHistory.unshift(deck);
  if (deckHistory.length > 5) deckHistory.pop();
}

function renderHistory() {
  if (deckHistory.length === 0) return;
  historySection.classList.remove('is-hidden');
  historyList.innerHTML = '';

  deckHistory.forEach((deck) => {
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'history__item';
    itemBtn.textContent = deck.name;
    if (deck.name === lastDeckName) itemBtn.classList.add('is-active');
    itemBtn.addEventListener('click', () => renderDeck(deck));
    historyList.appendChild(itemBtn);
  });
}

function showRandomDeck() {
  const filteredDecks = decks.filter((deck) => {
    const matchesArchetype = currentArchetype === 'all' || deck.archetype === currentArchetype;
    const hasExcludedCard = deck.cards.some((cardKey) => excludedCards.has(cardKey));
    return matchesArchetype && !hasExcludedCard;
  });

  if (filteredDecks.length === 0) {
    currentDeck = null;
    deckGrid.classList.add('is-hidden');
    deckPlaceholder.classList.remove('is-hidden');
    shareBtn.classList.add('is-hidden');
    copyGameBtn.classList.add('is-hidden');
    favBtn.classList.add('is-hidden');
    deckArchetype.classList.add('is-hidden');
    deckName.textContent = 'Подходящих колод не найдено 😕';
    deckElixir.textContent = '—';
    deckTip.textContent = 'Попробуй убрать часть исключённых карт или переключиться на вкладку «Все».';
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

// 10. ИЗБРАННОЕ (сохранение, рендер экрана и очистка)
function updateNavFavCount() {
  navFavCount.textContent = favoriteDeckNames.size;
}

function saveFavorites() {
  safeSetStorage('clashFavoriteDecks', JSON.stringify([...favoriteDeckNames]));
  updateNavFavCount();
}

function loadFavorites() {
  const saved = safeGetStorage('clashFavoriteDecks');
  if (saved) {
    try {
      favoriteDeckNames = new Set(JSON.parse(saved));
    } catch (e) {
      favoriteDeckNames = new Set();
    }
  }
  updateNavFavCount();
}

function renderFavoritesPage() {
  const favDecks = decks.filter((deck) => favoriteDeckNames.has(deck.name));
  favoritesPageGrid.innerHTML = '';

  if (favDecks.length === 0) {
    favoritesEmpty.classList.remove('is-hidden');
    clearFavoritesBtn.classList.add('is-hidden');
    return;
  }

  favoritesEmpty.classList.add('is-hidden');
  clearFavoritesBtn.classList.remove('is-hidden');

  favDecks.forEach((deck) => {
    const card = document.createElement('article');
    card.className = 'bento-card fav-deck-card';

    const header = document.createElement('div');
    header.className = 'deck-header';
    header.innerHTML = `
      <div class="deck-header__left">
        <span class="archetype-pill">${ARCHETYPE_LABELS[deck.archetype] || deck.archetype}</span>
        <h2 class="deck-title">${deck.name}</h2>
      </div>
    `;

    const meta = document.createElement('div');
    meta.className = 'fav-deck-card__meta';
    meta.textContent = `💧 Средний эликсир: ${calcAvgElixir(deck)}`;

    const grid = document.createElement('div');
    grid.className = 'deck-grid';
    deck.cards.forEach((cardKey) => {
      grid.appendChild(createCardElement(cardKey, deck.evos, deck.heroes));
    });

    const tip = document.createElement('p');
    tip.className = 'fav-deck-card__tip';
    tip.textContent = deck.tip;

    const actions = document.createElement('div');
    actions.className = 'fav-deck-card__actions';

    const deepLink = buildDeepLink(deck);
    if (deepLink) {
      const gameLink = document.createElement('a');
      gameLink.href = deepLink;
      gameLink.target = '_blank';
      gameLink.rel = 'noopener noreferrer';
      gameLink.className = 'btn-copy-game';
      gameLink.textContent = '⚔️ В игру';
      actions.appendChild(gameLink);
    }

    const shareButton = document.createElement('button');
    shareButton.type = 'button';
    shareButton.className = 'btn-share';
    shareButton.textContent = 'Поделиться';
    shareButton.addEventListener('click', () => {
      copyTextWithFeedback(buildShareUrl(deck), shareButton, 'Поделиться');
    });
    actions.appendChild(shareButton);

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'btn-danger-outline';
    removeButton.textContent = 'Убрать';
    removeButton.addEventListener('click', () => {
      favoriteDeckNames.delete(deck.name);
      saveFavorites();
      renderFavoritesPage();
      updateFavButton();
    });
    actions.appendChild(removeButton);

    card.append(header, meta, grid, tip, actions);
    favoritesPageGrid.appendChild(card);
  });
}

favBtn.addEventListener('click', () => {
  if (!currentDeck) return;
  if (favoriteDeckNames.has(currentDeck.name)) {
    favoriteDeckNames.delete(currentDeck.name);
  } else {
    favoriteDeckNames.add(currentDeck.name);
  }
  saveFavorites();
  updateFavButton();
});

clearFavoritesBtn.addEventListener('click', () => {
  if (confirm('Точно удалить все колоды из избранного?')) {
    favoriteDeckNames.clear();
    saveFavorites();
    renderFavoritesPage();
    updateFavButton();
  }
});

// 11. ИСКЛЮЧЕНИЕ КАРТ
function saveExcludedCards() {
  safeSetStorage('clashExcludedCards', JSON.stringify([...excludedCards]));
}

function updateExcludeCounter() {
  excludeCount.textContent = `(${excludedCards.size})`;
}

function renderExcludeGrid() {
  excludeGrid.innerHTML = '';
  const sortedKeys = Object.keys(cardsDB).sort((a, b) =>
    cardsDB[a].name.localeCompare(cardsDB[b].name, 'ru')
  );

  sortedKeys.forEach((cardKey) => {
    const card = cardsDB[cardKey];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'exclude-card';
    btn.title = card.name;
    if (excludedCards.has(cardKey)) btn.classList.add('is-excluded');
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
  const saved = safeGetStorage('clashExcludedCards');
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

// 12. ЗАГРУЗКА ID КАРТ ДЛЯ ДИПЛИНКА И ОТКРЫТИЕ ПО URL
async function loadCardIds() {
  try {
    const response = await fetch(CARDS_DATA_URL);
    if (!response.ok) return;
    const cardsList = await response.json();
    cardsList.forEach((card) => {
      if (card.key && card.id) {
        cardIdsMap[card.key] = card.id;
      }
    });

    if (currentDeck) updateCopyGameLink(currentDeck);
    if (activeView === 'favorites') renderFavoritesPage();
  } catch (err) {
    console.warn('Не удалось загрузить ID карт:', err);
  }
}

function loadDeckFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const deckParam = params.get('deck');
  if (deckParam !== null) {
    const index = Number(deckParam);
    if (!Number.isNaN(index) && decks[index]) {
      addToHistory(decks[index]);
      renderDeck(decks[index]);
    }
  }
}

// 13. ЗАПУСК СОБЫТИЙ И ИНИЦИАЛИЗАЦИЯ
generateBtn.addEventListener('click', showRandomDeck);
shareBtn.addEventListener('click', () => {
  if (!currentDeck) return;
  copyTextWithFeedback(buildShareUrl(currentDeck), shareBtn, 'Поделиться');
});

excludeToggleBtn.addEventListener('click', () => {
  excludePanel.classList.toggle('is-hidden');
});

excludeResetBtn.addEventListener('click', () => {
  excludedCards.clear();
  saveExcludedCards();
  updateExcludeCounter();
  renderExcludeGrid();
});

loadFavorites();
loadExcludedCards();
loadDeckFromUrl();
loadCardIds();