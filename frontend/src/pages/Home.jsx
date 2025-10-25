// src/pages/Home.jsx
import { Link } from "react-router-dom";
import MangaCard from "../components/MangaCard";
import HeroSlider from "../components/HeroSlider";
import GenreList from "../components/GenreList";

export default function Home() {
  return (
    <div>
      {/* Hero-слайдер */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <HeroSlider />
      </section>

      {/* Жанри */}
      <section className="max-w-6xl mx-auto px-6">
        <GenreList />
      </section>
    </div>
  );
}
