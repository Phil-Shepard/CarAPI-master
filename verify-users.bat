@echo off
chcp 65001 >nul
echo ========================================
echo   Верификация всех пользователей
echo ========================================
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0verify-users.ps1"

pause
