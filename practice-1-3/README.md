# Практическая работа 1.3 - Фильтрация и сортировка связанных данных

Sequelize + SQLite. Пять функций в `queries.js` (по одной на задание), каждая с комментарием о роли `where`, `required` и `order`.

## Запуск

```bash
npm install
npm start
```

Скрипт пересоздаёт базу `database.sqlite` (исключена через `.gitignore`), заполняет тестовыми данными и по очереди выводит результаты заданий 1-5.

## Структура

- `database.js` - подключение к SQLite
- `models/` - модели User, Post, Author, Book, Student, Course, Enrollment, Order, Item; `models/index.js` - ассоциации
- `queries.js` - функции заданий 1-5
- `seed.js` - тестовые данные
- `index.js` - запуск и вывод

## Связи

- User 1:N Post (`authorId`, `posts` / `author`)
- Author 1:N Book (`authorId`, `books` / `author`)
- Student N:M Course через Enrollment (`courses` / `students`)
- Order 1:N Item (`orderId`, `items` / `order`)

Модели User и Post объединяют поля заданий 1 и 5 (`isActive`, `status`).

## Задания

| № | Функция | Суть |
|---|---------|------|
| 1 | `getUsersWithRecentPosts` | `include.where` по дате поста, `required: true`, сортировка пользователей и их постов |
| 2 | `getAllAuthorsIncludingEmpty` | `required: false` (LEFT JOIN), авторы без книг сохраняются |
| 3 | `getStudentsInAdvancedCourses` | фильтр курсов в N:M, `through: { attributes: [] }` |
| 4 | `getOrdersWithBulkItems` | `quantity > 2`, сортировка заказов и товаров |
| 5 | `getActiveUsersWithPublishedPosts` | `where` родителя + `include.where` связанной модели |

## Тестовые данные

- Пользователи: Анна, Клара, Дмитрий (неактивен), Борис (без постов)
- Авторы: Толстой, Оруэлл, Пушкин (без книг)
- Студенты: Иван (3 курса), Ольга (4 кредита), Елена (только курс на 2 кредита)
- Заказы: 3 заказа, у одного из них единственный товар с `quantity = 1`
