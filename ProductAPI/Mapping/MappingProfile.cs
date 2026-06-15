using AutoMapper;
using ProductAPI.Models;
using ProductAPI.DTOs;

namespace ProductAPI.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // Entity mappings
            CreateMap<Category, EntityDto>();
            CreateMap<Brand, EntityDto>();
            CreateMap<CreateEntityDto, Category>();
            CreateMap<CreateEntityDto, Brand>();

            // Product mappings
            CreateMap<Product, ProductDto>()
                .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category.Name))
                .ForMember(dest => dest.BrandName, opt => opt.MapFrom(src => src.Brand.Name));

            CreateMap<CreateProductDto, Product>();
        }
    }
}
