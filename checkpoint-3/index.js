const { sequelize, Category, initDb } = require('./models');
const seed = require('./seed');
const q = require('./queries');

const line = (t) => console.log(`\n=== ${t} ===`);

async function main() {
  try {
    await sequelize.authenticate();
    await initDb();
    console.log('Таблицы созданы (sync).');
    await seed();
    console.log('Тестовые данные добавлены.');

    line('1. findAll: все рецепты');
    (await q.getAllRecipes()).forEach((r) => console.log(`#${r.id} ${r.title}, ${r.cookingTime} мин`));

    line('2. findByPk: рецепт с id = 3');
    const one = await q.getRecipeById(3);
    console.log(one.toJSON());

    line('3. findAll + where: вегетарианские рецепты');
    (await q.getVegetarianRecipes()).forEach((r) => console.log(`- ${r.title}`));

    line('4. findAll + include: категории с рецептами');
    for (const c of await q.getCategoriesWithRecipes()) {
      console.log(`${c.name}: ${c.recipes.map((r) => r.title).join(', ')}`);
    }
    console.log('Рецепты с категорией:');
    for (const r of await q.getRecipesWithCategory()) {
      console.log(`  ${r.title} -> ${r.category.name}`);
    }

    line('5. create: новый рецепт');
    const cat = await Category.findOne({ where: { name: 'Салаты' } });
    const created = await q.createRecipe({
      title: 'Греческий салат', cookingTime: 15, calories: 180, isVegetarian: true,
      instructions: 'Нарезать овощи, добавить фету и масло.', categoryId: cat.id,
    });
    console.log(`Создан: #${created.id} ${created.title}`);
    console.log(`Всего рецептов: ${(await q.getAllRecipes()).length}`);
  } catch (err) {
    console.error('Ошибка:', err);
  } finally {
    await sequelize.close();
  }
}

main();
