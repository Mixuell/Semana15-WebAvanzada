const app = require('./app');
const sequelize = require('./config/database');
require('./models');
const seedDatabase = require('./seed');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    if (process.env.SEED_ON_START !== 'false') {
      await seedDatabase();
    }

    app.listen(PORT, () => {
      console.log(`Backend ejecutandose en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el backend:', error);
    process.exit(1);
  }
};

startServer();
