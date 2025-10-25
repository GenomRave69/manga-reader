import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(null);

  const access = localStorage.getItem("access_token");

  useEffect(() => {
    if (!access) return;
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/profile/", {
          headers: { Authorization: `Bearer ${access}` },
        });
        setUsername(res.data.username);
      } catch (err) {
        // if unauthorized or token expired, clear tokens
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        setUsername(null);
      }
    };
    fetchProfile();
  }, [access]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUsername(null);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold hover:text-indigo-400">
        MangaHub
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/catalog" className="hover:text-indigo-400 transition">
          Каталог
        </Link>
        <Link to="/" className="hover:text-indigo-400 transition">
          Головна
        </Link>
        <Link to="/catalog#genres" className="hover:text-indigo-400 transition">
          Жанри
        </Link>
        <div className="flex items-center gap-4">
          {access ? (
            <>
              <Link to="/profile" className="hover:text-indigo-400 transition">
                {username ? `Привіт, ${username}` : "Профіль"}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full transition"
              >
                Вийти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-indigo-400 transition">
                Вхід
              </Link>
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
