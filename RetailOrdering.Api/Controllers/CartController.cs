using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RetailOrdering.Api.Services.Helpers;
using RetailOrdering.Api.DTOs.Cart;
using RetailOrdering.Api.Services.Interfaces;

namespace RetailOrdering.Api.Controllers;

[ApiController]
[Authorize(Roles = AppRoles.Customer)]
[Route("api/[controller]")]
public class CartController(ICartService cartService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetCart()
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        return Ok(await cartService.GetCartAsync(userId.Value));
    }

    [HttpPost("items")]
    public async Task<IActionResult> AddItem(AddCartItemDto request)
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        var result = await cartService.AddOrUpdateItemAsync(userId.Value, request);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("items/{itemId:int}")]
    public async Task<IActionResult> UpdateItem(int itemId, UpdateCartItemDto request)
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        var result = await cartService.UpdateItemQuantityAsync(userId.Value, itemId, request);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("items/{itemId:int}")]
    public async Task<IActionResult> RemoveItem(int itemId)
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        var result = await cartService.RemoveItemAsync(userId.Value, itemId);
        return result.Success ? Ok(result) : NotFound(result);
    }

    [HttpPost("checkout")]
    public async Task<IActionResult> Checkout()
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        var result = await cartService.CheckoutAsync(userId.Value);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}

