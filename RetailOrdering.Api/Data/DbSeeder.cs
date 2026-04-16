using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using RetailOrdering.Api.Services.Helpers;
using RetailOrdering.Api.Data.Settings;
using RetailOrdering.Api.Data.Models;

namespace RetailOrdering.Api.Data;

public class DbSeeder(
    RetailOrderingDbContext dbContext,
    IOptions<AdminSeedSettings> adminSeedOptions)
{
    public async Task SeedAsync()
    {
        await EnsureRolesAsync();
        await EnsureAdminUserAsync();
        await EnsureBaseCatalogAsync();
    }

    private async Task EnsureRolesAsync()
    {
        var roles = await dbContext.roles.Select(r => r.Name).ToListAsync();

        if (!roles.Contains(AppRoles.Admin))
        {
            dbContext.roles.Add(new role { Name = AppRoles.Admin });
        }

        if (!roles.Contains(AppRoles.Customer))
        {
            dbContext.roles.Add(new role { Name = AppRoles.Customer });
        }

        await dbContext.SaveChangesAsync();
    }

    private async Task EnsureAdminUserAsync()
    {
        var settings = adminSeedOptions.Value;
        var adminEmail = settings.Email.Trim().ToLowerInvariant();

        var existingAdmin = await dbContext.users.FirstOrDefaultAsync(u => u.Email == adminEmail);
        if (existingAdmin is not null)
        {
            return;
        }

        var adminRole = await dbContext.roles.FirstAsync(r => r.Name == AppRoles.Admin);

        var adminUser = new user
        {
            Name = settings.Name,
            Email = adminEmail,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(settings.Password),
            RoleId = adminRole.Id,
            CreatedAt = DateTime.UtcNow
        };

        dbContext.users.Add(adminUser);
        await dbContext.SaveChangesAsync();

        dbContext.carts.Add(new cart
        {
            UserId = adminUser.Id,
            CreatedAt = DateTime.UtcNow
        });
        await dbContext.SaveChangesAsync();
    }

    private async Task EnsureBaseCatalogAsync()
    {
        if (await dbContext.categories.AnyAsync())
        {
            return;
        }

        var pizza = new category { Name = "Pizza" };
        var drinks = new category { Name = "Cold Drinks" };
        var breads = new category { Name = "Breads" };

        dbContext.categories.AddRange(pizza, drinks, breads);
        await dbContext.SaveChangesAsync();

        var products = new List<product>
        {
            new()
            {
                Name = "Margherita Pizza",
                Description = "Classic cheese pizza with tomato base",
                Price = 249,
                CategoryId = pizza.Id,
                Brand = "PizzaPoint",
                IsAvailable = true
            },
            new()
            {
                Name = "Veg Supreme Pizza",
                Description = "Loaded with capsicum, onion and olives",
                Price = 349,
                CategoryId = pizza.Id,
                Brand = "PizzaPoint",
                IsAvailable = true
            },
            new()
            {
                Name = "Cola 500ml",
                Description = "Chilled refreshing drink",
                Price = 60,
                CategoryId = drinks.Id,
                Brand = "CoolFizz",
                IsAvailable = true
            },
            new()
            {
                Name = "Garlic Bread",
                Description = "Toasted bread with garlic butter",
                Price = 129,
                CategoryId = breads.Id,
                Brand = "BakeFresh",
                IsAvailable = true
            }
        };

        dbContext.products.AddRange(products);
        await dbContext.SaveChangesAsync();

        dbContext.inventories.AddRange(products.Select(p => new inventory
        {
            ProductId = p.Id,
            Quantity = 100
        }));

        await dbContext.SaveChangesAsync();
    }
}

