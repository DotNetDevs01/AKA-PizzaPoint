using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RetailOrdering.Api.DTOs.Catalog;
using RetailOrdering.Api.Services.Interfaces;

namespace RetailOrdering.Api.Controllers;

[ApiController]
[AllowAnonymous]
[Route("api/[controller]")]
public class CatalogController(ICatalogService catalogService) : ControllerBase
{
    [HttpGet("categories")]
    public async Task<IActionResult> GetCategories()
        => Ok(await catalogService.GetCategoriesAsync());

    [HttpGet("brands")]
    public async Task<IActionResult> GetBrands()
        => Ok(await catalogService.GetBrandsAsync());

    [HttpGet("products")]
    public async Task<IActionResult> GetProducts([FromQuery] ProductQueryDto query)
        => Ok(await catalogService.GetProductsAsync(query));

    [HttpGet("products/{id:int}")]
    public async Task<IActionResult> GetProduct(int id)
    {
        var product = await catalogService.GetProductByIdAsync(id);
        return product is null ? NotFound() : Ok(product);
    }
}
