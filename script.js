const pantallaEntrada = document.getElementById("pantallaEntrada");
const nombrePersona = document.getElementById("nombrePersona");
const botonEntrar = document.getElementById("botonEntrar");
const errorNombre = document.getElementById("errorNombre");
const contenido = document.getElementById("contenido");

const botonSiguiente = document.getElementById("botonSiguiente");
const menuRomantico = document.getElementById("menuRomantico");
const opcionesMenu = document.getElementById("opcionesMenu");
const botonVolverCorazon = document.getElementById("botonVolverCorazon");

const secciones = {
    carta: document.getElementById("seccionCarta"),
    cancion: document.getElementById("seccionCancion"),
    sorpresa: document.getElementById("seccionSorpresa")
};

const botonRevelar = document.getElementById("botonRevelar");
const mensajeSorpresa = document.getElementById("mensajeSorpresa");
const audioRomantico = document.getElementById("audioRomantico");

const permitidos = ["araceli", "ana", "mi ana"];

function normalizarNombre(valor) {
    return valor
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// ==========================================
// MOSTRAR EL CORAZÓN
// ==========================================

function mostrarCorazon() {
    if (pantallaEntrada) {
        pantallaEntrada.classList.add("oculta");
    }

    if (contenido) {
        contenido.classList.add("visible");
    }

    if (menuRomantico) {
        menuRomantico.classList.remove("menu-visible");
        menuRomantico.setAttribute("aria-hidden", "true");
    }
}

// ==========================================
// MOSTRAR EL MENÚ PRINCIPAL
// ==========================================

function mostrarMenuPrincipal() {
    if (!menuRomantico) return;

    if (pantallaEntrada) {
        pantallaEntrada.classList.add("oculta");
    }

    Object.values(secciones).forEach((seccion) => {
        if (seccion) seccion.hidden = true;
    });

    if (opcionesMenu) {
        opcionesMenu.hidden = false;
    }

    if (botonVolverCorazon) {
        botonVolverCorazon.hidden = false;
    }

    menuRomantico.classList.add("menu-visible");
    menuRomantico.setAttribute("aria-hidden", "false");
    menuRomantico.scrollTop = 0;
}

// ==========================================
// VALIDAR NOMBRE
// ==========================================

if (botonEntrar) {
    botonEntrar.addEventListener("click", () => {
        const nombre = normalizarNombre(nombrePersona.value);

        if (!permitidos.includes(nombre)) {
            if (errorNombre) {
                errorNombre.textContent = nombre
                    ? "Esta sorpresa está hecha especialmente para mi Ana 💗"
                    : "Escribe tu nombre para continuar ♡";
            }

            if (nombrePersona) nombrePersona.focus();
            return;
        }

        if (errorNombre) errorNombre.textContent = "";
        mostrarCorazon();
    });
}

if (nombrePersona) {
    nombrePersona.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && botonEntrar) {
            botonEntrar.click();
        }
    });
}

// ==========================================
// PASAR DEL CORAZÓN AL MENÚ
// ==========================================

if (botonSiguiente) {
    botonSiguiente.addEventListener("click", mostrarMenuPrincipal);
}

// ==========================================
// ABRIR EXPERIENCIAS INTERNAS
// ==========================================

function abrirExperiencia(nombre) {
    Object.values(secciones).forEach((seccion) => {
        if (seccion) seccion.hidden = true;
    });

    if (opcionesMenu) opcionesMenu.hidden = true;

    if (secciones[nombre]) {
        secciones[nombre].hidden = false;
    }

    if (botonVolverCorazon) {
        botonVolverCorazon.hidden = true;
    }

    if (menuRomantico) {
        menuRomantico.scrollTop = 0;
    }
}

if (opcionesMenu) {
    opcionesMenu.querySelectorAll("[data-seccion]").forEach((boton) => {
        boton.addEventListener("click", () => {
            abrirExperiencia(boton.dataset.seccion);
        });
    });
}

// ==========================================
// VOLVER AL MENÚ DESDE EXPERIENCIAS
// ==========================================

document.querySelectorAll("[data-volver]").forEach((boton) => {
    boton.addEventListener("click", () => {
        if (audioRomantico) audioRomantico.pause();
        mostrarMenuPrincipal();
    });
});

// ==========================================
// VOLVER DEL MENÚ AL CORAZÓN
// ==========================================

if (botonVolverCorazon) {
    botonVolverCorazon.addEventListener("click", () => {
        if (audioRomantico) audioRomantico.pause();

        menuRomantico.classList.remove("menu-visible");
        menuRomantico.setAttribute("aria-hidden", "true");
    });
}

// ==========================================
// REVELAR SORPRESA
// ==========================================

if (botonRevelar && mensajeSorpresa) {
    botonRevelar.addEventListener("click", () => {
        mensajeSorpresa.hidden = false;
        botonRevelar.hidden = true;
    });
}

// ==========================================
// CONFIGURAR CANCIÓN
// ==========================================

if (audioRomantico) {
    audioRomantico.src = "musica/cancion.mp3";
    audioRomantico.load();
}

// ==========================================
// REGRESAR AL MENÚ DESDE OTRAS PÁGINAS
// ==========================================

function abrirMenuDesdeEnlace() {
    if (window.location.hash === "#menu") {
        mostrarMenuPrincipal();
    }
}

abrirMenuDesdeEnlace();
window.addEventListener("hashchange", abrirMenuDesdeEnlace);

// ==========================================
// TEMPORIZADORES DE DIBUJOS Y CUMPLEAÑOS
// ==========================================

// Ambos se desbloquean el 16 de diciembre de 2026.
const fechaDesbloqueo = new Date(2026, 11, 16, 0, 0, 0).getTime();

const sorpresas = [
    {
        tarjeta: "tarjetaDibujos",
        contador: "contadorDibujos",
        dias: "dibDias",
        horas: "dibHoras",
        minutos: "dibMinutos",
        segundos: "dibSegundos",
        destino: "./dibujos.html"
    },
    {
        tarjeta: "tarjetaCumple",
        contador: "contadorCumple",
        dias: "cumDias",
        horas: "cumHoras",
        minutos: "cumMinutos",
        segundos: "cumSegundos",
        destino: "./cumple.html"
    }
];

// ==========================================
// IMAGEN "ESTAMOS TRABAJANDO"
// ==========================================

const visorTrabajo = document.getElementById("visorTrabajo");
const cerrarTrabajo = document.getElementById("cerrarTrabajo");

function abrirImagenTrabajo(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    if (!visorTrabajo) return;

    visorTrabajo.hidden = false;
    document.body.classList.add("visor-trabajo-abierto");

    if (cerrarTrabajo) {
        cerrarTrabajo.focus();
    }
}

function cerrarImagenTrabajo() {
    if (!visorTrabajo) return;

    visorTrabajo.hidden = true;
    document.body.classList.remove("visor-trabajo-abierto");
}

// Cerrar con el botón X
if (cerrarTrabajo) {
    cerrarTrabajo.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        cerrarImagenTrabajo();
    });
}

// Cerrar al pulsar el fondo oscuro
if (visorTrabajo) {
    visorTrabajo.addEventListener("click", (event) => {
        if (event.target === visorTrabajo) {
            cerrarImagenTrabajo();
        }
    });
}

// Cerrar con Escape
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        visorTrabajo &&
        !visorTrabajo.hidden
    ) {
        cerrarImagenTrabajo();
    }
});

// ==========================================
// ACTUALIZAR LOS CONTADORES
// ==========================================

function actualizarTemporizadores() {
    const ahora = Date.now();
    const diferencia = fechaDesbloqueo - ahora;
    const tiempoRestante = Math.max(0, diferencia);

    const dias = Math.floor(tiempoRestante / 86400000);
    const horas = Math.floor((tiempoRestante % 86400000) / 3600000);
    const minutos = Math.floor((tiempoRestante % 3600000) / 60000);
    const segundos = Math.floor((tiempoRestante % 60000) / 1000);

    sorpresas.forEach((sorpresa) => {
        const tarjeta = document.getElementById(sorpresa.tarjeta);
        const esCumple = sorpresa.tarjeta === "tarjetaCumple";

        // Cumpleaños siempre disponible; dibujos conserva su fecha.
        const bloqueado = !esCumple && diferencia > 0;

        // Actualizar números solamente en la tarjeta de dibujos.
        if (!esCumple) {
            const valores = {
                [sorpresa.dias]: dias,
                [sorpresa.horas]: horas,
                [sorpresa.minutos]: minutos,
                [sorpresa.segundos]: segundos
            };

            Object.entries(valores).forEach(([id, valor]) => {
                const elemento = document.getElementById(id);
                if (elemento) {
                    elemento.textContent = String(valor).padStart(2, "0");
                }
            });
        }

        if (tarjeta) {
            tarjeta.classList.toggle("bloqueado", bloqueado);
            tarjeta.classList.toggle("desbloqueado", !bloqueado);
            tarjeta.setAttribute("aria-disabled", String(bloqueado));

            const texto = tarjeta.querySelector(".contador-texto");
            const candado = tarjeta.querySelector(".candado");
            const ayuda = tarjeta.querySelector(".temporizador-ayuda");

            if (texto) {
                texto.textContent = bloqueado
                    ? "Disponible el 16 de diciembre"
                    : "¡Abrir sorpresa!";
            }

            if (candado) {
                candado.textContent = bloqueado ? "🔒" : "🔓";
            }

            if (ayuda && !bloqueado) {
                ayuda.textContent = "¡Ya puedes descubrir tu sorpresa! 💗";
            }
        }
    });
}

// ==========================================
// CLIC EN LAS TARJETAS
// ==========================================

sorpresas.forEach((sorpresa) => {
    const tarjeta = document.getElementById(sorpresa.tarjeta);
    const contador = document.getElementById(sorpresa.contador);
    const esCumple = sorpresa.tarjeta === "tarjetaCumple";

    // El contador de dibujos muestra la imagen de trabajo.
    if (contador && !esCumple) {
        contador.addEventListener("click", (event) => {
            if (Date.now() < fechaDesbloqueo) {
                abrirImagenTrabajo(event);
            }
        });
    }

    if (tarjeta) {
        tarjeta.addEventListener("click", (event) => {
            // Solo dibujos permanece bloqueado.
            if (!esCumple && Date.now() < fechaDesbloqueo) {
                event.preventDefault();
                return;
            }

            window.location.href = sorpresa.destino;
        });
    }
});

// ==========================================
// INICIAR TEMPORIZADORES
// ==========================================

actualizarTemporizadores();
setInterval(actualizarTemporizadores, 1000);
