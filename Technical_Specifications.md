# Technical Specifications

## 1. Project Overview
This project is a full-stack Retail Ordering Web Application where customers can browse products (Pizza, Cold Drinks, Breads), manage cart items, place orders, and view order history. Admin users can manage categories, products, inventory, and all orders.

The system is built with:
- Backend API: ASP.NET Core Web API on .NET 10
- Frontend SPA: Angular 21
- Database: MySQL
- ORM: Entity Framework Core using Database-First modeling

---

## 2. Backend Technology Stack

### 2.1 Frameworks and Runtime
- .NET 10 (`net10.0`)
- ASP.NET Core Web API
- Entity Framework Core

### 2.2 Core Backend Files
- `RetailOrdering.Api/Program.cs`: Application startup, DI registration, security, middleware, Swagger
- `RetailOrdering.Api/RetailOrdering.Api.csproj`: Package references and target framework
- `RetailOrdering.Api/appsettings.json`: Base app settings (connection, JWT, seed admin)
- `RetailOrdering.Api/appsettings.Development.json`: Development-time override/settings

---

## 3. Frontend Technology Stack

### 3.1 Framework and Language
- Angular 21 (standalone component style)
- TypeScript 5.9
- RxJS 7.8
- SCSS styling

### 3.2 Build and Tooling
- Angular CLI (`@angular/cli`)
- Angular build system (`@angular/build`)
- Strict TypeScript and Angular template checks

---

## 4. Database and Data Access

### 4.1 Database
- MySQL database: `retailorderingdb`

### 4.2 EF Core Strategy
- Database-First approach was used.
- Existing tables were reverse-scaffolded into:
  - `RetailOrdering.Api/Data/Models/*.cs` (entity classes)
  - `RetailOrdering.Api/Data/RetailOrderingDbContext.cs` (DbContext mapping)

### 4.3 Key Domain Tables (from models)
- `users`, `roles`
- `categories`, `products`, `inventory`
- `cart`, `cartitems`
- `orders`, `orderitems`

### 4.4 Seeder
- `RetailOrdering.Api/Data/DbSeeder.cs` ensures required baseline data:
  - Roles (`Admin`, `Customer`)
  - Default admin account
  - Starter categories and products (if catalog empty)

---

## 5. NuGet Packages (What, Why, Where)

| Package | What it is | Why used here | Where used |
|---|---|---|---|
| `BCrypt.Net-Next` | Password hashing library | Securely hash and verify user passwords | `RetailOrdering.Api/Services/Implementations/AuthService.cs`, `RetailOrdering.Api/Data/DbSeeder.cs` |
| `Microsoft.AspNetCore.Authentication.JwtBearer` | JWT auth middleware for ASP.NET Core | Validates JWT tokens for protected APIs | `RetailOrdering.Api/Program.cs` |
| `Microsoft.EntityFrameworkCore.Design` | EF Core design-time support | Scaffolding and design-time tooling | Package-level support in project (`.csproj`) |
| `Microsoft.EntityFrameworkCore.Tools` | EF Core CLI tooling | Enables `dotnet ef` commands for dbcontext scaffold | Package-level support in project (`.csproj`) |
| `MySql.EntityFrameworkCore` | EF Core provider for MySQL | Connect EF Core to MySQL database (required provider) | `RetailOrdering.Api/Program.cs` (`UseMySQL`), `Data` layer |
| `Swashbuckle.AspNetCore` | Swagger/OpenAPI generator | API discovery/testing UI during development | `RetailOrdering.Api/Program.cs` |

---

## 6. Backend Architecture (Controllers → Services → DTOs → Models)

### 6.1 Controllers
Controllers define HTTP endpoints and do request/response handling only.

Files:
- `RetailOrdering.Api/Controllers/AuthController.cs`
- `RetailOrdering.Api/Controllers/CatalogController.cs`
- `RetailOrdering.Api/Controllers/CartController.cs`
- `RetailOrdering.Api/Controllers/OrdersController.cs`
- `RetailOrdering.Api/Controllers/AdminController.cs`

### 6.2 Services
Services contain business rules and data operations.

Interfaces:
- `Services/Interfaces/IAuthService.cs`
- `Services/Interfaces/ITokenService.cs`
- `Services/Interfaces/ICatalogService.cs`
- `Services/Interfaces/ICartService.cs`
- `Services/Interfaces/IOrderService.cs`
- `Services/Interfaces/IAdminCatalogService.cs`

Implementations:
- `Services/Implementations/AuthService.cs`
- `Services/Implementations/TokenService.cs`
- `Services/Implementations/CatalogService.cs`
- `Services/Implementations/CartService.cs`
- `Services/Implementations/OrderService.cs`
- `Services/Implementations/AdminCatalogService.cs`
- `Services/Implementations/DtoMapper.cs`

### 6.3 DTOs
DTOs define clean request and response payload shapes.

Folders:
- `DTOs/Auth`
- `DTOs/Catalog`
- `DTOs/Cart`
- `DTOs/Order`
- `DTOs/Admin`

### 6.4 Models (Entity classes)
- Located in `RetailOrdering.Api/Data/Models`
- Represent DB tables and relationships

### 6.5 Interaction Pattern
1. Request reaches Controller.
2. Controller calls Service interface.
3. Service executes business logic using DbContext + Models.
4. Service returns DTO / `ServiceResult<T>`.
5. Controller maps service result to HTTP status response.

---

## 7. Authentication and Authorization

## 7.1 JWT Authentication
Configured in `RetailOrdering.Api/Program.cs`:
- Reads `JwtSettings` from config (`Data/Settings/JwtSettings.cs`)
- Validates issuer, audience, signature, token lifetime
- Uses HMAC SHA-256 symmetric signing key

Token creation happens in:
- `RetailOrdering.Api/Services/Implementations/TokenService.cs`

Claims included:
- `NameIdentifier` (user id)
- `Name` and `Email`
- `Role`
- `displayName` (optional)

## 7.2 Password Security
- Password hashes are generated/verified with BCrypt in `AuthService`.

## 7.3 Role Authorization
Role constants in:
- `RetailOrdering.Api/Services/Helpers/AppRoles.cs`

Role-restricted endpoints:
- Customer-only: `CartController`, `OrdersController` (`/my`)
- Admin-only: `AdminController`

Helper for user id extraction from JWT claims:
- `RetailOrdering.Api/Services/Helpers/ClaimsPrincipalExtensions.cs`

---

## 8. API Design and Swagger

## 8.1 API Style
- REST-style endpoints under `/api/{controller}`
- Input validation via DataAnnotations in DTOs
- Service responses wrapped using `ServiceResult` / `ServiceResult<T>`

## 8.2 Endpoint Groups
- Auth: register, login, current user
- Catalog: categories, brands, products
- Cart: get cart, add/update/remove item, checkout
- Orders: customer history + order detail
- Admin: order status, category/product/inventory management

## 8.3 Swagger
Configured in `Program.cs`:
- OpenAPI v1 document
- Swagger UI in development
- Bearer security definition for JWT testing

---

## 9. Angular Frontend Design

## 9.1 Angular Practices Used
- Standalone components (`imports` in each component)
- Functional route guards (`CanActivateFn`)
- Functional HTTP interceptor (`HttpInterceptorFn`)
- Dependency injection with `inject(...)`
- Reactive forms for auth pages
- Signals (`signal`, `computed`) for lightweight component/auth state

## 9.2 Component Structure
Main groups:
- `features/auth`: login/register
- `features/customer`: catalog/cart/orders/customer shell
- `features/admin`: admin dashboard
- `layout`: shared top header
- `core`: guards, interceptor, API services, TS models

## 9.3 Service and API Integration
Frontend service files call backend endpoints using `HttpClient`:
- `core/services/auth.service.ts`
- `core/services/catalog.service.ts`
- `core/services/cart.service.ts`
- `core/services/order.service.ts`
- `core/services/admin.service.ts`

API base URL:
- `core/services/api.constants.ts` → `https://localhost:7153/api`

## 9.4 Routing
Defined in `src/app/app.routes.ts`:
- `/login`, `/register`
- `/customer` with child routes (`catalog`, `cart`, `orders`)
- `/admin`
- Fallback route to login

Guards:
- `authGuard`: checks authenticated state
- `roleGuard`: checks role and redirects appropriately

## 9.5 Frontend State Handling
- Auth state and user profile are stored with Angular signals in `auth.service.ts`.
- JWT token and user are persisted in `localStorage`.
- Feature components mostly use local signals for page-level state.

---

## 10. UI and Styling

- Styling type: SCSS (`.scss` files)
- Global styling: `src/styles.scss`
  - Fonts, global color tokens, page background, typography defaults
- Component-level SCSS:
  - Each component has its own style file, e.g. `login.component.scss`, `catalog.component.scss`, `admin-dashboard.component.scss`

This gives scoped styles + centralized theme base.

---

## 11. Data Flow (Frontend → Backend → Database)

## 11.1 General Pattern
1. Angular component triggers action.
2. Angular service sends HTTP request.
3. ASP.NET controller receives request and forwards to service.
4. Service uses EF Core DbContext against MySQL.
5. Service returns DTO/result to controller.
6. Controller responds to frontend.
7. Frontend updates UI state.

## 11.2 Example: Place Order (Checkout)
1. User clicks Checkout in `cart.component.ts`.
2. `CartService.checkout()` posts to `POST /api/cart/checkout`.
3. `CartController.Checkout()` reads user id from JWT claims.
4. `CartService.CheckoutAsync()`:
   - Loads cart + items + products + inventory
   - Starts DB transaction
   - Validates availability and inventory
   - Creates order + orderitems
   - Deducts inventory quantities
   - Clears cart items
   - Commits transaction
5. API returns `OrderDto` wrapped in `ServiceResult<OrderDto>`.
6. UI shows success and reloads cart.

---

## 12. Security and Platform Behaviors

- JWT authentication for protected APIs
- Role-based authorization for admin/customer boundaries
- Password hashing with BCrypt
- CORS policy allows frontend origin: `http://localhost:4200`
- Basic global fixed-window rate limiter: 100 requests/minute per partition key
- HTTPS endpoint enabled (`https://localhost:7153`)

---

## 13. Coding Practices Used

- Layered architecture with clear separation of concerns
- DTO-based API contracts to avoid leaking EF entities directly
- Interface-driven services for maintainability and testing readiness
- Reusable helper classes (`ServiceResult`, role/status constants, claims extension)
- `AsNoTracking()` for read-only queries where appropriate
- Transaction usage for checkout consistency
- Input validation with DataAnnotations
- Centralized mapping helper (`DtoMapper`) to reduce repeated conversion logic

---

## 14. Practical Notes for Developers

- `RetailOrdering.Api.http` still contains a default weather endpoint sample and can be updated to project APIs.
- `src/app/app.spec.ts` is still the Angular starter test and currently references a title no longer rendered in the current app template. It is safe to update when adding frontend tests.
- For production: move sensitive values (JWT key, DB password) to secure secrets management (environment variables, secret store).
