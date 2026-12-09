// Proyecto 3 - Clasificación de frutas con arreglos y ciclos

let frutas = ['manzana', 'plátano', 'manzana', 'naranja', 'fresa', 'plátano', 'manzana', 'naranja', 'mango'];

// Versión con for
let conteo = {};

for (let i = 0; i < frutas.length; i++) {
  let fruta = frutas[i];
  if (conteo[fruta]) {
    conteo[fruta] = conteo[fruta] + 1;
  } else {
    conteo[fruta] = 1;
  }
}

console.log('--- Conteo con for ---');
for (let fruta in conteo) {
  console.log(fruta + ': ' + conteo[fruta]);
}

// Versión con while
let conteoWhile = {};
let j = 0;

while (j < frutas.length) {
  let fruta = frutas[j];
  if (conteoWhile[fruta]) {
    conteoWhile[fruta]++;
  } else {
    conteoWhile[fruta] = 1;
  }
  j++;
}

console.log('--- Conteo con while ---');
for (let fruta in conteoWhile) {
  console.log(fruta + ': ' + conteoWhile[fruta]);
}
