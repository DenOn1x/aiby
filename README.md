## Структура проекта

```
src/
├── assets/                    # Статические ресурсы
│   ├── images/               # Изображения
│   ├── icons/                # Иконки
│   └── fonts/                # Шрифты
├── styles/                   # SCSS стили
│   ├── base/                 # Базовые стили
│   │   ├── _reset.scss       # Сброс стилей
│   │   ├── _variables.scss   # Переменные
│   │   ├── _fonts.scss       # Шрифты
│   │   ├── _typography.scss  # Типографика
│   │   └── _base.scss        # Базовые стили
│   ├── components/           # Компоненты
│   │   ├── _buttons.scss     # Кнопки
│   │   ├── _form.scss        # Формы
│   │   └── _formatted.scss   # Форматированный текст
│   ├── layout/               # Макет
│   │   ├── _header.scss      # Шапка
│   │   ├── _main.scss        # Основной контент
│   │   └── _footer.scss      # Подвал
│   ├── pages/                # Стили страниц
│   ├── utils/                # Утилиты
│   │   ├── _animations.scss  # Анимации
│   │   └── _transitions.scss # Переходы
│   ├── vendors/              # Сторонние библиотеки
│   │   └── _splide.scss      # Splide слайдер
│   └── main.scss             # Главный файл стилей
├── scripts/                  # JavaScript
│   ├── components/           # Компоненты
│   │   └── form.js           # Формы
│   ├── modules/              # Модули
│   │   └── slider.js         # Слайдер
│   ├── utils/                # Утилиты
│   │   ├── css-variables.js  # CSS переменные
│   │   └── intersection-observer.js # Intersection Observer
│   └── main.js               # Главный файл
├── templates/                # HTML шаблоны
│   ├── components/           # Компоненты
│   ├── layouts/              # Макеты
│   └── partials/             # Частичные шаблоны
├── data/                     # Данные
└── static/                   # Статические файлы
```

## Принципы нейминга

### SCSS файлы
- Используется префикс `_` для partial файлов
- kebab-case для имен файлов
- Группировка по функциональности

### JavaScript файлы
- camelCase для имен файлов
- Группировка по функциональности
- Модульная архитектура

## Команды

```bash
# Разработка
npm run dev

# Сборка
npm run build

# Деплой
npm run deploy
```


