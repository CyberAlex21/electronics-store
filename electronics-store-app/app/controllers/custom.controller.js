const db = require("../models");
const { QueryTypes } = require("sequelize");

// Нестандартные (raw) SQL-запросы к базе данных.
// Используется sequelize.query() с параметрами-заменами (replacements).

// 1. Название категории товара по идентификатору товара
exports.getProductCategoryName = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.name AS category_name
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.id = :id`,
    { replacements: { id }, type: QueryTypes.SELECT }
  )
    .then((d) => (d.length ? res.send(d[0]) : res.status(404).send({ message: `Товар id=${id} не найден` })))
    .catch((e) => res.status(500).send({ message: e.message }));
};

// 2. Полная запись категории товара (маппинг на модель)
exports.getProductCategory = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.*
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.id = :id`,
    { replacements: { id }, type: QueryTypes.SELECT, model: db.category, mapToModel: true }
  )
    .then((d) => (d.length ? res.send(d[0]) : res.status(404).send({ message: `Товар id=${id} не найден` })))
    .catch((e) => res.status(500).send({ message: e.message }));
};

// 3. Все товары заданной категории
exports.getProductsInCategory = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT p.* FROM products p WHERE p.category_id = :id`,
    { replacements: { id }, type: QueryTypes.SELECT }
  )
    .then((d) => res.send(d))
    .catch((e) => res.status(500).send({ message: e.message }));
};

// 4. Сумма заказа (стоимость * количество)
exports.getOrderTotal = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT COALESCE(SUM(oi.qty * oi.price), 0) AS total
     FROM order_items oi
     WHERE oi.order_id = :id`,
    { replacements: { id }, type: QueryTypes.SELECT }
  )
    .then((d) => res.send(d[0]))
    .catch((e) => res.status(500).send({ message: e.message }));
};

// 5. Все заказы покупателя
exports.getOrdersByCustomer = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT o.* FROM orders o WHERE o.customer_id = :id`,
    { replacements: { id }, type: QueryTypes.SELECT }
  )
    .then((d) => res.send(d))
    .catch((e) => res.status(500).send({ message: e.message }));
};

// 6. Товары в диапазоне цен (параметризованный запрос)
exports.getProductsByPriceRange = (req, res) => {
  const { min, max } = req.query;
  db.sequelize.query(
    `SELECT p.*, pli.price
     FROM products p
     JOIN price_list_items pli ON pli.product_id = p.id
     WHERE pli.price BETWEEN :min AND :max`,
    { replacements: { min, max }, type: QueryTypes.SELECT }
  )
    .then((d) => res.send(d))
    .catch((e) => res.status(500).send({ message: e.message }));
};
