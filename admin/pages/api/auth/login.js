import pool from "@/lib/db";
import { comparePasswords, generateToken } from "@/utils/auth";
import { isDemoMode, checkDemoCredentials } from "@/lib/demo";

export default async function handler(req,res){
    if (req.method !== "POST"){
        return res.status(405).json({message:'Метод не разрешен'});
    }
    const {username, password} = req.body;

    if (!username || !password){
        return res.status(400).json({message: "Логин или пароль не заполнены"})
    }

    if (isDemoMode()){
        if (!checkDemoCredentials(username, password)){
            return res.status(401).json({message: "Неверный логин или пароль"});
        }
        return res.status(200).json({token: generateToken(0), adminId: 0, demo: true});
    }

    try{
        const result = await pool.query('SELECT * FROM admins WHERE username = $1', [username]);
        const admin = result.rows[0]
        
        if(!admin){
            return res.status(401).json({message: "Неверный логин или пароль"});
        }

        const isPasswordValid = await comparePasswords(password, admin.password_hash);

        if (!isPasswordValid){
            return res.status(401).json({message:"Неверный логин или пароль"});
        }

        const token = generateToken(admin.id);

        res.status(200).json({token, adminId: admin.id})
    }
    catch(error){
        console.log('Ошибка входа:', error);
        res.status(500).json({message: "Ошибка на стороне сервера"})
    }
}

