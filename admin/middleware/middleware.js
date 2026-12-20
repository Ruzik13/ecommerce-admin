import { verifyToken } from '@/utils/auth';

// Обёртка для API-маршрутов Next.js: пропускает запрос дальше только с валидным
// токеном в заголовке `Authorization: Bearer <token>` и кладёт id админа в req.adminId.
export default function withAuth(handler) {
    return async function authHandler(req, res) {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'Токен отсутствует' });
        }

        try {
            const decoded = verifyToken(token);
            req.adminId = decoded.adminId;
        } catch (error) {
            console.error('Ошибка верификации токена:', error);
            return res.status(401).json({ message: 'Недействительный токен' });
        }

        return handler(req, res);
    };
}
