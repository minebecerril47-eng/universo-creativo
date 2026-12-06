# ALEJANDRO · Módulo 06 / Module 06
## Fundamentos de Python / Python fundamentals
MINERVA B. ESCORZA · UNIVERSO CREATIVO

![Entrada / Input;Condición / Condition;Cálculo / Calculation;Salida / Output](disenos/modulo-06.svg)

# Español
## Objetivo y fundamentos
Python utiliza variables para referirse a valores; los tipos determinan operaciones compatibles. Las condiciones seleccionan ramas y los bucles repiten tareas. Separa entrada, transformación y salida; prueba casos normales y límites.

## Caso original
Un inventario ficticio tiene cantidades 3, 0 y 5. El programa suma 8 y cuenta dos productos con existencias positivas. El cero no es un error por sí mismo.

## Laboratorio guiado
Ejecuta el código en Python 3, cambia la lista a [0, 2, 4] y predice salida 6 y 2. Prueba una lista vacía: 0 y 0. Registra resultados realmente observados.

```
stock = [3, 0, 5]
positive = 0
for quantity in stock:
    if quantity > 0:
        positive += 1
print(sum(stock))
print(positive)
```
Salida esperada: 8 y 2 en líneas separadas. No se afirma que el código se haya ejecutado en el entorno del alumno.

## Evidencia y evaluación
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica. ¿Cuál es la suma de una lista vacía con sum? Cero.

Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de fundamentos de python. Python utiliza variables para referirse a valores; los tipos determinan operaciones compatibles. Las condiciones seleccionan ramas y los bucles repiten tareas. Separa entrada, transformación y salida; prueba casos normales y límites. Analicemos un caso: Un inventario ficticio tiene cantidades 3, 0 y 5. El programa suma 8 y cuenta dos productos con existencias positivas. El cero no es un error por sí mismo. Ahora realiza este laboratorio: Ejecuta el código en Python 3, cambia la lista a [0, 2, 4] y predice salida 6 y 2. Prueba una lista vacía: 0 y 0. Registra resultados realmente observados. Salida esperada: 8 y 2 en líneas separadas. No se afirma que el código se haya ejecutado en el entorno del alumno. Pausa para registrar los resultados. POLO revisará tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».

# American English
## Objective and foundations
Python uses variables to refer to values; types determine compatible operations. Conditions select branches and loops repeat tasks. Separate input, transformation, and output; test normal and boundary cases.

## Original case
A fictional inventory has quantities 3, 0, and 5. The program totals 8 and counts two products with positive stock. Zero is not inherently an error.

## Guided lab
Run the code in Python 3, change the list to [0, 2, 4], and predict output 6 and 2. Test an empty list: 0 and 0. Record actually observed results.

```
stock = [3, 0, 5]
positive = 0
for quantity in stock:
    if quantity > 0:
        positive += 1
print(sum(stock))
print(positive)
```
Expected output: 8 and 2 on separate lines. No claim is made that code ran in the learner's environment.

## Evidence and assessment
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data. What is the sum of an empty list with sum? Zero.

POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on python fundamentals. Python uses variables to refer to values; types determine compatible operations. Conditions select branches and loops repeat tasks. Separate input, transformation, and output; test normal and boundary cases. Consider this case: A fictional inventory has quantities 3, 0, and 5. The program totals 8 and counts two products with positive stock. Zero is not inherently an error. Now complete the lab: Run the code in Python 3, change the list to [0, 2, 4], and predict output 6 and 2. Test an empty list: 0 and 0. Record actually observed results. Expected output: 8 and 2 on separate lines. No claim is made that code ran in the learner's environment. Pause to record your results. POLO will review your method, evidence, and safety. You do not need to purchase services for this exercise.”

Material inicial original; ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, expanded instruction, comprehensive review, and video production pending.
