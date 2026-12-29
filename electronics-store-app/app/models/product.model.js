module.exports = (sequelize, Sequelize) => {
  const Product = sequelize.define("product", {
    name: { type: Sequelize.STRING(100), allowNull: false },
    article: { type: Sequelize.STRING(40), allowNull: false },
    producer: { type: Sequelize.STRING(50), allowNull: true },
    description: { type: Sequelize.STRING(256), allowNull: true }
  });
  return Product;
};
