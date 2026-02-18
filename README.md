# Luftfahrt-News (Web-App)

Kleine Web-App, die News aus der Luftfahrtbranche über die **NewsAPI** abruft und nach Datum sortiert anzeigt.

**Ohne Node.js auf deinem PC?** → Siehe **[DEPLOY-VERCEL.md](DEPLOY-VERCEL.md)** – App einmal auf Vercel deployen, danach nur den Link im Browser öffnen.

## Welche API wird verwendet?

**NewsAPI.org** – [https://newsapi.org](https://newsapi.org)

- Kostenloser Zugang in der Entwicklungsphase (Registrierung nötig).
- Endpoint: „Everything“ – Suche nach Begriffen wie `aviation`, `Boeing`, `Airbus`, `Flughafen` usw.
- Du kannst deinen API-Key dort anfordern: **[https://newsapi.org/register](https://newsapi.org/register)**

## Einrichtung

1. **API-Key besorgen**  
   Gehe zu [https://newsapi.org/register](https://newsapi.org/register), registriere dich und kopiere deinen API-Key.

2. **Projekt abhängigkeiten installieren**
   ```bash
   npm install
   ```

3. **Umgebungsvariable setzen**  
   Erstelle im Projektordner eine Datei `.env` (oder kopiere `.env.example` nach `.env`) und trage deinen Key ein:
   ```env
   NEWS_API_KEY=dein_echter_api_key_hier
   ```

4. **Server starten**
   ```bash
   npm start
   ```

5. **Im Browser öffnen**  
   [http://localhost:3000](http://localhost:3000)

## Funktionen

- **Filter:** Suchbegriff (z.B. aviation, Boeing, Airbus), optional Datum von/bis, Sprache (de, en, …), Sortierung (Datum, Relevanz, Beliebtheit).
- **Artikel-Liste:** Jeder Eintrag zeigt **Titel**, **kurze Beschreibung**, **Datum** und **Quelle**; Klick auf den Titel öffnet den Original-Artikel.

Die Artikel werden standardmäßig **nach Datum (neueste zuerst)** sortiert.
