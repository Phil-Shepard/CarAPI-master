@echo off
chcp 65001 >nul
echo ========================================
echo   ЗАПУСК ПРОЕКТА ПРОДУКТОВ
echo ========================================
echo.
echo [1/2] Запуск ProductAPI (Backend)...
start "ProductAPI - Backend" cmd /k "cd /d %~dp0ProductAPI && dotnet run"

echo.
echo Ожидание запуска API (3 секунды)...
timeout /t 3 /nobreak >nul

echo.
echo [2/2] Запуск ProductWebApp (Frontend)...
start "ProductWebApp - Frontend" cmd /k "cd /d %~dp0ProductWebApp && dotnet run"

echo.
echo ========================================
echo   ✅ ОБА ПРОЕКТА ЗАПУЩЕНЫ!
echo ========================================
echo.
echo 📍 Адреса:
echo    API:      http://localhost:5213
echo    WebApp:   http://localhost:5262
echo    Swagger:  http://localhost:5213/swagger
echo.
echo ⚠️  Оба окна терминала должны оставаться открытыми!
echo    Для остановки нажмите Ctrl+C в каждом окне
echo.
pause
