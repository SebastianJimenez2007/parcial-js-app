const assert = require('assert');
const inv = require('./inventory');

function run(){
  inv.clearInventory();

  // Happy path: add product
  let r = inv.addProduct({code:'A1', name:'Manzana', price: 0.5, stock: 10});
  assert(r.ok, 'Debe agregar producto válido');
  assert.strictEqual(r.product.status, 'Disponible');

  // Duplicate code
  r = inv.addProduct({code:'A1', name:'Pera', price:1, stock:5});
  assert(!r.ok, 'No debe permitir código duplicado');

  // Invalid numeric
  r = inv.addProduct({code:'B2', name:'Pera', price:-1, stock:5});
  assert(!r.ok, 'Precio negativo no permitido');

  // Add another valid
  r = inv.addProduct({code:'B2', name:'Pera', price:1.2, stock:0});
  assert(r.ok && r.product.status === 'Agotado', 'Stock 0 => Agotado');

  // Update stock
  r = inv.updateStock('B2', 3);
  assert(r.ok && r.product.stock === 3 && r.product.status === 'Disponible', 'Actualizar stock debe cambiar estado');

  // Update non-existing
  r = inv.updateStock('Z9', 1);
  assert(!r.ok, 'Actualizar producto inexistente falla');

  // List sorted by name
  const list = inv.listProducts();
  const names = list.map(p=>p.name);
  const sorted = names.slice().sort((a,b)=> a.localeCompare(b, undefined, {sensitivity:'base'}));
  assert.deepStrictEqual(names, sorted, 'Lista debe estar ordenada por nombre');

  console.log('Todos los tests pasaron ✔️');
}

try{ run(); process.exit(0);}catch(err){ console.error('Fallo:', err.message); process.exit(1); }
