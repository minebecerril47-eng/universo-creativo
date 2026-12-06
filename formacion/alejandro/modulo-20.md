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
¿Tener respaldo garantiza poder restaurar? No; deben probarse recuperación y dependencias.

Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos respaldo y recuperación. Un respaldo es una copia destinada a recuperación. Define qué datos incluye, frecuencia, acceso, retención y prueba de restauración. RPO expresa la pérdida temporal de datos tolerable; RTO, el tiempo objetivo de recuperación. Son objetivos, no garantías. Veamos nuestro caso: Un archivo ficticio de inventario se copia a una carpeta temporal y se restaura con otro nombre. Se compara la huella SHA-256 para verificar igualdad de bytes. Esto no valida por sí solo la consistencia de una base de datos real. Ahora realiza el laboratorio: Ejecuta únicamente en la carpeta temporal creada por el programa. Espera True. En una segunda versión altera restored antes de comparar y espera False. Registra tiempo observado y explica la diferencia entre verificar una copia y ensayar la recuperación del servicio completo. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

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
Does having a backup guarantee restoration? No; recovery and dependencies need testing.

POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study backup and recovery. A backup is a copy intended for recovery. Define included data, frequency, access, retention, and restoration testing. RPO expresses tolerable data loss in time; RTO, target recovery time. They are objectives, not guarantees. Consider our case: A fictional inventory file is copied into a temporary folder and restored under another name. SHA-256 digests are compared to verify byte equality. This alone does not validate a real database's consistency. Now complete the lab: Run only in the temporary directory created by the program. Expect True. In a second version alter restored before comparing and expect False. Record observed time and explain the difference between verifying a copy and rehearsing full-service recovery. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
