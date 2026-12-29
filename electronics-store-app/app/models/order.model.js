module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    orderDate: { type: Sequelize.DATE, allowNull: false },
    paymentTime: { type: Sequelize.DATE, allowNull: true },
    receiptTime: { type: Sequelize.DATE, allowNull: true }
  });
  return Order;
};
