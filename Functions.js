// Funciones en JavaScript

/* 

Funciones Declarativas:

funcion nombreFuncion(params1, params2, ...){
    codigo
}

Funciones Expresivas:

const nombreFuncion = function(params1, params2, ...){
    codigo
}


Funciones Flechas

const nombreFuncion = (param1, param2, ...) => retorno 



*/

function sumar(a, b){
    return a + b
}

const restar = function(a, b){
    return a - b
}

const multiplicar = (a, b) => a * b


console.log(sumar(10, 10))
console.log(restar(34, 21))
console.log(multiplicar(10, 10))


function totalizar(...valores){
    return valores.reduce((total, valor) => total + valor, 0)
}

console.log(totalizar(1, 20, 32, 12, 43, 29))