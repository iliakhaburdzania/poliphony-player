@echo off
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  node serve.js
) else (
  echo Node.js was not found. Trying Python...
  start "" "http://localhost:8000/studio.html"
  python -m http.server 8000 --bind 127.0.0.1
)
pause
