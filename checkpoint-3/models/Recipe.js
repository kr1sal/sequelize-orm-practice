const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define('Recipe', {
    title: { type: DataTypes.STRING, allowNull: false },
    cookingTime: { type: DataTypes.INTEGER, allowNull: false }, // минуты
    calories: { type: DataTypes.FLOAT },
    isVegetarian: { type: DataTypes.BOOLEAN, defaultValue: false },
    instructions: { type: DataTypes.TEXT },
  });
