# Condicionales en Python
""" 

if condicion:
    codigo

if condicion:
    codigo
else:
    codigo


if condicion:
    codigo
elif codicion:
    codigo
else:
    codigo

variable = valorVerdadero if condicion else valorFalso

Operadores Logicos

and = and
or = or
not = not

"""

if a > b:
    print("A es mayor que B")

if a > b:
    print("A es mayor que B")
else:
    print("B es mayor que A")


if a > b and a > c:
    print("El mayor es A")
elif b > c:
    print("El mayor es B")
else:
    print("El mayor es C")



if not users:
    print("Sin datos")

if a or b:
    print("a o b")