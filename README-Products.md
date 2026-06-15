# 🛍️ Проект управления продуктами

Проект для управления продуктами с веб-интерфейсом и REST API.

## Структура проекта

- **ProductAPI** - Backend API (порт 5213)
- **ProductWebApp** - Frontend веб-приложение (порт 5262)

## Модели данных

- **Product** - Продукт (название, категория, бренд, цена, количество на складе)
- **Category** - Категория продуктов (Электроника, Одежда, Продукты питания)
- **Brand** - Бренд (Samsung, Apple, Nike)

## Быстрый запуск

### Вариант 1: Автоматический запуск
Дважды кликните `start-products.bat` - оба проекта запустятся автоматически.

### Вариант 2: Ручной запуск

**Терминал 1 - API:**
```powershell
cd ProductAPI
dotnet run
```

**Терминал 2 - WebApp:**
```powershell
cd ProductWebApp
dotnet run
```

## Использование

1. Откройте http://localhost:5262 - веб-интерфейс
2. Откройте http://localhost:5213/swagger - документация API

## API Endpoints

- `GET /api/Products` - получить все продукты
- `GET /api/Products/{id}` - получить продукт по ID
- `POST /api/Products` - создать продукт
- `PUT /api/Products/{id}` - обновить продукт
- `DELETE /api/Products/{id}` - удалить продукт

- `GET /api/Categories` - получить все категории
- `GET /api/Brands` - получить все бренды

## Технологии

- .NET 9.0
- Entity Framework Core (SQLite)
- AutoMapper
- Razor Pages
- Bootstrap 5
