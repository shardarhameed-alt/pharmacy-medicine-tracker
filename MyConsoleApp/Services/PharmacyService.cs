using MyConsoleApp.Models;

namespace MyConsoleApp.Services;

public class PharmacyService
{
    private readonly JsonStore<Medicine> _medicines;
    private readonly JsonStore<Sale> _sales;

    private readonly object _lock = new();

    public PharmacyService(string dataFolder)
    {
        _medicines = new JsonStore<Medicine>(Path.Combine(dataFolder, "medicines.json"));
        _sales = new JsonStore<Sale>(Path.Combine(dataFolder, "sales.json"));
    }

    public List<Medicine> GetMedicines(string? search)
    {
        var list = _medicines.GetAll();

        if (!string.IsNullOrWhiteSpace(search))
        {
            list = list
                .Where(m => m.FullName.Contains(search.Trim(), StringComparison.OrdinalIgnoreCase))
                .ToList();
        }

        return list.OrderBy(m => m.FullName).ToList();
    }

    public Medicine AddMedicine(Medicine medicine)
    {
        lock (_lock)
        {
            var list = _medicines.GetAll();

            medicine.Id = list.Count == 0 ? 1 : list.Max(m => m.Id) + 1;
            medicine.FullName = medicine.FullName.Trim();
            medicine.Brand = medicine.Brand.Trim();
            medicine.Price = Math.Round(medicine.Price, 2);

            list.Add(medicine);
            _medicines.SaveAll(list);
            return medicine;
        }
    }

    public List<Sale> GetSales()
    {
        return _sales.GetAll().OrderByDescending(s => s.SoldAt).ToList();
    }

    public (Sale? sale, string? error) SellMedicine(SaleRequest request)
    {
        lock (_lock)
        {
            var medicines = _medicines.GetAll();
            var medicine = medicines.FirstOrDefault(m => m.Id == request.MedicineId);

            if (medicine == null)
                return (null, "Medicine not found.");

            if (request.Quantity > medicine.Quantity)
                return (null, $"Only {medicine.Quantity} in stock.");

            medicine.Quantity -= request.Quantity;

            var sales = _sales.GetAll();
            var sale = new Sale
            {
                Id = sales.Count == 0 ? 1 : sales.Max(s => s.Id) + 1,
                MedicineId = medicine.Id,
                MedicineName = medicine.FullName,
                Quantity = request.Quantity,
                UnitPrice = medicine.Price,
                Total = medicine.Price * request.Quantity,
                SoldAt = DateTime.Now
            };
            sales.Add(sale);

            _medicines.SaveAll(medicines);
            _sales.SaveAll(sales);
            return (sale, null);
        }
    }
}
