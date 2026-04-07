using Microsoft.AspNetCore.Mvc;
using QRCoder;
using System;
using System.IO; 

namespace chatbot_alcaldia.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            // URL que abrirá el usuario al escanear el QR
            string whatsappUrl = "https://wa.me/573175015219";

            // Ruta donde se guardará el QR dentro del proyecto
            string path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", "qr.png");

            // 1. GENERAR DATOS DEL QR 
            QRCodeGenerator qrGenerator = new QRCodeGenerator();
            QRCodeData qrCodeData = qrGenerator.CreateQrCode(whatsappUrl, QRCodeGenerator.ECCLevel.Q);

   
            PngByteQRCode qrCode = new PngByteQRCode(qrCodeData); 
            byte[] qrImageBytes = qrCode.GetGraphic(20); 

            
            System.IO.File.WriteAllBytes(path, qrImageBytes); 

            // 4. Convertir a Base64 para mostrar en la vista 
            string imageBase64 = Convert.ToBase64String(qrImageBytes);
            ViewBag.QRCodeImage = "data:image/png;base64," + imageBase64;

            return View();
        }
    }
}  