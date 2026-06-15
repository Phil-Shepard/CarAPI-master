@echo off
chcp 65001 >nul
echo ========================================
echo   ОСТАНОВКА CarAPI
echo ========================================
echo.
echo Поиск процессов на порту 5212...

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5212 ^| findstr LISTENING') do (
    echo Остановка процесса с PID: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo.
echo Готово! Порт 5212 освобожден.
echo.
pause
