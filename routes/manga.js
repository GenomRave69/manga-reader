const express = require('express');
const router = express.Router();
const Manga = require('../src/models/Manga'); // Шлях до нашої моделі

// @route   GET api/manga
// @desc    Отримати всю мангу
// @access  Public
router.get('/', async (req, res) => {
  try {
    const mangas = await Manga.find().sort({ createdAt: -1 }); // Знайти всю мангу і сортувати за датою створення
    res.json(mangas);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/manga/:id
// @desc    Отримати одну мангу за ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const manga = await Manga.findById(req.params.id);

    if (!manga) {
      return res.status(404).json({ msg: 'Manga not found' });
    }

    res.json(manga);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Manga not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/manga
// @desc    Додати нову мангу (для тестування)
// @access  Public (пізніше зробимо Private для адмінів)
router.post('/', async (req, res) => {
  try {
    const newManga = new Manga({
      title: req.body.title,
      author: req.body.author,
      artist: req.body.artist,
      description: req.body.description,
      coverImage: req.body.coverImage,
      genres: req.body.genres,
    });

    const manga = await newManga.save();
    res.json(manga);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
