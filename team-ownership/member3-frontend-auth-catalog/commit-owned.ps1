param(
    [Parameter(Mandatory = $true)]
    [string]$Message,
    [switch]$Push,
    [string]$Branch
)

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")

$paths = @(
    "retail-ordering-web/src/app/features/auth",
    "retail-ordering-web/src/app/core/guards",
    "retail-ordering-web/src/app/core/interceptors",
    "retail-ordering-web/src/app/core/services/auth.service.ts",
    "retail-ordering-web/src/app/core/services/catalog.service.ts",
    "retail-ordering-web/src/app/core/models/auth.models.ts",
    "retail-ordering-web/src/app/core/models/catalog.models.ts",
    "retail-ordering-web/src/app/features/customer/catalog.component.ts",
    "retail-ordering-web/src/app/features/customer/catalog.component.html",
    "retail-ordering-web/src/app/features/customer/catalog.component.scss"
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
