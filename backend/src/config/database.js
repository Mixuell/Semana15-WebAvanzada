const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

const commonOptions = {
  logging: false,
  dialectOptions: {
    connectTimeout: 60000,
  },
};

const connectionUrl = process.env.DATABASE_URL || process.env.MYSQL_PUBLIC_URL || process.env.MYSQL_URL;
const dbPassword = process.env.DB_PASSWORD || process.env.MYSQL_ROOT_PASSWORD;
const dialect = process.env.DB_DIALECT || 'mysql';

let sequelize;

if (dialect === 'sqlite') {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.SQLITE_STORAGE || path.join(__dirname, '../../database.sqlite'),
    logging: false,
  });
} else if (connectionUrl) {
  sequelize = new Sequelize(connectionUrl, {
    ...commonOptions,
    dialect: 'mysql',
  });
} else {
  sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, dbPassword, {
    ...commonOptions,
    dialect: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
  });
}

module.exports = sequelize;
