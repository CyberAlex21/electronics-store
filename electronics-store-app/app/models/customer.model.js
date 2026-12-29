module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: { type: Sequelize.STRING(100), allowNull: false },
    email: { type: Sequelize.STRING(100), allowNull: false },
    phone: { type: Sequelize.STRING(20), allowNull: true },
    address: { type: Sequelize.STRING(256), allowNull: true }
  });
  return Customer;
};
