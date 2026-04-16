param(
    [Parameter(Mandatory = $true)]
    [string]$Message,
    [switch]$Push,
    [string]$Branch
)

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")

$paths = @(
    "RetailOrdering.Api/Controllers/AdminController.cs",
    "RetailOrdering.Api/Controllers/CatalogController.cs",
    "RetailOrdering.Api/Controllers/CartController.cs",
    "RetailOrdering.Api/Controllers/OrdersController.cs",
    "RetailOrdering.Api/Services/Implementations/AdminCatalogService.cs",
    "RetailOrdering.Api/Services/Implementations/CatalogService.cs",
    "RetailOrdering.Api/Services/Implementations/CartService.cs",
    "RetailOrdering.Api/Services/Implementations/OrderService.cs",
    "RetailOrdering.Api/Services/Interfaces/IAdminCatalogService.cs",
    "RetailOrdering.Api/Services/Interfaces/ICatalogService.cs",
    "RetailOrdering.Api/Services/Interfaces/ICartService.cs",
    "RetailOrdering.Api/Services/Interfaces/IOrderService.cs",
    "RetailOrdering.Api/DTOs/Admin",
    "RetailOrdering.Api/DTOs/Catalog",
    "RetailOrdering.Api/DTOs/Cart",
    "RetailOrdering.Api/DTOs/Order"
)

Push-Location $repoRoot
try {
    git add -- $paths

    $staged = (git diff --cached --name-only | Out-String).Trim()
    if ([string]::IsNullOrWhiteSpace($staged)) {
        Write-Host "No owned changes found to commit."
        exit 0
    }

    git commit -m $Message

    if ($Push) {
        if ([string]::IsNullOrWhiteSpace($Branch)) {
            git push
        } else {
            git push origin $Branch
        }
    }
}
finally {
    Pop-Location
}
