const { DataTypes } = require('sequelize');
const sequelize = require('./db');

// Родитель: автор
const Author = sequelize.define(
  'Author',
  {
    name: { type: DataTypes.STRING, allowNull: false },
    country: { type: DataTypes.STRING },
  },
  { tableName: 'authors' }
);

// Ребёнок: книга
const Book = sequelize.define(
  'Book',
  {
    title: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER },
    genre: { type: DataTypes.STRING },
  },
  { tableName: 'books' }
);

// Связь 1:N - пара hasMany + belongsTo.
// Внешний ключ authorId создаётся в таблице books (в модели с belongsTo).
Author.hasMany(Book, { foreignKey: 'authorId', as: 'books' });
Book.belongsTo(Author, { foreignKey: 'authorId', as: 'author' });

module.exports = { sequelize, Author, Book };
