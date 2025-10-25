const genres = [
  "Екшн", "Пригоди", "Фентезі", "Драма", "Комедія", "Романтика", "Жахи", "Містика", "Історія", "Спорт"
];

export default function GenreList({ onSelect }) {
  return (
    <div className="bg-gray-900 rounded-lg p-4 mt-8">
      <h2 className="text-xl font-bold text-white mb-4">Жанри</h2>
      <div className="flex flex-wrap gap-3">
        {genres.map((genre) => (
          <button
            key={genre}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
            onClick={() => onSelect && onSelect(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}
