# Практическая работа 1.1 - Первая модель (Sequelize + SQLite)

Консольное приложение на Node.js: подключение к SQLite через Sequelize, описание модели, синхронизация, вставка данных, выборка и вывод в консоль.

## Запуск

```bash
npm install
npm start
```

Требуется Node.js 20.17+. Файл базы `database.sqlite` создаётся автоматически и исключён через `.gitignore`.

## Структура

- `db.js` - подключение (экземпляр Sequelize, диалект sqlite, файл `database.sqlite`)
- `car.js` - модель `Car`
- `index.js` - authenticate, sync, вставка трёх автомобилей, `findAll`, вывод, `sequelize.close()`

## Предметная область: автомобили (таблица `cars`)

| Поле | Тип | Ограничения |
|------|-----|-------------|
| brand | STRING | обязательное |
| model | STRING | обязательное |
| year | INTEGER | - |
| price | FLOAT | цена в рублях |
| isAvailable | BOOLEAN | по умолчанию `true` |

Sequelize также автоматически добавляет `id`, `createdAt`, `updatedAt`.
