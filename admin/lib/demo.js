// Демо-режим: база не подключена (нет DATABASE_URL).
// Вход проверяется по переменным ADMIN_USERNAME / ADMIN_PASSWORD, данные не сохраняются.
export const isDemoMode = () => !process.env.DATABASE_URL;

export const checkDemoCredentials = (username, password) =>
    Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) &&
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD;
