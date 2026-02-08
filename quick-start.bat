@echo off
echo ========================================
echo   Cosmic Watch - Quick Start
echo ========================================
echo.

echo [1/3] Starting Backend...
cd backend
start cmd /k "title Backend Server && pip install -r requirements.txt && uvicorn app.main:app --host 0.0.0.0 --port 8000"
cd ..

echo [2/3] Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo [3/3] Starting Frontend...
cd cosmic-watch-frontend
start cmd /k "title Frontend Server && npm install && npm start"
cd ..

echo.
echo ========================================
echo   Servers Starting!
echo ========================================
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:3000
echo   API Docs: http://localhost:8000/docs
echo ========================================
echo.
echo Press any key to open browser...
pause >nul

start http://localhost:3000
start http://localhost:8000/docs
