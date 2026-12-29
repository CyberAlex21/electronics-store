module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("priceList", {
    category: { type: Sequelize.STRING(50), allowNull: false },
    plDate: { type: Sequelize.DATE, allowNull: false }
  });
  return PriceList;
};
