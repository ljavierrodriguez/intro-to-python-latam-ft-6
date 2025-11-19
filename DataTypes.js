// Tipos de Datos en JavaScript
/* 

Primitivos:

String
Number
Boolean
Undefined
Null
BigInt
Symbol

Referencia:

Array
Object
Function
Date
RegExp

*/

let nombre = 'John';
let apellido = "Doe"
let direccion = `Direccion: `;

let edad = 10
let temp = -2.6

let peso;
let users = null;

let activo = true;
let abierto = false;

let entero = BigInt(55555555332342343423423)

let numeros = [1, 2, 3, 4]
let persona = {
    nombre: 'John',
    apellido: 'Doe'
}

function sumar(a, b){
    return a + b
}

let data = new Date()

let soloLetras = /^[a-zA-Z]+$/