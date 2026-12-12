# ALEJANDRO · Módulo 08 / Module 08
## Funciones, módulos y errores / Functions, modules and errors
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Parámetros / Parameters;Validación / Validation;Función / Function;Resultado o error / Result or error](disenos/modulo-08.svg)

# Español
## Fundamentos
Una función agrupa una operación reutilizable con parámetros y resultado. Valida entradas, distingue errores esperados de fallos inesperados y captura excepciones específicas. Un módulo organiza funciones relacionadas; importar un módulo puede ejecutar instrucciones de nivel superior.

## Caso original
Una aplicación ficticia calcula el costo por unidad. La cantidad cero no admite división; cantidades negativas tampoco son válidas en este modelo. La función debe informar el error en lugar de inventar un resultado.

## Laboratorio guiado
Ejecuta el ejemplo con Python 3. Predice 20.0 y dos mensajes de error. Extrae la función a costs.py e impórtala desde otro archivo de práctica. Añade un caso con 120 y 4; resultado esperado 30.0. Comprueba que importar el módulo no produzca mensajes inesperados.

```
def unit_cost(total, quantity):
    if quantity <= 0:
        raise ValueError('Quantity must be positive')
    return total / quantity

for quantity in (5, 0, -2):
    try:
        print(unit_cost(100, quantity))
    except ValueError as error:
        print(error)
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
**1. ¿Qué debe hacer la función ante cantidad cero?**

- A) Devolver un precio ficticio.
- B) Informar un error en vez de inventar un resultado.
- C) Dividir por cero sin validación.

**Correcta: B.** Informar un error en vez de inventar un resultado.

**Repasa:** módulo 08, apartado Caso original.

**2. ¿Por qué capturar ValueError en vez de ocultar todas las excepciones?**

- A) Para ocultar errores inesperados.
- B) Para evitar validar entradas.
- C) Para manejar el error previsto sin esconder otros fallos.

**Correcta: C.** Para manejar el error previsto sin esconder otros fallos.

**Repasa:** módulo 08, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos funciones, módulos y errores. Una función agrupa una operación reutilizable con parámetros y resultado. Valida entradas, distingue errores esperados de fallos inesperados y captura excepciones específicas. Un módulo organiza funciones relacionadas; importar un módulo puede ejecutar instrucciones de nivel superior. Considera este caso: Una aplicación ficticia calcula el costo por unidad. La cantidad cero no admite división; cantidades negativas tampoco son válidas en este modelo. La función debe informar el error en lugar de inventar un resultado. Ahora realiza el laboratorio: Ejecuta el ejemplo con Python 3. Predice 20.0 y dos mensajes de error. Extrae la función a costs.py e impórtala desde otro archivo de práctica. Añade un caso con 120 y 4; resultado esperado 30.0. Comprueba que importar el módulo no produzca mensajes inesperados. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Contratos de funciones
Define el dominio de entrada, la salida y las excepciones esperadas. Para un costo unitario, especifica si aceptas decimales y cómo tratas cantidades inválidas. Separa la función de la presentación de resultados.

**Laboratorio complementario:** Prueba unit_cost con (120,4), (0,5), (100,0). Los resultados esperados son 30.0, 0.0 y ValueError. Añade una prueba para texto y decide si debe rechazarse explícitamente. No confundas la política elegida con el comportamiento ya implementado.

**Autoevaluación con respuesta:** ¿Por qué separar cálculo e impresión? Para reutilizar y probar el resultado sin depender de la interfaz.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en contratos de funciones. Define el dominio de entrada, la salida y las excepciones esperadas. Para un costo unitario, especifica si aceptas decimales y cómo tratas cantidades inválidas. Separa la función de la presentación de resultados. Ahora realiza el laboratorio: Prueba unit_cost con (120,4), (0,5), (100,0). Los resultados esperados son 30.0, 0.0 y ValueError. Añade una prueba para texto y decide si debe rechazarse explícitamente. No confundas la política elegida con el comportamiento ya implementado. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

# American English
## Foundations
A function groups a reusable operation with parameters and a result. Validate inputs, distinguish expected errors from unexpected failures, and catch specific exceptions. A module organizes related functions; importing it may execute top-level statements.

## Original case
A fictional application calculates unit cost. Zero quantity cannot be used for division; negative quantities are also invalid in this model. The function should report an error rather than fabricate a result.

## Guided lab
Run the example using Python 3. Predict 20.0 and two error messages. Move the function to costs.py and import it from another practice file. Add a case with 120 and 4; expected result 30.0. Check that importing the module does not produce unexpected output.

```
def unit_cost(total, quantity):
    if quantity <= 0:
        raise ValueError('Quantity must be positive')
    return total / quantity

for quantity in (5, 0, -2):
    try:
        print(unit_cost(100, quantity))
    except ValueError as error:
        print(error)
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
**1. What should the function do when quantity is zero?**

- A) Return a fictional price.
- B) Report an error rather than invent a result.
- C) Divide by zero without validation.

**Correct: B.** Report an error rather than invent a result.

**Review:** module 08, section Original case.

**2. Why catch ValueError instead of hiding every exception?**

- A) To hide unexpected errors.
- B) To avoid validating inputs.
- C) To handle the expected error without concealing other failures.

**Correct: C.** To handle the expected error without concealing other failures.

**Review:** module 08, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study functions, modules and errors. A function groups a reusable operation with parameters and a result. Validate inputs, distinguish expected errors from unexpected failures, and catch specific exceptions. A module organizes related functions; importing it may execute top-level statements. Consider this case: A fictional application calculates unit cost. Zero quantity cannot be used for division; negative quantities are also invalid in this model. The function should report an error rather than fabricate a result. Now complete the lab: Run the example using Python 3. Predict 20.0 and two error messages. Move the function to costs.py and import it from another practice file. Add a case with 120 and 4; expected result 30.0. Check that importing the module does not produce unexpected output. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Function contracts
Define the input domain, output, and expected exceptions. For unit cost, specify whether decimals are accepted and how invalid quantities are handled. Separate the function from result presentation.

**Additional lab:** Test unit_cost with (120,4), (0,5), (100,0). Expected outcomes are 30.0, 0.0, and ValueError. Add a text-input test and decide whether to reject it explicitly. Do not confuse a selected policy with implemented behavior.

**Self-assessment with answer:** Why separate calculation and printing? To reuse and test results independently of the interface.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore function contracts. Define the input domain, output, and expected exceptions. For unit cost, specify whether decimals are accepted and how invalid quantities are handled. Separate the function from result presentation. Now complete the lab: Test unit_cost with (120,4), (0,5), (100,0). Expected outcomes are 30.0, 0.0, and ValueError. Add a text-input test and decide whether to reject it explicitly. Do not confuse a selected policy with implemented behavior. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
