const express = require('express');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors');

const DB_PATH = path.join(__dirname, 'db.json');

function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { videos: [] };
  }
}

function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

const app = express();
app.use(cors());
app.use(bodyParser.json());

// serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// API: list videos
app.get('/api/videos', (req, res) => {
  const db = readDB();
  res.json(db.videos);
});

// API: get single video
app.get('/api/videos/:id', (req, res) => {
  const db = readDB();
  const vid = db.videos.find(v => v.id === req.params.id);
  if (!vid) return res.status(404).json({ error: 'Not found' });
  res.json(vid);
});

// API: create video (simple metadata)
app.post('/api/videos', (req, res) => {
  const { title, description, url, thumbnail } = req.body;
  if (!title || !url) return res.status(400).json({ error: 'title and url required' });
  const db = readDB();
  const id = String(Date.now());
  const video = { id, title, description: description || '', url, thumbnail: thumbnail || '', views: 0, createdAt: new Date().toISOString() };
  db.videos.unshift(video);
  writeDB(db);
  res.status(201).json(video);
});

// fallback to index for SPA
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
