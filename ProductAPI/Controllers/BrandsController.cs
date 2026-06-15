using Microsoft.AspNetCore.Mvc;
using ProductAPI.Services;
using ProductAPI.DTOs;
using ProductAPI.Models;

namespace ProductAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BrandsController : EntityController<Brand, EntityDto, CreateEntityDto>
    {
        public BrandsController(EntityService<Brand, EntityDto, CreateEntityDto> service) 
            : base(service)
        {
        }

        protected override int GetId(EntityDto dto) => dto.Id;
    }
}
