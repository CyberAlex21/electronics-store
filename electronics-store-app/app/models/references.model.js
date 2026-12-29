module.exports = (db) => {
  const {
    category, product, customer, order,
    orderItem, priceList, priceListItem
  } = db;

  // Категория -> сама на себя (иерархия)
  category.hasMany(category, { as: 'children', foreignKey: 'idParent' });
  category.belongsTo(category, { as: 'parent', foreignKey: 'idParent' });

  // Категория -> Товар (1:N)
  category.hasMany(product, { foreignKey: 'categoryId' });
  product.belongsTo(category, { foreignKey: 'categoryId' });

  // Покупатель -> Заказ (1:N)
  customer.hasMany(order, { foreignKey: 'customerId' });
  order.belongsTo(customer, { foreignKey: 'customerId' });

  // Заказ -> Позиция заказа (1:N)
  order.hasMany(orderItem, { foreignKey: 'orderId' });
  orderItem.belongsTo(order, { foreignKey: 'orderId' });

  // Товар -> Позиция заказа (1:N)
  product.hasMany(orderItem, { foreignKey: 'productId' });
  orderItem.belongsTo(product, { foreignKey: 'productId' });

  // Список цен -> Товар в списке цен (1:N)
  priceList.hasMany(priceListItem, { foreignKey: 'priceListId' });
  priceListItem.belongsTo(priceList, { foreignKey: 'priceListId' });

  // Товар -> Товар в списке цен (1:N)
  product.hasMany(priceListItem, { foreignKey: 'productId' });
  priceListItem.belongsTo(product, { foreignKey: 'productId' });

  return db;
};
