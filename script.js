// 1. БАЗА КОЛОД (массив объектов)
// Сюда ты будешь добавлять свои скриншоты. 
// Главное — чтобы путь в поле image совпадал с именем файла в папке images/
const decks = [
    { name: "Хог 2.8", image: "images/deck-1.png" },
    { name: "Логбейт 2.8", image: "images/deck-2.png" },
    { name: "Лавалун 4.1", image: "images/deck-3.png" },
    { name: "Пекка Бриджспам 3.9", image: "images/deck-4.png" },
    { name: "Королевский Гигант 3.0", image: "images/deck-5.png" }
    // По аналогии добавишь остальные до 20 штук (не забудь запятую после каждой фигурной скобки!)
  ];
  
  // 2. ПОИСК ЭЛЕМЕНТОВ ИЗ ТВОЕГО HTML (DOM)
  const generateBtn = document.getElementById('generate-btn');
  const deckImage = document.getElementById('deck-image');
  const deckPlaceholder = document.getElementById('deck-placeholder');
  const deckName = document.getElementById('deck-name');
  
  // Переменная через let, так как она будет меняться при каждом клике.
  // Хранит номер прошлой колоды, чтобы она не выпала два раза подряд.
  let lastIndex = -1;
  
  // 3. ФУНКЦИЯ ВЫБОРА СЛУЧАЙНОЙ КОЛОДЫ
  function showRandomDeck() {
    let randomIndex;
  
    // Цикл do...while выбирает случайное число от 0 до длины массива.
    // Если выпало то же число, что и в прошлый раз (и колод больше одной) — перевыбирает заново.
    do {
      randomIndex = Math.floor(Math.random() * decks.length);
    } while (randomIndex === lastIndex && decks.length > 1);
  
    // Запоминаем текущий номер для следующего клика
    lastIndex = randomIndex;
  
    // Достаём нужную колоду из массива по индексу
    const selectedDeck = decks[randomIndex];
  
    // Прячем заглушку со знаком вопроса (добавляем твой CSS-класс)
    deckPlaceholder.classList.add('is-hidden');
  
    // Подставляем путь к картинке и название колоды
    deckImage.src = selectedDeck.image;
    deckImage.alt = selectedDeck.name;
    deckName.textContent = selectedDeck.name;
  
    // Показываем картинку и перезапускаем CSS-анимацию появления
    deckImage.classList.remove('is-hidden');
    deckImage.style.animation = 'none';
    deckImage.offsetHeight; // маленький трюк, чтобы браузер сбросил анимацию
    deckImage.style.animation = '';
  }
  
  // 4. СОБЫТИЕ КЛИКА ПО КНОПКЕ
  generateBtn.addEventListener('click', showRandomDeck);