// Ciclos en Javascript

/* 

for(iterador; condicion; incremento){
    codigo
}

for(indice in coleccion){
    codigo
}

for(valor of coleccion){
    codigo
}

while (condicion){
    codigo
}

*/

for(let i = 1; i <= 10; i++){
    console.log(i) // 1 2 3 4 5 6 ... 10
}

let nombres = ["Hugo", "Paco", "Luis"]

for(let i = 0; i < nombres.length; i++){
    console.log(nombres[i]) // Hugo Paco Luis
}

for(indice in nombres){
    console.log(indice) // 0 1 2
    console.log(nombres[indice]) // Hugo Paco Luis
}

for(nombre of nombres){
    console.log(nombres) // Hugo Paco Luis
}

let num = 1;
while(num <= 10){
    console.log(num)
    num += 1
}


let numeros = [10, 22, 4, 32, 5]

let resultado = numeros.filter((num) => num % 2 === 0)

let resultado2 = numeros.map((num) => num**2)