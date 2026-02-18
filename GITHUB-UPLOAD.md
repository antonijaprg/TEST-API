# Projekt auf GitHub hochladen (TEST-API)

Repository: **https://github.com/antonijaprg/TEST-API**

---

## Option 1: Über die GitHub-Webseite (ohne Git)

1. Öffne **https://github.com/antonijaprg/TEST-API**
2. Das Repo ist leer – klicke auf **"uploading an existing file"** oder **"Add file"** → **"Upload files"**.
3. Ziehe **alle** folgenden Dateien und Ordner in das Fenster (oder wähle sie aus):

   **Im Hauptordner "Test Webseite":**
   - `index.html`
   - `app.js`
   - `styles.css`
   - `package.json`
   - `server.js`
   - `vercel.json`
   - `.gitignore`
   - `.env.example`
   - `README.md`
   - `DEPLOY-VERCEL.md`
   - `Start-App.bat`
   - `.vercelignore`

   **Ordner `api`:**
   - `api/news.js`

   **Ordner `public`:**
   - `public/index.html`
   - `public/app.js`
   - `public/styles.css`

4. **Wichtig:** Die Datei **`.env`** (mit deinem API-Key) **nicht** hochladen – die bleibt nur auf deinem PC.
5. Unten eine kurze Beschreibung eintragen (z.B. "Luftfahrt-News App"), dann **"Commit changes"** klicken.

Falls du zuerst einen Ordner anlegen willst: **"Add file"** → **"Create new file"**, als Namen z.B. `api/news.js` eintragen – dann erstellt GitHub den Ordner `api` automatisch.

---

## Option 2: Mit Git (wenn du Git installieren darfst)

Git von **https://git-scm.com** installieren. Dann in einer Eingabeaufforderung (im Ordner "Test Webseite"):

```cmd
git add .
git commit -m "Luftfahrt-News App"
git branch -M main
git remote add origin https://github.com/antonijaprg/TEST-API.git
git push -u origin main
```

Beim ersten `git push` wirst du nach deinen GitHub-Zugangsdaten gefragt.
