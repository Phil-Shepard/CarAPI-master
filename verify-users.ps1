# Скрипт для верификации всех пользователей в базе данных

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Верификация всех пользователей" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$apiUrl = "http://localhost:5212/api/Auth/VerifyAll"

try {
    Write-Host "Отправка запроса к API..." -ForegroundColor Yellow
    
    $response = Invoke-RestMethod -Uri $apiUrl -Method Post -ContentType "application/json"
    
    Write-Host ""
    Write-Host "✅ Успешно! Все пользователи верифицированы." -ForegroundColor Green
    Write-Host ""
    Write-Host "Теперь вы можете войти с любым существующим аккаунтом." -ForegroundColor Cyan
    
} catch {
    Write-Host ""
    Write-Host "❌ Ошибка!" -ForegroundColor Red
    Write-Host ""
    
    if ($_.Exception.Response.StatusCode -eq 404) {
        Write-Host "API не найден. Убедитесь, что CarAPI запущен на http://localhost:5212" -ForegroundColor Red
    } elseif ($_.Exception.Response.StatusCode -eq 0) {
        Write-Host "Не удалось подключиться к API. Проверьте:" -ForegroundColor Red
        Write-Host "  1. Запущен ли CarAPI на порту 5212" -ForegroundColor Yellow
        Write-Host "  2. Правильно ли указан адрес API" -ForegroundColor Yellow
    } else {
        Write-Host "Ошибка: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host ""
    Write-Host "Попробуйте:" -ForegroundColor Yellow
    Write-Host "  1. Убедитесь, что CarAPI запущен" -ForegroundColor White
    Write-Host "  2. Проверьте адрес: http://localhost:5212/swagger" -ForegroundColor White
}

Write-Host ""
Write-Host "Нажмите любую клавишу для выхода..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
