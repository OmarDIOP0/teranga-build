using Microsoft.Extensions.Caching.Memory;
using System.Diagnostics;

namespace TerangaBuild.Server.Middleware
{
    public class PerformanceMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<PerformanceMiddleware> _logger;
        private readonly IMemoryCache _cache;

        public PerformanceMiddleware(RequestDelegate next, ILogger<PerformanceMiddleware> logger, IMemoryCache cache)
        {
            _next = next;
            _logger = logger;
            _cache = cache;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            // Cache pour les requêtes GET
            if (context.Request.Method == HttpMethods.Get && context.Request.Path.ToString().Contains("/api/"))
            {
                var cacheKey = $"api_cache_{context.Request.Path}_{context.Request.QueryString}";

                if (_cache.TryGetValue(cacheKey, out string? cachedResponse))
                {
                    context.Response.ContentType = "application/json";
                    await context.Response.WriteAsync(cachedResponse!);
                    return;
                }

                var originalBodyStream = context.Response.Body;
                using var responseBody = new MemoryStream();
                context.Response.Body = responseBody;

                var stopwatch = Stopwatch.StartNew();
                await _next(context);
                stopwatch.Stop();

                if (stopwatch.ElapsedMilliseconds > 1000)
                {
                    _logger.LogWarning("Slow request: {Path} took {Duration}ms",
                        context.Request.Path,
                        stopwatch.ElapsedMilliseconds);
                }

                context.Response.Body.Seek(0, SeekOrigin.Begin);
                var responseText = await new StreamReader(context.Response.Body).ReadToEndAsync();
                context.Response.Body.Seek(0, SeekOrigin.Begin);

                // Cache pour 5 minutes
                _cache.Set(cacheKey, responseText, TimeSpan.FromMinutes(5));

                await responseBody.CopyToAsync(originalBodyStream);
            }
            else
            {
                var stopwatch = Stopwatch.StartNew();
                await _next(context);
                stopwatch.Stop();

                if (stopwatch.ElapsedMilliseconds > 1000)
                {
                    _logger.LogWarning("Slow request: {Path} took {Duration}ms",
                        context.Request.Path,
                        stopwatch.ElapsedMilliseconds);
                }
            }
        }
    }

    
}
