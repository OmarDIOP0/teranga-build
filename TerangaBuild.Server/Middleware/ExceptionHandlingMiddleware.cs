using System.Net;
using System.Text.Json;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Middleware
{
    public class ExceptionHandlingMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<ExceptionHandlingMiddleware> _logger;

        public ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
        {
            _next = next;
            _logger = logger;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "An unhandled exception occurred");

                if (context.Response.HasStarted)
                {
                    _logger.LogWarning("Response already started — cannot write error response for {ExType}", ex.GetType().Name);
                    return;
                }

                await HandleExceptionAsync(context, ex);
            }
        }

        private static async Task HandleExceptionAsync(HttpContext context, Exception exception)
        {
            var response = context.Response;

            // Réinitialise complètement la réponse avant d'écrire l'erreur
            response.Clear();
            response.ContentType = "application/json";

            var apiResponse = new ApiErrorResponse
            {
                Success = false,
                Timestamp = DateTime.UtcNow
            };

            switch (exception)
            {
                case NotFoundException notFound:
                    response.StatusCode = (int)HttpStatusCode.NotFound;
                    apiResponse.Message = notFound.Message;
                    apiResponse.ErrorCode = "NOT_FOUND";
                    break;

                case ValidationException validation:
                    response.StatusCode = (int)HttpStatusCode.BadRequest;
                    apiResponse.Message = "Validation failed";
                    apiResponse.ErrorCode = "VALIDATION_ERROR";
                    apiResponse.Errors = validation.Errors;
                    break;

                case UnauthorizedException:
                    response.StatusCode = (int)HttpStatusCode.Unauthorized;
                    apiResponse.Message = "Unauthorized access";
                    apiResponse.ErrorCode = "UNAUTHORIZED";
                    break;

                case BusinessException business:
                    response.StatusCode = (int)HttpStatusCode.BadRequest;
                    apiResponse.Message = business.Message;
                    apiResponse.ErrorCode = "BUSINESS_ERROR";
                    break;

                default:
                    response.StatusCode = (int)HttpStatusCode.InternalServerError;
                    apiResponse.Message = "An internal error occurred. Please try again later.";
                    apiResponse.ErrorCode = "INTERNAL_ERROR";
                    break;
            }

            try
            {
                var jsonResponse = JsonSerializer.Serialize(apiResponse);
                await response.WriteAsync(jsonResponse);
            }
            catch (ObjectDisposedException)
            {
                // Stream fermé entre la vérification et l'écriture — rien à faire
            }
        }
    }

    // Custom exceptions
    public class NotFoundException : Exception
    {
        public NotFoundException(string message) : base(message) { }
    }

    public class ValidationException : Exception
    {
        public List<string> Errors { get; }

        public ValidationException(List<string> errors) : base("Validation failed")
        {
            Errors = errors;
        }
    }

    public class UnauthorizedException : Exception
    {
        public UnauthorizedException(string message) : base(message) { }
    }
    public class BusinessException : Exception
    {
        public BusinessException(string message) : base(message) { }
    }
}
