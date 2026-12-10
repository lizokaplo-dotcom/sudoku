
window.UNIVERSE_QUESTIONS = [
  // ─────────────── YOU ───────────────

  {
    id: 1,
    chapter: "YOU",
    type: "single",
    title: "Какое описание тебе ближе всего?",
    hint: "Выбери один вариант",
    options: [
      { value: "explorer", label: "Исследовательница", description: "Мне интересно открывать новое." },
      { value: "creative", label: "Творческая натура", description: "Мне нравится создавать и придумывать." },
      { value: "impressions", label: "Человек впечатлений", description: "Я люблю эмоции и новые впечатления." },
      { value: "observer", label: "Наблюдательница", description: "Я замечаю детали и чувствую атмосферу." }
    ]
  },
  {
    id: 2,
    chapter: "YOU",
    type: "multi",
    maxSelections: 3,
    title: "Что тебе хочется чаще находить в своём личном пространстве?",
    hint: "Выбери до трёх вариантов",
    options: [
      { value: "creativity", label: "Творчество" },
      { value: "rest", label: "Отдых" },
      { value: "inspiration", label: "Вдохновение" },
      { value: "order", label: "Порядок" },
      { value: "beauty", label: "Эстетическое удовольствие" },
      { value: "learning", label: "Новые знания" }
    ]
  },
  {
    id: 3,
    chapter: "YOU",
    type: "single",
    title: "Как ты обычно подходишь к чему-то новому?",
    hint: "Выбери один вариант",
    options: [
      { value: "research_first", label: "Сначала изучаю", description: "Хочу разобраться, прежде чем начинать." },
      { value: "try_first", label: "Сразу пробую", description: "Лучше понять в процессе." },
      { value: "inspiration_first", label: "Ищу вдохновение", description: "Сначала собираю идеи и образы." },
      { value: "guidance_first", label: "Ищу ориентир", description: "Мне комфортнее, когда есть направление." }
    ]
  },
  {
    id: 4,
    chapter: "YOU",
    type: "single",
    title: "Как тебе нравится, когда устроено пространство?",
    hint: "Выбери один вариант",
    options: [
      { value: "free_collage", label: "Свободный коллаж", description: "Разные элементы, слои и неожиданные сочетания." },
      { value: "structured_grid", label: "Чёткая структура", description: "Сетка, порядок и понятная навигация." },
      { value: "minimal", label: "Много воздуха", description: "Ничего лишнего, только самое важное." },
      { value: "layered", label: "Многослойная композиция", description: "Детали, сочетания и визуальная глубина." }
    ]
  },
  {
    id: 5,
    chapter: "YOU",
    type: "scale",
    title: "Насколько тебе нравится экспериментировать?",
    hint: "От привычного к совершенно новому",
    min: 1,
    max: 5,
    labels: ["Люблю привычное", "Обожаю эксперименты"]
  },
  {
    id: 6,
    chapter: "YOU",
    type: "multi",
    maxSelections: 3,
    title: "Чему ты хотела бы уделять больше времени?",
    hint: "Выбери до трёх вариантов",
    options: [
      { value: "reading", label: "Чтению и обучению" },
      { value: "creating", label: "Творчеству" },
      { value: "journaling", label: "Записям и дневнику" },
      { value: "games", label: "Играм" },
      { value: "selfcare", label: "Заботе о себе" },
      { value: "culture", label: "Культуре и искусству" },
      { value: "rest", label: "Отдыху" }
    ]
  },

  // ─────────── YOUR AESTHETIC ───────────

  {
    id: 7,
    chapter: "YOUR AESTHETIC",
    type: "single",
    title: "Какая цветовая палитра тебе ближе?",
    hint: "Выбери настроение своей вселенной",
    options: [
      { value: "earthy", label: "Тёплая и природная", description: "Терракота, охра, оливковый, кремовый." },
      { value: "pastel", label: "Мягкая и воздушная", description: "Пудровые, молочные и приглушённые оттенки." },
      { value: "vivid", label: "Яркая и контрастная", description: "Смелые цвета и неожиданные сочетания." },
      { value: "deep", label: "Глубокая и насыщенная", description: "Бордовый, шоколадный, тёмно-зелёный, графит." }
    ]
  },
  {
    id: 8,
    chapter: "YOUR AESTHETIC",
    type: "single",
    title: "Представь, что твоя вселенная — это комната. Какая она?",
    hint: "Выбери ближайший образ",
    options: [
      { value: "creative_studio", label: "Творческая мастерская", description: "Картины, материалы, книги и творческий беспорядок." },
      { value: "vintage_library", label: "Уютная библиотека", description: "Дерево, винтаж, лампы и старые книги." },
      { value: "modern_art", label: "Пространство современного искусства", description: "Архитектура, необычные формы и арт-объекты." },
      { value: "dark_room", label: "Атмосферная комната", description: "Приглушённый свет, глубокие цвета и камерность." }
    ]
  },
  {
    id: 9,
    chapter: "YOUR AESTHETIC",
    type: "multi",
    maxSelections: 3,
    title: "Какие материалы и фактуры тебе нравятся?",
    hint: "Выбери до трёх вариантов",
    options: [
      { value: "paper", label: "Бумага и коллажи" },
      { value: "velvet", label: "Бархат и шёлк" },
      { value: "chrome", label: "Металл и хром" },
      { value: "natural", label: "Дерево и керамика" },
      { value: "film", label: "Плёнка и зернистость" },
      { value: "gloss", label: "Глянец и зеркала" }
    ]
  },
  {
    id: 10,
    chapter: "YOUR AESTHETIC",
    type: "single",
    title: "Какая графика тебе ближе?",
    hint: "Выбери один вариант",
    options: [
      { value: "illustration", label: "Иллюстрации от руки" },
      { value: "cinematic", label: "Фотографии и кинематографичные кадры" },
      { value: "abstract", label: "Абстракция и геометрия" },
      { value: "editorial", label: "Типографика и журнальная эстетика" }
    ]
  },
  {
    id: 11,
    chapter: "YOUR AESTHETIC",
    type: "scale",
    title: "Сколько декоративных деталей тебе нравится?",
    hint: "От почти пустого пространства до визуального изобилия",
    min: 1,
    max: 5,
    labels: ["Минимум деталей", "Чем больше, тем лучше"]
  },
  {
    id: 12,
    chapter: "YOUR AESTHETIC",
    type: "multi",
    maxSelections: 4,
    title: "На какие изображения тебе хочется смотреть?",
    hint: "Выбери до четырёх направлений",
    options: [
      { value: "architecture", label: "Архитектура и интерьеры" },
      { value: "fashion", label: "Мода и стиль" },
      { value: "nature", label: "Природа" },
      { value: "art", label: "Искусство" },
      { value: "travel", label: "Путешествия" },
      { value: "objects", label: "Красивые предметы и детали" },
      { value: "cinema", label: "Кино и кинематограф" }
    ]
  },
  {
    id: 13,
    chapter: "YOUR AESTHETIC",
    type: "multi",
    maxSelections: 7,
    title: "Что тебе точно не нравится в дизайне?",
    hint: "Выбери всё, чего хочется избегать",
    options: [
      { value: "pastel", label: "Слишком много пастельных оттенков" },
      { value: "minimal", label: "Чрезмерный минимализм" },
      { value: "decor", label: "Избыток декора" },
      { value: "corporate", label: "Корпоративный интерфейс" },
      { value: "childish", label: "Детские иллюстрации" },
      { value: "dark", label: "Слишком тёмная эстетика" },
      { value: "generic", label: "Шаблонность и однообразие" }
    ]
  },
  {
    id: 14,
    chapter: "YOUR AESTHETIC",
    type: "single",
    title: "Насколько сильно ты хочешь настраивать свою вселенную?",
    hint: "Выбери комфортный уровень",
    options: [
      { value: "preset", label: "Готовая эстетика", description: "Хочу выбрать стиль и сразу начать." },
      { value: "editable", label: "Основа с настройками", description: "Хочу готовый стиль, который можно менять." },
      { value: "full_control", label: "Полный контроль", description: "Хочу самостоятельно настраивать почти всё." }
    ]
  },

  // ─────────── YOUR INTERESTS ───────────

  {
    id: 15,
    chapter: "YOUR INTERESTS",
    type: "multi",
    maxSelections: 5,
    title: "Какие темы тебе действительно интересны?",
    hint: "Выбери до пяти направлений",
    options: [
      { value: "art_history", label: "История искусства" },
      { value: "cinema", label: "Кино" },
      { value: "literature", label: "Литература" },
      { value: "music", label: "Музыка" },
      { value: "fashion", label: "Мода" },
      { value: "psychology", label: "Психология и философия" },
      { value: "science", label: "Наука и технологии" },
      { value: "history", label: "История и культура" },
      { value: "travel", label: "Путешествия и география" },
      { value: "design", label: "Фотография и дизайн" },
      { value: "food", label: "Еда и гастрономия" },
      { value: "nature", label: "Природа и животные" }
    ]
  },
  {
    id: 16,
    chapter: "YOUR INTERESTS",
    type: "multi",
    maxSelections: 4,
    title: "Чему тебе хотелось бы научиться или что попробовать?",
    hint: "Выбери до четырёх вариантов",
    options: [
      { value: "drawing", label: "Рисованию" },
      { value: "photography", label: "Фотографии" },
      { value: "writing", label: "Писательству" },
      { value: "languages", label: "Иностранным языкам" },
      { value: "crafts", label: "Украшениям и рукоделию" },
      { value: "instrument", label: "Игре на музыкальном инструменте" },
      { value: "dance", label: "Танцам" },
      { value: "culture", label: "Изучению искусства и культуры" }
    ]
  },
  {
    id: 17,
    chapter: "YOUR INTERESTS",
    type: "single",
    title: "Как тебе комфортнее узнавать новое?",
    hint: "Выбери один формат",
    options: [
      { value: "short", label: "Короткие материалы", description: "Факты, заметки и небольшие статьи." },
      { value: "longreads", label: "Большие тексты", description: "Подробные статьи и глубокие разборы." },
      { value: "video", label: "Видео и документальные фильмы" },
      { value: "interactive", label: "Интерактив", description: "Задания, эксперименты и игры." }
    ]
  },
  {
    id: 18,
    chapter: "YOUR INTERESTS",
    type: "multi",
    maxSelections: 5,
    title: "Какие коллекции тебе хотелось бы собирать?",
    hint: "Выбери до пяти вариантов",
    options: [
      { value: "quotes", label: "Любимые цитаты" },
      { value: "books", label: "Книги" },
      { value: "films", label: "Фильмы и кадры из кино" },
      { value: "music", label: "Музыка и альбомы" },
      { value: "places", label: "Интересные места" },
      { value: "ideas", label: "Идеи и вдохновение" },
      { value: "photos", label: "Фотографии" },
      { value: "works", label: "Собственные работы" }
    ]
  },
  {
    id: 19,
    chapter: "YOUR INTERESTS",
    type: "scale",
    title: "Как часто тебе хочется открывать для себя что-то новое?",
    hint: "От редких открытий до постоянного потока идей",
    min: 1,
    max: 5,
    labels: ["Время от времени", "Постоянно"]
  },
  {
    id: 20,
    chapter: "YOUR INTERESTS",
    type: "text",
    title: "Что ты давно хочешь попробовать, но всё откладываешь?",
    hint: "Необязательный вопрос. Расскажи своими словами.",
    placeholder: "Я давно хочу..."
  },

  // ───────────── YOUR RHYTHM ─────────────

  {
    id: 21,
    chapter: "YOUR RHYTHM",
    type: "multi",
    maxSelections: 3,
    title: "Когда тебе хотелось бы проводить время в своей вселенной?",
    hint: "Выбери до трёх вариантов",
    options: [
      { value: "morning", label: "Утром" },
      { value: "breaks", label: "Во время перерывов" },
      { value: "evening", label: "Вечером" },
      { value: "night", label: "Перед сном" },
      { value: "anytime", label: "В любое свободное время" }
    ]
  },
  {
    id: 22,
    chapter: "YOUR RHYTHM",
    type: "single",
    title: "Как ты относишься к планированию?",
    hint: "Выбери то, что ближе",
    options: [
      { value: "detailed", label: "Люблю подробные планы" },
      { value: "tasks", label: "Предпочитаю списки задач" },
      { value: "flexible", label: "Планирую свободно", description: "Мне нужны ориентиры, но без жёстких рамок." },
      { value: "unplanned", label: "Не люблю планировать" }
    ]
  },
  {
    id: 23,
    chapter: "YOUR RHYTHM",
    type: "multi",
    maxSelections: 3,
    title: "Что помогает тебе восстановиться после сложного дня?",
    hint: "Выбери до трёх вариантов",
    options: [
      { value: "reading", label: "Чтение" },
      { value: "music", label: "Музыка" },
      { value: "games", label: "Игры" },
      { value: "creativity", label: "Творчество" },
      { value: "journal", label: "Дневник" },
      { value: "media", label: "Фото и видео" },
      { value: "rituals", label: "Личные ритуалы" },
      { value: "conversation", label: "Разговор с близкими" }
    ]
  },
  {
    id: 24,
    chapter: "YOUR RHYTHM",
    type: "single",
    title: "Сколько активности ты хочешь видеть на главной странице?",
    hint: "Выбери свой комфортный ритм",
    options: [
      { value: "minimal", label: "Минимум", description: "Только самое необходимое." },
      { value: "moderate", label: "Умеренно", description: "Несколько полезных и красивых блоков." },
      { value: "full", label: "Максимум", description: "Хочу видеть много возможностей сразу." }
    ]
  },
  {
    id: 25,
    chapter: "YOUR RHYTHM",
    type: "single",
    title: "Что ты хочешь почувствовать, открывая Your Universe?",
    hint: "Выбери главное",
    options: [
      { value: "inspiration", label: "Вдохновение" },
      { value: "direction", label: "Ясность и направление" },
      { value: "room", label: "Ощущение личного пространства" },
      { value: "surprise", label: "Интерес и неожиданность" }
    ]
  },

  // ───────── YOUR DREAM UNIVERSE ─────────

  {
    id: 26,
    chapter: "YOUR DREAM UNIVERSE",
    type: "multi",
    maxSelections: 3,
    title: "Чего тебе сейчас особенно хочется добавить в свою жизнь?",
    hint: "Выбери до трёх вариантов",
    options: [
      { value: "creativity", label: "Творчества" },
      { value: "knowledge", label: "Знаний" },
      { value: "inspiration", label: "Вдохновения" },
      { value: "calm", label: "Спокойствия и отдыха" },
      { value: "experiences", label: "Новых впечатлений" },
      { value: "discipline", label: "Дисциплины" },
      { value: "expression", label: "Самовыражения" },
      { value: "play", label: "Лёгкости и игры" }
    ]
  },
  {
    id: 27,
    chapter: "YOUR DREAM UNIVERSE",
    type: "multi",
    maxSelections: 4,
    title: "Какие качества и навыки тебе хочется развивать?",
    hint: "Выбери до четырёх вариантов",
    options: [
      { value: "knowledge", label: "Эрудицию и кругозор" },
      { value: "creative", label: "Творческие способности" },
      { value: "communication", label: "Коммуникацию" },
      { value: "independence", label: "Самостоятельность" },
      { value: "organization", label: "Организованность" },
      { value: "taste", label: "Вкус и насмотренность" },
      { value: "practical", label: "Практические навыки" },
      { value: "selfknowledge", label: "Понимание себя" }
    ]
  },
  {
    id: 28,
    chapter: "YOUR DREAM UNIVERSE",
    type: "single",
    title: "Представь, что у тебя появился свободный час. Чем займёшься?",
    hint: "Выбери то, что первым приходит в голову",
    options: [
      { value: "read", label: "Почитаю что-нибудь интересное" },
      { value: "create", label: "Что-нибудь создам" },
      { value: "watch", label: "Посмотрю хороший фильм" },
      { value: "play", label: "Поиграю" },
      { value: "write", label: "Запишу свои мысли" },
      { value: "explore", label: "Изучу новую тему" }
    ]
  },
  {
    id: 29,
    chapter: "YOUR DREAM UNIVERSE",
    type: "multi",
    maxSelections: 8,
    title: "Какие возможности ты хочешь видеть в своей вселенной?",
    hint: "Можно выбрать несколько вариантов",
    options: [
      { value: "journal", label: "Личный дневник" },
      { value: "sudoku", label: "Судоку и другие игры" },
      { value: "recommendations", label: "Персональные рекомендации" },
      { value: "reading_log", label: "Читательский дневник" },
      { value: "film_log", label: "Кино-дневник" },
      { value: "moodboards", label: "Мудборды и коллекции" },
      { value: "studio", label: "Творческая мастерская" },
      { value: "habits", label: "Трекер привычек" },
      { value: "goals", label: "Цели и планы" },
      { value: "calendar", label: "Календарь" },
      { value: "rituals", label: "Ритуалы и забота о себе" },
      { value: "library", label: "Библиотека знаний" }
    ]
  },
  {
    id: 30,
    chapter: "YOUR DREAM UNIVERSE",
    type: "text",
    title: "Опиши свою идеальную вселенную тремя словами.",
    hint: "И ещё: чего ты точно не хочешь в ней видеть?",
    placeholder: "Три слова о моей вселенной... Чего я не хочу..."
  }
];
