const students = require('./src/students');

console.log('Listado de estudiantes ordenados por apellidos:');
console.log(students.listStudentsSorted());

console.log('\nBuscar estudiante con cédula 0987654321:');
console.log(students.findStudentByCedula('0987654321'));

console.log('\nAgregar nuevo estudiante (cedula 0123456789):');
const addRes = students.addStudent({
  cedula: '0123456789',
  apellidos: 'Pérez Solórzano',
  nombres: 'Luciano',
  programaAcademico: 'Biotecnología',
  materias: ['Biología Molecular','Ingles'],
  promedioNota: 8.0
});
console.log(addRes.message);

console.log('\nLista reducida (apellidos ordenados):');
console.log(students.listStudentsSorted().map(s => `${s.apellidos} - ${s.nombres} (${s.cedula})`));

console.log('\nActualizar promedio del recién agregado:');
console.log(students.updateStudent('0123456789', { promedioNota: 8.5 }));

console.log('\nEliminar estudiante 0123456789:');
console.log(students.deleteStudent('0123456789'));

console.log('\nIntentar eliminar otra vez (debe fallar):');
console.log(students.deleteStudent('0123456789'));
