# Funciones en Python

""" 

Funcion Declarativa:

def nombre_funcion(params1, params2, ...):
    codigo
    
    
Funcion Lambda:

nombre_funcion = lambda param1, param2 : retorno


"""

def sumar(a, b):
    return a + b

restar = lambda a, b : a - b

print(sumar(10, 10))
print(restar(20, 6))

# 1. Parametros Posicionales:

def sumar(a, b):
    return a + b
#      a, b
sumar(10, 10)

# 2. Parametros con valores por defecto

def saludar(nombre="Usuario"):
    return f"Hola, {nombre}"

saludar() # Hola, Usuario
saludar("Luis") # Hola, Luis

# 3. Parametros Keyword:

def informacion(nombre, apellido, ciudad):
    return f"Hola soy {nombre} {apellido} y vivo en {ciudad}"

informacion(ciudad="Santiago", nombre="Luis", apellido="Rodriguez") 
# Hola soy Luis Rodriguez y vivo en Santiago

# 4. Empaquetamiento de Parametros

def totalizar(*args):
    return sum(args)

print(totalizar(1, 2, 3, 4, 5, 6))

# 5. Empaquetamiento de Parametros Keywords
def informacion_personal(**kargs):
    return f"Hola soy {kargs["nombre"]} tengo {kargs["edad"]} años de edad y vivo en {kargs["ciudad"]}"

print(informacion_personal(nombre="John", edad=30, ciudad="Madrid"))
# Hola soy John tengo 30 años de edad y vivo en Madrid