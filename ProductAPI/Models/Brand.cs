namespace ProductAPI.Models
{
    public class Brand : Entity
    {
        public virtual ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
