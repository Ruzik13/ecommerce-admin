import pool from "@/lib/db";
import withAuth from "@/middleware/middleware";
import { isDemoMode } from "@/lib/demo";

async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: "Метод не разрешен" });
    }

    const { title, description, price } = req.body ?? {};
    const numericPrice = Number(price);

    if (!title || !description || price === undefined || price === '' || Number.isNaN(numericPrice)) {
        return res.status(400).json({ message: "Не все поля заполнены" });
    }

    if (isDemoMode()) {
        return res.status(503).json({ message: "Демо-режим: база данных не подключена, товар не сохранён" });
    }

    try {
        const result = await pool.query(
            'INSERT INTO products (title, description, price) VALUES ($1, $2, $3) RETURNING *',
            [title, description, numericPrice],
        );

        return res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка добавления товара:', error);
        return res.status(500).json({ message: "Ошибка на стороне сервера" });
    }
}

export default withAuth(handler);
