
const pantallaEntrada = document.getElementById("pantallaEntrada");
const nombrePersona = document.getElementById("nombrePersona");
const botonEntrar = document.getElementById("botonEntrar");
const errorNombre = document.getElementById("errorNombre");
const contenido = document.getElementById("contenido");

botonEntrar.addEventListener("click", () => {
    const nombre = nombrePersona.value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const permitidos = ["araceli", "ana", "mi ana"];

    if (!permitidos.includes(nombre)) {
        errorNombre.textContent = nombre
            ? "Esta sorpresa está hecha especialmente para mi Ana 💗"
            : "Escribe tu nombre para continuar ♡";

        nombrePersona.focus();
        return;
    }

    errorNombre.textContent = "";
    pantallaEntrada.classList.add("oculta");
    contenido.classList.add("visible");
});

nombrePersona.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        botonEntrar.click();
    }
});
