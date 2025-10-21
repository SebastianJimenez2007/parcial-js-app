// Implementación en español: Libro y Repositorio de libros.
// He mantenido el diseño simple y directo para que sea fácil de leer y modificar.

class Libro {
  constructor(titulo, autor, anio, isbn) {
    // Normalizar entradas: convertir a cadenas y recortar espacios.
    this.titulo = String(titulo).trim();
    this.autor = String(autor).trim();
    // Año almacenado como número; si no es convertible, quedará NaN.
    this.anio = Number(anio);
    this.isbn = String(isbn).trim();
  }
}

class RepositorioLibros {
  constructor() {
    
    this._libros = [];
  }

 
  agregarLibro(titulo, autor, anio, isbn) {
    const libro = new Libro(titulo, autor, anio, isbn);
    this._libros.push(libro);
    return libro;
  }

  
  listarLibros() {
    return this._libros.slice();
  }

  
  buscarPorTitulo(consulta) {
    const q = String(consulta).trim().toLowerCase();
    return this._libros.filter(l => l.titulo.toLowerCase().includes(q));
  }

  
  buscarPorAutor(consulta) {
    const q = String(consulta).trim().toLowerCase();
    return this._libros.filter(l => l.autor.toLowerCase().includes(q));
  }
}


module.exports = { Libro, RepositorioLibros };
