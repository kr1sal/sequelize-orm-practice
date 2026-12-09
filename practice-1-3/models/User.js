const { DataTypes } = require('sequelize');
const sequelize = require('../database');

// isActive нужно для задания 5
const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
});

module.exports = User;
