import pool from "@/lib/db";

export default async function handler(req, res){
    const {method} = req;
    if (method!=='POST'){
        return res.status(405).json({message: "Метод не разрешен"});
    }

    const [name, descripion, price] = req.body;

    try{
        const result = await pool.query('INSERT $1, $2, $3 INTO products', name, descripion, price);

        if (!name){
            return res.status(401).json({message:"Не все поля заполнены"});
        }
        if (!description){
            return res.status(401).json({message:"Не все поля заполнены"});
        }
        if (!price){
            return res.status(401).json({message:"Не все поля заполнены"});
        }

        res.status(200)
    }catch(error){

    }
}