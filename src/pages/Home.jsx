// src/pages/Home.jsx
import { Link } from "react-router-dom";
import MangaCard from "../components/MangaCard";

const popular = [
  {
    title: "Solo Leveling",
    image: "/images/solo.jpg",
    description: "Потужний хантер на шляху самовдосконалення."
  },
  {
    title: "Tower of God",
    image: "/images/tower.jpg",
    description: "Високий баштовий світ і неймовірні випробування."
  },
  {
    title: "The Beginning After The End",
    image: "/images/tbate.jpg",
    description: "Король повертається у новому світі магії."
  }
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">Ласкаво просимо у MangaWorld</h1>
          <p className="text-lg mb-8">Читайте улюблену мангу онлайн зручно та безкоштовно</p>
          <Link
            to="/catalog"
            className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-200"
          >
            Переглянути каталог
          </Link>
        </div>
      </section>

      {/* Popular */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Популярне зараз</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {popular.map((manga, index) => (
            <MangaCard key={index} {...manga} />
          ))}
        </div>
      </section>
    </div>
  );
}
