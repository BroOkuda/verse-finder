import { onRequest } from 'firebase-functions/v2/https';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Needed to resolve paths in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load verses.json
const verses = JSON.parse(fs.readFileSync(path.join(__dirname, 'verses.json'), 'utf-8'));

const allow = cors({ origin: true });

function scoreVerse(q, v) {
  const kw = q.toLowerCase();
  let score = 0;
  if (v.topics) {
    for (const t of v.topics) {
      if (t.toLowerCase().includes(kw) || kw.includes(t.toLowerCase())) score += 3;
    }
  }
  if ((v.text || '').toLowerCase().includes(kw)) score += 1.5;
  if ((v.reference || '').toLowerCase().includes(kw)) score += 1;
  return score;
}

export const verse = onRequest({ region: 'us-central1' }, (req, res) => {
  allow(req, res, () => {
    const q = (req.query.q || '').toString().trim();

    if (!q) {
      return res.status(400).json({ error: 'Missing q' });
    }

    if (q === '__random__') {
      const v = verses[Math.floor(Math.random() * verses.length)];
      return res.json(v);
    }

    const ranked = verses
      .map(v => ({ v, s: scoreVerse(q, v) }))
      .filter(({ s }) => s > 0)
      .sort((a, b) => b.s - a.s);

    if (ranked.length === 0) {
      return res.status(404).json({ error: 'No match' });
    }

    const top = ranked.slice(0, 3);
    const pick = top[Math.floor(Math.random() * top.length)].v;

    return res.json(pick);
  });
});
