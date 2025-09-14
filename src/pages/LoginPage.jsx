import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = { email, password };
      const res = await axios.post('http://localhost:5001/api/auth/login', user);
      
      // !!! ВАЖЛИВО: Тут ми маємо зберегти токен і оновити стан додатку
      // Поки що ми просто перенаправляємо на головну сторінку
      console.log(res.data.token); // Виведемо токен в консоль для перевірки
      localStorage.setItem('token', res.data.token); // Зберігаємо токен у localStorage
      
      navigate('/');
      // Потрібно буде оновити сторінку, щоб Navbar змінився. 
      // Це ми виправимо за допомогою React Context.
      window.location.reload(); 

    } catch (err) {
      setError(err.response?.data?.msg || 'Помилка входу');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="bg-gray-900 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Вхід</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-gray-300 mb-2" htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={onChange}
              required
              className="w-full px-3 py-2 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-300 mb-2" htmlFor="password">Пароль</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={onChange}
              required
              className="w-full px-3 py-2 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition">
            Увійти
          </button>
        </form>
        <p className="text-center text-gray-400 mt-4">
          Немає акаунту? <Link to="/register" className="text-indigo-400 hover:underline">Зареєструватися</Link>
        </p>
      </div>
    </div>
  );
}
