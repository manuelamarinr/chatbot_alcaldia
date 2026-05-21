// =========================
// MENU CURSOS
// =========================

if (estado === "cursos_menu") {

    if (
        seleccion === "1" ||
        seleccion.includes("cursos")
    ) {

        return enviarRespuesta(
            jid,
            "cursos_disponibles"
        );
    }

    if (
        seleccion === "2" ||
        seleccion.includes("tecnico") ||
        seleccion.includes("técnico")
    ) {

        return enviarRespuesta(
            jid,
            "curso_tecnicos"
        );
    }

    if (
        seleccion === "3" ||
        seleccion.includes("tecnologo") ||
        seleccion.includes("tecnólogo")
    ) {

        return enviarRespuesta(
            jid,
            "curso_tecnologos"
        );
    }

    if (
        seleccion === "4" ||
        seleccion.includes("cortos")
    ) {

        return enviarRespuesta(
            jid,
            "curso_cortos"
        );
    }

    if (
        seleccion === "5" ||
        seleccion.includes("informacion") ||
        seleccion.includes("información") ||
        seleccion.includes("inscripciones")
    ) {

        return enviarRespuesta(
            jid,
            "info_inscripciones"
        );
    }

    if (seleccion === "6") {

        return enviarMenu(
            jid,
            "principal"
        );
    }
}

// =========================
// MENU EMPLEO
// =========================

if (estado === "empleo_menu") {

    if (
        seleccion === "1" ||
        seleccion.includes("vacantes")
    ) {

        return enviarRespuesta(
            jid,
            "vacantes"
        );
    }

    if (
        seleccion === "2" ||
        seleccion.includes("operario")
    ) {

        return enviarRespuesta(
            jid,
            "operario_produccion"
        );
    }

    if (
        seleccion === "3" ||
        seleccion.includes("montacargas")
    ) {

        return enviarRespuesta(
            jid,
            "montacargas"
        );
    }

    if (
        seleccion === "4" ||
        seleccion.includes("supervisor")
    ) {

        return enviarRespuesta(
            jid,
            "supervisor"
        );
    }

    if (
        seleccion === "5" ||
        seleccion.includes("diseñador") ||
        seleccion.includes("disenador") ||
        seleccion.includes("grafico") ||
        seleccion.includes("gráfico")
    ) {

        return enviarRespuesta(
            jid,
            "disenador_grafico"
        );
    }

    if (
        seleccion === "6" ||
        seleccion.includes("hoja de vida")
    ) {

        return enviarRespuesta(
            jid,
            "requisitos_hoja_vida"
        );
    }

    if (
        seleccion === "7" ||
        seleccion.includes("entrega")
    ) {

        return enviarRespuesta(
            jid,
            "entrega_hojas_vida"
        );
    }

    if (seleccion === "8") {

        return enviarMenu(
            jid,
            "principal"
        );
    }
}