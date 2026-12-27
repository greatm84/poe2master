@echo off
cd /d "%~dp0"
echo ========================================================
echo   PoE 2 Master Build ^& Synergy Dashboard (Port 3200)
echo ========================================================
for /f "tokens=5" %%a in ('netstat -ano ^| findstr /R /C:":3200 .*LISTENING"') do (
  echo Stopping existing server on port 3200 [PID %%a]...
  taskkill /PID %%a /F >nul 2>&1
)
timeout /t 1 /nobreak >nul
start "" http://localhost:3200
node server/index.mjs
pause
