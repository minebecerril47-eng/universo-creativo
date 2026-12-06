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
¿Una automatización debe corregir datos ambiguos sin revisión? No; debe señalar excepciones.

Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos automatización con python. Una automatización transforma entradas bajo reglas explícitas. Diseña operaciones repetibles, registro de incidencias, modo de simulación y revisión antes de modificar archivos. Evita procesar información privada o ejecutar acciones externas sin autorización. Considera este caso: Tres registros ficticios tienen estados listo, pendiente y listo. Un resumen debe contar dos listos y uno pendiente; un estado desconocido se señala, no se convierte silenciosamente. Ahora realiza el laboratorio: Ejecuta el código sin conectar cuentas ni archivos reales. Espera ready: 2, pending: 1 y revisión de fila 4. Añade un registro vacío y verifica que se señale. Documenta cómo aplicarías el reporte a un CSV de prueba sin modificarlo. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. POLO revisará tus evidencias. No es necesario contratar servicios de pago para esta práctica».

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
Should automation correct ambiguous data without review? No; flag exceptions.

POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study python automation. Automation transforms inputs under explicit rules. Design repeatable operations, issue logging, dry runs, and review before modifying files. Avoid processing private information or performing external actions without authorization. Consider this case: Three fictional records have statuses ready, pending, and ready. A summary should count two ready and one pending; an unknown status is flagged, not silently converted. Now complete the lab: Run without connecting accounts or real files. Expect ready: 2, pending: 1 and review row 4. Add a blank record and check that it is flagged. Document how you would apply the report to a test CSV without modifying it. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. POLO will review your evidence. Paid services are not required for this exercise.”

Material inicial original. Ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, expanded instruction, comprehensive review, and video production pending.
