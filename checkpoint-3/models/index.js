const { Sequelize } = require('sequelize');

// Подключение
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite',
  logging: false,
});

const Category = require('./Category')(sequelize);
const Recipe = require('./Recipe')(sequelize);

// Связь 1:N: у категории много рецептов, у рецепта одна категория
Category.hasMany(Recipe, { foreignKey: 'categoryId', as: 'recipes' });
Recipe.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Создание таблиц
const initDb = () => sequelize.sync({ force: true });

module.exports = { sequelize, Category, Recipe, initDb };
