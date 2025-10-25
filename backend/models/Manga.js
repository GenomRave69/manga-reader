const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  chapterNumber: String,
  title: String,
  pages: [String],
});

const mangaSchema = new mongoose.Schema({
  title: String,
  author: String,
  artist: String,
  description: String,
  coverImage: String,
  genres: [String],
  chapters: [chapterSchema],
});

module.exports = mongoose.model('Manga', mangaSchema);
