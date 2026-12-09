// Proyecto 4 - Seguimiento de libros con funciones

let librosLeidos = [];

function agregarLibro(titulo) {
  librosLeidos.push(titulo);
  console.log('Agregaste: ' + titulo);
}

function mostrarLibrosLeidos() {
  if (librosLeidos.length === 0) {
    console.log('Todavía no has leído ningún libro.');
    return;
  }

  console.log('Libros que has leído (' + librosLeidos.length + '):');
  for (let i = 0; i < librosLeidos.length; i++) {
    console.log((i + 1) + '. ' + librosLeidos[i]);
  }
}

mostrarLibrosLeidos();

agregarLibro('Cien años de soledad');
agregarLibro('El principito');
agregarLibro('Pedro Páramo');

mostrarLibrosLeidos();
