# Практическая работа 1.2 - Связи таблиц (Sequelize + SQLite)

Вариант A: `Author` - `Book`, связь один-ко-многим (1:N). У автора много книг, у книги один автор.

## Запуск

```bash
npm install
npm start
```

Требуется Node.js 20.17+. Файл `database.sqlite` создаётся автоматически и исключён через `.gitignore`.

## Структура

- `db.js` - подключение к SQLite
- `models.js` - модели и ассоциации
- `index.js` - sync, создание записей, специальные методы, `include`, вывод, `close()`

## Модели

**Author** (`authors`): `name` (STRING, обязательное), `country` (STRING).

**Book** (`books`): `title` (STRING, обязательное), `year` (INTEGER), `genre` (STRING), `authorId` (внешний ключ).

## Связь

```js
Author.hasMany(Book, { foreignKey: 'authorId', as: 'books' });
Book.belongsTo(Author, { foreignKey: 'authorId', as: 'author' });
```

Внешний ключ `authorId` создаётся в таблице `books`. Псевдонимы `books` и `author` повторяются в `include`.

Используются методы экземпляра: `createBook`, `addBook`, `countBooks`, `getBooks`, `getAuthor`.
