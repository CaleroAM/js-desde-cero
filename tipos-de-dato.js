// Proyecto 1 - Introducción a JavaScript
// Imprime en consola el tipo de dato de distintos valores usando typeof.

console.log('--- Valores del ejercicio ---');
console.log(42, '->', typeof 42);                       // number
console.log('Veinticinco', '->', typeof 'Veinticinco'); // string
console.log(-666, '->', typeof -666);                   // number (los negativos también son number)
console.log(true, '->', typeof true);                   // boolean
console.log(0, '->', typeof 0);                         // number
console.log("''", '->', typeof '');                     // string (un texto vacío sigue siendo string)
console.log(null, '->', typeof null);                   // object (error histórico de JS: null NO es un objeto)
console.log(undefined, '->', typeof undefined);         // undefined
// FALSE (en mayúsculas) no es un booleano: JS distingue mayúsculas y minúsculas.
// Como FALSE no es una variable declarada, typeof devuelve 'undefined'.
console.log('FALSE', '->', typeof FALSE);               // undefined

console.log('--- Mis propios ejemplos ---');
console.log(3.1416, '->', typeof 3.1416);               // number (no hay tipo distinto para decimales)
console.log(NaN, '->', typeof NaN);                     // number (NaN = "Not a Number", pero es number)
console.log('42', '->', typeof '42');                   // string (entre comillas es texto)
console.log(false, '->', typeof false);                 // boolean (en minúsculas sí es booleano)
console.log(10n, '->', typeof 10n);                     // bigint (enteros muy grandes)
console.log(Symbol('id'), '->', typeof Symbol('id'));   // symbol
console.log([1, 2, 3], '->', typeof [1, 2, 3]);         // object (los arreglos son objetos)
console.log({ nombre: 'Ana' }, '->', typeof { nombre: 'Ana' }); // object
console.log('función', '->', typeof function () {});    // function
