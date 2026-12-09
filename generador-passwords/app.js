// Proyecto 7 - Generador de contraseñas

const MAYUSCULAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MINUSCULAS = 'abcdefghijklmnopqrstuvwxyz';
const NUMEROS = '0123456789';
const SIMBOLOS = '!@#$%^&*()_+-=[]{};:,.<>?/';

const formulario = document.getElementById('formulario');
const rango = document.getElementById('longitud');
const valorLongitud = document.getElementById('valor-longitud');
const password = document.getElementById('password');
const botonCopiar = document.getElementById('copiar');
const mensajeCopiado = document.getElementById('copiado');
const textoFuerza = document.getElementById('texto-fuerza');
const barras = document.querySelector('.barras');
const error = document.getElementById('error');

const casillas = {
  mayusculas: document.getElementById('mayusculas'),
  minusculas: document.getElementById('minusculas'),
  numeros: document.getElementById('numeros'),
  simbolos: document.getElementById('simbolos')
};

// Número aleatorio entre 0 y max - 1 (usamos crypto porque es más seguro que Math.random)
function aleatorio(max) {
  const arreglo = new Uint32Array(1);
  crypto.getRandomValues(arreglo);
  return arreglo[0] % max;
}

function caracterAleatorio(texto) {
  return texto[aleatorio(texto.length)];
}

// Revuelve las letras para que los caracteres obligatorios no queden siempre al inicio
function revolver(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = aleatorio(i + 1);
    const temporal = lista[i];
    lista[i] = lista[j];
    lista[j] = temporal;
  }
  return lista;
}

function generarPassword(longitud, opciones) {
  const grupos = [];
  if (opciones.mayusculas) grupos.push(MAYUSCULAS);
  if (opciones.minusculas) grupos.push(MINUSCULAS);
  if (opciones.numeros) grupos.push(NUMEROS);
  if (opciones.simbolos) grupos.push(SIMBOLOS);

  if (grupos.length === 0) {
    return '';
  }

  const todos = grupos.join('');
  const caracteres = [];

  // Al menos un caracter de cada tipo elegido
  for (let i = 0; i < grupos.length; i++) {
    caracteres.push(caracterAleatorio(grupos[i]));
  }

  // El resto al azar
  while (caracteres.length < longitud) {
    caracteres.push(caracterAleatorio(todos));
  }

  return revolver(caracteres).join('');
}

function calcularFuerza(longitud, cantidadTipos) {
  let puntos = cantidadTipos;
  if (longitud >= 12) puntos++;
  if (longitud >= 16) puntos++;

  if (puntos <= 2) return { nombre: 'MUY DÉBIL', clase: 'muy-debil' };
  if (puntos === 3) return { nombre: 'DÉBIL', clase: 'debil' };
  if (puntos === 4) return { nombre: 'MEDIA', clase: 'media' };
  return { nombre: 'FUERTE', clase: 'fuerte' };
}

function leerOpciones() {
  return {
    mayusculas: casillas.mayusculas.checked,
    minusculas: casillas.minusculas.checked,
    numeros: casillas.numeros.checked,
    simbolos: casillas.simbolos.checked
  };
}

function contarTipos(opciones) {
  let total = 0;
  for (const clave in opciones) {
    if (opciones[clave]) total++;
  }
  return total;
}

function actualizarFuerza() {
  const longitud = Number(rango.value);
  const tipos = contarTipos(leerOpciones());
  const fuerza = calcularFuerza(longitud, tipos);

  textoFuerza.textContent = fuerza.nombre;
  barras.className = 'barras ' + fuerza.clase;
}

rango.addEventListener('input', function () {
  valorLongitud.textContent = rango.value;
  actualizarFuerza();
});

for (const clave in casillas) {
  casillas[clave].addEventListener('change', actualizarFuerza);
}

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const opciones = leerOpciones();
  if (contarTipos(opciones) === 0) {
    error.textContent = 'Elige al menos una opción.';
    return;
  }
  error.textContent = '';

  password.textContent = generarPassword(Number(rango.value), opciones);
  password.classList.remove('vacio');
  mensajeCopiado.textContent = '';
});

botonCopiar.addEventListener('click', function () {
  if (password.classList.contains('vacio')) {
    mensajeCopiado.textContent = 'Primero genera una contraseña';
    return;
  }

  navigator.clipboard.writeText(password.textContent).then(function () {
    mensajeCopiado.textContent = '¡COPIADO!';
  });
});

actualizarFuerza();
