using ProductWebApp.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Net.Http.Json;

namespace ProductWebApp.Pages
{
    public class IndexModel : PageModel
    {
        private readonly IHttpClientFactory _factory;

        public IndexModel(IHttpClientFactory factory)
        {
            _factory = factory;
        }

        public List<ProductDto> Products { get; set; } = new();
        public List<EntityDto> Categories { get; set; } = new();
        public List<EntityDto> Brands { get; set; } = new();

        [BindProperty] public ProductDto NewProduct { get; set; } = new();
        public string? ErrorMessage { get; set; }

        public async Task<IActionResult> OnGetAsync()
        {
            try
            {
                var client = _factory.CreateClient("ProductAPI");
                
                try
                {
                    var productsResponse = await client.GetAsync("Products");
                    if (productsResponse.IsSuccessStatusCode)
                    {
                        Products = await productsResponse.Content.ReadFromJsonAsync<List<ProductDto>>() ?? new();
                    }
                    else
                    {
                        ErrorMessage = $"Ошибка при загрузке продуктов: {productsResponse.StatusCode} - {await productsResponse.Content.ReadAsStringAsync()}";
                        Products = new();
                    }
                }
                catch (Exception ex)
                {
                    ErrorMessage = $"Ошибка при загрузке продуктов: {ex.Message}";
                    Products = new();
                }

                try
                {
                    var categoriesResponse = await client.GetAsync("Categories");
                    if (categoriesResponse.IsSuccessStatusCode)
                    {
                        Categories = await categoriesResponse.Content.ReadFromJsonAsync<List<EntityDto>>() ?? new();
                    }
                    else
                    {
                        ErrorMessage += $" Ошибка при загрузке категорий: {categoriesResponse.StatusCode}";
                        Categories = new();
                    }
                }
                catch (Exception ex)
                {
                    ErrorMessage += $" Ошибка при загрузке категорий: {ex.Message}";
                    Categories = new();
                }

                try
                {
                    var brandsResponse = await client.GetAsync("Brands");
                    if (brandsResponse.IsSuccessStatusCode)
                    {
                        Brands = await brandsResponse.Content.ReadFromJsonAsync<List<EntityDto>>() ?? new();
                    }
                    else
                    {
                        ErrorMessage += $" Ошибка при загрузке брендов: {brandsResponse.StatusCode}";
                        Brands = new();
                    }
                }
                catch (Exception ex)
                {
                    ErrorMessage += $" Ошибка при загрузке брендов: {ex.Message}";
                    Brands = new();
                }
            }
            catch (HttpRequestException ex)
            {
                ErrorMessage = $"Не удалось подключиться к API. Убедитесь, что ProductAPI запущен на http://localhost:5213. Ошибка: {ex.Message}";
                Products = new();
                Categories = new();
                Brands = new();
            }
            catch (Exception ex)
            {
                ErrorMessage = $"Ошибка при загрузке данных: {ex.Message}";
                Products = new();
                Categories = new();
                Brands = new();
            }

            return Page();
        }

        public async Task<IActionResult> OnPostCreateAsync()
        {
            try
            {
                var client = _factory.CreateClient("ProductAPI");
                var createDto = new CreateProductDto
                {
                    Name = NewProduct.Name,
                    CategoryId = NewProduct.CategoryId,
                    BrandId = NewProduct.BrandId,
                    Price = NewProduct.Price,
                    Stock = NewProduct.Stock,
                    Description = NewProduct.Description
                };
                var response = await client.PostAsJsonAsync("Products", createDto);
                response.EnsureSuccessStatusCode();
            }
            catch (HttpRequestException)
            {
                TempData["Error"] = "Не удалось создать продукт. Проверьте, что API запущен.";
            }
            return RedirectToPage();
        }

        public async Task<IActionResult> OnPostDeleteAsync(int id)
        {
            try
            {
                var client = _factory.CreateClient("ProductAPI");
                var response = await client.DeleteAsync($"Products/{id}");
                response.EnsureSuccessStatusCode();
            }
            catch (HttpRequestException)
            {
                TempData["Error"] = "Не удалось удалить продукт. Проверьте, что API запущен.";
            }
            return RedirectToPage();
        }

        public async Task<IActionResult> OnPostEditAsync(ProductDto product)
        {
            try
            {
                var client = _factory.CreateClient("ProductAPI");
                var updateDto = new CreateProductDto
                {
                    Name = product.Name,
                    CategoryId = product.CategoryId,
                    BrandId = product.BrandId,
                    Price = product.Price,
                    Stock = product.Stock,
                    Description = product.Description
                };
                var response = await client.PutAsJsonAsync($"Products/{product.Id}", updateDto);
                response.EnsureSuccessStatusCode();
            }
            catch (HttpRequestException)
            {
                TempData["Error"] = "Не удалось обновить продукт. Проверьте, что API запущен.";
            }
            return RedirectToPage();
        }
    }
}
