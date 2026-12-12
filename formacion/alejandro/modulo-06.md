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
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica.

**1. ¿Cuál es la suma de 3, 0 y 5?**

- A) 5.
- B) 3.
- C) 8.

**Correcta: C.** 8.

**Repasa:** módulo 06, apartado Caso original.

**2. ¿Cuál es la suma de una lista vacía con sum?**

- A) Cero.
- B) Uno.
- C) No existe resultado.

**Correcta: A.** Cero.

**Repasa:** módulo 06, apartado Objetivo y fundamentos / Laboratorio guiado.


Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de fundamentos de python. Python utiliza variables para referirse a valores; los tipos determinan operaciones compatibles. Las condiciones seleccionan ramas y los bucles repiten tareas. Separa entrada, transformación y salida; prueba casos normales y límites. Analicemos un caso: Un inventario ficticio tiene cantidades 3, 0 y 5. El programa suma 8 y cuenta dos productos con existencias positivas. El cero no es un error por sí mismo. Ahora realiza este laboratorio: Ejecuta el código en Python 3, cambia la lista a [0, 2, 4] y predice salida 6 y 2. Prueba una lista vacía: 0 y 0. Registra resultados realmente observados. Salida esperada: 8 y 2 en líneas separadas. No se afirma que el código se haya ejecutado en el entorno del alumno. Pausa para registrar los resultados. Con los criterios de Polo, revisa tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».


## Ampliación didáctica · Validación de cantidades
Los datos pueden contener valores fuera del dominio. Para este ejercicio acepta solo enteros no negativos, excluyendo booleanos. No sustituyas datos inválidos por cero sin una regla explícita.

**Laboratorio adicional:** Prueba [3, 0, 5], [], [2, -1] y [True, 4]. Predice totales 8 y 0 para los dos primeros y rechazo para los dos últimos. Diseña la comprobación con type(q) is int and q >= 0.

**Autoevaluación:** ¿Un dato faltante equivale a cero? No; distingue ausencia de cantidad válida.

### Guion complementario
[Mostrar el entorno de práctica y la lámina. Pausar para registrar una predicción.] «Profundicemos en validación de cantidades. Los datos pueden contener valores fuera del dominio. Para este ejercicio acepta solo enteros no negativos, excluyendo booleanos. No sustituyas datos inválidos por cero sin una regla explícita. Realiza el siguiente laboratorio: Prueba [3, 0, 5], [], [2, -1] y [True, 4]. Predice totales 8 y 0 para los dos primeros y rechazo para los dos últimos. Diseña la comprobación con type(q) is int and q >= 0. Registra tu evidencia y explica las diferencias. No declares una prueba exitosa sin ejecutarla».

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
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data.

**1. What is the sum of 3, 0, and 5?**

- A) 5.
- B) 3.
- C) 8.

**Correct: C.** 8.

**Review:** module 06, section Original case.

**2. What is the sum of an empty list with sum?**

- A) Zero.
- B) One.
- C) There is no result.

**Correct: A.** Zero.

**Review:** module 06, section Objective and foundations / Guided lab.


POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on python fundamentals. Python uses variables to refer to values; types determine compatible operations. Conditions select branches and loops repeat tasks. Separate input, transformation, and output; test normal and boundary cases. Consider this case: A fictional inventory has quantities 3, 0, and 5. The program totals 8 and counts two products with positive stock. Zero is not inherently an error. Now complete the lab: Run the code in Python 3, change the list to [0, 2, 4], and predict output 6 and 2. Test an empty list: 0 and 0. Record actually observed results. Expected output: 8 and 2 on separate lines. No claim is made that code ran in the learner's environment. Pause to record your results. Use Polo’s criteria to review your method, evidence, and safety. You do not need to purchase services for this exercise.”


## Extended lesson · Quantity validation
Data may contain out-of-domain values. For this exercise accept only nonnegative integers, excluding booleans. Do not replace invalid data with zero without an explicit rule.

**Additional lab:** Test [3, 0, 5], [], [2, -1], and [True, 4]. Predict totals 8 and 0 for the first two and rejection for the last two. Design the check using type(q) is int and q >= 0.

**Self-assessment:** Does missing data equal zero? No; distinguish absence from a valid quantity.

### Additional teaching script
[Show the practice environment and illustration. Pause to record a prediction.] “Let's explore quantity validation. Data may contain out-of-domain values. For this exercise accept only nonnegative integers, excluding booleans. Do not replace invalid data with zero without an explicit rule. Complete the following lab: Test [3, 0, 5], [], [2, -1], and [True, 4]. Predict totals 8 and 0 for the first two and rejection for the last two. Design the check using type(q) is int and q >= 0. Record evidence and explain differences. Do not declare a test successful without running it.”

Material original; ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, comprehensive review, and video production pending.
