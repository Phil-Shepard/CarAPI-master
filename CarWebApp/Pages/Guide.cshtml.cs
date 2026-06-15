using CarWebApp.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Net.Http.Json;

namespace CarWebApp.Pages
{
    public class GuideModel : BasePageModel
    {
        private readonly IHttpClientFactory _factory;

        public GuideModel(IHttpClientFactory factory)
        {
            _factory = factory;
        }

        public List<EntityDto> Brands { get; set; } = new();
        public List<EntityDto> Trims { get; set; } = new();

        [BindProperty] public CreateEntityDto NewBrand { get; set; } = new();
        [BindProperty] public CreateEntityDto NewTrim { get; set; } = new();

        [BindProperty] public EntityDto EditBrand { get; set; } = new();
        [BindProperty] public EntityDto EditTrim { get; set; } = new();

        public async Task<IActionResult> OnGetAsync()
        {
            var client = _factory.CreateClient("CarAPI");

            Brands = await client.GetFromJsonAsync<List<EntityDto>>("CarBrands") ?? new();
            Trims = await client.GetFromJsonAsync<List<EntityDto>>("TrimLevels") ?? new();

            return Page();
        }

        public async Task<IActionResult> OnPostAddBrandAsync()
        {
            var client = _factory.CreateClient("CarAPI");

            await client.PostAsJsonAsync("CarBrands", NewBrand);
            return RedirectToPage();
        }

        public async Task<IActionResult> OnPostAddTrimAsync()
        {
            var client = _factory.CreateClient("CarAPI");

            await client.PostAsJsonAsync("TrimLevels", NewTrim);
            return RedirectToPage();
        }

        public async Task<IActionResult> OnPostDeleteBrandAsync(int id)
        {
            var client = _factory.CreateClient("CarAPI");

            await client.DeleteAsync($"CarBrands/{id}");
            return RedirectToPage();
        }

        public async Task<IActionResult> OnPostDeleteTrimAsync(int id)
        {
            var client = _factory.CreateClient("CarAPI");

            await client.DeleteAsync($"TrimLevels/{id}");
            return RedirectToPage();
        }

        // Новый обработчик редактирования бренда
        public async Task<IActionResult> OnPostEditBrandAsync()
        {
            var client = _factory.CreateClient("CarAPI");

            await client.PutAsJsonAsync($"CarBrands/{EditBrand.Id}", new CreateEntityDto { Name = EditBrand.Name });
            return RedirectToPage();
        }

        // Новый обработчик редактирования комплектации
        public async Task<IActionResult> OnPostEditTrimAsync()
        {
            var client = _factory.CreateClient("CarAPI");

            await client.PutAsJsonAsync($"TrimLevels/{EditTrim.Id}", new CreateEntityDto { Name = EditTrim.Name });
            return RedirectToPage();
        }
    }
}
