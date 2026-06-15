@echo off
chcp 65001 >nul
echo ========================================
echo   ОСТАНОВКА ProductAPI
echo ========================================
echo.

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5213 ^| findstr LISTENING') do (
    echo Остановка процесса с PID: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo.
echo Готово! Порт 5213 освобожден.
echo.
pause
