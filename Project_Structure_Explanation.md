# Project Structure Explanation

This document explains the project structure in a beginner-friendly, file-by-file way.

---

## 1. Repository Root

Path: project root (`AKA PizzaPoint`)

### Main items at root

| File/Folder | What it does | Why it exists / How used |
|---|---|---|
| `RetailOrdering.Api/` | Backend Web API project | Contains server-side logic, APIs, auth, DB access |
| `retail-ordering-web/` | Angular frontend project | Contains UI, pages, routing, API calls |
| `RetailOrdering.slnx` | .NET solution file | Lets VS/.NET CLI treat backend project as part of one solution |
| `README.md` | High-level run/setup guide | Quick start documentation for developers |
| `.gitignore` | Root git exclusions | Prevents committing build/cache/dependency files |

---

## 2. Backend: `RetailOrdering.Api`

## 2.1 Backend Root Files

| File | What it does | How used |
|---|---|---|
| `Program.cs` | Application bootstrap/startup | Registers services, DB, JWT auth, Swagger, CORS, rate limiter, middleware, routes |
| `RetailOrdering.Api.csproj` | Backend project config | Defines target framework and NuGet dependencies |
| `appsettings.json` | Base configuration | Stores connection string, JWT settings, seed admin settings |
| `appsettings.Development.json` | Dev config | Same shape as base settings for development environment |
| `RetailOrdering.Api.http` | API test scratch file | Manual HTTP request file for quick API calls in IDE |

## 2.2 `Properties` Folder

| File | What it does | How used |
|---|---|---|
| `Properties/launchSettings.json` | Local run profiles (`http`, `https`) | Controls local URLs and env vars used by `dotnet run` |

## 2.3 `Controllers` Folder
Controllers receive HTTP requests and delegate to services.

| File | What it does | Key APIs |
|---|---|---|
| `Controllers/AuthController.cs` | Registration/login/current user endpoints | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| `Controllers/CatalogController.cs` | Public catalog browsing endpoints | `GET /api/catalog/categories`, `GET /api/catalog/brands`, `GET /api/catalog/products`, `GET /api/catalog/products/{id}` |
| `Controllers/CartController.cs` | Customer cart and checkout endpoints | `GET /api/cart`, `POST /api/cart/items`, `PUT /api/cart/items/{itemId}`, `DELETE /api/cart/items/{itemId}`, `POST /api/cart/checkout` |
| `Controllers/OrdersController.cs` | Order retrieval endpoints | `GET /api/orders/my`, `GET /api/orders/{id}` |
| `Controllers/AdminController.cs` | Admin management endpoints | Order status updates, category/product/inventory CRUD-like operations |

## 2.4 `Services/Interfaces` Folder
These interfaces define service contracts (what services must provide).

| File | Purpose |
|---|---|
| `Services/Interfaces/IAuthService.cs` | Auth contract (login, register, current user profile) |
| `Services/Interfaces/ITokenService.cs` | JWT token generation contract |
| `Services/Interfaces/ICatalogService.cs` | Catalog read operations contract |
| `Services/Interfaces/ICartService.cs` | Cart operations + checkout contract |
| `Services/Interfaces/IOrderService.cs` | Order retrieval/update status contract |
| `Services/Interfaces/IAdminCatalogService.cs` | Admin catalog/inventory management contract |

## 2.5 `Services/Implementations` Folder
These files contain actual business logic used by controllers.

| File | What it does | Why it matters |
|---|---|---|
| `Services/Implementations/AuthService.cs` | Handles login/register/profile logic | Validates credentials, hashes passwords, creates users/carts |
| `Services/Implementations/TokenService.cs` | Builds JWT token with claims | Core of authentication token issuing |
| `Services/Implementations/CatalogService.cs` | Fetches categories/brands/products with filters | Drives menu browsing in UI |
| `Services/Implementations/CartService.cs` | Cart CRUD + checkout transaction | Ensures inventory checks and order creation consistency |
| `Services/Implementations/OrderService.cs` | Fetches orders and updates status | Supports customer history + admin order management |
| `Services/Implementations/AdminCatalogService.cs` | Admin create/update/delete for category/product + inventory updates | Backoffice operations |
| `Services/Implementations/DtoMapper.cs` | Converts entities to DTOs | Avoids repetitive mapping code across services |

## 2.6 `Services/Helpers` Folder
Reusable constants/helper utility types.

| File | What it does | Where used |
|---|---|---|
| `Services/Helpers/AppRoles.cs` | Defines role constants (`Admin`, `Customer`) | Authorization attributes and role checks |
| `Services/Helpers/OrderStatuses.cs` | Defines allowed order statuses | Validates status updates in order service |
| `Services/Helpers/ServiceResult.cs` | Standard success/failure wrapper (`ServiceResult`, `ServiceResult<T>`) | Returned by service methods and controllers |
| `Services/Helpers/ClaimsPrincipalExtensions.cs` | Adds `GetUserId()` helper on `ClaimsPrincipal` | Extracts authenticated user id from JWT claims |

## 2.7 `DTOs` Folder
DTOs (Data Transfer Objects) shape request/response payloads.

### `DTOs/Auth`
| File | Data carried | Used by |
|---|---|---|
| `DTOs/Auth/LoginRequestDto.cs` | `email`, `password` with validation | Auth login request |
| `DTOs/Auth/RegisterRequestDto.cs` | `name`, `email`, `password` with validation | Auth register request |
| `DTOs/Auth/UserProfileDto.cs` | User profile (`id`, `name`, `email`, `role`) | Returned after login/me |
| `DTOs/Auth/AuthResponseDto.cs` | JWT token, expiry, user profile | Login/register response |

### `DTOs/Catalog`
| File | Data carried | Used by |
|---|---|---|
| `DTOs/Catalog/CategoryDto.cs` | Category `id`, `name` | Category list responses |
| `DTOs/Catalog/ProductDto.cs` | Full product card info + stock | Product list/detail responses |
| `DTOs/Catalog/ProductQueryDto.cs` | Optional filter fields (`categoryId`, `brand`, `search`) | Catalog filter query model |

### `DTOs/Cart`
| File | Data carried | Used by |
|---|---|---|
| `DTOs/Cart/AddCartItemDto.cs` | Product and quantity to add | Add/update cart endpoint input |
| `DTOs/Cart/UpdateCartItemDto.cs` | New item quantity | Update cart item endpoint input |
| `DTOs/Cart/CartItemDto.cs` | Item details in cart | Cart response |
| `DTOs/Cart/CartDto.cs` | Cart id, user id, items, total | Cart response |

### `DTOs/Order`
| File | Data carried | Used by |
|---|---|---|
| `DTOs/Order/OrderItemDto.cs` | Per-line order item details | Order response |
| `DTOs/Order/OrderDto.cs` | Full order summary + line items | Order APIs |
| `DTOs/Order/UpdateOrderStatusDto.cs` | New order status (validated) | Admin status update API |

### `DTOs/Admin`
| File | Data carried | Used by |
|---|---|---|
| `DTOs/Admin/CreateCategoryDto.cs` | Category name | Admin create category |
| `DTOs/Admin/UpdateCategoryDto.cs` | Category name | Admin update category |
| `DTOs/Admin/CreateProductDto.cs` | Product creation fields + initial quantity | Admin create product |
| `DTOs/Admin/UpdateProductDto.cs` | Product update fields | Admin update product |
| `DTOs/Admin/UpdateInventoryDto.cs` | Inventory quantity | Admin inventory update |

## 2.8 `Data` Folder
Contains EF Core access layer and database-first models.

### Direct files in `Data`
| File | What it does |
|---|---|
| `Data/RetailOrderingDbContext.cs` | EF Core DbContext; table mappings, keys, relations, constraints |
| `Data/DbSeeder.cs` | Startup seed logic for roles, admin account, starter catalog |

### `Data/Settings`
| File | What it does |
|---|---|
| `Data/Settings/JwtSettings.cs` | Strongly typed config model for `Jwt` section |
| `Data/Settings/AdminSeedSettings.cs` | Strongly typed config model for `AdminSeed` section |

### `Data/Models` (Database-First Entity Files)
Each file maps to one DB table.

| File | Table/domain represented |
|---|---|
| `Data/Models/user.cs` | User account records and role/cart/order navigation |
| `Data/Models/role.cs` | Role names and linked users |
| `Data/Models/category.cs` | Product categories |
| `Data/Models/product.cs` | Product master data |
| `Data/Models/inventory.cs` | Inventory quantity per product |
| `Data/Models/cart.cs` | User cart header |
| `Data/Models/cartitem.cs` | Cart line items |
| `Data/Models/order.cs` | Order header |
| `Data/Models/orderitem.cs` | Order line items |

## 2.9 Generated/Build Folders (not hand-edited)

| Folder | Why it exists |
|---|---|
| `bin/` | Compiled output |
| `obj/` | Intermediate build artifacts |

---

## 3. Frontend: `retail-ordering-web`

## 3.1 Frontend Root Files

| File | What it does |
|---|---|
| `package.json` | NPM dependencies and scripts (`start`, `build`, `test`) |
| `package-lock.json` | Exact dependency lockfile for reproducible installs |
| `angular.json` | Angular CLI project/build/serve configuration |
| `tsconfig.json` | Base TypeScript compiler settings |
| `tsconfig.app.json` | TS config for app compilation |
| `tsconfig.spec.json` | TS config for unit tests |
| `.editorconfig` | Editor formatting rules |
| `.prettierrc` | Prettier formatting rules |
| `.gitignore` | Frontend-specific git ignore rules |
| `README.md` | Angular default project instructions |

## 3.2 `.vscode` Folder

| File | What it does |
|---|---|
| `.vscode/extensions.json` | Recommends Angular template extension |
| `.vscode/launch.json` | VS Code launch configs for `ng serve` and tests |
| `.vscode/tasks.json` | VS Code task definitions for npm scripts |
| `.vscode/mcp.json` | MCP server config for Angular CLI tooling |

## 3.3 `public` Folder

| File | What it does |
|---|---|
| `public/favicon.ico` | Browser tab icon |

## 3.4 `src` Root

| File | What it does |
|---|---|
| `src/index.html` | Single-page app host HTML |
| `src/main.ts` | Angular bootstrap entry point |
| `src/styles.scss` | Global theme and base styles |

## 3.5 `src/app` Root Files

| File | What it does |
|---|---|
| `src/app/app.ts` | Root app component; restores user session on startup |
| `src/app/app.html` | Root template (`<router-outlet>`) |
| `src/app/app.scss` | Root component host style |
| `src/app/app.config.ts` | Global providers: router + HTTP interceptor |
| `src/app/app.routes.ts` | Application route map and guard assignments |
| `src/app/app.spec.ts` | Starter unit test file (currently default expectation style) |

## 3.6 `src/app/core/models`
TypeScript interfaces shared across services/components.

| File | What it defines |
|---|---|
| `core/models/api.models.ts` | Generic `ServiceResult<T>` contract |
| `core/models/auth.models.ts` | Auth/user request-response interfaces |
| `core/models/catalog.models.ts` | Category/Product interfaces |
| `core/models/cart.models.ts` | Cart/CartItem interfaces |
| `core/models/order.models.ts` | Order/OrderItem interfaces |

## 3.7 `src/app/core/services`
Frontend API clients and auth/session handling.

| File | What it does | Calls which backend area |
|---|---|---|
| `core/services/api.constants.ts` | Stores backend base URL constant | Shared by all services |
| `core/services/auth.service.ts` | Login/register/me, localStorage token/session, signals | `/api/auth/*` |
| `core/services/catalog.service.ts` | Fetch categories/brands/products + query params | `/api/catalog/*` |
| `core/services/cart.service.ts` | Cart operations and checkout | `/api/cart/*` |
| `core/services/order.service.ts` | Customer order retrieval | `/api/orders/*` |
| `core/services/admin.service.ts` | Admin order/category/product/inventory APIs | `/api/admin/*` |

## 3.8 `src/app/core/guards`

| File | What it does |
|---|---|
| `core/guards/auth.guard.ts` | Blocks unauthenticated access to protected routes |
| `core/guards/role.guard.ts` | Restricts routes by role and redirects accordingly |

## 3.9 `src/app/core/interceptors`

| File | What it does |
|---|---|
| `core/interceptors/auth.interceptor.ts` | Attaches `Authorization: Bearer <token>` to outgoing requests when token exists |

## 3.10 `src/app/layout`

| File | What it does |
|---|---|
| `layout/dashboard-header.component.ts` | Shared top header with user display + logout |
| `layout/dashboard-header.component.html` | Header markup |
| `layout/dashboard-header.component.scss` | Header styles |

## 3.11 `src/app/features/auth`
Authentication pages.

| File | What it does |
|---|---|
| `features/auth/login.component.ts` | Reactive login form and navigation by role |
| `features/auth/login.component.html` | Login page UI |
| `features/auth/login.component.scss` | Login styles |
| `features/auth/register.component.ts` | Reactive registration form |
| `features/auth/register.component.html` | Registration page UI |
| `features/auth/register.component.scss` | Reuses login style set |

## 3.12 `src/app/features/customer`
Customer-facing pages and shell layout.

| File | What it does |
|---|---|
| `features/customer/customer-shell.component.ts` | Customer dashboard shell with side navigation |
| `features/customer/customer-shell.component.html` | Shell markup (header + nav + outlet) |
| `features/customer/customer-shell.component.scss` | Shell layout styles |
| `features/customer/catalog.component.ts` | Product listing, filters, add-to-cart action |
| `features/customer/catalog.component.html` | Catalog UI |
| `features/customer/catalog.component.scss` | Catalog page styles |
| `features/customer/cart.component.ts` | Cart read/update/remove/checkout logic |
| `features/customer/cart.component.html` | Cart UI |
| `features/customer/cart.component.scss` | Cart page styles |
| `features/customer/orders.component.ts` | Loads customer order history |
| `features/customer/orders.component.html` | Order history UI |
| `features/customer/orders.component.scss` | Order page styles |

## 3.13 `src/app/features/admin`
Admin dashboard page.

| File | What it does |
|---|---|
| `features/admin/admin-dashboard.component.ts` | Admin orchestration logic for orders, categories, products, inventory |
| `features/admin/admin-dashboard.component.html` | Admin dashboard UI |
| `features/admin/admin-dashboard.component.scss` | Admin dashboard styles |

## 3.14 Generated/Runtime Folders (not hand-edited)

| Folder | Why it exists |
|---|---|
| `node_modules/` | Installed npm packages |
| `dist/` | Built frontend output |
| `.angular/` | Angular CLI cache/runtime metadata |

---

## 4. How Backend and Frontend Connect in This Structure

1. Frontend service file makes HTTP call using `API_BASE_URL`.
2. Backend controller receives request.
3. Controller calls service implementation through interface.
4. Service uses EF Core DbContext and models.
5. Response DTO is returned to frontend.
6. Component updates UI state/signals.

This structure is beginner-friendly because:
- UI files are grouped by feature (`auth`, `customer`, `admin`).
- API files are grouped by responsibility (`Controllers`, `Services`, `DTOs`, `Data`).
- Shared utility code is in `Services/Helpers`.
- Settings classes are in `Data/Settings`.

---

## 5. Interview/Hackathon Revision Tips

- Start from `Program.cs` to understand global app setup.
- Then read controllers to see endpoint entry points.
- Then read corresponding services to understand business logic.
- Then inspect DTOs to understand request/response payloads.
- Finally read `DbContext` + model files to understand table relations.

On frontend:
- Start with `app.routes.ts` to understand navigation.
- Read `auth.service.ts` for login/session model.
- Then read feature components (`customer` and `admin`) for page workflows.
