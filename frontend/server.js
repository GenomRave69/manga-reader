// This file is no longer needed. All backend logic will be handled by Django.
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Manga = require('../backend/models/Manga');

dotenv.config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.get('/api/manga', async (req, res) => {
  const mangaList = await Manga.find();
  res.json(mangaList);
});

// ...додайте інші ендпоінти за потреби...

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
