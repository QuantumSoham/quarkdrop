import express from 'express';
import { nanoid } from 'nanoid';

const app = express();
app.use(express.json());

// Temporary storage (in-memory for demo)
const urlDatabase = {};

app.post('/shorten', (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) return res.status(400).json({ error: 'longUrl is required' });

  // Ensure uniqueness
  let id = nanoid(6);
  while (urlDatabase[id] != null) {
    id = nanoid(6);
  }

  urlDatabase[id] = longUrl;
  res.json({ shortUrl: `http://localhost:3000/${id}` });
});

app.get('/:id', (req, res) => {
  const longUrl = urlDatabase[req.params.id];
  if (!longUrl) return res.status(404).send('URL not found');
  res.redirect(longUrl);
});

app.listen(3000, () => console.log('URL shortener running on http://localhost:3000'));
