import ChapterList from "../components/ChapterList";

const mangaData = {
  id: "solo-leveling",
  title: "Solo Leveling",
  description:
    "Сюжет розповідає про Сон Джіну, найслабшого хантерa, який отримує унікальну здатність безмежного розвитку.",
  image: "/images/solo.jpg",
  chapters: [
    { id: 1, title: "Глава 1" },
    { id: 2, title: "Глава 2" },
    { id: 3, title: "Глава 3" },
  ],
};

export default function MangaPage() {
  return (
    <main className="bg-gray-950 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Верхня секція */}
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={mangaData.image}
            alt={mangaData.title}
            className="w-full md:w-1/3 h-[450px] object-cover rounded-lg shadow-lg"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-4">
              {mangaData.title}
            </h1>
            <p className="text-gray-300">{mangaData.description}</p>
            <button className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition">
              Почати читати
            </button>
          </div>
        </div>

        {/* Глави */}
        <ChapterList chapters={mangaData.chapters} />
      </div>
    </main>
  );
}
