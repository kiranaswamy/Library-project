const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('librari', 'root', 'Kiran@123', {
  host: 'localhost',
  dialect: 'mysql'
});
module.exports = sequelize