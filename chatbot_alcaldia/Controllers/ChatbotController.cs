using Microsoft.AspNetCore.Mvc;

namespace chatbot_alcaldia.Controllers
{
    [Route("chatbot")]
    public class ChatbotController : Controller
    {
        [HttpGet]
        public IActionResult Get()
        {
            return Ok("Chatbot funcionando correctamente.");
        }

        [HttpPost]
        public IActionResult ReceiveMessage([FromForm] string Body)
        {
            string message = Body?.ToLower() ?? "";

            string response = message switch
            {
                var m when m.Contains("renta") => "La renta es un impuesto obligatorio...",
                var m when m.Contains("iva") => "El IVA es un impuesto al valor agregado...",
                var m when m.Contains("adulto mayor") => "Para adulto mayor debe inscribirse en...",
                var m when m.Contains("pqr") => "Para radicar una PQR ingrese a...",
                _ => "Hola 👋, soy el chatbot de la Alcaldía. ¿En qué puedo ayudarte?"
            };

            return Content(response);
        }
    }
}
