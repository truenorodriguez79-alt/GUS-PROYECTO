// Cuenta regresiva local: 16/12/2026 a las 00:00.
const fechaCumple = new Date(2026, 11, 16, 0, 0, 0, 0);
const contenidoCumple = document.getElementById('contenidoCumple');
const mensajeBloqueo = document.getElementById('mensajeBloqueo');
const tituloContador = document.getElementById('tituloContador');

function actualizarCuenta() {
  const restante = fechaCumple.getTime() - Date.now();
  if (restante <= 0) {
    ['dias','horas','minutos','segundos'].forEach(id => document.getElementById(id).textContent = '00');
    tituloContador.textContent = '¡Feliz cumpleaños, mi Corazón de Melón! 🎂';
    mensajeBloqueo.textContent = 'Llegó tu día. Todos tus regalos están abiertos. Disfrútalos, My Girl. 💗';
    contenidoCumple.hidden = false;
    return;
  }
  const valores = {
    dias: Math.floor(restante / 86400000),
    horas: Math.floor((restante % 86400000) / 3600000),
    minutos: Math.floor((restante % 3600000) / 60000),
    segundos: Math.floor((restante % 60000) / 1000)
  };
  Object.entries(valores).forEach(([id, valor]) => document.getElementById(id).textContent = String(valor).padStart(2,'0'));
  contenidoCumple.hidden = true;
}
actualizarCuenta();
setInterval(actualizarCuenta, 1000);

document.querySelectorAll('.caja-regalo').forEach(boton => {
  boton.addEventListener('click', () => {
    const panel = document.getElementById('regaloRevelado');
    panel.textContent = boton.dataset.regalo;
    panel.hidden = false;
  });
});

const razones = [
'Tu forma única de ser.','Tu sonrisa, que puede mejorar un día entero.','La manera en que haces especiales los momentos sencillos.','Tu mirada.','Tu sentido del humor.','La tranquilidad que transmites.','Tu manera de expresar lo que sientes.','Tu voz.','La ilusión que pones en las cosas que te gustan.','Tu manera de ver el mundo.',
'Porque contigo siempre hay algo bonito que recordar.','Por cada conversación que se alarga sin darnos cuenta.','Por tu ternura.','Por tu autenticidad.','Por las pequeñas cosas que te hacen ser tú.','Por cómo puedes convertir un día común en uno especial.','Por tus ocurrencias.','Por tu forma de reír.','Por la energía que llevas contigo.','Porque me inspiras a ser mejor.',
'Por los recuerdos que hemos creado.','Por los que todavía nos faltan.','Por cada detalle que nace de ti.','Por tu paciencia.','Por tu valentía.','Por tus sueños.','Por las metas que quieres alcanzar.','Por tu manera de aprender.','Por tu creatividad.','Por tu sensibilidad.',
'Porque me gusta escucharte.','Porque me gusta compartir tiempo contigo.','Porque cada abrazo tuyo tiene algo especial.','Porque me haces valorar los pequeños instantes.','Por tu forma de cuidar a quienes quieres.','Por tus ideas.','Por tus gustos y tus pasiones.','Por tu manera de sorprenderme.','Por tu espontaneidad.','Por tu esencia.',
'Porque eres irrepetible.','Porque no necesito que seas perfecta.','Porque admiro tus esfuerzos.','Porque me gusta verte feliz.','Porque tus logros también me emocionan.','Porque quiero acompañarte en tus proyectos.','Porque me encanta descubrir cosas nuevas de ti.','Porque contigo puedo crear planes.','Porque haces que espere con ilusión los próximos momentos.','Porque eres parte de mis pensamientos bonitos.',
'Por las veces que me haces reír.','Por las palabras que llegan justo cuando las necesito.','Por tu manera de afrontar los días difíciles.','Por tu determinación.','Por tu dulzura.','Por tus gestos pequeños.','Por tus mensajes.','Por cada instante compartido.','Por las historias que me cuentas.','Por cómo brillas cuando hablas de algo que amas.',
'Porque tienes mucho por vivir y descubrir.','Porque mereces cosas hermosas.','Porque me gusta celebrar tus alegrías.','Porque quiero verte cumplir tus sueños.','Porque tu felicidad importa.','Porque haces que una canción tenga otro significado.','Porque algunos lugares se vuelven especiales por estar contigo.','Porque me gusta aprender de ti.','Porque me encanta tu personalidad.','Porque siempre hay algo nuevo que admirar.',
'Por tu forma de demostrar cariño.','Por tu compañía.','Por tu confianza.','Por las bromas que solo nosotros entendemos.','Por las pequeñas tradiciones que podemos inventar.','Por tu manera de emocionarte.','Por tu curiosidad.','Por tu fuerza.','Por tu corazón.','Por todo lo que eres incluso cuando no te das cuenta.',
'Porque me recuerdas que el amor también está en los detalles.','Porque contigo quiero hacer recuerdos bonitos.','Porque me gusta celebrar quién eres.','Porque mereces sentirte querida.','Porque tu presencia suma alegría.','Porque haces que quiera expresar más lo que siento.','Porque puedo admirarte en lo cotidiano.','Porque cada día puedo encontrar otra razón.','Porque eres una persona muy especial para mí.','Porque me encanta decirte «My Girl».',
'Porque eres mi Corazón de Melón.','Porque tu existencia merece celebrarse.','Porque quiero seguir conociéndote.','Porque hay mil momentos que todavía podemos vivir.','Porque me gusta elegirte en los días buenos y en los complicados.','Porque eres tú, sin tener que parecerte a nadie.','Porque tu historia es valiosa.','Porque me haces ilusión.','Porque te quiero por quien eres.','Y porque, aunque escribiera mil razones más, todavía me faltarían palabras para explicar cuánto te quiero.'
];
let indiceRazon = 0;
const razonTexto = document.getElementById('razonTexto');
const razonNumero = document.getElementById('razonNumero');
function mostrarRazon() {
  razonTexto.textContent = razones[indiceRazon];
  razonNumero.textContent = `RAZÓN ${indiceRazon + 1} DE 100`;
}
document.getElementById('siguienteRazon').addEventListener('click', () => {
  indiceRazon = (indiceRazon + 1) % razones.length;
  mostrarRazon();
});
mostrarRazon();
