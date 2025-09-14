export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} MangaHub. Всі права захищені.</p>
        <div className="flex space-x-4 mt-2 sm:mt-0">
          <a href="https://github.com" className="hover:text-white">GitHub</a>
          <a href="https://discord.com" className="hover:text-white">Discord</a>
        </div>
      </div>
    </footer>
  );
}
