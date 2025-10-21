// Clase que representa a un estudiante individual
class Estudiante {
  constructor(cedula, apellidos, nombres, programaAcademico, materias, promedioNota) {
    this.cedula = cedula;
    this.apellidos = apellidos;
    this.nombres = nombres;
    this.programaAcademico = programaAcademico;
    this.materias = materias;
    this.promedioNota = promedioNota;
  }

  // Muestra información resumida del estudiante
  mostrarInfo() {
    return `${this.nombres} ${this.apellidos} - ${this.programaAcademico} (Promedio: ${this.promedioNota})`;
  }

  // Método opcional para mostrar todo el detalle
  detalleCompleto() {
    return `
    Cédula: ${this.cedula}
    Nombre: ${this.nombres} ${this.apellidos}
    Programa: ${this.programaAcademico}
    Materias: ${this.materias.join(", ")}
    Promedio: ${this.promedioNota}
    `;
  }
}

// Exportar la clase si usas módulos
export default Estudiante;
