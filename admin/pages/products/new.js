import Layout from "@/components/Layout"
import { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export default function NewProduct(){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    async function createProduct(e){
        e.preventDefault();
        setError('');
        const data={title, description, price};
        try {
            await axios.post('/api/products', data, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            router.push('/products');
        } catch (err) {
            setError(err.response?.data?.message || 'Не удалось сохранить товар');
        }
    }

    return(
        <Layout>
            <form onSubmit={createProduct}>
                <h1>Добавить товар</h1>
                {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{error}</div>}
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
