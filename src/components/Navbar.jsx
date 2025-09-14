import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold hover:text-indigo-400">MangaHub</Link>
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-indigo-400 transition">Каталог</Link>
        <div className="relative">
          <input
            type="text"
            placeholder="Пошук..."
            className="px-3 py-1.5 rounded-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-4">
          {token ? (
            <>
              {/* Тут буде посилання на профіль/кабінет */}
              <button 
                onClick={handleLogout} 
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full transition"
              >
                Вийти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-indigo-400 transition">Вхід</Link>
              <Link 
                to="/register" 
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-full transition"
              >
                Реєстрація
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
