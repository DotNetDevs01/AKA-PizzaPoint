namespace RetailOrdering.Api.Data.Settings;

public class AdminSeedSettings
{
    public const string SectionName = "AdminSeed";

    public string Name { get; set; } = "System Admin";
    public string Email { get; set; } = "admin@retailordering.local";
    public string Password { get; set; } = "Admin@123";
}

