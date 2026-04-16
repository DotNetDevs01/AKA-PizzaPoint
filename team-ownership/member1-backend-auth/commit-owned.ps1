param(
    [Parameter(Mandatory = $true)]
    [string]$Message,
    [switch]$Push,
    [string]$Branch
)

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")

$paths = @(
    "RetailOrdering.Api/Controllers/AuthController.cs",
    "RetailOrdering.Api/Services/Implementations/AuthService.cs",
    "RetailOrdering.Api/Services/Implementations/TokenService.cs",
    "RetailOrdering.Api/Services/Interfaces/IAuthService.cs",
    "RetailOrdering.Api/Services/Interfaces/ITokenService.cs",
    "RetailOrdering.Api/DTOs/Auth",
    "RetailOrdering.Api/Services/Helpers/ClaimsPrincipalExtensions.cs",
    "RetailOrdering.Api/Services/Helpers/AppRoles.cs",
    "RetailOrdering.Api/Data/Settings/JwtSettings.cs"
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
