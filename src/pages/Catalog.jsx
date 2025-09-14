import { useState, useEffect } from 'react';
import axios from 'axios';
import MangaCard from "../components/MangaCard";

export default function Catalog() {
  const [mangaList, setMangaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchManga = async () => {
      try {
        // Робимо запит до нашого нового бекенду
        const res = await axios.get('http://localhost:5001/api/manga');
        setMangaList(res.data);
      } catch (err) {
        setError('Не вдалося завантажити дані. Спробуйте пізніше.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchManga();
  }, []); // Пустий масив означає, що ефект виконається один раз при монтуванні

  if (loading) {
    return <div className="bg-gray-950 min-h-screen text-white text-center py-10">Завантаження...</div>;
  }

  if (error) {
    return <div className="bg-gray-950 min-h-screen text-red-500 text-center py-10">{error}</div>;
  }

  return (
    <main className="bg-gray-950 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-6 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {mangaList.length > 0 ? (
          mangaList.map((manga) => (
            // Зверніть увагу: ми використовуємо `manga._id` з MongoDB
            <MangaCard 
              key={manga._id} 
              id={manga._id} // Передаємо id для посилання
              title={manga.title}
              description={manga.description}
              image={manga.coverImage} // Поле тепер називається coverImage
            />
          ))
        ) : (
          <p className="text-white col-span-full text-center">Наразі манги немає. Але скоро з'явиться!</p>
        )}
      </div>
    </main>
  );
}
