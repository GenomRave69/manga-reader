export default function Header() {
  return (
    <header className="bg-gray-950 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Лого */}
        <div className="text-2xl font-bold text-indigo-500">MangaHub</div>

        {/* Меню */}
        <nav className="hidden md:flex space-x-6 text-gray-300">
          <a href="/" className="hover:text-white transition">Каталог</a>
          <a href="/" className="hover:text-white transition">Популярне</a>
          <a href="/" className="hover:text-white transition">Жанри</a>
        </nav>

        {/* Пошук */}
        <div className="flex items-center bg-gray-800 px-3 py-1 rounded-lg w-52">
          <input
            type="text"
            placeholder="Пошук..."
            className="bg-transparent outline-none text-gray-200 w-full text-sm"
          />
          <span className="text-gray-400">🔍</span>
        </div>
      </div>
    </header>
  );
}
