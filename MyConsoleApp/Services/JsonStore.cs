using System.Text.Json;

namespace MyConsoleApp.Services;

// Reads and writes a list of items to a JSON file.
public class JsonStore<T>
{
    private static readonly JsonSerializerOptions Options = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private readonly string _filePath;
    private readonly object _lock = new();

    public JsonStore(string filePath)
    {
        _filePath = filePath;
    }

    public List<T> GetAll()
    {
        lock (_lock)
        {
            if (!File.Exists(_filePath))
                return new List<T>();

            var json = File.ReadAllText(_filePath);
            return JsonSerializer.Deserialize<List<T>>(json, Options) ?? new List<T>();
        }
    }

    public void SaveAll(List<T> items)
    {
        lock (_lock)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);
            File.WriteAllText(_filePath, JsonSerializer.Serialize(items, Options));
        }
    }
}
