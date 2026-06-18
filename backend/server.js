const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const SCORES_FILE = path.join(__dirname, '../scores.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend')); // Serve frontend files

// Load scores from JSON
function loadScores() {
  if (!fs.existsSync(SCORES_FILE)) {
    fs.writeFileSync(SCORES_FILE, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(SCORES_FILE, 'utf8'));
}

// Save scores to JSON
function saveScores(scores) {
  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2));
}

// API: Save a new score (e.g., POST { name: 'Player', score: 5 })
app.post('/save-score', (req, res) => {
  const { name, score } = req.body;
  if (!name || score === undefined) {
    return res.status(400).json({ error: 'Name and score required' });
  }
  const scores = loadScores();
  scores.push({ name, score, date: new Date().toISOString() });
  scores.sort((a, b) => b.score - a.score); // Sort descending
  saveScores(scores.slice(0, 10)); // Keep top 10
  res.json({ success: true, scores });
});

// API: Get top scores (GET)
app.get('/scores', (req, res) => {
  res.json(loadScores());
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});