//tudo isso aqui é como se fosse uma lista de ingredientes 
//que eu vou precisar usar para o projeto funcionar 
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers(); 
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(); 
builder.Services.AddSingleton<SearchService>(); 

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors(options =>
{
    options.AllowAnyOrigin() // Permite requisições de qualquer origem (frontend)
           .AllowAnyMethod() // Permite qualquer tipo de requisição HTTP (GET, POST)
           .AllowAnyHeader(); // Permite qualquer tipo de cabeçalho na requisição
});

app.UseAuthorization();

app.MapControllers();

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
