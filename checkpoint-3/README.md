# Контрольная точка №3 - Модели Sequelize

Тема 9: «Рецепты». Next.js не требуется, работа выполнена на Node.js + Sequelize + SQLite.

## Запуск

```bash
npm install
npm start
```

## Модели

- **Category**: `name` (STRING, unique), `description` (TEXT)
- **Recipe**: `title` (STRING), `cookingTime` (INTEGER), `calories` (FLOAT), `isVegetarian` (BOOLEAN), `instructions` (TEXT), `categoryId` (внешний ключ)

Связь 1:N: `Category.hasMany(Recipe)` + `Recipe.belongsTo(Category)`.

## Файлы

- `models/` - подключение, модели, ассоциации, `initDb()` (sync)
- `seed.js` - 3 категории и 5 рецептов через `bulkCreate`
- `queries.js` - `findAll`, `findByPk`, `findAll` + `where`, `findAll` + `include`, `create`
- `index.js` - запуск и вывод результатов
