# Retail Ordering Web Application

Full-stack retail ordering portal for Pizza, Cold Drinks, and Breads.

## Stack

- Backend: ASP.NET Core Web API (.NET 10)
- Frontend: Angular 21 (standalone architecture)
- Database: MySQL
- ORM: Entity Framework Core with Database-First approach
- MySQL EF Provider: MySql.EntityFrameworkCore (no Pomelo)

## Workspace Structure

- `RetailOrdering.Api` - Secure REST API with layered architecture
- `retail-ordering-web` - Angular frontend with Admin and Customer dashboards
- `RetailOrdering.slnx` - Solution file

## Backend Highlights

- Layered architecture: Controllers -> Services -> DTOs -> Models
- JWT authentication
- Role-based authorization: Admin, Customer
- Global rate limiting
- Swagger enabled for testing
- Cart to order checkout flow
- Automatic inventory updates after checkout
- Order history for customers
- Admin order/category/product/inventory management
- Database seeding:
  - Roles (`Admin`, `Customer`)
  - Default admin account
  - Starter categories and products if catalog is empty

## Frontend Highlights

- Login and registration
- Role-based navigation
- Customer dashboard:
  - Browse by category and brand
  - Cart management
  - Checkout
  - Order history
- Admin dashboard:
  - Category creation
  - Product creation
  - Inventory updates
  - Order status management

## Connection String

Configured in API `appsettings.json` and `appsettings.Development.json`:

`server=localhost;port=3306;database=retailorderingdb;user=root;password=Anas@123;`

## Database-First Scaffolding (EF Core)

This project uses database-first entities generated from MySQL.

From `RetailOrdering.Api`:

```bash
dotnet ef dbcontext scaffold "server=localhost;port=3306;database=retailorderingdb;user=root;password=Anas@123;" MySql.EntityFrameworkCore --output-dir Data/Models --context-dir Data --context RetailOrderingDbContext --force --no-onconfiguring --use-database-names
```

## Run Backend

From `RetailOrdering.Api`:

```bash
dotnet restore
dotnet build
dotnet run
```

API URLs (development profile):

- `https://localhost:7153`
- `http://localhost:5258`

Swagger:

- `https://localhost:7153/swagger`

## Run Frontend

From `retail-ordering-web`:

```bash
npm install
npm run start
```

Frontend URL:

- `http://localhost:4200`

## Default Admin Credentials

- Email: `admin@retailordering.local`
- Password: `Admin@123`

## API Overview

- Auth:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/auth/me`
- Catalog:
  - `GET /api/catalog/categories`
  - `GET /api/catalog/brands`
  - `GET /api/catalog/products`
- Customer:
  - `GET /api/cart`
  - `POST /api/cart/items`
  - `PUT /api/cart/items/{itemId}`
  - `DELETE /api/cart/items/{itemId}`
  - `POST /api/cart/checkout`
  - `GET /api/orders/my`
  - `GET /api/orders/{id}`
- Admin:
  - `GET /api/admin/orders`
  - `PUT /api/admin/orders/{id}/status`
  - `POST /api/admin/categories`
  - `PUT /api/admin/categories/{id}`
  - `DELETE /api/admin/categories/{id}`
  - `POST /api/admin/products`
  - `PUT /api/admin/products/{id}`
  - `DELETE /api/admin/products/{id}`
  - `PUT /api/admin/inventory/{productId}`
