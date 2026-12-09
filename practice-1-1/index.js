const sequelize = require('./db');
const Car = require('./car');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к базе данных установлено.');

    // force: true пересоздаёт таблицу, чтобы скрипт можно было запускать повторно
    await sequelize.sync({ force: true });
    console.log('Таблица cars создана.');

    await Car.create({ brand: 'Toyota', model: 'Camry', year: 2021, price: 2500000, isAvailable: true });
    await Car.create({ brand: 'BMW', model: 'X5', year: 2019, price: 4800000.5, isAvailable: false });
    await Car.create({ brand: 'Lada', model: 'Vesta', year: 2023, price: 1450000, isAvailable: true });

    const cars = await Car.findAll();
    console.log(`\nНайдено автомобилей: ${cars.length}`);
    for (const car of cars) {
      console.log(
        `#${car.id} ${car.brand} ${car.model}, ${car.year} г., ` +
          `${car.price} руб., ${car.isAvailable ? 'в наличии' : 'продан'}`
      );
    }
    // Полный вывод объектов:
    console.log(JSON.stringify(cars, null, 2));
  } catch (err) {
    console.error('Ошибка:', err);
  } finally {
    await sequelize.close();
  }
}

main();
