-- Схема базы для админки. Выполнить один раз в SQL-редакторе Postgres (Neon, Supabase и т. п.).

CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price NUMERIC(12, 2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Администратор: хэш пароля получить из папки admin командой
--   node -e "require('bcrypt').hash(process.argv[1],10).then(console.log)" "ВашПароль"
-- и подставить ниже.
-- INSERT INTO admins (username, password_hash) VALUES ('admin', '<хэш>');
