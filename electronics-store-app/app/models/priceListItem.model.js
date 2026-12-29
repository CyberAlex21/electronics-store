module.exports = (sequelize, Sequelize) => {
  const PriceListItem = sequelize.define("priceListItem", {
    price: { type: Sequelize.DECIMAL(10, 2), allowNull: false }
  });
  return PriceListItem;
};
