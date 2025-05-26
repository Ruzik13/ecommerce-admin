import Layout from "@/components/Layout"
import { useState } from "react";
import axios from "axios";

export default function NewProduct(){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');

    async function createProduct(e){
        e.preventDefault();
        const data={title, description, price};
        await axios.post('/api/products', data);
    }

    return(
        <Layout>
            <form onSubmit={createProduct}>
                <h1>Добавить товар</h1>
                <label >Название товара:</label>
                <input 
                    type="text" 
                    value={title} 
                    onChange={(e)=>setTitle(e.target.value)} 
                    placeholder="Название:"/>
                <label >Описание:</label>
                <textarea 
                    value={description} 
                    onChange={(e)=>setDescription(e.target.value)} 
                    placeholder="Описание:"/>
                <label >Цена:</label>
                <input 
                    type="text" 
                    value={price} 
                    onChange={(e)=>setPrice(e.target.value)} 
                    placeholder="Цена:" />
                <button type="submit" className="btn-primary">Сохранить</button>
            </form>
        </Layout>
    );
} 