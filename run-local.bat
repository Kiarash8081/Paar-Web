@echo off
setlocal EnableExtensions
title Paar Sanaat Soud - Local Server
cd /d "%~dp0"

rem Keep temp files and the npm cache inside the project folder.
set "TMP=%~dp0.tmp"
set "TEMP=%~dp0.tmp"
set "TMPDIR=%~dp0.tmp"
set "npm_config_cache=%~dp0.npm-cache"
if not exist "%TMP%" mkdir "%TMP%"
if not exist "%npm_config_cache%" mkdir "%npm_config_cache%"

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js was not found. Install Node.js 20+ and try again.
  pause
  exit /b 1
)

netstat -ano | findstr /r /c:"LISTENING" | findstr ":3000" >nul
if not errorlevel 1 (
  echo [INFO] Port 3000 is already in use - opening http://localhost:3000
  start "" "http://localhost:3000"
  exit /b 0
)

if not exist "node_modules\next" (
  echo [SETUP] node_modules is missing. Running npm install, this can take a few minutes...
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install failed. Check the output above.
    pause
    exit /b 1
  )
)

echo [RUN] Starting Paar Sanaat Soud on http://localhost:3000
echo [RUN] Keep this window open. Press Ctrl+C to stop the server.
start "" /min powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 8; Start-Process 'http://localhost:3000'"

call npm run dev
echo.
echo [STOP] Server stopped.
pause
