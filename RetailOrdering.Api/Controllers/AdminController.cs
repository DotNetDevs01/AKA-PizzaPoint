using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RetailOrdering.Api.Services.Helpers;
using RetailOrdering.Api.DTOs.Admin;
using RetailOrdering.Api.DTOs.Order;
using RetailOrdering.Api.Services.Interfaces;

namespace RetailOrdering.Api.Controllers;

[ApiController]
[Authorize(Roles = AppRoles.Admin)]
[Route("api/[controller]")]
public class AdminController(
    IAdminCatalogService adminCatalogService,
    IOrderService orderService) : ControllerBase
{
    [HttpGet("orders")]
    public async Task<IActionResult> GetAllOrders()
        => Ok(await orderService.GetAllOrdersAsync());

    [HttpPut("orders/{id:int}/status")]
    public async Task<IActionResult> UpdateOrderStatus(int id, UpdateOrderStatusDto request)
    {
        var result = await orderService.UpdateStatusAsync(id, request.Status);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("categories")]
    public async Task<IActionResult> CreateCategory(CreateCategoryDto request)
    {
        var result = await adminCatalogService.CreateCategoryAsync(request);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("categories/{id:int}")]
    public async Task<IActionResult> UpdateCategory(int id, UpdateCategoryDto request)
    {
        var result = await adminCatalogService.UpdateCategoryAsync(id, request);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("categories/{id:int}")]
    public async Task<IActionResult> DeleteCategory(int id)
    {
        var result = await adminCatalogService.DeleteCategoryAsync(id);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPost("products")]
    public async Task<IActionResult> CreateProduct(CreateProductDto request)
    {
        var result = await adminCatalogService.CreateProductAsync(request);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("products/{id:int}")]
    public async Task<IActionResult> UpdateProduct(int id, UpdateProductDto request)
    {
        var result = await adminCatalogService.UpdateProductAsync(id, request);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("products/{id:int}")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var result = await adminCatalogService.DeleteProductAsync(id);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("inventory/{productId:int}")]
    public async Task<IActionResult> UpdateInventory(int productId, UpdateInventoryDto request)
    {
        var result = await adminCatalogService.UpdateInventoryAsync(productId, request);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}

