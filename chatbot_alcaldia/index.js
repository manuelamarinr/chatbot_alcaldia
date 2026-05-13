const {
    default: makeWASocket,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    DisconnectReason
} = require("@whiskeysockets/baileys");

const { Boom } = require("@hapi/boom");
const P = require("pino");
const fs = require("fs");
const path = require("path");

const estadosUsuarios = {};

function cargarConfig() {
    const ruta = path.join(__dirname, "chatbotConfig.json");
    const contenido = fs.readFileSync(ruta, "utf8");
    return JSON.parse(contenido);
}

function setEstado(jid, estado) {
    estadosUsuarios[jid] = estado;
}

function getEstado(jid) {
    return estadosUsuarios[jid] || "principal";
}

function esVolver(seleccion) {
    return [
        "volver",
        "menu",
        "menú",
        "inicio",
        "regresar",
        "atras",
        "atrás"
    ].includes(seleccion);
}

function formatear(texto, config, tipo) {
    const pie = "\n\n🔙 Escribe *volver* para regresar al menú principal.";

    if (tipo === "prosperidad") {
        return `🤖 *Atención Ciudadana*\n\n${texto}${pie}`;
    }

    return `🤖 *Atención Ciudadana*\n\n${texto}${pie}\n\n📞 ${config.contacto.telefono}\n📧 ${config.contacto.correo}`;
}

async function iniciarBot() {

    console.log("Iniciando bot...");

    const { state, saveCreds } = await useMultiFileAuthState("auth");
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: true,
        logger: P({ level: "info" })
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", async (update) => {

        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            console.log("QR recibido. Escanéalo en WhatsApp.");
        }

        if (connection === "connecting") {
            console.log("Conectando a WhatsApp...");
        }

        if (connection === "open") {
            console.log("Conexión abierta correctamente.");
        }

        if (connection === "close") {

            const codigo =
                new Boom(lastDisconnect?.error)?.output?.statusCode;

            console.log("Conexión cerrada. Código:", codigo);

            const debeReconectar =
                codigo !== DisconnectReason.loggedOut;

            if (debeReconectar) {
                console.log("Intentando reconectar...");
                iniciarBot();
            } else {
                console.log(
                    "Sesión cerrada. Borra la carpeta auth y vuelve a escanear."
                );
            }
        }
    });

    async function enviarMenu(jid, claveMenu) {

        const config = cargarConfig();
        const texto = config.menus[claveMenu];

        if (!texto) {
            return sock.sendMessage(jid, {
                text: "No se encontró el menú."
            });
        }

        setEstado(jid, claveMenu);

        return sock.sendMessage(jid, {
            text: texto
        });
    }

    async function enviarRespuesta(jid, claveRespuesta) {

        const config = cargarConfig();
        const texto = config.respuestas[claveRespuesta];

        if (!texto) {
            return sock.sendMessage(jid, {
                text: "No se encontró la información solicitada."
            });
        }

        const estado = getEstado(jid);

        let tipo = "salud";

        if (estado === "prosperidad") {
            tipo = "prosperidad";
        }

        return sock.sendMessage(jid, {
            text: formatear(texto, config, tipo)
        });
    }

    sock.ev.on("messages.upsert", async ({ messages }) => {

        try {

            const msg = messages[0];

            if (!msg.message) return;
            if (msg.key.fromMe) return;

            const jid = msg.key.remoteJid;

            const texto =
                msg.message.conversation ||
                msg.message.extendedTextMessage?.text ||
                "";

            const seleccion = texto.trim().toLowerCase();

            const estado = getEstado(jid);

            if (!seleccion) {
                return enviarMenu(jid, "principal");
            }

            if (
                seleccion === "hola" ||
                seleccion === "buenas" ||
                seleccion === "menu" ||
                seleccion === "menú" ||
                seleccion === "inicio"
            ) {
                return enviarMenu(jid, "principal");
            }

            if (esVolver(seleccion)) {
                return enviarMenu(jid, "principal");
            }

            // =========================
            // MENU PRINCIPAL
            // =========================

            if (estado === "principal") {

                if (
                    seleccion === "1" ||
                    seleccion === "salud"
                ) {
                    return enviarMenu(jid, "salud");
                }

                if (
                    seleccion === "2" ||
                    seleccion === "prosperidad" ||
                    seleccion === "prosperidad social"
                ) {
                    return enviarMenu(jid, "prosperidad");
                }

                if (
                    seleccion === "3" ||
                    seleccion.includes("sisben") ||
                    seleccion.includes("sisbén")
                ) {
                    return enviarMenu(jid, "sisben_menu");
                }
            }

            // =========================
            // MENU SALUD
            // =========================

            if (estado === "salud") {

                if (
                    seleccion === "1" ||
                    seleccion.includes("afiliacion") ||
                    seleccion.includes("afiliación")
                ) {
                    return enviarRespuesta(jid, "afiliacion");
                }

                if (
                    seleccion === "2" ||
                    seleccion.includes("regimen") ||
                    seleccion.includes("régimen")
                ) {
                    return enviarRespuesta(jid, "regimen");
                }

                if (
                    seleccion === "3" ||
                    seleccion.includes("movilidad") ||
                    seleccion.includes("traslado") ||
                    seleccion.includes("portabilidad")
                ) {
                    return enviarRespuesta(jid, "movilidad");
                }

                if (
                    seleccion === "4" ||
                    seleccion.includes("pqrs") ||
                    seleccion.includes("medicamentos")
                ) {
                    return enviarRespuesta(jid, "pqrs");
                }

                if (
                    seleccion === "5" ||
                    seleccion.includes("discapacidad") ||
                    seleccion.includes("cuidador")
                ) {
                    return enviarRespuesta(jid, "discapacidad");
                }

                if (seleccion === "6") {
                    return enviarMenu(jid, "principal");
                }
            }

            // =========================
            // MENU PROSPERIDAD
            // =========================

            if (estado === "prosperidad") {

                if (
                    seleccion === "1" ||
                    seleccion.includes("renta")
                ) {
                    return enviarRespuesta(jid, "renta_ciudadana");
                }

                if (
                    seleccion === "2" ||
                    seleccion.includes("iva") ||
                    seleccion.includes("devolucion") ||
                    seleccion.includes("devolución")
                ) {
                    return enviarRespuesta(jid, "devolucion_iva");
                }

                if (
                    seleccion === "3" ||
                    seleccion.includes("adulto") ||
                    seleccion.includes("mayor") ||
                    seleccion.includes("colombia mayor")
                ) {
                    return enviarRespuesta(jid, "adulto_mayor");
                }

                if (seleccion === "4") {
                    return enviarMenu(jid, "principal");
                }
            }

            // =========================
            // MENU SISBEN
            // =========================

            if (estado === "sisben_menu") {

                if (
                    seleccion === "1" ||
                    seleccion.includes("encuesta")
                ) {
                    return enviarRespuesta(jid, "sisben_encuesta");
                }

                if (
                    seleccion === "2" ||
                    seleccion.includes("consulta") ||
                    seleccion.includes("puntaje")
                ) {
                    return enviarRespuesta(jid, "sisben_consulta");
                }

                if (
                    seleccion === "3" ||
                    seleccion.includes("grupos")
                ) {
                    return enviarRespuesta(jid, "sisben_grupos");
                }

                if (
                    seleccion === "4" ||
                    seleccion.includes("actualizacion") ||
                    seleccion.includes("actualización")
                ) {
                    return enviarRespuesta(jid, "sisben_actualizacion");
                }

                if (seleccion === "5") {
                    return enviarMenu(jid, "principal");
                }
            }

            return enviarMenu(jid, "principal");

        } catch (error) {
            console.error("Error procesando mensaje:", error);
        }
    });
}

iniciarBot().catch((error) => {
    console.error("Error al iniciar el bot:", error);
});