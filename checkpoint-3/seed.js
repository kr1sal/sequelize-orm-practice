const { Category, Recipe } = require('./models');

async function seed() {
  // bulkCreate: сразу несколько записей
  const [soups, desserts, salads] = await Category.bulkCreate(
    [
      { name: 'Супы', description: 'Первые блюда' },
      { name: 'Десерты', description: 'Сладкое к чаю' },
      { name: 'Салаты', description: 'Лёгкие закуски' },
    ],
    { returning: true }
  );

  await Recipe.bulkCreate([
    { title: 'Борщ', cookingTime: 90, calories: 120, isVegetarian: false, instructions: 'Сварить бульон, добавить свёклу и капусту.', categoryId: soups.id },
    { title: 'Грибной крем-суп', cookingTime: 40, calories: 150, isVegetarian: true, instructions: 'Обжарить грибы, пробить блендером со сливками.', categoryId: soups.id },
    { title: 'Тирамису', cookingTime: 30, calories: 450, isVegetarian: true, instructions: 'Пропитать савоярди кофе, выложить слоями с маскарпоне.', categoryId: desserts.id },
    { title: 'Шарлотка', cookingTime: 60, calories: 230, isVegetarian: true, instructions: 'Смешать тесто, залить яблоки, запечь.', categoryId: desserts.id },
    { title: 'Цезарь', cookingTime: 25, calories: 310, isVegetarian: false, instructions: 'Курица, салат, сухарики, соус.', categoryId: salads.id },
  ]);
}

module.exports = seed;
