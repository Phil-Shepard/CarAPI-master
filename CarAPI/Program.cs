using Microsoft.EntityFrameworkCore;
using CarAPI.Data;
using CarAPI.Repositories;
using CarAPI.Models;
using CarAPI.Services;
using CarAPI.DTOs;
using CarAPI.Mapping;

var builder = WebApplication.CreateBuilder(args);

var configuration = builder.Configuration;

// JwtSettings (нужно для AuthService, даже если авторизация отключена)
var jwtSettings = configuration.GetSection("JwtSettings").Get<JwtSettings>();
if (jwtSettings != null)
{
    builder.Services.AddSingleton(jwtSettings);
}

// Add services to the container.
builder.Services.AddControllers();

// Add DbContext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddDbContext<AuthDbContext>(options =>
    options.UseSqlite(configuration.GetConnectionString("AuthConnection")));

// Add AutoMapper
builder.Services.AddAutoMapper(opt => opt.AddProfile<MappingProfile>());


// Add repositories
builder.Services.AddScoped<AuthRepository>();
builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
builder.Services.AddScoped<ICarRepository, CarRepository>();

// Add services
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<EntityService<CarBrand, EntityDto, CreateEntityDto>>();
builder.Services.AddScoped<EntityService<TrimLevel, EntityDto, CreateEntityDto>>();
builder.Services.AddScoped<CarService>();

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();

app.MapControllers();

// Initialize database
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    context.Database.EnsureCreated();

    var authContext = scope.ServiceProvider.GetRequiredService<AuthDbContext>();
    authContext.Database.EnsureCreated();
}

app.Run();