module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define("category", {
    name: { type: Sequelize.STRING(50), allowNull: false },
    idParent: { type: Sequelize.INTEGER, allowNull: true },
    description: { type: Sequelize.STRING(256), allowNull: true }
  });
  return Category;
};
