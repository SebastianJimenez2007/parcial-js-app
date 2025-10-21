import Estudiante from "./Estudiante.js"; 


class GestorEstudiantes {
  constructor(estudiantesIniciales = []) {
    this.estudiantes = [];
    estudiantesIniciales.forEach(e => this._pushFromObject(e));
  }

  agregarEstudiante(estudiante) {
    if (estudiante && estudiante.cedula && !(estudiante instanceof Estudiante)) {
      this._pushFromObject(estudiante);
    } else {
      this.estudiantes.push(estudiante);
    }
  }

  _pushFromObject(obj) {
    const instancia = new Estudiante(
      obj.cedula,
      obj.apellidos,
      obj.nombres,
      obj.programaAcademico,
      obj.materias,
      obj.promedioNota || obj.promediobota || 0
    );
    this.estudiantes.push(instancia);
  }



  
  buscarPorCedula(cedula) {
    const estudiante = this.estudiantes.find(e => e.cedula === cedula);
    if (estudiante) {
      return estudiante;
    } else {
      return `No se encontró ningún estudiante con la cédula ${cedula}`;
    }
  }

  
  eliminarPorCedula(cedula) {
    const indice = this.estudiantes.findIndex(e => e.cedula === cedula);
    if (indice !== -1) {
      const eliminado = this.estudiantes.splice(indice, 1);
      return `Estudiante ${eliminado[0].nombres} eliminado correctamente.`;
    } else {
      return `No se encontró ningún estudiante con la cédula ${cedula}`;
    }
  }

  // Lista todos los estudiantes
  listarEstudiantes() {
    if (this.estudiantes.length === 0) {
      return "No hay estudiantes registrados.";
    }
    return this.estudiantes.map(e => e.mostrarInfo()).join("\n");
  }
}

export default GestorEstudiantes;
