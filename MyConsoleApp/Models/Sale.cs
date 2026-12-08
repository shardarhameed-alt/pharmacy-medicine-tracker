namespace MyConsoleApp.Models;

public class Sale
{
    public int Id { get; set; }
    public int MedicineId { get; set; }
    public string MedicineName { get; set; } = "";
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal Total { get; set; }
    public DateTime SoldAt { get; set; }
}

public class SaleRequest
{
    public int MedicineId { get; set; }
    public int Quantity { get; set; }
}
