import validator from 'validator';
import Url from '../models/Url.js';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';
const EXPIRY_MS = 30 * 60 * 1000; 

const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function randomCode(len = 6) {
  let out = '';
  for (let i = 0; i < len; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}
function normalizeUrl(input) {
  if (!/^https?:\/\//i.test(input)) return 'https://' + input;
  return input;
}

export async function createBatch(req, res) {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0)
      return res.status(400).json({ error: 'items must be an array' });
    if (items.length > 5)
      return res.status(400).json({ error: 'Max 5 URLs allowed' });

    const now = Date.now();
    const results = [];

    for (let i = 0; i < items.length; i++) {
      let { longUrl, customCode } = items[i];
      if (!longUrl) return res.status(400).json({ error: `items[${i}].longUrl required` });

      longUrl = normalizeUrl(longUrl.trim());
      if (!validator.isURL(longUrl)) return res.status(400).json({ error: 'Invalid URL' });

      let shortCode = customCode?.trim();
      if (shortCode) {
        const exists = await Url.findOne({ shortCode }).lean();
        if (exists) return res.status(409).json({ error: `Custom code '${shortCode}' taken` });
      } else {
        do { shortCode = randomCode(); } while (await Url.exists({ shortCode }));
      }

      const doc = await Url.create({
        longUrl,
        shortCode,
        createdAt: new Date(now),
        expiresAt: new Date(now + EXPIRY_MS)
      });

      results.push({ shortUrl: `${BASE_URL}/${doc.shortCode}` });
    }

    res.status(201).json({
      items: results,
      meta: { expiresInMs: EXPIRY_MS, createdAt: new Date().toISOString() }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
}

export async function handleRedirect(req, res) {
  try {
    const { code } = req.params;
    const doc = await Url.findOne({ shortCode: code });
    if (!doc) return res.status(404).send('Short URL not found');
    if (doc.expiresAt.getTime() <= Date.now()) return res.status(410).send('Expired');
    res.redirect(doc.longUrl);
  } catch (err) {
    res.status(500).send('Server error');
  }
}
