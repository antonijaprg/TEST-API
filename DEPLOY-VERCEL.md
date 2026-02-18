# Luftfahrt-News **ohne Node.js** nutzen (über Vercel)

Wenn du auf deinem PC **kein Node.js installieren** kannst, läuft die App in der Cloud. Du öffnest dann nur einen Link im Browser – **keine Installation nötig**.

Dafür muss das Projekt **einmal** auf Vercel veröffentlicht werden. Das geht z.B. von zu Hause, von einem anderen Rechner oder von jemandem, der dir hilft.

---

## Schritt 1: Vercel-Konto

1. Gehe zu **https://vercel.com**
2. Klicke auf **Sign Up** und melde dich an (z.B. mit GitHub, Google oder E-Mail).

---

## Schritt 2: Projekt hochladen

**Option A – Mit GitHub (empfohlen)**

1. Lade den kompletten Ordner **Test Webseite** in ein GitHub-Repository hoch (z.B. per GitHub Desktop oder auf der Website).
2. Auf **vercel.com** → **Add New** → **Project**.
3. **Import Git Repository** wählen und dein Repository auswählen.
4. Bei **Root Directory** nichts ändern.
5. Unter **Environment Variables** hinzufügen:
   - **Name:** `NEWS_API_KEY`
   - **Value:** `a96bb187a4e3410aa2f63f9b8ab07155` (dein API-Key)
6. Auf **Deploy** klicken.

**Option B – Ohne GitHub (Drag & Drop)**

1. Auf **vercel.com** einloggen.
2. **Add New** → **Project**.
3. Oben auf **Continue with GitHub / GitLab / Bitbucket** klicken – oder prüfen, ob es eine Option „Upload“ / „Deploy without Git“ gibt (je nach Vercel-Oberfläche).
4. Falls es nur „Import Git“ gibt: Ein leeres Repo auf GitHub anlegen, den Ordner **Test Webseite** (mit allen Dateien: `api`, `public`, `index.html`, `app.js`, `styles.css`, `vercel.json` usw.) per Git oder GitHub Desktop pushen und dann dieses Repo bei Vercel importieren.
5. Beim Import **Environment Variable** setzen: `NEWS_API_KEY` = dein API-Key.
6. **Deploy** starten.

---

## Schritt 3: Link nutzen

Nach dem Deployment zeigt Vercel eine URL, z.B.:

`https://test-webseite-xxxx.vercel.app`

Diesen Link **im Browser öffnen** – die Luftfahrt-News laufen dann **ohne Node.js** auf deinem PC. Einmal einrichten, danach nur noch den Link verwenden.

---

## API-Key später ändern

1. Auf **vercel.com** → dein Projekt → **Settings** → **Environment Variables**.
2. `NEWS_API_KEY` bearbeiten oder neu anlegen.
3. Unter **Deployments** einen **Redeploy** auslösen, damit die neue Variable aktiv wird.

---

## Kurzfassung

| Was du brauchst | Beim ersten Mal | Danach (am PC ohne Node.js) |
|-----------------|------------------|-----------------------------|
| Vercel-Konto    | Ja (kostenlos)   | –                           |
| Deployment      | Einmal (von irgendeinem Rechner/Git) | –        |
| API-Key eintragen | Einmal in Vercel | –                         |
| **Nutzen**      | –                | **Nur Link im Browser öffnen** |

Damit kannst du die Webseite nutzen, **ohne Node.js zu installieren**.
