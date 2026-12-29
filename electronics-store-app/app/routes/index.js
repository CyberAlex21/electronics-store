const express = require("express");
const crud = require("../controllers/crud.controller.js");

// Регистрация маршрутов API для всех сущностей приложения.
// Каждая сущность получает стандартный набор CRUD-маршрутов:
//   GET    /api/<entity>      — получить все записи
//   POST   /api/<entity>      — создать запись
//   GET    /api/<entity>/:id  — получить запись по id
//   PUT    /api/<entity>/:id  — обновить запись по id
//   DELETE /api/<entity>/:id  — удалить запись по id
//   DELETE /api/<entity>      — удалить все записи
/**
 * @swagger
 * tags:
 *   - name: CRUD
 *     description: Стандартные CRUD-операции (сущности: category, product, customer, order, orderItem, priceList, priceListItem)
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         name: { type: string }
 *         article: { type: string }
 *         producer: { type: string }
 *         description: { type: string }
 */
module.exports = (app) => {
  const router = express.Router();

  const entities = [
    { model: "category", path: "categories" },
    { model: "product", path: "products" },
    { model: "customer", path: "customers" },
    { model: "order", path: "orders" },
    { model: "orderItem", path: "order-items" },
    { model: "priceList", path: "price-lists" },
    { model: "priceListItem", path: "price-list-items" }
  ];

  entities.forEach(({ model, path }) => {
    const c = crud(model);
    const p = `/api/${path}`;
    router.post(`${p}/`, c.create);
    router.get(`${p}/`, c.findAll);
    router.get(`${p}/:id`, c.findOne);
    router.put(`${p}/:id`, c.update);
    router.delete(`${p}/:id`, c.remove);
    router.delete(`${p}/`, c.removeAll);
  });

  app.use(router);
};
