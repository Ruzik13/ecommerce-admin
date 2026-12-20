const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SALT_ROUNDS = 10;

// Хэширование пароля
const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

// Сравнение пароля с хэшем
const comparePasswords = async (plainPassword, hash) => {
  return await bcrypt.compare(plainPassword, hash);
};

// Генерация JWT-токена
const generateToken = (adminId) => {
  return jwt.sign({ adminId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

// Проверка JWT-токена: возвращает payload или бросает ошибку
const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = {
  hashPassword,
  comparePasswords,
  generateToken,
  verifyToken,
};