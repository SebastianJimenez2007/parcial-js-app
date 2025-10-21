const assert = require('assert');
const { RepositorioLibros } = require('./src/books');

function ejecutarPruebas() {
  console.log('Ejecutando pruebas...');


  const repo1 = new RepositorioLibros();
  repo1.agregarLibro('The Hobbit', 'J.R.R. Tolkien', 1937, '978-0007118359');
  repo1.agregarLibro('1984', 'George Orwell', 1949, '978-0451524935');
  let libros = repo1.listarLibros();
  assert.strictEqual(libros.length, 2, 'Debe haber 2 libros');
  assert.strictEqual(libros[0].titulo, 'The Hobbit');
  assert.strictEqual(libros[1].autor, 'George Orwell');

  
  const repo2 = new RepositorioLibros();
  repo2.agregarLibro('Clean Code', 'Robert C. Martin', 2008, '978-0132350884');
  repo2.agregarLibro('The Clean Coder', 'Robert C. Martin', 2011, '978-0137081073');
  let resultados = repo2.buscarPorTitulo('clean');
  assert.strictEqual(resultados.length, 2);
  resultados = repo2.buscarPorTitulo('coder');
  assert.strictEqual(resultados.length, 1);
  assert.strictEqual(resultados[0].titulo, 'The Clean Coder');


  const repo3 = new RepositorioLibros();
  repo3.agregarLibro('Book A', 'Alice Smith', 2000, '111');
  repo3.agregarLibro('Book B', 'Bob Jones', 2010, '222');
  repo3.agregarLibro('Another Book', 'Alice Smith', 2015, '333');
  resultados = repo3.buscarPorAutor('alice');
  assert.strictEqual(resultados.length, 2);
  resultados = repo3.buscarPorAutor('bob');
  assert.strictEqual(resultados.length, 1);
  assert.strictEqual(resultados[0].autor, 'Bob Jones');

  console.log('Todas las pruebas pasaron ✅');
}

try {
  ejecutarPruebas();
} catch (err) {
  console.error('Fallo en las pruebas:', err.message);
  process.exitCode = 1;
}
