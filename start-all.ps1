# Скрипт для запуска обоих проектов одновременно

Write-Host "Запуск CarAPI..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\CarAPI'; dotnet run"

Start-Sleep -Seconds 3

Write-Host "Запуск CarWebApp..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\CarWebApp'; dotnet run"

Write-Host "`nОба проекта запущены!" -ForegroundColor Yellow
Write-Host "API: http://localhost:5212" -ForegroundColor Cyan
Write-Host "WebApp: http://localhost:5261" -ForegroundColor Cyan
Write-Host "Swagger: http://localhost:5212/swagger" -ForegroundColor Cyan
