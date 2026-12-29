const express = require("express");
const custom = require("../controllers/custom.controller.js");

// Маршруты для нестандартных (raw) SQL-запросов
module.exports = (app) => {
  const router = express.Router();

  /**
   * @swagger
   * /api/products/{id}/category-name:
   *   get:
   *     summary: Получить название категории товара по идентификатору товара
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Название категории товара
   */
  router.get("/api/products/:id/category-name", custom.getProductCategoryName);

  /**
   * @swagger
   * /api/products/{id}/category:
   *   get:
   *     summary: Получить полную запись категории товара
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Объект категории
   */
  router.get("/api/products/:id/category", custom.getProductCategory);

  /**
   * @swagger
   * /api/categories/{id}/products:
   *   get:
   *     summary: Получить все товары заданной категории
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Список товаров
   */
  router.get("/api/categories/:id/products", custom.getProductsInCategory);

  /**
   * @swagger
   * /api/orders/{id}/total:
   *   get:
   *     summary: Получить сумму заказа
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Сумма заказа
   */
  router.get("/api/orders/:id/total", custom.getOrderTotal);

  /**
   * @swagger
   * /api/customers/{id}/orders:
   *   get:
   *     summary: Получить все заказы покупателя
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Список заказов
   */
  router.get("/api/customers/:id/orders", custom.getOrdersByCustomer);

  /**
   * @swagger
   * /api/products-price-range:
   *   get:
   *     summary: Получить товары в диапазоне цен
   *     parameters:
   *       - in: query
   *         name: min
   *         required: true
   *         schema: { type: number }
   *       - in: query
   *         name: max
   *         required: true
   *         schema: { type: number }
   *     responses:
   *       200:
   *         description: Список товаров с ценами
   */
  router.get("/api/products-price-range", custom.getProductsByPriceRange);

  app.use(router);
};
