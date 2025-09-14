const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Manga = require('./src/models/Manga');

dotenv.config();

const mangaData = [
  {
    title: "Solo Leveling",
    author: "Chugong",
    artist: "DUBU (Redice Studio)",
    description: "Сюжет розповідає про Сон Джіну, найслабшого хантерa, який отримує унікальну здатність безмежного розвитку.",
    coverImage: "https://m.media-amazon.com/images/I/81i-M3oJ8-L._AC_UF1000,1000_QL80_.jpg",
    genres: ["Action", "Fantasy", "Adventure"],
    chapters: [
      { chapterNumber: "1", title: "Chapter 1", pages: [] },
      { chapterNumber: "2", title: "Chapter 2", pages: [] },
    ]
  },
  {
    title: "Tower of God",
    author: "SIU",
    artist: "SIU",
    description: "Двадцять п'ятий Баам, хлопчик, який усе своє життя провів у пастці під величезною і таємничою Вежею, женеться за своєю єдиною подругою Рахіль і потрапляє до Вежі.",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/8/82/Tower_of_God_Webtoon.png",
    genres: ["Action", "Fantasy", "Mystery"],
    chapters: [
       { chapterNumber: "1", title: "Chapter 1", pages: [] },
    ]
  },
  {
    title: "The Beginning After The End",
    author: "TurtleMe",
    artist: "Fuyuki23",
    description: "Король Грей, маючи неперевершену силу, багатство і престиж у світі, де панують бойові здібності, потрапляє в новий світ, сповнений магії та монстрів.",
    coverImage: "https://m.media-amazon.com/images/I/816b-2+j78L._AC_UF1000,1000_QL80_.jpg",
    genres: ["Action", "Fantasy", "Isekai"],
     chapters: []
  },
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await Manga.deleteMany(); // Очищуємо колекцію перед імпортом
    await Manga.insertMany(mangaData);
    console.log('Data Imported!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Manga.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const run = async () => {
  await connectDB();
  if (process.argv[2] === '-d') {
    await destroyData();
  } else {
    await importData();
  }
}

run();
