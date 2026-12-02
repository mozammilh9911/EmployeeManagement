
using Microsoft.EntityFrameworkCore;
using UserService.Data;
using UserService.Repositories;
using UserService.Repositories.Interfaces;
using UserService.Services;
using UserService.Services.Interfaces;

// Alias to avoid namespace and class naming conflict
using UserServiceImplementation = UserService.Services.UserService;

var builder = WebApplication.CreateBuilder(args);

// Register Controllers
builder.Services.AddControllers();

// Register OpenAPI
builder.Services.AddOpenApi();

// Database Connection
var connectionString = builder.Configuration
    .GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<UserServiceDbContext>(options =>
    options.UseSqlServer(
        connectionString,
        sqlOptions =>
            sqlOptions.MigrationsHistoryTable(
                "UserService_EFMigrationsHistory"
            )
    )
);

// Register Repository
builder.Services.AddScoped<IUserRepository, UserRepository>();

// Register Service
builder.Services.AddScoped<IUserService, UserServiceImplementation>();

var app = builder.Build();

// Configure OpenAPI
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// Map Controllers
app.MapControllers();

app.Run();
