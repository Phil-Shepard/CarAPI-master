using AutoMapper;
using ProductAPI.Models;
using ProductAPI.Repositories;
using ProductAPI.DTOs;

namespace ProductAPI.Services
{
    public class ProductService : EntityService<Product, ProductDto, CreateProductDto>
    {
        private readonly IProductRepository _productRepository;
        private readonly IRepository<Category> _categoryRepository;
        private readonly IRepository<Brand> _brandRepository;

        public ProductService(
            IProductRepository productRepository,
            IRepository<Category> categoryRepository,
            IRepository<Brand> brandRepository,
            IMapper mapper) : base(productRepository, mapper)
        {
            _productRepository = productRepository;
            _categoryRepository = categoryRepository;
            _brandRepository = brandRepository;
        }

        public new async Task<IEnumerable<ProductDto>> GetAllAsync()
        {
            var products = await _productRepository.GetAllWithDetailsAsync();
            return _mapper.Map<IEnumerable<ProductDto>>(products);
        }

        public new async Task<ProductDto?> GetByIdAsync(int id)
        {
            var product = await _productRepository.GetByIdWithDetailsAsync(id);
            return product == null ? default : _mapper.Map<ProductDto>(product);
        }

        public new async Task<ProductDto> CreateAsync(CreateProductDto createDto)
        {
            if (!await _categoryRepository.ExistsAsync(createDto.CategoryId))
                throw new ArgumentException("Category not found");

            if (!await _brandRepository.ExistsAsync(createDto.BrandId))
                throw new ArgumentException("Brand not found");

            var product = _mapper.Map<Product>(createDto);
            var createdProduct = await _productRepository.AddAsync(product);
            var productWithDetails = await _productRepository.GetByIdWithDetailsAsync(createdProduct.Id);
            
            return _mapper.Map<ProductDto>(productWithDetails!);
        }

        public new async Task<ProductDto?> UpdateAsync(int id, CreateProductDto updateDto)
        {
            if (!await _categoryRepository.ExistsAsync(updateDto.CategoryId))
                throw new ArgumentException("Category not found");

            if (!await _brandRepository.ExistsAsync(updateDto.BrandId))
                throw new ArgumentException("Brand not found");

            var existingProduct = await _productRepository.GetByIdAsync(id);
            if (existingProduct == null)
                return default;

            _mapper.Map(updateDto, existingProduct);
            var updatedProduct = await _productRepository.UpdateAsync(existingProduct);
            var productWithDetails = await _productRepository.GetByIdWithDetailsAsync(updatedProduct.Id);
            
            return _mapper.Map<ProductDto>(productWithDetails!);
        }
    }
}
