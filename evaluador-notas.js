// Proyecto 2 - Evaluador de notas con mensajes personalizados

// Nota aleatoria entre 0 y 100
let nota = Math.floor(Math.random() * 101);

if (nota) {
  // nota es truthy (mayor que 0)
  if (nota >= 90) {
    console.log('Sacaste ' + nota + ': aprobaste con Excelente');
  } else if (nota >= 75) {
    console.log('Sacaste ' + nota + ': aprobaste con Bien');
  } else if (nota >= 60) {
    console.log('Sacaste ' + nota + ': aprobaste con Suficiente');
  } else {
    console.log('Sacaste ' + nota + ': no aprobaste');
  }
} else {
  // 0 es falsy, por eso cae aquí
  console.log('Sacaste 0: no aprobaste');
}

// Pruebas con distintos valores
let pruebas = [45, 60, 75, 90, 100, 0];

for (let i = 0; i < pruebas.length; i++) {
  let n = pruebas[i];
  let mensaje;

  if (n >= 90) {
    mensaje = 'Excelente';
  } else if (n >= 75) {
    mensaje = 'Bien';
  } else if (n >= 60) {
    mensaje = 'Suficiente';
  } else {
    mensaje = 'No aprobado';
  }

  console.log('Nota ' + n + ' -> ' + mensaje);
}
