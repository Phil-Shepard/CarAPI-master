using Microsoft.EntityFrameworkCore;
using ProductAPI.Models;

namespace ProductAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Brand> Brands { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Product>()
                .HasOne(p => p.Category)
                .WithMany(c => c.Products)
                .HasForeignKey(p => p.CategoryId);

            modelBuilder.Entity<Product>()
                .HasOne(p => p.Brand)
                .WithMany(b => b.Products)
                .HasForeignKey(p => p.BrandId);

            // Seed data
            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Электроника" },
                new Category { Id = 2, Name = "Одежда" },
                new Category { Id = 3, Name = "Продукты питания" }
            );

            modelBuilder.Entity<Brand>().HasData(
                new Brand { Id = 1, Name = "Samsung" },
                new Brand { Id = 2, Name = "Apple" },
                new Brand { Id = 3, Name = "Nike" }
            );

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, Name = "Смартфон Galaxy", CategoryId = 1, BrandId = 1, Price = 29999, Stock = 10 },
                new Product { Id = 2, Name = "iPhone 15", CategoryId = 1, BrandId = 2, Price = 79999, Stock = 5 },
                new Product { Id = 3, Name = "Кроссовки Air Max", CategoryId = 2, BrandId = 3, Price = 8999, Stock = 20 }
            );
        }
    }
}
