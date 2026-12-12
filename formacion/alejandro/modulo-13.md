# ALEJANDRO · Módulo 13 / Module 13
## Integración continua / Continuous integration
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Cambio / Change;Compilar / Compile;Probar / Test;Aprobar / Approve](disenos/modulo-13.svg)

# Español
## Fundamentos
La integración continua ejecuta verificaciones repetibles cuando cambia el código. Una canalización debe definir disparador, entorno, comandos, resultados y permisos. Una prueba fallida debe bloquear la promoción hasta revisión. Practica primero localmente.

## Caso original
Una modificación de inventario cambia una condición y provoca una prueba fallida. El resultado de CI debe mostrar el fallo y conservar el contexto, no desplegar automáticamente una versión defectuosa.

## Laboratorio guiado
Utiliza test_stock.py del módulo 10. Ejecuta los comandos con el mismo intérprete; si la compilación falla, no continúes. En una copia cambia el resultado esperado de 5 a 6 y comprueba que la prueba falla. Restaura la copia y repite. Diseña una canalización conceptual: cambio, prueba, revisión, aprobación.

```
# Local verification sequence; execute separately
python -m compileall -q test_stock.py
python -m unittest test_stock
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
**1. ¿Qué hacer si CI detecta una prueba fallida?**

- A) Mostrar el fallo y conservar contexto; detener la promoción.
- B) Desplegar automáticamente la versión.
- C) Borrar el registro de error.

**Correcta: A.** Mostrar el fallo y conservar contexto; detener la promoción.

**Repasa:** módulo 13, apartado Caso original.

**2. ¿Compilar código demuestra que su lógica es correcta?**

- A) Sí, siempre.
- B) No; las pruebas de comportamiento son necesarias.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No; las pruebas de comportamiento son necesarias.

**Repasa:** módulo 13, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos integración continua. La integración continua ejecuta verificaciones repetibles cuando cambia el código. Una canalización debe definir disparador, entorno, comandos, resultados y permisos. Una prueba fallida debe bloquear la promoción hasta revisión. Practica primero localmente. Considera este caso: Una modificación de inventario cambia una condición y provoca una prueba fallida. El resultado de CI debe mostrar el fallo y conservar el contexto, no desplegar automáticamente una versión defectuosa. Ahora realiza el laboratorio: Utiliza test_stock.py del módulo 10. Ejecuta los comandos con el mismo intérprete; si la compilación falla, no continúes. En una copia cambia el resultado esperado de 5 a 6 y comprueba que la prueba falla. Restaura la copia y repite. Diseña una canalización conceptual: cambio, prueba, revisión, aprobación. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Compuerta de integración
Una comprobación automática necesita entradas conocidas, entorno definido y códigos de salida verificables. Separa compilación, pruebas y revisión. Una canalización que continúa tras un fallo puede publicar resultados inválidos. No necesitas un proveedor remoto para practicar el principio.

**Laboratorio complementario:** En una copia local, ejecuta las pruebas correctas y registra su código de salida; introduce un fallo deliberado en una expectativa y repite. Diseña una tabla con estado de compilación, pruebas, decisión y evidencia. La regla debe detener promoción cuando alguna comprobación obligatoria falle.

**Autoevaluación con respuesta:** ¿Una canalización diseñada es una canalización ejecutada? No; requiere evidencia de una ejecución.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en compuerta de integración. Una comprobación automática necesita entradas conocidas, entorno definido y códigos de salida verificables. Separa compilación, pruebas y revisión. Una canalización que continúa tras un fallo puede publicar resultados inválidos. No necesitas un proveedor remoto para practicar el principio. Ahora realiza el laboratorio: En una copia local, ejecuta las pruebas correctas y registra su código de salida; introduce un fallo deliberado en una expectativa y repite. Diseña una tabla con estado de compilación, pruebas, decisión y evidencia. La regla debe detener promoción cuando alguna comprobación obligatoria falle. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

# American English
## Foundations
Continuous integration runs repeatable checks when code changes. A pipeline defines trigger, environment, commands, results, and permissions. A failed test should block promotion until reviewed. Practice locally first.

## Original case
An inventory change alters a condition and causes a test failure. CI should report the failure and retain context rather than automatically deploy a faulty version.

## Guided lab
Use test_stock.py from module 10. Run commands with the same interpreter; if compilation fails, stop. In a copy change the expected result from 5 to 6 and confirm the test fails. Restore the copy and repeat. Design a conceptual pipeline: change, test, review, approval.

```
# Local verification sequence; execute separately
python -m compileall -q test_stock.py
python -m unittest test_stock
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
**1. What should CI do when a test fails?**

- A) Show the failure and retain context; stop promotion.
- B) Automatically deploy the version.
- C) Delete the error record.

**Correct: A.** Show the failure and retain context; stop promotion.

**Review:** module 13, section Original case.

**2. Does compiling code demonstrate correct logic?**

- A) Yes, always.
- B) No; behavior tests are needed.
- C) Yes, without further verification.

**Correct: B.** No; behavior tests are needed.

**Review:** module 13, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study continuous integration. Continuous integration runs repeatable checks when code changes. A pipeline defines trigger, environment, commands, results, and permissions. A failed test should block promotion until reviewed. Practice locally first. Consider this case: An inventory change alters a condition and causes a test failure. CI should report the failure and retain context rather than automatically deploy a faulty version. Now complete the lab: Use test_stock.py from module 10. Run commands with the same interpreter; if compilation fails, stop. In a copy change the expected result from 5 to 6 and confirm the test fails. Restore the copy and repeat. Design a conceptual pipeline: change, test, review, approval. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Integration gate
An automated check needs known inputs, a defined environment, and verifiable exit codes. Separate compilation, testing, and review. A pipeline that continues after failure can publish invalid results. A remote provider is not required to practice the principle.

**Additional lab:** In a local copy, run correct tests and record their exit code; deliberately introduce a failing expectation and rerun. Design a table with compilation status, tests, decision, and evidence. The rule must stop promotion if any mandatory check fails.

**Self-assessment with answer:** Is a designed pipeline an executed pipeline? No; run evidence is required.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore integration gate. An automated check needs known inputs, a defined environment, and verifiable exit codes. Separate compilation, testing, and review. A pipeline that continues after failure can publish invalid results. A remote provider is not required to practice the principle. Now complete the lab: In a local copy, run correct tests and record their exit code; deliberately introduce a failing expectation and rerun. Design a table with compilation status, tests, decision, and evidence. The rule must stop promotion if any mandatory check fails. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
