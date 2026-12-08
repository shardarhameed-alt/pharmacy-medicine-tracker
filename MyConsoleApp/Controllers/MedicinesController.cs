using Microsoft.AspNetCore.Mvc;
using MyConsoleApp.Models;
using MyConsoleApp.Services;

namespace MyConsoleApp.Controllers;

[ApiController]
[Route("api/medicines")]
public class MedicinesController : ControllerBase
{
    private readonly PharmacyService _service;

    public MedicinesController(PharmacyService service)
    {
        _service = service;
    }

    [HttpGet]
    public ActionResult<List<Medicine>> Get([FromQuery] string? search)
    {
        return _service.GetMedicines(search);
    }

    [HttpPost]
    public ActionResult<Medicine> Add(Medicine medicine)
    {
        if (string.IsNullOrWhiteSpace(medicine.FullName))
            return BadRequest("Full name is required.");
        if (string.IsNullOrWhiteSpace(medicine.Brand))
            return BadRequest("Brand is required.");
        if (medicine.ExpiryDate == default)
            return BadRequest("Expiry date is required.");
        if (medicine.Quantity < 0)
            return BadRequest("Quantity cannot be negative.");
        if (medicine.Price < 0)
            return BadRequest("Price cannot be negative.");

        var added = _service.AddMedicine(medicine);
        return Created($"/api/medicines/{added.Id}", added);
    }
}
