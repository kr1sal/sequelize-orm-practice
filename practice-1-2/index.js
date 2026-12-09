const { sequelize, Author, Book } = require('./models');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к базе данных установлено.');

    await sequelize.sync({ force: true });
    console.log('Таблицы authors и books созданы.\n');

    // Родители
    const tolstoy = await Author.create({ name: 'Лев Толстой', country: 'Россия' });
    const orwell = await Author.create({ name: 'Джордж Оруэлл', country: 'Великобритания' });

    // Специальный метод createBook: сразу задаёт authorId
    await tolstoy.createBook({ title: 'Война и мир', year: 1869, genre: 'роман-эпопея' });
    await tolstoy.createBook({ title: 'Анна Каренина', year: 1877, genre: 'роман' });

    // Специальный метод addBook: привязывает существующую книгу
    const book = await Book.create({ title: '1984', year: 1949, genre: 'антиутопия' });
    await orwell.addBook(book);

    // Ещё специальные методы
    console.log(`Книг у Толстого (countBooks): ${await tolstoy.countBooks()}`);
    const orwellBooks = await orwell.getBooks();
    console.log(`Книги Оруэлла (getBooks): ${orwellBooks.map((b) => b.title).join(', ')}`);
    await book.reload(); // addBook изменил строку в БД, обновляем экземпляр
    const owner = await book.getAuthor();
    console.log(`Автор книги "1984" (getAuthor): ${owner.name}\n`);

    // Жадная загрузка: авторы с книгами
    const authors = await Author.findAll({ include: { model: Book, as: 'books' } });
    for (const a of authors) {
      console.log(`${a.name} (${a.country}):`);
      for (const b of a.books) {
        console.log(`  - ${b.title}, ${b.year}, ${b.genre}`);
      }
    }

    // Обратное направление: книги с авторами
    const books = await Book.findAll({ include: { model: Author, as: 'author' } });
    console.log('\nКниги с авторами:');
    for (const b of books) console.log(`  ${b.title} - ${b.author.name}`);

    console.log('\nJSON:\n' + JSON.stringify(authors, null, 2));
  } catch (err) {
    console.error('Ошибка:', err);
  } finally {
    await sequelize.close();
  }
}

main();
