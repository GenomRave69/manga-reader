const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../src/models/User');

// @route   POST api/auth/register
// @desc    Реєстрація нового користувача
// @access  Public
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Перевірка, чи існує користувач
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'Користувач з таким email вже існує' });
    }
    
    user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ msg: 'Користувач з таким іменем вже існує' });
    }

    // Створення нового користувача
    user = new User({
      username,
      email,
      password,
    });

    // Хешування паролю
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    // Створення та повернення токену
    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' }, // Термін дії токену
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/auth/login
// @desc    Вхід користувача
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Перевірка, чи існує користувач
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Неправильні дані для входу' });
        }

        // Перевірка паролю
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Неправильні дані для входу' });
        }

        // Створення та повернення токену
        const payload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});


module.exports = router;
