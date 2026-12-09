const { sequelize } = require('./models');
const seed = require('./seed');
const q = require('./queries');

const show = (title, data) => {
  console.log(`\n=== ${title} ===`);
  console.log(JSON.stringify(data, null, 2));
};

async function main() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    await seed();

    const t1 = await q.getUsersWithRecentPosts();
    show('Задание 1: пользователи с постами после 2023-01-01',
      t1.map((u) => ({ name: u.name, posts: u.posts.map((p) => `${p.title} (${p.publishedAt.toISOString().slice(0, 10)})`) })));

    const t2 = await q.getAllAuthorsIncludingEmpty();
    show('Задание 2: все авторы, включая без книг',
      t2.map((a) => ({ author: `${a.firstName} ${a.lastName}`, books: a.books.map((b) => b.title) })));

    const t3 = await q.getStudentsInAdvancedCourses();
    show('Задание 3: студенты на курсах с credits > 3',
      t3.map((s) => ({ name: s.name, courses: s.courses.map((c) => `${c.title} (${c.credits})`) })));

    const t4 = await q.getOrdersWithBulkItems();
    show('Задание 4: заказы с товарами quantity > 2',
      t4.map((o) => ({ number: o.number, items: o.items.map((i) => `${i.productName} x${i.quantity} по ${i.price}`) })));

    const t5 = await q.getActiveUsersWithPublishedPosts();
    show('Задание 5: активные пользователи с опубликованными постами',
      t5.map((u) => ({ name: u.name, posts: u.posts.map((p) => p.title) })));
  } catch (err) {
    console.error('Ошибка:', err);
  } finally {
    await sequelize.close();
  }
}

main();
