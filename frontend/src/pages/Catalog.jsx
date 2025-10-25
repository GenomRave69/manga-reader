import { useState, useEffect } from 'react';
import axios from 'axios';
import MangaCard from "../components/MangaCard";

export default function Catalog() {
  const [mangaList, setMangaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchManga = async () => {
      try {
        // Робимо запит до нашого нового бекенду
  const res = await axios.get('http://localhost:8000/api/manga');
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
      <div className="max-w-6xl mx-auto px-6">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Пошук манґи..."
          className="mb-8 w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {mangaList.filter(manga => manga.title.toLowerCase().includes(search.toLowerCase())).length > 0 ? (
            mangaList.filter(manga => manga.title.toLowerCase().includes(search.toLowerCase())).map((manga) => (
              <MangaCard 
                key={manga.id} 
                id={manga.id}
                title={manga.title}
                description={manga.description}
                image={manga.cover_image}
              />
            ))
          ) : (
            <p className="text-white col-span-full text-center">Наразі манги немає. Але скоро з'явиться!</p>
          )}
        </div>
      </div>
    </main>
  );
}
