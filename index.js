import readline from "readline";
import { tasks } from "./data.js";
import { add, toggle, remove, filterBy } from "./funciones.js";

// Conversión de booleano a icono bonito
const icon = (done) => (done ? "✔ Completada" : "✖ Pendiente");

// Mostrar tareas bonitas
const printTasks = (list, title = "Tareas") => {
  console.log("\n==============================");
  console.log(`📌 ${title}`);
  console.log("==============================");

  if (list.length === 0) {
    console.log("No hay tareas.");
    return;
  }

  list.forEach((t, i) => {
    console.log(`${i + 1}. ${icon(t.hecho)} — ${t.titulo} (id: ${t.id})`);
  });
};

// CLI para leer al usuario
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let estado = tasks;

// MENÚ PRINCIPAL
const menu = () => {
  console.log(`
==============================
🎯 MENU DE TAREAS
==============================
1) Ver tareas
2) Agregar tarea
3) Marcar / Desmarcar tarea
4) Eliminar tarea
5) Ver completadas
6) Ver pendientes
0) Salir
`);
  rl.question("Elige una opción: ", handleMenu);
};

// MANEJAR OPCIONES
const handleMenu = (op) => {
  switch (op) {
    case "1":
      printTasks(estado, "Todas las tareas");
      return menu();

    case "2":
      return rl.question("Escribe el título de la nueva tarea: ", (titulo) => {
        estado = add(estado, titulo);
        console.log("✅ Tarea agregada.");
        menu();
      });

    case "3":
      printTasks(estado, "Selecciona una tarea para marcar/desmarcar");
      return rl.question("Ingresa el ID de la tarea: ", (id) => {
        estado = toggle(estado, id);
        console.log("🔁 Estado cambiado.");
        menu();
      });

    case "4":
      printTasks(estado, "Selecciona una tarea para eliminar");
      return rl.question("Ingresa el ID de la tarea: ", (id) => {
        estado = remove(estado, id);
        console.log("🗑 Tarea eliminada.");
        menu();
      });

    case "5":
      printTasks(filterBy(estado, "done"), "Tareas completadas");
      return menu();

    case "6":
      printTasks(filterBy(estado, "not"), "Tareas pendientes");
      return menu();

    case "0":
      console.log("👋 Adiós!");
      rl.close();
      break;

    default:
      console.log("⚠ Opción no válida");
      return menu();
  }
};

// Iniciar
menu();
