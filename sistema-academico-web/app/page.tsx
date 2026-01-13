'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Cookies from 'js-cookie';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // 1. Obter o Token
      const res = await api.post('/token/', { username, password });
      const { access, refresh } = res.data;

      // 2. Salvar nos Cookies
      Cookies.set('access_token', access);
      Cookies.set('refresh_token', refresh);
      api.defaults.headers.Authorization = `Bearer ${access}`;

      // 3. Descobrir quem é o usuário para redirecionar
      const userRes = await api.get('/me/perfil/');
      const tipo = userRes.data.tipo; // ALUNO, PROFESSOR, ADMIN

      // 4. Redirecionamento
      if (tipo === 'ALUNO') router.push('/aluno');
      else if (tipo === 'PROFESSOR') router.push('/professor');
      else if (tipo === 'ADMIN') router.push('/admin');
      
    } catch (err) {
      setError('Usuário ou senha inválidos');
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white rounded shadow-md w-96">
        <h1 className="mb-6 text-2xl font-bold text-center text-gray-800">Login Acadêmico</h1>
        
        {error && <p className="mb-4 text-sm text-red-500 text-center">{error}</p>}

        <div className="mb-4">
          <label className="block mb-2 text-sm font-bold text-gray-700">Usuário</label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border rounded text-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 text-sm font-bold text-gray-700">Senha</label>
          <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded text-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <button 
          type="submit" 
          className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded hover:bg-blue-700 transition"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}