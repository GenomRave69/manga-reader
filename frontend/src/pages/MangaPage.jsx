import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ChapterList from "../components/ChapterList";

export default function MangaPage() {
  const { id } = useParams(); // Отримуємо id з URL
  const [mangaData, setMangaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchManga = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/manga/${id}`);
        setMangaData(res.data);
      } catch (err) {
        setError("Не вдалося завантажити дані про мангу.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchManga();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-gray-950 min-h-screen text-white text-center py-10">
        Завантаження...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-950 min-h-screen text-red-500 text-center py-10">
        {error}
      </div>
    );
  }

  if (!mangaData) {
    return (
      <div className="bg-gray-950 min-h-screen text-white text-center py-10">
        Мангу не знайдено.
      </div>
    );
  }

  return (
    <main className="bg-gray-950 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Верхня секція */}
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={mangaData.cover_image || "/images/solo.svg"}
            alt={mangaData.title}
            className="w-full md:w-1/3 h-[450px] object-cover rounded-lg shadow-lg"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-4">
              {mangaData.title}
            </h1>
            <p className="text-gray-300">{mangaData.description}</p>
            {mangaData.chapters && mangaData.chapters.length > 0 && (
              <Link
                to={`/manga/${mangaData.id}/chapter/${mangaData.chapters[0].chapter_number}`}
              >
                <button className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition">
                  Почати читати
                </button>
              </Link>
            )}
          </div>
        </div>

        {/* Глави */}
        <ChapterList
          chapters={mangaData.chapters || []}
          mangaId={mangaData._id}
        />
      </div>
    </main>
  );
}
