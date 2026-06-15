@echo off
chcp 65001 >nul
echo ========================================
echo   ЗАПУСК ProductAPI
echo ========================================
echo.
echo Запуск API на http://localhost:5213
echo.
echo Нажмите Ctrl+C для остановки
echo.
cd /d %~dp0ProductAPI
dotnet run
pause
