import { Link } from "react-router-dom";

export default function MangaCard({ id, title, description, image }) {
  const fallback = "/images/solo.svg";
  return (
    <Link
      to={`/manga/${id}`}
      className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg block"
    >
      <img
        src={image || fallback}
        alt={title}
        loading="lazy"
        className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500 bg-gray-800"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 flex flex-col justify-end">
        <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-gray-300 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {description}
          </p>
          <button className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Читати →
          </button>
        </div>
      </div>
    </Link>
  );
}
