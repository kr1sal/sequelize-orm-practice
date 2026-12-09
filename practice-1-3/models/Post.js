const { DataTypes } = require('sequelize');
const sequelize = require('../database');

// publishedAt - для задания 1, status и createdAt - для задания 5
const Post = sequelize.define('Post', {
  title: { type: DataTypes.STRING, allowNull: false },
  publishedAt: { type: DataTypes.DATE, allowNull: false },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'archived'),
    defaultValue: 'draft',
  },
});

module.exports = Post;
