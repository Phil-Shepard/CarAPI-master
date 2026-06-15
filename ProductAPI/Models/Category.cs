namespace ProductAPI.Models
{
    public class Category : Entity
    {
        public virtual ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
