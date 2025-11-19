// Condicionales en Javascript

/* 

if (condicion) {
    codigo
}

if (condicion) {
    codigo
} else {
    codigo
}

if (condicion) {
    codigo
} else if (condicion){
    codigo
} else {
    codigo    
}

switch(key){
    case value: 
        codigo
        break;
    default: 
        codigo
        break;
}

variable = condicion ? verdadero : falso

Operadores Logicos:

and = &&
or = ||
not = !

*/

if (a > b){
    console.log("A es mayor que B")
}

if (a > b){
    console.log("A es mayor que B")
} else {
    console.log("B es mayor que A")
}

if (a > b && a > c){
    console.log("El mayor es A")
} else if (b > c){
    console.log("El mayor es B")
} else {
    console.log("El mayor es C")
}

let esMayor = edad >= 18 ? true : false


if (!users){
    console.log("sin datos")
}

if (a || b){
    console.log("A o B")
}