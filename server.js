const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const RATINGS_FILE = path.join(__dirname, 'data', 'ratings.json');

const DEFAULT_RATINGS = [
  {
    id: 'seed-1',
    name: 'Raka Pratama',
    rating: 5,
    comment: 'Desain neon dan efek glitch-nya keren banget! Navigasi sangat mulus.',
    createdAt: '2026-12-20T10:15:00.000Z',
  },
  {
    id: 'seed-2',
    name: 'Salsa Putri',
    rating: 5,
    comment: 'Suka sama music player mengambangnya, tetap jalan waktu pindah halaman.',
    createdAt: '2026-12-24T14:30:00.000Z',
  },
  {
    id: 'seed-3',
    name: 'Dimas Aditya',
    rating: 4,
    comment: 'Portofolio rapi dan responsif di HP. Detail proyeknya juga jelas.',
    createdAt: '2026-12-28T09:00:00.000Z',
  },
];

let ratingsCache = null;

function loadRatings() {
  if (ratingsCache) return ratingsCache;
  try {
    const raw = fs.readFileSync(RATINGS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      ratingsCache = parsed;
      return ratingsCache;
    }
  } catch {
    // fallback to default seed ratings
  }
  ratingsCache = [...DEFAULT_RATINGS];
  return ratingsCache;
}

function saveRatings(list) {
  ratingsCache = list;
  try {
    fs.mkdirSync(path.dirname(RATINGS_FILE), { recursive: true });
    fs.writeFileSync(RATINGS_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch {
    // keep in-memory cache if disk write is unavailable
  }
}

function buildRatingSummary(list) {
  const total = list.length;
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;

  for (const item of list) {
    const score = Number(item.rating);
    if (score >= 1 && score <= 5) {
      counts[score] += 1;
      sum += score;
    }
  }

  const average = total > 0 ? Number((sum / total).toFixed(1)) : 0;
  return { average, total, counts, ratings: list };
}

app.use(express.json());

app.use((req, res, next) => {
  const blockedPrefixes = ['/server.js', '/package.json', '/package-lock.json', '/metadata.json', '/data'];
  if (blockedPrefixes.some((prefix) => req.path === prefix || req.path.startsWith(`${prefix}/`))) {
    return res.status(404).send('Not found');
  }
  next();
});

app.get('/api/ratings', (req, res) => {
  const list = loadRatings();
  res.json(buildRatingSummary(list));
});

app.post('/api/ratings', (req, res) => {
  const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const rawComment = typeof req.body?.comment === 'string' ? req.body.comment.trim() : '';
  const score = Number(req.body?.rating);

  if (!rawName || rawName.length > 60) {
    return res.status(400).json({ error: 'Nama wajib diisi (maksimal 60 karakter).' });
  }
  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return res.status(400).json({ error: 'Rating harus berupa angka 1 sampai 5.' });
  }
  if (!rawComment || rawComment.length > 400) {
    return res.status(400).json({ error: 'Ulasan wajib diisi (maksimal 400 karakter).' });
  }

  const current = loadRatings();
  const entry = {
    id: `rate-${Date.now()}`,
    name: rawName,
    rating: score,
    comment: rawComment,
    createdAt: new Date().toISOString(),
  };

  const updated = [entry, ...current].slice(0, 50);
  saveRatings(updated);

  res.status(201).json({
    entry,
    ...buildRatingSummary(updated),
  });
});

app.use(express.static(__dirname, { dotfiles: 'ignore' }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Night02 Portofolio server listening on http://${HOST}:${PORT}`);
});
