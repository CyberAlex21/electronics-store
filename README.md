# electronics-store

**Интернет-магазин электроники**

REST API интернет-магазина электроники: сервер на Node.js (Express + Sequelize ORM) и база данных PostgreSQL, развёрнутые в Docker-контейнерах.

## Содержание

- [Описание проекта](#описание-проекта)
- [Стек технологий](#стек-технологий)
- [Установка и запуск](#установка-и-запуск)
- [Использование API](#использование-api)
- [Документация API](#документация-api)
- [Структура проекта](#структура-проекта)
- [Лицензия](#лицензия)
- [Контакты](#контакты)

## Описание проекта

Проект представляет собой серверную часть интернет-магазина электроники. Позволяет хранить и обрабатывать данные о категориях товаров, товарах, покупателях, заказах и ценах. Предоставляет REST API для выполнения CRUD-операций и нестандартных (raw) SQL-запросов.

## Стек технологий

- **Node.js + Express** — веб-сервер и маршрутизация
- **Sequelize (ORM)** — работа с базой данных
- **PostgreSQL** — СУБД
- **Docker / docker-compose** — контейнеризация
- **Swagger** — документация API

## Установка и запуск

Требования: Docker Desktop, Git.

```bash
# 1. Клонировать репозиторий
git clone <URL репозитория>

# 2. Перейти в каталог проекта
cd electronics-store-project

# 3. Настроить переменные окружения (при необходимости)
#    .env — порты и учётные данные БД

# 4. Собрать и запустить контейнеры
docker compose up -d --build
```

После запуска:
- Приложение: http://localhost:6868
- Документация Swagger: http://localhost:6868/api-docs

## Использование API

Базовые CRUD-маршруты (для каждой сущности):

```bash
GET    /api/products          # список всех товаров
POST   /api/products          # создать товар
GET    /api/products/1        # товар по id
PUT    /api/products/1        # обновить товар
DELETE /api/products/1        # удалить товар
```

Нестандартные запросы:

```bash
GET /api/products/1/category-name      # название категории товара
GET /api/products/1/category           # полная запись категории товара
GET /api/categories/1/products         # товары категории
GET /api/orders/1/total                # сумма заказа
GET /api/customers/1/orders            # заказы покупателя
GET /api/products-price-range?min=100&max=1000  # товары в диапазоне цен
```

## Документация API

Интерактивная документация Swagger доступна по адресу `/api-docs`.

## Структура проекта

```
electronics-store-project/
├── docker-compose.yml
├── .env
├── README.md
└── electronics-store-app/
    ├── Dockerfile
    ├── package.json
    ├── server.js
    └── app/
        ├── config/
        │   └── db.config.js
        ├── controllers/
        │   ├── crud.controller.js
        │   └── custom.controller.js
        ├── models/
        │   ├── index.js
        │   ├── references.model.js
        │   ├── category.model.js
        │   ├── product.model.js
        │   ├── customer.model.js
        │   ├── order.model.js
        │   ├── orderItem.model.js
        │   ├── priceList.model.js
        │   └── priceListItem.model.js
        └── routes/
            ├── index.js
            └── custom.routes.js
```

## Лицензия

Проект создан в учебных целях.

## Контакты

Автор: Гурин Алексей, группа И-1-25.
