import authMiddleware from "@/middleware/middleware";

const handler = async(req, res) =>{
    if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Метод не разрешён' });
  }

  
    res.status(200).json({ 
        message: 'Доступ разрешён',
        adminId: req.adminId 
    });
};

export default authMiddleware(handler)