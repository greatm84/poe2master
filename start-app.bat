@echo off
setlocal
cd /d "%~dp0"

node scripts\check-ui-build.cjs
if errorlevel 1 (
  echo [PoE2 Master] Building UI bundle...
  call npm run build
  if errorlevel 1 (
    echo [PoE2 Master] Build failed.
    pause
    exit /b 1
  )
)

start "" "%~dp0node_modules\electron\dist\electron.exe" "%~dp0."
exit /b 0
