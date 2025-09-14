const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true
  },
  // Майбутні поля для налаштувань кабінету
  avatar: {
    type: String,
    default: 'default-avatar.png' // Можна буде додати стандартний аватар
  },
  // Колекції користувача
  collections: [{
    name: { type: String, required: true }, // Наприклад, "Читаю", "Буду читати"
    mangas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Manga' }]
  }]
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
