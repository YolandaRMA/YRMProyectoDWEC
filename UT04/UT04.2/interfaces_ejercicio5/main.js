// Almacena los cursos iniciales con título, plazas disponibles y nivel
const cursos = [
  { titulo: "Curso DOM", plazas: 0, nivel: "intermedio" },
  { titulo: "Curso CSS", plazas: 5, nivel: "inicial" },
  { titulo: "Curso JavaScript Avanzado", plazas: 3, nivel: "avanzado" }
];

// Construye y devuelve el elemento <article> correspondiente a un curso
function crearFicha(curso) {
  // Crea el contenedor de la ficha y le asigna su clase y atributo data-nivel
  const ficha = document.createElement("article");
  ficha.classList.add("curso");
  ficha.dataset.nivel = curso.nivel;

  // Crea el título visible de la ficha
  const titulo = document.createElement("h2");
  titulo.textContent = curso.titulo;

  // Crea un párrafo para mostrar el nivel del curso como texto
  const nivelTexto = document.createElement("p");
  nivelTexto.textContent = "Nivel: " + curso.nivel;

  // Comprueba si el curso está completo al no tener plazas
  const completo = curso.plazas === 0;

  // Crea el texto de disponibilidad según las plazas restantes
  const estado = document.createElement("p");
  estado.textContent = completo
    ? "Curso completo"
    : "Plazas disponibles: " + curso.plazas;

  // Aplica o retira la clase "completo" según el estado de las plazas
  ficha.classList.toggle("completo", completo);

  // Crea el botón de inscripción y lo desactiva si no quedan plazas
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = "Inscribirme";
  boton.disabled = completo;

  // Agrupa todos los elementos dentro de la ficha y la devuelve
  ficha.append(titulo, nivelTexto, estado, boton);
  return ficha;
}

// Vacía el contenedor y pinta las fichas del array recibido
function renderizarCursos(listaCursos) {
  // Selecciona el contenedor de fichas y el mensaje de catálogo vacío
  const catalogo = document.querySelector("#catalogo");
  const aviso = document.querySelector("#sin-cursos");

  // Elimina las fichas anteriores para evitar duplicados al volver a pintar
  catalogo.replaceChildren();

  // Genera e inserta una ficha por cada curso del array
  for (const curso of listaCursos) {
    catalogo.append(crearFicha(curso));
  }

  // Muestra el aviso solo cuando el array no contiene elementos
  aviso.hidden = listaCursos.length > 0;
}

// Renderiza el catálogo completo inicialmente
renderizarCursos(cursos);

// Filtra los cursos que tienen plazas disponibles y los renderiza.
const cursosConPlazas = cursos.filter((curso) => curso.plazas > 0);
renderizarCursos(cursosConPlazas);
console.log("Fichas con plazas:", document.querySelectorAll(".curso").length);

// Selecciona un botón, busca su ficha con closest() y lee su nivel
const primerBoton = document.querySelector("#catalogo button");
const fichaAsociada = primerBoton ? primerBoton.closest(".curso") : null;
console.log("Nivel de la ficha encontrada:", fichaAsociada?.dataset.nivel);

// Comprueba que alternar entre catálogo completo y filtrado mantiene una ficha por curso
renderizarCursos(cursos);
console.log("Total al volver al catálogo completo:", document.querySelectorAll(".curso").length);

renderizarCursos(cursosConPlazas);
console.log("Total al volver a filtrar:", document.querySelectorAll(".curso").length);

renderizarCursos(cursos);
console.log("Total final en catálogo completo:", document.querySelectorAll(".curso").length);