@echo off
chcp 65001 >nul
echo ========================================
echo   ЗАПУСК ОБОИХ ПРОЕКТОВ
echo ========================================
echo.
echo [1/2] Запуск CarAPI (Backend)...
start "CarAPI - Backend" cmd /k "cd /d %~dp0CarAPI && dotnet run"

echo.
echo Ожидание запуска API (3 секунды)...
timeout /t 3 /nobreak >nul

echo.
echo [2/2] Запуск CarWebApp (Frontend)...
start "CarWebApp - Frontend" cmd /k "cd /d %~dp0CarWebApp && dotnet run"

echo.
echo ========================================
echo   ✅ ОБА ПРОЕКТА ЗАПУЩЕНЫ!
echo ========================================
echo.
echo 📍 Адреса:
echo    API:      http://localhost:5212
echo    WebApp:   http://localhost:5261
echo    Swagger:  http://localhost:5212/swagger
echo.
echo ⚠️  Оба окна терминала должны оставаться открытыми!
echo    Для остановки нажмите Ctrl+C в каждом окне
echo.
pause
