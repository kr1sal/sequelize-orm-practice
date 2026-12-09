const { Sequelize } = require('sequelize');

// Подключение к SQLite: данные хранятся в файле database.sqlite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite',
  logging: false,
});

module.exports = sequelize;
