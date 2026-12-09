// Proyecto 5 - Objeto libro

let libro = {
  titulo: 'El principito',
  autor: 'Antoine de Saint-Exupéry',
  anio: 1943,
  estado: 'disponible',
  capitulos: ['Capítulo 1', 'Capítulo 2'],

  describirLibro: function () {
    console.log(
      'Libro titulado ' + this.titulo +
      ', escrito por ' + this.autor +
      ' en el año ' + this.anio +
      ', el estado es: ' + this.estado + '.'
    );
  },

  // Opcional: agregar y eliminar capítulos
  agregarCapitulo: function (capitulo) {
    this.capitulos.push(capitulo);
    console.log('Se agregó: ' + capitulo);
  },

  eliminarCapitulo: function (capitulo) {
    let posicion = this.capitulos.indexOf(capitulo);
    if (posicion !== -1) {
      this.capitulos.splice(posicion, 1);
      console.log('Se eliminó: ' + capitulo);
    } else {
      console.log('No existe el capítulo: ' + capitulo);
    }
  },

  mostrarCapitulos: function () {
    console.log('Capítulos: ' + this.capitulos.join(', '));
  }
};

libro.describirLibro();

// Cambiamos el estado y volvemos a describir
libro.estado = 'prestado';
libro.describirLibro();

libro.mostrarCapitulos();
libro.agregarCapitulo('Capítulo 3');
libro.eliminarCapitulo('Capítulo 1');
libro.eliminarCapitulo('Capítulo 10');
libro.mostrarCapitulos();
