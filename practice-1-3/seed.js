const { User, Post, Author, Book, Student, Course, Order, Item } = require('./models');

async function seed() {
  // Пользователи: Борис без постов, Дмитрий неактивен
  const anna = await User.create({ name: 'Анна', email: 'anna@example.com' });
  await User.create({ name: 'Борис', email: 'boris@example.com' });
  const clara = await User.create({ name: 'Клара', email: 'clara@example.com' });
  const dmitry = await User.create({ name: 'Дмитрий', email: 'dmitry@example.com', isActive: false });

  const d = (s) => new Date(s);
  await Post.bulkCreate([
    { title: 'Старый пост Анны', publishedAt: d('2022-05-10'), status: 'published', createdAt: d('2022-05-10'), authorId: anna.id },
    { title: 'Свежий пост Анны', publishedAt: d('2024-03-01'), status: 'published', createdAt: d('2024-03-01'), authorId: anna.id },
    { title: 'Черновик Анны', publishedAt: d('2024-08-15'), status: 'draft', createdAt: d('2024-08-15'), authorId: anna.id },
    { title: 'Пост Клары 2023', publishedAt: d('2023-06-20'), status: 'archived', createdAt: d('2023-06-20'), authorId: clara.id },
    { title: 'Пост Клары 2025', publishedAt: d('2025-01-10'), status: 'published', createdAt: d('2025-01-10'), authorId: clara.id },
    { title: 'Пост Дмитрия', publishedAt: d('2024-02-02'), status: 'published', createdAt: d('2024-02-02'), authorId: dmitry.id },
  ]);

  // Авторы: у Пушкина нет книг
  const tolstoy = await Author.create({ firstName: 'Лев', lastName: 'Толстой', country: 'Россия' });
  const orwell = await Author.create({ firstName: 'Джордж', lastName: 'Оруэлл', country: 'Великобритания' });
  await Author.create({ firstName: 'Александр', lastName: 'Пушкин', country: 'Россия' });
  await Book.bulkCreate([
    { title: 'Война и мир', year: 1869, genre: 'роман', authorId: tolstoy.id },
    { title: 'Анна Каренина', year: 1877, genre: 'роман', authorId: tolstoy.id },
    { title: '1984', year: 1949, genre: 'антиутопия', authorId: orwell.id },
  ]);

  // Студенты и курсы: Елена только на лёгком курсе
  const ivan = await Student.create({ name: 'Иван', group: 'ИС-21' });
  const olga = await Student.create({ name: 'Ольга', group: 'ИС-21' });
  const elena = await Student.create({ name: 'Елена', group: 'ИС-22' });
  const algo = await Course.create({ title: 'Алгоритмы', credits: 5 });
  const db = await Course.create({ title: 'Базы данных', credits: 4 });
  const pe = await Course.create({ title: 'Физкультура', credits: 2 });
  await ivan.addCourses([algo, db, pe]);
  await olga.addCourse(db);
  await elena.addCourse(pe);

  // Заказы
  const o1 = await Order.create({ number: 'A-001', status: 'paid', createdAt: d('2026-10-01') });
  const o2 = await Order.create({ number: 'A-002', status: 'new', createdAt: d('2026-11-15') });
  const o3 = await Order.create({ number: 'A-003', status: 'shipped', createdAt: d('2026-12-01') });
  await Item.bulkCreate([
    { productName: 'Ручка', quantity: 10, price: 15.5, orderId: o1.id },
    { productName: 'Тетрадь', quantity: 5, price: 40, orderId: o1.id },
    { productName: 'Ноутбук', quantity: 1, price: 85000, orderId: o1.id },
    { productName: 'Мышь', quantity: 3, price: 900, orderId: o2.id },
    { productName: 'Монитор', quantity: 1, price: 15000, orderId: o3.id },
  ]);
}

module.exports = seed;
