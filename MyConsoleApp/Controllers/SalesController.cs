using Microsoft.AspNetCore.Mvc;
using MyConsoleApp.Models;
using MyConsoleApp.Services;

namespace MyConsoleApp.Controllers;

[ApiController]
[Route("api/sales")]
public class SalesController : ControllerBase
{
    private readonly PharmacyService _service;

    public SalesController(PharmacyService service)
    {
        _service = service;
    }

    [HttpGet]
    public ActionResult<List<Sale>> Get()
    {
        return _service.GetSales();
    }

    [HttpPost]
    public ActionResult<Sale> Sell(SaleRequest request)
    {
        if (request.Quantity <= 0)
            return BadRequest("Quantity must be at least 1.");

        var (sale, error) = _service.SellMedicine(request);
        if (error != null)
            return BadRequest(error);

        return Created($"/api/sales/{sale!.Id}", sale);
    }
}
