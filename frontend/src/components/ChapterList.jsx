export default function ChapterList({ chapters }) {
  return (
    <div className="mt-6 bg-gray-900 rounded-lg p-4">
      <h2 className="text-xl font-bold text-white mb-4">Глави</h2>
      <ul className="space-y-3">
        {chapters.map((chapter) => (
          <li
            key={chapter.id}
            className="flex justify-between items-center bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            <span className="text-gray-200">{chapter.title}</span>
            <button className="text-indigo-500 hover:text-indigo-300">
              Читати →
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
