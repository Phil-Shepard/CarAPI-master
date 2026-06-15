using CarWebApp.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Net.Http.Json;

namespace CarWebApp.Pages
{
    public class IndexModel : BasePageModel
    {
        private readonly IHttpClientFactory _factory;

        public IndexModel(IHttpClientFactory factory)
        {
            _factory = factory;
        }

        public List<CarDto> Cars { get; set; } = new();
        public List<EntityDto> Brands { get; set; } = new();
        public List<EntityDto> Trims { get; set; } = new();

        [BindProperty] public CarDto NewCar { get; set; } = new();
        public string? ErrorMessage { get; set; }

        public async Task<IActionResult> OnGetAsync()
        {
            try
            {
                var client = _factory.CreateClient("CarAPI");
                
                // Проверяем каждый запрос отдельно
                try
                {
                    var carsResponse = await client.GetAsync("Cars");
                    carsResponse.EnsureSuccessStatusCode();
                    Cars = await carsResponse.Content.ReadFromJsonAsync<List<CarDto>>() ?? new();
                }
                catch (Exception ex)
                {
                    ErrorMessage = $"Ошибка при загрузке автомобилей: {ex.Message}";
                    Cars = new();
                }

                try
                {
                    var brandsResponse = await client.GetAsync("CarBrands");
                    brandsResponse.EnsureSuccessStatusCode();
                    Brands = await brandsResponse.Content.ReadFromJsonAsync<List<EntityDto>>() ?? new();
                }
                catch (Exception ex)
                {
                    ErrorMessage += $" Ошибка при загрузке брендов: {ex.Message}";
                    Brands = new();
                }

                try
                {
                    var trimsResponse = await client.GetAsync("TrimLevels");
                    trimsResponse.EnsureSuccessStatusCode();
                    Trims = await trimsResponse.Content.ReadFromJsonAsync<List<EntityDto>>() ?? new();
                }
                catch (Exception ex)
                {
                    ErrorMessage += $" Ошибка при загрузке комплектаций: {ex.Message}";
                    Trims = new();
                }
            }
            catch (HttpRequestException ex)
            {
                ErrorMessage = $"Не удалось подключиться к API. Убедитесь, что CarAPI запущен на http://localhost:5212. Ошибка: {ex.Message}";
                Cars = new();
                Brands = new();
                Trims = new();
            }
            catch (TaskCanceledException)
            {
                ErrorMessage = "Таймаут при подключении к API. Проверьте, что CarAPI запущен.";
                Cars = new();
                Brands = new();
                Trims = new();
            }
            catch (Exception ex)
            {
                ErrorMessage = $"Ошибка при загрузке данных: {ex.Message}";
                Cars = new();
                Brands = new();
                Trims = new();
            }

            return Page();
        }

        // Создание автомобиля
        public async Task<IActionResult> OnPostCreateAsync()
        {
            try
            {
                var client = _factory.CreateClient("CarAPI");
                var response = await client.PostAsJsonAsync("Cars", NewCar);
                response.EnsureSuccessStatusCode();
            }
            catch (HttpRequestException)
            {
                TempData["Error"] = "Не удалось создать автомобиль. Проверьте, что API запущен.";
            }
            return RedirectToPage();
        }

        // Удаление автомобиля
        public async Task<IActionResult> OnPostDeleteAsync(int id)
        {
            try
            {
                var client = _factory.CreateClient("CarAPI");
                var response = await client.DeleteAsync($"Cars/{id}");
                response.EnsureSuccessStatusCode();
            }
            catch (HttpRequestException)
            {
                TempData["Error"] = "Не удалось удалить автомобиль. Проверьте, что API запущен.";
            }
            return RedirectToPage();
        }

        // Редактирование автомобиля
        public async Task<IActionResult> OnPostEditAsync(CarDto car)
        {
            try
            {
                var client = _factory.CreateClient("CarAPI");
                var response = await client.PutAsJsonAsync($"Cars/{car.Id}", car);
                response.EnsureSuccessStatusCode();
            }
            catch (HttpRequestException)
            {
                TempData["Error"] = "Не удалось обновить автомобиль. Проверьте, что API запущен.";
            }
            return RedirectToPage();
        }
    }
}
