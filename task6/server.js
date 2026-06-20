require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('./models/User');
const Note = require('./models/Note');
const authMiddleware = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---- Connect to MongoDB ----
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ================= AUTH ROUTES =================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || username.trim().length < 3) {
      return res.status(400).json({ error: 'Username must be at least 3 characters.' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(409).json({ error: 'Username already taken.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during registration.' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during login.' });
  }
});

// ================= PROTECTED NOTES CRUD =================
// All routes below require a valid JWT (authMiddleware)

// GET all notes belonging to the logged-in user
app.get('/api/notes', authMiddleware, async (req, res) => {
  const notes = await Note.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(notes);
});

// CREATE a note
app.post('/api/notes', authMiddleware, async (req, res) => {
  const { title, content } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required.' });
  }
  const note = await Note.create({ title, content: content || '', owner: req.userId });
  res.status(201).json(note);
});

// UPDATE a note (only if it belongs to this user)
app.put('/api/notes/:id', authMiddleware, async (req, res) => {
  const { title, content } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    { title, content: content || '' },
    { new: true }
  );

  if (!note) return res.status(404).json({ error: 'Note not found.' });
  res.json(note);
});

// DELETE a note (only if it belongs to this user)
app.delete('/api/notes/:id', authMiddleware, async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!note) return res.status(404).json({ error: 'Note not found.' });
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Task 6 server running at http://localhost:${PORT}`);
});