# ALEJANDRO · Módulo 20 / Module 20
## Respaldo y recuperación / Backup and recovery
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Origen / Source;Copia / Backup;Restauración / Restore;Verificación / Verification](disenos/modulo-20.svg)

# Español
## Fundamentos
Un respaldo es una copia destinada a recuperación. Define qué datos incluye, frecuencia, acceso, retención y prueba de restauración. RPO expresa la pérdida temporal de datos tolerable; RTO, el tiempo objetivo de recuperación. Son objetivos, no garantías.

## Caso original
Un archivo ficticio de inventario se copia a una carpeta temporal y se restaura con otro nombre. Se compara la huella SHA-256 para verificar igualdad de bytes. Esto no valida por sí solo la consistencia de una base de datos real.

## Laboratorio guiado
Ejecuta únicamente en la carpeta temporal creada por el programa. Espera True. En una segunda versión altera restored antes de comparar y espera False. Registra tiempo observado y explica la diferencia entre verificar una copia y ensayar la recuperación del servicio completo.

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from shutil import copyfile
from hashlib import sha256

with TemporaryDirectory() as folder:
    root = Path(folder)
    source = root / 'inventory.txt'
    backup = root / 'backup.txt'
    restored = root / 'restored.txt'
    source.write_text('A,3\nB,5\n', encoding='utf-8')
    copyfile(source, backup)
    copyfile(backup, restored)
    print(sha256(source.read_bytes()).digest() ==
          sha256(restored.read_bytes()).digest())
```

## Evidencia
| Campo | Registro |
|---|---|
| Entorno | Versión, sistema y archivo de práctica |
| Diseño | Supuestos, límites y riesgos |
| Pruebas | Entradas, resultado esperado y observado |
| Corrección | Incidencias, cambios y repetición de pruebas |
| Entrega | Procedimiento reproducible y elementos pendientes |

## Autoevaluación
**1. ¿Qué verifica comparar la huella SHA-256 de los archivos?**

- A) Recuperación completa de cualquier servicio.
- B) Consistencia de cualquier base de datos.
- C) Igualdad de bytes de la copia y el original.

**Correcta: C.** Igualdad de bytes de la copia y el original.

**Repasa:** módulo 20, apartado Caso original / Laboratorio guiado.

**2. ¿Tener respaldo garantiza poder restaurar?**

- A) No; deben probarse recuperación y dependencias.
- B) Sí, siempre.
- C) Sí, sin comprobación adicional.

**Correcta: A.** No; deben probarse recuperación y dependencias.

**Repasa:** módulo 20, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos respaldo y recuperación. Un respaldo es una copia destinada a recuperación. Define qué datos incluye, frecuencia, acceso, retención y prueba de restauración. RPO expresa la pérdida temporal de datos tolerable; RTO, el tiempo objetivo de recuperación. Son objetivos, no garantías. Veamos nuestro caso: Un archivo ficticio de inventario se copia a una carpeta temporal y se restaura con otro nombre. Se compara la huella SHA-256 para verificar igualdad de bytes. Esto no valida por sí solo la consistencia de una base de datos real. Ahora realiza el laboratorio: Ejecuta únicamente en la carpeta temporal creada por el programa. Espera True. En una segunda versión altera restored antes de comparar y espera False. Registra tiempo observado y explica la diferencia entre verificar una copia y ensayar la recuperación del servicio completo. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. Con los criterios de Polo, revisa tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».


## Ampliación didáctica · Ensayo de restauración y objetivos
Un ensayo de recuperación documenta copia, restauración, validación funcional y tiempo observado. RPO y RTO son objetivos que deben compararse con evidencia. Una huella coincidente verifica igualdad de bytes, pero no que todos los datos necesarios estuvieran incluidos.

**Laboratorio complementario:** Ejecuta el ejemplo de carpeta temporal y registra True. En otra copia del programa, modifica el archivo restaurado antes de calcular su huella y espera False. Añade una comprobación de contenido que cuente dos registros. Define un objetivo de recuperación ficticio y documenta si realmente lo mediste.

**Autoevaluación con respuesta:** ¿Una huella coincidente garantiza recuperación de todo el sistema? No; solo verifica los archivos comparados.

### Guion complementario de Alejandro
[Mostrar la lámina y la matriz de resultados. Pausar para realizar la práctica.] «Profundicemos en ensayo de restauración y objetivos. Un ensayo de recuperación documenta copia, restauración, validación funcional y tiempo observado. RPO y RTO son objetivos que deben compararse con evidencia. Una huella coincidente verifica igualdad de bytes, pero no que todos los datos necesarios estuvieran incluidos. Realiza el laboratorio: Ejecuta el ejemplo de carpeta temporal y registra True. En otra copia del programa, modifica el archivo restaurado antes de calcular su huella y espera False. Añade una comprobación de contenido que cuente dos registros. Define un objetivo de recuperación ficticio y documenta si realmente lo mediste. Compara resultados esperados y observados. Explica las limitaciones y qué evidencia falta. POLO revisará la trazabilidad de tu trabajo. No afirmes haber ejecutado pruebas que siguen pendientes».

# American English
## Foundations
A backup is a copy intended for recovery. Define included data, frequency, access, retention, and restoration testing. RPO expresses tolerable data loss in time; RTO, target recovery time. They are objectives, not guarantees.

## Original case
A fictional inventory file is copied into a temporary folder and restored under another name. SHA-256 digests are compared to verify byte equality. This alone does not validate a real database's consistency.

## Guided lab
Run only in the temporary directory created by the program. Expect True. In a second version alter restored before comparing and expect False. Record observed time and explain the difference between verifying a copy and rehearsing full-service recovery.

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from shutil import copyfile
from hashlib import sha256

with TemporaryDirectory() as folder:
    root = Path(folder)
    source = root / 'inventory.txt'
    backup = root / 'backup.txt'
    restored = root / 'restored.txt'
    source.write_text('A,3\nB,5\n', encoding='utf-8')
    copyfile(source, backup)
    copyfile(backup, restored)
    print(sha256(source.read_bytes()).digest() ==
          sha256(restored.read_bytes()).digest())
```

## Evidence
| Field | Record |
|---|---|
| Environment | Version, system, and practice file |
| Design | Assumptions, limitations, and risks |
| Tests | Inputs, expected and observed results |
| Correction | Issues, changes, and repeated tests |
| Delivery | Reproducible method and pending items |

## Self-assessment
**1. What does comparing the files' SHA-256 digests verify?**

- A) Complete recovery of any service.
- B) Consistency of any database.
- C) Byte equality of the copy and original.

**Correct: C.** Byte equality of the copy and original.

**Review:** module 20, section Original case / Guided lab.

**2. Does having a backup guarantee restoration?**

- A) No; recovery and dependencies need testing.
- B) Yes, always.
- C) Yes, without further verification.

**Correct: A.** No; recovery and dependencies need testing.

**Review:** module 20, section Foundations / Guided lab.


POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study backup and recovery. A backup is a copy intended for recovery. Define included data, frequency, access, retention, and restoration testing. RPO expresses tolerable data loss in time; RTO, target recovery time. They are objectives, not guarantees. Consider our case: A fictional inventory file is copied into a temporary folder and restored under another name. SHA-256 digests are compared to verify byte equality. This alone does not validate a real database's consistency. Now complete the lab: Run only in the temporary directory created by the program. Expect True. In a second version alter restored before comparing and expect False. Record observed time and explain the difference between verifying a copy and rehearsing full-service recovery. Compare expected and observed outcomes. Explain what you would change and how you would verify it. Use Polo’s criteria to review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”


## Extended lesson · Recovery rehearsal and objectives
A recovery rehearsal documents backup, restoration, functional validation, and observed time. RPO and RTO are targets to compare against evidence. A matching digest verifies byte equality, not that all necessary data was included.

**Additional lab:** Run the temporary-directory example and record True. In another copy, modify the restored file before computing its digest and expect False. Add a content check that counts two records. Define a fictional recovery target and document whether you actually measured it.

**Self-assessment with answer:** Does a matching digest guarantee full-system recovery? No; it only verifies compared files.

### Additional Alejandro teaching script
[Show the illustration and results matrix. Pause for practice.] “Let's explore recovery rehearsal and objectives. A recovery rehearsal documents backup, restoration, functional validation, and observed time. RPO and RTO are targets to compare against evidence. A matching digest verifies byte equality, not that all necessary data was included. Complete the lab: Run the temporary-directory example and record True. In another copy, modify the restored file before computing its digest and expect False. Add a content check that counts two records. Define a fictional recovery target and document whether you actually measured it. Compare expected and observed outcomes. Explain limitations and missing evidence. POLO will review the traceability of your work. Do not claim to have run pending tests.”

Material original; ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; technical execution, comprehensive review, and video production pending.
