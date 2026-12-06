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
¿Compilar código demuestra que su lógica es correcta? No; las pruebas de comportamiento son necesarias.

Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos integración continua. La integración continua ejecuta verificaciones repetibles cuando cambia el código. Una canalización debe definir disparador, entorno, comandos, resultados y permisos. Una prueba fallida debe bloquear la promoción hasta revisión. Practica primero localmente. Considera este caso: Una modificación de inventario cambia una condición y provoca una prueba fallida. El resultado de CI debe mostrar el fallo y conservar el contexto, no desplegar automáticamente una versión defectuosa. Ahora realiza el laboratorio: Utiliza test_stock.py del módulo 10. Ejecuta los comandos con el mismo intérprete; si la compilación falla, no continúes. En una copia cambia el resultado esperado de 5 a 6 y comprueba que la prueba falla. Restaura la copia y repite. Diseña una canalización conceptual: cambio, prueba, revisión, aprobación. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. POLO revisará tus evidencias. No es necesario contratar servicios de pago para esta práctica».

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
Does compiling code demonstrate correct logic? No; behavior tests are needed.

POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study continuous integration. Continuous integration runs repeatable checks when code changes. A pipeline defines trigger, environment, commands, results, and permissions. A failed test should block promotion until reviewed. Practice locally first. Consider this case: An inventory change alters a condition and causes a test failure. CI should report the failure and retain context rather than automatically deploy a faulty version. Now complete the lab: Use test_stock.py from module 10. Run commands with the same interpreter; if compilation fails, stop. In a copy change the expected result from 5 to 6 and confirm the test fails. Restore the copy and repeat. Design a conceptual pipeline: change, test, review, approval. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. POLO will review your evidence. Paid services are not required for this exercise.”

Material inicial original. Ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, expanded instruction, comprehensive review, and video production pending.
