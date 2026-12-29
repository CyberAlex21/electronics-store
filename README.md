# electronics-store

**Интернет-магазин электроники**

Проект по дисциплине «Базы данных» (лабораторная работа № 8 — подготовка среды к реализации проекта).

## Автор

Гурин Алексей, группа И-1-25.

## Описание

Серверная часть приложения интернет-магазина электроники: REST API на Node.js (Express + Sequelize ORM) и база данных PostgreSQL, развёрнутые в Docker-контейнерах с помощью docker-compose.

## Стек технологий

- Node.js + Express
- Sequelize (ORM)
- PostgreSQL
- Docker / docker-compose

## Структура проекта

```
electronics-store-project/
├── docker-compose.yml
├── .env
└── electronics-store-app/
    ├── Dockerfile
    ├── package.json
    ├── server.js
    └── app/
        ├── config/
        │   └── db.config.js
        └── models/
            ├── index.js
            └── product.model.js
```

## Запуск

```bash
docker compose up -d
```

Приложение доступно по адресу: http://localhost:6868
