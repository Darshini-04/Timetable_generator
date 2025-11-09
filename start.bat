@echo off
echo.
echo ================================================
echo   TIMETABLE AUTOMATION SYSTEM
echo ================================================
echo.
echo Starting servers...
echo.
echo Backend will start on:  http://localhost:5000
echo Frontend will start on: http://localhost:3000
echo.
echo Two windows will open - DO NOT CLOSE THEM
echo.
pause

start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 5 /nobreak > nul
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo Servers are starting!
echo Wait 10 seconds, then open: http://localhost:3000
echo.
echo You can close this window.
pause
