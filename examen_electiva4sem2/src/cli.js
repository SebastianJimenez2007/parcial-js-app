const readline = require('readline');
const { RepositorioLibros } = require('./books');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise(resolve => rl.question(prompt, answer => resolve(answer)));
}

async function main() {
  const repo = new RepositorioLibros();
  console.log('Gestor de libros simple');

  while (true) {
    console.log('\nOpciones:\n 1) Agregar libro\n 2) Listar libros\n 3) Buscar por título\n 4) Buscar por autor\n 5) Salir');
    const choice = (await question('Selecciona una opción: ')).trim();

    if (choice === '1') {
      const titulo = await question('Título: ');
      const autor = await question('Autor: ');
      const anio = await question('Año de publicación: ');
      const isbn = await question('ISBN: ');
      const libro = repo.agregarLibro(titulo, autor, Number(anio), isbn);
      console.log('Libro agregado:', `${libro.titulo} — ${libro.autor} (${libro.anio}) ISBN: ${libro.isbn}`);
      
    } else if (choice === '2') {
      const libros = repo.listarLibros();
      if (libros.length === 0) console.log('No hay libros registrados.');
      else {
        console.log('Lista de libros:');
        libros.forEach(l => console.log(' -', `${l.titulo} — ${l.autor} (${l.anio}) ISBN: ${l.isbn}`));
      }

    } else if (choice === '3') {
      const q = await question('Buscar por título: ');
      const resultados = repo.buscarPorTitulo(q);

      if (resultados.length === 0) console.log('No se encontraron libros por título.');
      else {
        console.log(`Se encontraron ${resultados.length} libro(s):`);
        resultados.forEach(l => console.log(' -', `${l.titulo} — ${l.autor} (${l.anio}) ISBN: ${l.isbn}`));
      }

    } else if (choice === '4') {
      const q = await question('Buscar por autor: ');
      const resultados = repo.buscarPorAutor(q);
      if (resultados.length === 0) console.log('No se encontraron libros por autor.');
      else {
        console.log(`Se encontraron ${resultados.length} libro(s):`);
        resultados.forEach(l => console.log(' -', `${l.titulo} — ${l.autor} (${l.anio}) ISBN: ${l.isbn}`));
      }
    } else if (choice === '5') {
      console.log('Saliendo.');
      break;
    } else {
      console.log('Opción inválida. Intenta de nuevo.');
    }
  }

  rl.close();
}

if (require.main === module) {
  main();
}

module.exports = { main };
