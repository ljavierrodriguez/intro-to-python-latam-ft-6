# Ciclos en Python

""" 

for in 

for valor in coleccion:
    codigo

for in range

for valor in range(start = 0, stop, step = 1): start opcional, stop = obligatorio, step = opcional
     codigo

while condicion:
    codigo

"""

for x in range(1, 11):
    print(x) # 1 2 3 4 ... 10
    
nombres = ["Hugo", "Paco", "Luis"]

for nombre in nombres:
    print(nombre)
    
for i in range(0, len(nombres), 2):
    print(i) # 0 1 2
    print(nombres[i]) # Hugo Paco Luis
    
    
num = 1
while num <= 10:
    print(num)
    # num = num + 1
    num += 1
    
indice = 0
while indice < len(nombres):
    print(nombres[indice])
    indice += 1
    
    

numeros = [10, 22, 4, 32, 5]

resultado = list(filter(lambda num : num % 2 == 0))
print(resultado) # 10, 22, 4, 32

resultado2 = list(map(lambda num : num**2))
print(resultado2)