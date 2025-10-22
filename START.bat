@echo off
title Resume Ecosystem - Starting Servers...
color 0A

echo.
echo ========================================
echo   RESUME ECOSYSTEM - ONE-CLICK START
echo ========================================
echo.
echo Starting both Backend and Frontend...
echo.

REM Start Backend in a new window
start "Backend Server - Port 8000" cmd /k "cd /d "%~dp0backend" && call venv\Scripts\activate.bat && echo [BACKEND] Starting on http://localhost:8000... && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

REM Wait 3 seconds for backend to start
timeout /t 3 /nobreak >nul

REM Start Frontend in a new window
start "Frontend Server - Port 5173" cmd /k "cd /d "%~dp0frontend" && echo [FRONTEND] Starting on http://localhost:5173... && npm run dev"

REM Wait 5 seconds for frontend to start
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo   SERVERS STARTED SUCCESSFULLY!
echo ========================================
echo.
echo Backend:  http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo Frontend: http://localhost:5173
echo.
echo Press any key to open the website in your browser...
pause >nul

REM Open the website in default browser
start http://localhost:5173

echo.
echo Website opened in your browser!
echo.
echo IMPORTANT: Keep both server windows open!
echo Close this window to exit.
echo.
pause
