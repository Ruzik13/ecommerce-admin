# ecommerce-admin
Rock Music Store website (admin)

## Демо

Админка (`admin/`) развёрнута на Vercel в демо-режиме: база данных не подключена, вход работает по
переменным окружения `ADMIN_USERNAME` / `ADMIN_PASSWORD`, товары не сохраняются.

- Логин: `admin`
- Пароль: `demo-19350d15`

Для полноценной работы задайте `DATABASE_URL` (Postgres) и `JWT_SECRET`, схема таблиц — `admin/db/schema.sql`.
