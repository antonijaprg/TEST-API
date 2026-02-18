const searchInput = document.getElementById('search');
const fromInput = document.getElementById('from');
const toInput = document.getElementById('to');
const languageSelect = document.getElementById('language');
const sortBySelect = document.getElementById('sortBy');
const btnSearch = document.getElementById('btnSearch');
const statusEl = document.getElementById('status');
const errorEl = document.getElementById('error');
const articleList = document.getElementById('articleList');
const loadingEl = document.getElementById('loading');
const emptyEl = document.getElementById('empty');

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  articleList.innerHTML = '';
  emptyEl.hidden = true;
}

function hideError() {
  errorEl.hidden = true;
}

function setStatus(text) {
  statusEl.textContent = text;
}

function formatDate(isoString) {
  if (!isoString) return '–';
  const d = new Date(isoString);
  return d.toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function renderArticles(articles) {
  hideError();
  articleList.innerHTML = '';

  if (!articles || articles.length === 0) {
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  setStatus(`${articles.length} Artikel geladen (sortiert nach Datum).`);

  articles.forEach((article) => {
    const li = document.createElement('li');
    li.className = 'article-item';
    li.innerHTML = `
      <h2><a href="${escapeHtml(article.url)}" target="_blank" rel="noopener">${escapeHtml(article.title)}</a></h2>
      <div class="article-meta">
        <time datetime="${escapeHtml(article.publishedAt)}">${formatDate(article.publishedAt)}</time>
        <span> · Quelle: ${escapeHtml(article.source)}</span>
      </div>
      <p class="description">${escapeHtml(article.description || 'Keine Beschreibung.')}</p>
    `;
    articleList.appendChild(li);
  });
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

async function loadNews() {
  const q = searchInput.value.trim() || 'aviation';
  const from = fromInput.value || '';
  const to = toInput.value || '';
  const language = languageSelect.value;
  const sortBy = sortBySelect.value;

  loadingEl.hidden = false;
  articleList.innerHTML = '';
  emptyEl.hidden = true;
  setStatus('');

  const params = new URLSearchParams({
    q,
    language,
    sortBy,
    pageSize: 20
  });
  if (from) params.set('from', from + 'T00:00:00');
  if (to) params.set('to', to + 'T23:59:59');

  try {
    const res = await fetch(`/api/news?${params.toString()}`);
    const data = await res.json();

    if (!res.ok) {
      showError(data.message || data.error || 'Fehler beim Laden.');
      return;
    }

    renderArticles(data.articles || []);
  } catch (err) {
    showError('Netzwerkfehler. Seite erneut laden oder späters nochmal versuchen.');
    console.error(err);
  } finally {
    loadingEl.hidden = true;
  }
}

btnSearch.addEventListener('click', loadNews);

// Beim Start einmal laden
loadNews();
