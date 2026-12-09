const { Op } = require('sequelize');
const { User, Post, Author, Book, Student, Course, Order, Item } = require('./models');

// Задание 1: пользователи с постами после 2023-01-01.
// where внутри include - фильтр по полям Post (попадает в ON части JOIN).
// required: true - INNER JOIN, пользователи без подходящих постов отсеиваются.
// order: пользователи по имени ASC, их посты по publishedAt DESC.
async function getUsersWithRecentPosts() {
  return User.findAll({
    include: [{
      model: Post,
      as: 'posts',
      where: { publishedAt: { [Op.gt]: '2023-01-01' } },
      required: true,
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Post, as: 'posts' }, 'publishedAt', 'DESC'],
    ],
  });
}

// Задание 2: все авторы, включая тех, у кого нет книг.
// required: false - LEFT OUTER JOIN, авторы без книг сохраняются (books = []).
// order: по фамилии ASC.
async function getAllAuthorsIncludingEmpty() {
  return Author.findAll({
    include: [{ model: Book, as: 'books', required: false }],
    order: [['lastName', 'ASC']],
  });
}

// Задание 3: студенты, записанные хотя бы на один курс с credits > 3 (N:M).
// where в include фильтрует курсы, required: true отсеивает студентов без таких курсов.
// through: { attributes: [] } скрывает поля Enrollment.
// order: студенты по имени ASC, курсы по названию ASC.
async function getStudentsInAdvancedCourses() {
  return Student.findAll({
    include: [{
      model: Course,
      as: 'courses',
      where: { credits: { [Op.gt]: 3 } },
      required: true,
      through: { attributes: [] },
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Course, as: 'courses' }, 'title', 'ASC'],
    ],
  });
}

// Задание 4: заказы, содержащие хотя бы один товар с quantity > 2.
// where + required: true в include отбирают заказы и показывают только крупные позиции.
// order: заказы по createdAt DESC, товары внутри заказа по price DESC.
async function getOrdersWithBulkItems() {
  return Order.findAll({
    include: [{
      model: Item,
      as: 'items',
      where: { quantity: { [Op.gt]: 2 } },
      required: true,
    }],
    order: [
      ['createdAt', 'DESC'],
      [{ model: Item, as: 'items' }, 'price', 'DESC'],
    ],
  });
}

// Задание 5: активные пользователи, у которых есть опубликованный пост.
// Верхнеуровневый where - фильтр по User (isActive).
// where внутри include - фильтр по Post (status), required: true - INNER JOIN.
// order: пользователи по имени ASC, посты по createdAt DESC.
async function getActiveUsersWithPublishedPosts() {
  return User.findAll({
    where: { isActive: true },
    include: [{
      model: Post,
      as: 'posts',
      where: { status: 'published' },
      required: true,
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Post, as: 'posts' }, 'createdAt', 'DESC'],
    ],
  });
}

module.exports = {
  getUsersWithRecentPosts,
  getAllAuthorsIncludingEmpty,
  getStudentsInAdvancedCourses,
  getOrdersWithBulkItems,
  getActiveUsersWithPublishedPosts,
};
