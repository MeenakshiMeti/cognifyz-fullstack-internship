const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

// Temporary in-memory storage for validated submissions
let submissions = [];

app.get('/', (req, res) => {
  res.render('index', { errors: [], formData: {} });
});

app.post('/submit', (req, res) => {
  const { username, email, password, age } = req.body;
  const errors = [];

  // --- Server-side validation ---
  if (!username || username.trim().length < 3) {
    errors.push('Username must be at least 3 characters long.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Please enter a valid email address.');
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  } else if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter and one number.');
  }

  const ageNum = parseInt(age, 10);
  if (!age || isNaN(ageNum) || ageNum < 13 || ageNum > 100) {
    errors.push('Age must be a number between 13 and 100.');
  }

  if (errors.length > 0) {
    return res.render('index', { errors, formData: req.body });
  }

  // --- Store validated data temporarily (server-side) ---
  const newEntry = {
    username,
    email,
    age: ageNum,
    submittedAt: new Date().toLocaleString()
  };
  submissions.push(newEntry);

  res.render('result', { entry: newEntry, allSubmissions: submissions });
});

app.listen(PORT, () => {
  console.log(`Task 2 server running at http://localhost:${PORT}`);
});