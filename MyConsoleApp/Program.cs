using MyConsoleApp.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();


var dataFolder = Path.Combine(builder.Environment.ContentRootPath, "Data");
builder.Services.AddSingleton(new PharmacyService(dataFolder));

var app = builder.Build();


app.UseDefaultFiles();
app.UseStaticFiles();

app.MapControllers();
app.MapFallbackToFile("index.html");

app.Run();
