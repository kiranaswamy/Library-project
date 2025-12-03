const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const Book = sequelize.define("Book", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  takenDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  returnDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  fine: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  paid: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = Book;
