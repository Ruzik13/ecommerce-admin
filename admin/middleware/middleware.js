const jwt = require('jsonwebtoken');

export default function authMiddleware(req, res, next){
    const token = req.heders.authorization?.split(' ')[1];

    if(!token){
        return res.status(401).json({message: "Токен отсутсвует"});
    }

    try{
        const decoded = jwt.verify(token, process.end.JWT_SECRET);
        req.adminId = decoded.adminId;
        next();
    }catch(error){
        console.error('Ошибка верификации токена:', error);
        res.status(401).json({message: "Недействительнйы токен"});
    }
}