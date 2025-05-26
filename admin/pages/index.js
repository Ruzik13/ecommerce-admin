import { useState, useEffect } from 'react';
import Layout from "@/components/Layout";
import LoginForm from "@/components/LoginForm"; 

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Загрузка...</div>;
  }

  return (
    <>
      {isAuthenticated ? (
        <Layout>
          <div className="text-pink-600 flex justify-between">
            <h2>Добро пожаловать, <b>admin</b>!</h2>
            <div className="flex items-center bg-gray-300 gap-1 text-black p-1 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="text-zinc-900 size-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              <span>админ</span>
            </div>
          </div>
        </Layout>
      ) : (
        <LoginForm onLogin={() => setIsAuthenticated(true)} />
      )}
    </>
  );
}