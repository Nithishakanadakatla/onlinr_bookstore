@echo off
echo Starting Online Book Store...
echo.
echo Starting Backend (Spring Boot) on port 8080...
start "Backend" cmd /k "cd /d %~dp0onlinebookstore && mvn spring-boot:run"

echo Starting Frontend (React) on port 3000...
start "Frontend" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo ========================================
echo Book Store is starting!
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to exit this window (services will keep running)...
pause >nul

