# ALEJANDRO · Módulo 11 / Module 11
## Automatización con Python / Python automation
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Entradas / Inputs;Reglas / Rules;Simulación / Dry run;Reporte / Report](disenos/modulo-11.svg)

# Español
## Fundamentos
Una automatización transforma entradas bajo reglas explícitas. Diseña operaciones repetibles, registro de incidencias, modo de simulación y revisión antes de modificar archivos. Evita procesar información privada o ejecutar acciones externas sin autorización.

## Caso original
Tres registros ficticios tienen estados listo, pendiente y listo. Un resumen debe contar dos listos y uno pendiente; un estado desconocido se señala, no se convierte silenciosamente.

## Laboratorio guiado
Ejecuta el código sin conectar cuentas ni archivos reales. Espera ready: 2, pending: 1 y revisión de fila 4. Añade un registro vacío y verifica que se señale. Documenta cómo aplicarías el reporte a un CSV de prueba sin modificarlo.

```
from collections import Counter

records = ['ready', 'pending', 'ready', 'unknown']
allowed = {'ready', 'pending'}
counts = Counter(value for value in records if value in allowed)
issues = [index for index, value in enumerate(records, 1) if value not in allowed]
print(dict(counts))
print('Review rows:', issues)
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
**1. ¿Qué hacer con un estado desconocido?**

- A) Convertirlo siempre en listo.
- B) Señalarlo en vez de convertirlo silenciosamente.
- C) Ignorarlo sin registro.

**Correcta: B.** Señalarlo en vez de convertirlo silenciosamente.

**Repasa:** módulo 11, apartado Caso original.

**2. ¿Una automatización debe corregir datos ambiguos sin revisión?**

- A) Sí, siempre.
- B) Sí, sin comprobación adicional.
- C) No; debe señalar excepciones.

**Correcta: C.** No; debe señalar excepciones.

**Repasa:** módulo 11, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos automatización con python. Una automatización transforma entradas bajo reglas explícitas. Diseña operaciones repetibles, registro de incidencias, modo de simulación y revisión antes de modificar archivos. Evita procesar información privada o ejecutar acciones externas sin autorización. Considera este caso: Tres registros ficticios tienen estados listo, pendiente y listo. Un resumen debe contar dos listos y uno pendiente; un estado desconocido se señala, no se convierte silenciosamente. Ahora realiza el laboratorio: Ejecuta el código sin conectar cuentas ni archivos reales. Espera ready: 2, pending: 1 y revisión de fila 4. Añade un registro vacío y verifica que se señale. Documenta cómo aplicarías el reporte a un CSV de prueba sin modificarlo. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Repetibilidad y excepciones
Un resumen que no altera entradas puede repetirse sin duplicar cambios. Una automatización que escribe necesita reglas de identificación, control de duplicados y autorización. Separa errores de validación de errores de lectura o ejecución.

**Laboratorio complementario:** Usa la lista de estados del módulo y ejecuta dos veces el mismo resumen. Debe producir conteos iguales sin escribir archivos. Añade un estado vacío y registra las filas 4 y 5 como pendientes de revisión. Diseña un modo de simulación para una futura versión que escriba reportes.

**Autoevaluación con respuesta:** ¿Repetir una tarea que envía mensajes garantiza que no se dupliquen? No; se requieren controles específicos.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en repetibilidad y excepciones. Un resumen que no altera entradas puede repetirse sin duplicar cambios. Una automatización que escribe necesita reglas de identificación, control de duplicados y autorización. Separa errores de validación de errores de lectura o ejecución. Ahora realiza el laboratorio: Usa la lista de estados del módulo y ejecuta dos veces el mismo resumen. Debe producir conteos iguales sin escribir archivos. Añade un estado vacío y registra las filas 4 y 5 como pendientes de revisión. Diseña un modo de simulación para una futura versión que escriba reportes. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

# American English
## Foundations
Automation transforms inputs under explicit rules. Design repeatable operations, issue logging, dry runs, and review before modifying files. Avoid processing private information or performing external actions without authorization.

## Original case
Three fictional records have statuses ready, pending, and ready. A summary should count two ready and one pending; an unknown status is flagged, not silently converted.

## Guided lab
Run without connecting accounts or real files. Expect ready: 2, pending: 1 and review row 4. Add a blank record and check that it is flagged. Document how you would apply the report to a test CSV without modifying it.

```
from collections import Counter

records = ['ready', 'pending', 'ready', 'unknown']
allowed = {'ready', 'pending'}
counts = Counter(value for value in records if value in allowed)
issues = [index for index, value in enumerate(records, 1) if value not in allowed]
print(dict(counts))
print('Review rows:', issues)
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
**1. What should happen to an unknown status?**

- A) Always convert it to ready.
- B) Flag it rather than silently convert it.
- C) Ignore it without recording it.

**Correct: B.** Flag it rather than silently convert it.

**Review:** module 11, section Original case.

**2. Should automation correct ambiguous data without review?**

- A) Yes, always.
- B) Yes, without further verification.
- C) No; flag exceptions.

**Correct: C.** No; flag exceptions.

**Review:** module 11, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study python automation. Automation transforms inputs under explicit rules. Design repeatable operations, issue logging, dry runs, and review before modifying files. Avoid processing private information or performing external actions without authorization. Consider this case: Three fictional records have statuses ready, pending, and ready. A summary should count two ready and one pending; an unknown status is flagged, not silently converted. Now complete the lab: Run without connecting accounts or real files. Expect ready: 2, pending: 1 and review row 4. Add a blank record and check that it is flagged. Document how you would apply the report to a test CSV without modifying it. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Repeatability and exceptions
A summary that does not change inputs can be repeated without duplicating changes. Automation that writes needs identification rules, duplicate controls, and authorization. Separate validation errors from reading or execution failures.

**Additional lab:** Use the module's status list and run the same summary twice. It should produce equal counts without writing files. Add a blank status and flag rows 4 and 5 for review. Design a dry-run mode for a future report-writing version.

**Self-assessment with answer:** Does repeating a message-sending task guarantee no duplicates? No; specific controls are required.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore repeatability and exceptions. A summary that does not change inputs can be repeated without duplicating changes. Automation that writes needs identification rules, duplicate controls, and authorization. Separate validation errors from reading or execution failures. Now complete the lab: Use the module's status list and run the same summary twice. It should produce equal counts without writing files. Add a blank status and flag rows 4 and 5 for review. Design a dry-run mode for a future report-writing version. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
