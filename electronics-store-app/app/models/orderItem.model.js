module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define("orderItem", {
    qty: { type: Sequelize.INTEGER, allowNull: false },
    price: { type: Sequelize.DECIMAL(10, 2), allowNull: false }
  });
  return OrderItem;
};
