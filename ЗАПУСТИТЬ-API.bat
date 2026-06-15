@echo off
chcp 65001 >nul
echo ========================================
echo   ЗАПУСК CarAPI
echo ========================================
echo.
echo Запуск API на http://localhost:5212
echo.
echo Нажмите Ctrl+C для остановки
echo.
cd /d %~dp0CarAPI
dotnet run
pause
