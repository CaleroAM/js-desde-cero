// Proyecto 8 - App de comentarios (DOM + LocalStorage)

const CLAVE = 'comentarios-app';

const formulario = document.getElementById('formulario');
const campoNombre = document.getElementById('nombre');
const campoComentario = document.getElementById('comentario');
const caracteres = document.getElementById('caracteres');
const lista = document.getElementById('lista');
const vacio = document.getElementById('vacio');
const contador = document.getElementById('contador');
const botonBorrarTodo = document.getElementById('borrar-todo');

// Cargamos los comentarios guardados (o un arreglo vacío si no hay)
let comentarios = JSON.parse(localStorage.getItem(CLAVE)) || [];

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(comentarios));
}

function formatearFecha(milisegundos) {
  return new Date(milisegundos).toLocaleString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function crearElemento(comentario) {
  const li = document.createElement('li');

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = comentario.nombre.charAt(0).toUpperCase();

  const cuerpo = document.createElement('div');
  cuerpo.className = 'cuerpo';

  const autor = document.createElement('span');
  autor.className = 'autor';
  autor.textContent = comentario.nombre;

  const fecha = document.createElement('span');
  fecha.className = 'fecha';
  fecha.textContent = formatearFecha(comentario.fecha);

  const texto = document.createElement('p');
  texto.className = 'texto';
  texto.textContent = comentario.texto;

  const botonEliminar = document.createElement('button');
  botonEliminar.className = 'eliminar';
  botonEliminar.textContent = '✕ Eliminar';
  botonEliminar.addEventListener('click', function () {
    eliminarComentario(comentario.id);
  });

  cuerpo.appendChild(autor);
  cuerpo.appendChild(fecha);
  cuerpo.appendChild(texto);
  li.appendChild(avatar);
  li.appendChild(cuerpo);
  li.appendChild(botonEliminar);

  return li;
}

function mostrarComentarios() {
  lista.innerHTML = '';

  // Los más nuevos arriba
  for (let i = comentarios.length - 1; i >= 0; i--) {
    lista.appendChild(crearElemento(comentarios[i]));
  }

  contador.textContent = comentarios.length;
  vacio.style.display = comentarios.length === 0 ? 'block' : 'none';
  botonBorrarTodo.style.display = comentarios.length === 0 ? 'none' : 'inline-block';
}

function agregarComentario(nombre, texto) {
  comentarios.push({
    id: Date.now(),
    nombre: nombre || 'Anónimo',
    texto: texto,
    fecha: Date.now()
  });
  guardar();
  mostrarComentarios();
}

function eliminarComentario(id) {
  comentarios = comentarios.filter(function (comentario) {
    return comentario.id !== id;
  });
  guardar();
  mostrarComentarios();
}

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const texto = campoComentario.value.trim();
  if (texto === '') {
    return;
  }

  agregarComentario(campoNombre.value.trim(), texto);
  campoComentario.value = '';
  caracteres.textContent = '0 / 500';
  campoComentario.focus();
});

campoComentario.addEventListener('input', function () {
  caracteres.textContent = campoComentario.value.length + ' / 500';
});

botonBorrarTodo.addEventListener('click', function () {
  comentarios = [];
  guardar();
  mostrarComentarios();
});

mostrarComentarios();
