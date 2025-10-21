

const estudiantes = [
  {
    cedula: "0951234567",
    apellidos: "García Pérez",
    nombres: "María José",
    programaAcademico: "Ingeniería en Sistemas",
    materias: ["Algoritmo","Cálculo","Ingles"],
    promedioNota: 8.75
  },
  {
    cedula: "0987654321",
    apellidos: "Martinez López",
    nombres: "Carlos Andrés",
    programaAcademico: "Medicina",
    materias: ["Quimica","Biologia","Ingles"],
    promedioNota: 9.10
  },
  {
    cedula: "0912345678",
    apellidos: "Rodríguez Sánchez",
    nombres: "Ana Lucía",
    programaAcademico: "Derecho",
    materias: ["Humanidades","Procesal","Ingles"],
    promedioNota: 8.95
  },
  {
    cedula: "0976543210",
    apellidos: "Torres Zambrano",
    nombres: "Diego Alejandro",
    programaAcademico: "Arquitectura",
    materias: ["Diseño","Cálculo","Ingles"],
    promedioNota: 8.50
  },
  {
    cedula: "0998765432",
    apellidos: "Vera Castillo",
    nombres: "Sofía Valentina",
    programaAcademico: "Psicología",
    materias: ["Psicología","Sociales","Humanidades"],
    promedioNota: 9.25
  }
];

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}


function addStudent(student) {
  if (!student || !student.cedula) {
    return { success: false, message: 'Estudiante inválido o sin cédula' };
  }
  const exists = estudiantes.some(s => s.cedula === student.cedula);
  if (exists) return { success: false, message: 'Ya existe un estudiante con esa cédula' };
  
  const nuevo = clone(student);
  estudiantes.push(nuevo);
  return { success: true, message: 'Estudiante agregado', student: clone(nuevo) };
}

function listStudentsSorted() {
  const copy = estudiantes.map(clone);
  copy.sort((a,b) => a.apellidos.localeCompare(b.apellidos, 'es', { sensitivity: 'base' }));
  return copy;
}

function findStudentByCedula(cedula) {
  const found = estudiantes.find(s => s.cedula === cedula);
  return found ? clone(found) : null;
}

function updateStudent(cedula, updates) {
  const idx = estudiantes.findIndex(s => s.cedula === cedula);
  if (idx === -1) return { success: false, message: 'Estudiante no encontrado' };
  const allowed = ['apellidos','nombres','programaAcademico','materias','promedioNota'];
  for (const key of Object.keys(updates)) {
    if (!allowed.includes(key)) continue;
    estudiantes[idx][key] = updates[key];
  }
  return { success: true, message: 'Actualizado', student: clone(estudiantes[idx]) };
}

function deleteStudent(cedula) {
  const idx = estudiantes.findIndex(s => s.cedula === cedula);
  if (idx === -1) return { success: false, message: 'Estudiante no encontrado' };
  const removed = estudiantes.splice(idx,1)[0];
  return { success: true, message: 'Eliminado', student: clone(removed) };
}

module.exports = {
  addStudent,
  listStudentsSorted,
  findStudentByCedula,
  updateStudent,
  deleteStudent,
 
  _internal: { estudiantes }
};
