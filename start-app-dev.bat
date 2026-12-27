@echo off
setlocal
cd /d "%~dp0"
echo ==========================================================
echo   PoE 2 Master Desktop App [DEV MODE - HMR + Auto Watch]
echo ==========================================================
call npm run app:dev
pause
