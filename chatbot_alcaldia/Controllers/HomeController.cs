using Microsoft.AspNetCore.Mvc;
using QRCoder;
using System.Drawing;
using System.Drawing.Imaging;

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

            // Generar el QR
            QRCodeGenerator qrGenerator = new QRCodeGenerator();
            QRCodeData qrCodeData = qrGenerator.CreateQrCode(whatsappUrl, QRCodeGenerator.ECCLevel.Q);
            QRCode qrCode = new QRCode(qrCodeData);
            Bitmap qrImage = qrCode.GetGraphic(20);

            // Guardar imagen
            qrImage.Save(path, ImageFormat.Png);

            return View();
        }
    }
}
