import GestorEstudiantes from "./GestorEstudiantes.js";
import fs from 'fs';
import path from 'path';

const estudiantesPath = path.resolve('./Estudiante.json');
const estudiantesData = JSON.parse(fs.readFileSync(estudiantesPath, 'utf8'));
const gestor = new GestorEstudiantes(estudiantesData);


console.log("=== BUSCAR ESTUDIANTE (EXISTE) ===");
console.log(gestor.buscarPorCedula("0987654321"));

console.log("\n=== BUSCAR ESTUDIANTE (NO EXISTE) ===");
console.log(gestor.buscarPorCedula("0000000000"));

console.log("\n=== LISTA RESUMIDA ===");
console.log(gestor.listarEstudiantes());

console.log("\n=== ELIMINAR Y LISTAR ===");
console.log(gestor.eliminarPorCedula("0951234567"));
console.log(gestor.listarEstudiantes());
