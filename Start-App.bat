@echo off
cd /d "%~dp0"

REM Node.js oft nicht im PATH beim Doppelklick - haeufige Installationsorte hinzufuegen
set "PATH=%PATH%;C:\Program Files\nodejs;%APPDATA%\npm;%ProgramFiles(x86)%\nodejs"

echo ============================================
echo   Luftfahrt-News - Start
echo ============================================
echo.

REM Pruefen ob npm ueberhaupt gefunden wird
where npm >nul 2>&1
if errorlevel 1 (
    echo FEHLER: "npm" wurde nicht gefunden.
    echo.
    echo Bitte Node.js installieren: https://nodejs.org
    echo Nach der Installation PC neu starten und erneut versuchen.
    echo.
    pause
    exit /b 1
)

echo npm gefunden. Starte Server in neuem Fenster...
echo.

REM Server-Fenster: gleicher Ordner, gleicher PATH, npm start
start "Luftfahrt-News Server" cmd /k "set PATH=%PATH%;C:\Program Files\nodejs;%APPDATA%\npm && cd /d "%~dp0" && echo Server startet... && npm start"

REM Laenger warten (5 Sekunden), damit der Server hochfahren kann
echo Warte 5 Sekunden bis der Server bereit ist...
timeout /t 5 /nobreak >nul

start http://localhost:3000

echo.
echo Browser wurde geoeffnet.
echo.
echo Wenn die Seite "nicht erreichbar" ist:
echo   1. Schauen Sie ins Fenster "Luftfahrt-News Server" - steht dort eine Fehlermeldung?
echo   2. Warten Sie 10 Sekunden und druecken Sie im Browser F5 (Aktualisieren).
echo.
echo Zum Beenden: Beide Fenster schliessen (dieses und "Luftfahrt-News Server").
echo.
pause
