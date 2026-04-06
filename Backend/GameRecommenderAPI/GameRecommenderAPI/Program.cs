var builder = WebApplication.CreateBuilder(args);

// === ЧАСТЬ 1: НАСТРОЙКА СЕРВИСОВ ===
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHttpClient();

// Регистрируем политику CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            // Убедись, что твой React действительно крутится на 5173. 
            // В конце ссылки не должно быть слеша (/)!
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// === ЧАСТЬ 2: СБОРКА ПРИЛОЖЕНИЯ ===
var app = builder.Build(); // Раскомментировали! Теперь 'app' существует.

// === ЧАСТЬ 3: НАСТРОЙКА ПАЙПЛАЙНА (Порядок имеет значение!) ===
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection(); // Пока отключено - это ок для локальной разработки

// ВАЖНО: UseCors должно быть ДО UseAuthorization и ДО MapControllers
app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

app.Run();