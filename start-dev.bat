@echo off
echo Starting Employee Attendance System...
echo.

echo Starting Backend (Spring Boot)...
start "Backend" cmd /k "cd employee-attendance-backend && mvn spring-boot:run"

timeout /t 5 /nobreak > nul

echo Starting Frontend (React)...
start "Frontend" cmd /k "cd ems-frontend-happyhues-purple && npm start"

echo.
echo Both services are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
pause