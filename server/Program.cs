using server.Data;
using server.Helper;
using server.Repository;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.OpenApi;
using server.Interface.Repository;
using server.Service;
using server.Interface.Service;
using Microsoft.Extensions.FileProviders;
using server.Mapper;
using server.Extensions;
using Serilog;

LoggingConfig.Configure();

try
{

    var builder = WebApplication.CreateBuilder(args);
    builder.Host.UseSerilog();
    IConfiguration configuration = builder.Configuration;

    // Base de datos (InMemory por ahora, cambia a SQL Server cuando quieras)
    builder.Services.AddDbContext<DataContex>();

    builder.Services.AddControllers();
    builder.Services.AddOpenApi();
    builder.Services.AddEndpointsApiExplorer();

    // ✅ AutoMapper (FALTABA)
    builder.Services.AddAutoMapper(cfg => { }, typeof(MappingProfile));

    // JWT
    var key = Encoding.UTF8.GetBytes(configuration["Jwt:Key"]!);

    builder.Services.AddAuthentication(x =>
    {
        x.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
        x.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
        x.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
    }).AddJwtBearer(x =>
    {
        x.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidIssuer = configuration["Jwt:Issuer"],
            ValidAudience = configuration["Jwt:Audience"], // CORREGIDO
            IssuerSigningKey = new SymmetricSecurityKey(key),
            RequireExpirationTime = true,
            ValidateLifetime = true
        };
    });

    // Inyección de dependencias
    builder.Services.AddScoped<IJwtHelper, JwtHelper>();
    builder.Services.AddScoped<IUserRepository, UserRepository>();
    builder.Services.AddScoped<IProductRepository, ProductRepository>();
    builder.Services.AddScoped<IBrandRepository, BrandRepository>();
    builder.Services.AddScoped<ICategoryRepository, CategoryRepository>();
    builder.Services.AddScoped<IImageRepository, ImageRepository>();
    builder.Services.AddScoped<IImageService, ImageService>();
    builder.Services.AddScoped<ICatalogService, CatalogService>();


    var allowedOrigins = configuration.GetSection("CorsOrigins").Get<string[]>();

    builder.Services.AddCors(options =>
    {
        options.AddPolicy("auth", policy =>
        {
            policy.WithOrigins(allowedOrigins ?? new[] { "http://localhost:4200" }) // URL de tu frontend
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials();
        });
    });

    // Swagger con seguridad JWT
    builder.Services.AddSwaggerGen(options =>
    {
        options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
        {
            Name = "Authorization",
            Type = SecuritySchemeType.Http,
            Scheme = "Bearer",
            BearerFormat = "JWT",
            In = ParameterLocation.Header,
            Description = "JWT Authorization header using the Bearer scheme."
        });

        options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
        {
            [new OpenApiSecuritySchemeReference("Bearer", document)] = []
        });
    });

    var app = builder.Build();



    // Pipeline HTTP
   if (app.Environment.IsDevelopment())
    {
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
   }

    //app.UseHttpsRedirection();

    app.UseCors("auth");

    app.UseAuthentication(); // CRÍTICO: Faltaba
    app.UseAuthorization();


    // ✅ Crear la carpeta Uploads si no existe (antes de UseStaticFiles)
    var uploadsPath = Path.Combine(builder.Environment.ContentRootPath, "Uploads");
    if (!Directory.Exists(uploadsPath))
    {
        Directory.CreateDirectory(uploadsPath);
    }

    app.UseStaticFiles(new StaticFileOptions
    {
        FileProvider = new PhysicalFileProvider(uploadsPath),
        RequestPath = "/image",
        OnPrepareResponse = ctx =>
        {
            ctx.Context.Response.Headers.Append("Access-Control-Allow-Origin","http://localhost:4200");
        }
    });


    app.MapControllers();

    app.Run();
}
catch(Exception ex)
{
    Log.Fatal(ex, "La aplicacion se detuvo inesperadamente");
}
finally
{
    Log.CloseAndFlush();
}

