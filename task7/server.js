require('dotenv').config();
const express = require('express');
const path = require('path');
const axios = require('axios');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// ---- Rate limiting on OUR API (Task requirement: implement rate limiting) ----
// Protects our server from abuse and prevents us from burning through
// GitHub's own rate limit too quickly.
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,             // 10 requests per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a moment and try again.' }
});

app.use('/api/', limiter);

// ---- External API integration: GitHub REST API ----
// Auth note: GitHub uses OAuth2 / Personal Access Tokens via the
// "Authorization: Bearer <token>" header. This is the same pattern
// OAuth-secured APIs use after the OAuth handshake completes —
// the token itself is what's sent on every request.
app.get('/api/github/:username', async (req, res) => {
  const { username } = req.params;

  try {
    const headers = {
      'User-Agent': 'cognifyz-task7-app',
      Accept: 'application/vnd.github+json'
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await axios.get(`https://api.github.com/users/${username}`, { headers });

    const { login, name, bio, avatar_url, followers, public_repos, html_url } = response.data;
    res.json({ login, name, bio, avatar_url, followers, public_repos, html_url });

  } catch (err) {
    // ---- Error handling for external API failures ----
    if (err.response) {
      const status = err.response.status;

      if (status === 404) {
        return res.status(404).json({ error: `GitHub user "${username}" not found.` });
      }
      if (status === 403) {
        return res.status(429).json({ error: 'GitHub API rate limit exceeded. Try again later or add a GITHUB_TOKEN to .env.' });
      }
      return res.status(status).json({ error: 'GitHub API returned an unexpected error.' });
    }

    // Network failure (no response at all)
    console.error('Network error calling GitHub API:', err.message);
    res.status(502).json({ error: 'Could not reach GitHub. Check your internet connection.' });
  }
});

app.listen(PORT, () => {
  console.log(`Task 7 server running at http://localhost:${PORT}`);
});