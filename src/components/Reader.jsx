// src/pages/Reader.jsx
import { useParams, Link } from "react-router-dom";

export default function Reader() {
  const { id, chapterId } = useParams();

  const pages = [
    `/images/${id}-page1.jpg`,
    `/images/${id}-page2.jpg`,
    `/images/${id}-page3.jpg`,
  ]; // тут можна замінити на API

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Глава {chapterId}</h1>

      <div className="space-y-6">
        {pages.map((src, i) => (
          <img key={i} src={src} alt={`Page ${i + 1}`} className="w-full rounded shadow" />
        ))}
      </div>

      <div className="flex justify-between mt-10">
        <Link
          to={`/manga/${id}/chapter/${Number(chapterId) - 1}`}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Попередня
        </Link>
        <Link
          to={`/manga/${id}/chapter/${Number(chapterId) + 1}`}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Наступна
        </Link>
      </div>
    </div>
  );
}
