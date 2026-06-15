namespace ProductAPI.Models
{
    public class Product : Entity
    {
        public int CategoryId { get; set; }
        public virtual Category Category { get; set; } = null!;
        
        public int BrandId { get; set; }
        public virtual Brand Brand { get; set; } = null!;

        public decimal Price { get; set; }
        public int Stock { get; set; } = 0;
        public string? Description { get; set; }
    }
}
