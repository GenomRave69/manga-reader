const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  chapterNumber: { type: String, required: true },
  title: { type: String },
  pages: [{ type: String, required: true }] // Масив URL-адрес сторінок
});

const mangaSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  author: { type: String, required: true },
  artist: { type: String, required: true },
  description: { type: String, required: true },
  coverImage: { type: String, required: true }, // URL-адреса обкладинки
  genres: [{ type: String }],
  chapters: [chapterSchema],
  // Додамо поля для майбутніх оцінок
  ratings: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Посилання на користувача
    value: { type: Number, min: 1, max: 5 } // Наприклад, зірочки від 1 до 5
  }],
  // Посилання на коментарі
  comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }]
}, { timestamps: true }); // timestamps додає поля createdAt і updatedAt

const Manga = mongoose.model('Manga', mangaSchema);

module.exports = Manga;
