const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---- In-memory "database" ----
let notes = [
  { id: 1, title: 'Welcome', content: 'This is your first note.' }
];
let nextId = 2;

// ---- RESTful CRUD API ----

// GET all notes
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

// GET a single note
app.get('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

// CREATE a note
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newNote = { id: nextId++, title, content: content || '' };
  notes.push(newNote);
  res.status(201).json(newNote);
});

// UPDATE a note
app.put('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });

  const { title, content } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  note.title = title;
  note.content = content || '';
  res.json(note);
});

// DELETE a note
app.delete('/api/notes/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Note not found' });

  notes.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Task 5 server running at http://localhost:${PORT}`);
});