
const tareas = [
  { titulo: "Entregar la tarea", prioridad: "alta", estado: "pendiente" },
  { titulo: "Ir a la universidad", prioridad: "media", estado: "pendiente" },
  { titulo: "Hacer la compra", prioridad: "baja", estado: "pendiente" },
];


function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}


function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}


function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}


function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}