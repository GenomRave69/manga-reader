import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const access = localStorage.getItem("access_token");
    if (!access) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/profile/", {
          headers: { Authorization: `Bearer ${access}` },
        });
        setUser(res.data);
      } catch (err) {
        setError("Не вдалося завантажити профіль");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Завантаження...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        {error}
      </div>
    );

  const history = [
    { title: "Solo Leveling", chapter: "2", date: "2025-09-22" },
    { title: "Tower of God", chapter: "1", date: "2025-09-21" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="bg-gray-900 p-8 rounded-lg shadow-lg w-full max-w-md text-center">
        <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-500 bg-gray-700 flex items-center justify-center text-white text-xl">
          {user.username[0]?.toUpperCase()}
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">{user.username}</h2>
        <p className="text-gray-400 mb-4">{user.email}</p>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition mb-6">
          Редагувати профіль
        </button>
        <div className="bg-gray-800 rounded-lg p-4 mt-4 text-left">
          <h3 className="text-lg font-bold text-white mb-2">
            Історія прочитаного
          </h3>
          <ul className="space-y-2">
            {history.map((item, idx) => (
              <li key={idx} className="text-gray-300">
                <span className="font-semibold text-indigo-400">
                  {item.title}
                </span>{" "}
                — Глава {item.chapter}{" "}
                <span className="text-xs text-gray-500">({item.date})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
