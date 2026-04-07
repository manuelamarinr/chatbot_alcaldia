using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace chatbot_alcaldia.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChatbotController : ControllerBase
    {
        // 🔹 ENDPOINT PRINCIPAL (el que usa Node.js)
        [HttpPost("process")]
        public IActionResult Process([FromBody] ChatRequest request)
        {
            if (request == null || string.IsNullOrWhiteSpace(request.Message))
                return BadRequest();

            // Cargar configuración (si la usas)
            ChatbotConfig config = null;
            try
            {
                var json = System.IO.File.ReadAllText("chatbotConfig.json");
                config = JsonConvert.DeserializeObject<ChatbotConfig>(json);
            }
            catch
            {
                // si falla, no pasa nada
            }

            var respuesta = ObtenerRespuesta(config, request.Message);

            return Ok(new { reply = respuesta });
        }

        // 🔹 LÓGICA DEL CHATBOT
        private string ObtenerRespuesta(ChatbotConfig config, string mensaje)
        {
            mensaje = mensaje.ToLower().Trim();

            // 🔹 SALUDO → MENÚ
            if (mensaje.Contains("hola") || mensaje.Contains("buenas") || mensaje.Contains("inicio"))
            {
                return "👋 Hola, soy el asistente virtual de la Alcaldía de La Tebaida\n\n" +
                       "Puedo ayudarte con:\n" +
                       "1️⃣ Renta Ciudadana\n" +
                       "2️⃣ Devolución del IVA\n" +
                       "3️⃣ Adulto Mayor\n" +
                       "4️⃣ Sisbén\n\n" +
                       "✍️ Escribe el número o tu consulta.";
            }

            // 🔹 OPCIONES
            if (mensaje == "1" || mensaje.Contains("renta"))
            {
                return "📌 *Renta Ciudadana*\n\n" +
                       "Consulta aquí:\nhttps://rentaciudadana.prosperidadsocial.gov.co/\n\n" +
                       "👉 Necesitas:\n• Tipo de documento\n• Número\n• Fecha de nacimiento";
            }

            if (mensaje == "2" || mensaje.Contains("iva"))
            {
                return "📌 *Devolución del IVA*\n\n" +
                       "Consulta aquí:\nhttps://devolucioniva.prosperidadsocial.gov.co/";
            }

            if (mensaje == "3" || mensaje.Contains("adulto"))
            {
                return "📌 *Adulto Mayor*\n\n" +
                       "Más información:\nhttps://prosperidadsocial.gov.co/Noticias/prosperidad-social-modifica-calendario-de-entrega-de-transferencias-monetarias/";
            }

            if (mensaje == "4" || mensaje.Contains("sisben"))
            {
                return "📌 *Sisbén*\n\n" +
                       "Consulta tu grupo:\nhttps://www.sisben.gov.co/Paginas/consulta-tu-grupo.html";
            }

            // 🔹 NO ENTIENDE
            return "❌ No entendí tu mensaje.\n\n" +
                   "Puedes escribir:\n" +
                   "1️⃣ Renta Ciudadana\n" +
                   "2️⃣ IVA\n" +
                   "3️⃣ Adulto Mayor\n" +
                   "4️⃣ Sisbén\n\n" +
                   "O escribe 'hola' para iniciar.";
        }
    }

    // 🔹 MODELO DE ENTRADA
    public class ChatRequest
    {
        public string From { get; set; }
        public string Message { get; set; }
    }

    // 🔹 CONFIG (opcional)
    public class ChatbotConfig
    {
        public ChatbotInfo Chatbot { get; set; }
    }

    public class ChatbotInfo
    {
        public WhatsappInfo Whatsapp { get; set; }
    }

    public class WhatsappInfo
    {
        public string Token { get; set; }
        public string Numero { get; set; }
    }
}