const { Category, Recipe } = require('./models');

// 1. findAll() - все записи
const getAllRecipes = () => Recipe.findAll();

// 2. findByPk() - одна запись по id
const getRecipeById = (id) => Recipe.findByPk(id);

// 3. findAll({ where }) - фильтр по одному полю
const getVegetarianRecipes = () => Recipe.findAll({ where: { isVegetarian: true } });

// 4. findAll({ include }) - с вложенной сущностью (связь 1:N)
const getCategoriesWithRecipes = () =>
  Category.findAll({ include: { model: Recipe, as: 'recipes' } });

const getRecipesWithCategory = () =>
  Recipe.findAll({ include: { model: Category, as: 'category' } });

// 5. create() - создание записи
const createRecipe = (data) => Recipe.create(data);

module.exports = {
  getAllRecipes,
  getRecipeById,
  getVegetarianRecipes,
  getCategoriesWithRecipes,
  getRecipesWithCategory,
  createRecipe,
};
