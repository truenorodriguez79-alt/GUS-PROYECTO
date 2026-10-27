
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

// Mostrar la pantalla del corazón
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

// Mostrar el menú principal
function mostrarMenuPrincipal() {
    if (!menuRomantico) return;

    Object.values(secciones).forEach((seccion) => {
        if (seccion) {
            seccion.hidden = true;
        }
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

// ENTRADA: validar nombre
if (botonEntrar) {
    botonEntrar.addEventListener("click", () => {
        const nombre = normalizarNombre(nombrePersona.value);

        if (!permitidos.includes(nombre)) {
            errorNombre.textContent = nombre
                ? "Esta sorpresa está hecha especialmente para mi Ana 💗"
                : "Escribe tu nombre para continuar ♡";

            nombrePersona.focus();
            return;
        }

        errorNombre.textContent = "";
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

// PASAR DEL CORAZÓN AL MENÚ
if (botonSiguiente) {
    botonSiguiente.addEventListener("click", () => {
        mostrarMenuPrincipal();
    });
}

// ABRIR UNA EXPERIENCIA DENTRO DEL MENÚ PRINCIPAL
function abrirExperiencia(nombre) {
    Object.values(secciones).forEach((seccion) => {
        if (seccion) {
            seccion.hidden = true;
        }
    });

    if (opcionesMenu) {
        opcionesMenu.hidden = true;
    }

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

// VOLVER AL MENÚ DESDE UNA EXPERIENCIA INTERNA
document.querySelectorAll("[data-volver]").forEach((boton) => {
    boton.addEventListener("click", () => {
        if (audioRomantico) {
            audioRomantico.pause();
        }

        mostrarMenuPrincipal();
    });
});

// VOLVER DEL MENÚ AL CORAZÓN
if (botonVolverCorazon) {
    botonVolverCorazon.addEventListener("click", () => {
        if (audioRomantico) {
            audioRomantico.pause();
        }

        menuRomantico.classList.remove("menu-visible");
        menuRomantico.setAttribute("aria-hidden", "true");
    });
}

// REVELAR LA SORPRESA
if (botonRevelar && mensajeSorpresa) {
    botonRevelar.addEventListener("click", () => {
        mensajeSorpresa.hidden = false;
        botonRevelar.hidden = true;
    });
}

// CONFIGURAR LA CANCIÓN DEL MENÚ INTERNO
if (audioRomantico) {
    audioRomantico.src = "musica/cancion.mp3";
    audioRomantico.load();
}

// REGRESAR DIRECTAMENTE AL MENÚ DESDE OTRA PÁGINA
function abrirMenuDesdeEnlace() {
    if (window.location.hash === "#menu") {
        mostrarMenuPrincipal();
    }
}

abrirMenuDesdeEnlace();

window.addEventListener("hashchange", abrirMenuDesdeEnlace);
