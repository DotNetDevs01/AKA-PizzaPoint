using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RetailOrdering.Api.Services.Helpers;
using RetailOrdering.Api.Services.Interfaces;

namespace RetailOrdering.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class OrdersController(IOrderService orderService) : ControllerBase
{
    [Authorize(Roles = AppRoles.Customer)]
    [HttpGet("my")]
    public async Task<IActionResult> GetMyOrders()
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        return Ok(await orderService.GetMyOrdersAsync(userId.Value));
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var userId = User.GetUserId();
        if (!userId.HasValue)
        {
            return Unauthorized();
        }

        var isAdmin = User.IsInRole(AppRoles.Admin);
        var result = await orderService.GetOrderByIdAsync(userId.Value, isAdmin, id);

        return result.Success ? Ok(result) : NotFound(result);
    }
}

