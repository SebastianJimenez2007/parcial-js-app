const assert = require('assert');
const s = require('../src/students');

// Test add
const ced = '0001112223';
let res = s.addStudent({ cedula: ced, apellidos: 'Prueba', nombres: 'Test', programaAcademico: 'X', materias: [], promedioNota: 7 });
assert.strictEqual(res.success, true, 'Agregar debería retornar success true');

// Test duplicate
res = s.addStudent({ cedula: ced, apellidos: 'Prueba2' });
assert.strictEqual(res.success, false, 'Agregar duplicado debe fallar');

// Test find
const found = s.findStudentByCedula(ced);
assert.ok(found, 'Debería encontrar al estudiante agregado');
assert.strictEqual(found.cedula, ced);

// Test update
res = s.updateStudent(ced, { promedioNota: 9.0 });
assert.strictEqual(res.success, true);
assert.strictEqual(res.student.promedioNota, 9.0);

// Test list sorted
const list = s.listStudentsSorted();
assert.ok(Array.isArray(list));
for (let i=1;i<list.length;i++) {
  const prev = list[i-1].apellidos.toLowerCase();
  const cur = list[i].apellidos.toLowerCase();
  assert.ok(prev <= cur, 'Lista no está ordenada');
}

// Test delete
res = s.deleteStudent(ced);
assert.strictEqual(res.success, true);

// Test delete not found
res = s.deleteStudent(ced);
assert.strictEqual(res.success, false);

console.log('Todos los tests pasaron ✅');
