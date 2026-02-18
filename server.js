require('dotenv').config();
const express = require('express');
const path = require('path');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;
const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_BASE = 'https://newsapi.org/v2/everything';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Proxy zu NewsAPI (API-Key bleibt serverseitig)
app.get('/api/news', async (req, res) => {
  if (!NEWS_API_KEY || NEWS_API_KEY === 'dein_api_key_hier') {
    return res.status(500).json({
      error: 'API-Key fehlt',
      message: 'Bitte NEWS_API_KEY in der .env Datei setzen. Kostenloser Key: https://newsapi.org/register'
    });
  }

  const { q = 'aviation', from, to, sortBy = 'publishedAt', language = 'de', pageSize = 20, page = 1 } = req.query;

  const params = new URLSearchParams({
    apiKey: NEWS_API_KEY,
    q: q.trim() || 'aviation',
    sortBy: ['publishedAt', 'relevancy', 'popularity'].includes(sortBy) ? sortBy : 'publishedAt',
    language: language || 'de',
    pageSize: Math.min(100, Math.max(1, parseInt(pageSize, 10) || 20)),
    page: Math.max(1, parseInt(page, 10) || 1)
  });
  if (from) params.set('from', from);
  if (to) params.set('to', to);

  try {
    const response = await fetch(`${NEWS_API_BASE}?${params.toString()}`);
    const data = await response.json();

    if (data.status === 'error') {
      return res.status(400).json({ error: data.message || 'NewsAPI Fehler' });
    }

    const articles = (data.articles || []).map(a => ({
      title: a.title,
      description: a.description || '',
      publishedAt: a.publishedAt,
      source: a.source?.name || 'Unbekannt',
      url: a.url,
      urlToImage: a.urlToImage
    }));

    res.json({
      totalResults: data.totalResults || 0,
      articles
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Fehler beim Abruf der News' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Luftfahrt-News läuft auf http://localhost:${PORT}`);
  if (!NEWS_API_KEY || NEWS_API_KEY === 'dein_api_key_hier') {
    console.warn('Hinweis: NEWS_API_KEY in .env setzen (https://newsapi.org/register)');
  }
});
