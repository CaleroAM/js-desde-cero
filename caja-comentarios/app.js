// Proyecto 6 - Caja de comentarios con el DOM

const formulario = document.getElementById('formulario');
const campo = document.getElementById('comentario');
const lista = document.getElementById('lista');
const vacio = document.getElementById('vacio');

function actualizarMensajeVacio() {
  if (lista.children.length === 0) {
    vacio.style.display = 'block';
  } else {
    vacio.style.display = 'none';
  }
}

function agregarComentario(texto) {
  const li = document.createElement('li');

  const parrafo = document.createElement('p');
  parrafo.className = 'texto';
  parrafo.textContent = texto;

  const pie = document.createElement('div');
  pie.className = 'pie';

  const fecha = document.createElement('span');
  fecha.textContent = new Date().toLocaleString('es-MX');

  const botonEliminar = document.createElement('button');
  botonEliminar.className = 'eliminar';
  botonEliminar.textContent = 'Eliminar';
  botonEliminar.addEventListener('click', function () {
    li.remove();
    actualizarMensajeVacio();
  });

  pie.appendChild(fecha);
  pie.appendChild(botonEliminar);
  li.appendChild(parrafo);
  li.appendChild(pie);
  lista.appendChild(li);

  actualizarMensajeVacio();
}

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // para que no se recargue la página

  const texto = campo.value.trim();
  if (texto === '') {
    return;
  }

  agregarComentario(texto);
  campo.value = '';
  campo.focus();
});

actualizarMensajeVacio();
