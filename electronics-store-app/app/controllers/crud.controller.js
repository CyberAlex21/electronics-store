const db = require("../models");

// Фабрика CRUD-контроллера: создаёт набор методов для произвольной модели.
// CRUD = Create, Read, Update, Delete.
const crud = (model) => {
  const Model = db[model];

  // C — создание новой записи
  const create = (req, res) => {
    Model.create(req.body)
      .then((data) => res.send(data))
      .catch((err) => res.status(500).send({ message: err.message || "Ошибка при создании записи" }));
  };

  // R — получение всех записей
  const findAll = (req, res) => {
    Model.findAll()
      .then((data) => res.send(data))
      .catch((err) => res.status(500).send({ message: err.message }));
  };

  // R — получение одной записи по идентификатору
  const findOne = (req, res) => {
    const id = req.params.id;
    Model.findByPk(id)
      .then((data) => {
        if (data) res.send(data);
        else res.status(404).send({ message: `Запись с id=${id} не найдена` });
      })
      .catch((err) => res.status(500).send({ message: err.message }));
  };

  // U — обновление записи по идентификатору
  const update = (req, res) => {
    const id = req.params.id;
    Model.update(req.body, { where: { id } })
      .then((num) => {
        if (num == 1) res.send({ message: "Запись обновлена" });
        else res.status(404).send({ message: `Запись с id=${id} не найдена` });
      })
      .catch((err) => res.status(500).send({ message: err.message }));
  };

  // D — удаление записи по идентификатору
  const remove = (req, res) => {
    const id = req.params.id;
    Model.destroy({ where: { id } })
      .then((num) => {
        if (num == 1) res.send({ message: "Запись удалена" });
        else res.status(404).send({ message: `Запись с id=${id} не найдена` });
      })
      .catch((err) => res.status(500).send({ message: err.message }));
  };

  // D — удаление всех записей (использовать с осторожностью)
  const removeAll = (req, res) => {
    Model.destroy({ where: {}, truncate: false })
      .then((nums) => res.send({ message: `Удалено записей: ${nums}` }))
      .catch((err) => res.status(500).send({ message: err.message }));
  };

  return { create, findAll, findOne, update, remove, removeAll };
};

module.exports = crud;
