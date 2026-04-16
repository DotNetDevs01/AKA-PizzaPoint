param(
    [Parameter(Mandatory = $true)]
    [string]$Message,
    [switch]$Push,
    [string]$Branch
)

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")

$paths = @(
    "retail-ordering-web/src/app/features/admin",
    "retail-ordering-web/src/app/layout",
    "retail-ordering-web/src/app/core/services/admin.service.ts",
    "retail-ordering-web/src/app/core/services/cart.service.ts",
    "retail-ordering-web/src/app/core/services/order.service.ts",
    "retail-ordering-web/src/app/core/models/cart.models.ts",
    "retail-ordering-web/src/app/core/models/order.models.ts",
    "retail-ordering-web/src/app/features/customer/cart.component.ts",
    "retail-ordering-web/src/app/features/customer/cart.component.html",
    "retail-ordering-web/src/app/features/customer/cart.component.scss",
    "retail-ordering-web/src/app/features/customer/orders.component.ts",
    "retail-ordering-web/src/app/features/customer/orders.component.html",
    "retail-ordering-web/src/app/features/customer/orders.component.scss",
    "retail-ordering-web/src/app/features/customer/customer-shell.component.ts",
    "retail-ordering-web/src/app/features/customer/customer-shell.component.html",
    "retail-ordering-web/src/app/features/customer/customer-shell.component.scss"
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
