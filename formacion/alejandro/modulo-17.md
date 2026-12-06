# ALEJANDRO · Módulo 17 / Module 17
## Entrega continua y reversión / Continuous delivery and rollback
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Versión / Release;Pruebas / Tests;Autorización / Approval;Promoción o pausa / Promote or hold](disenos/modulo-17.svg)

# Español
## Fundamentos
La entrega continua mantiene versiones preparadas para promoción mediante pruebas y controles. Distingue preparación de despliegue automático. Define criterios de aceptación, artefactos identificables, autorización y recuperación. Una reversión de código no siempre revierte cambios de datos.

## Caso original
Una versión v2 falla la comprobación de salud. La versión v1 se conserva como opción de recuperación. Antes de revertir, confirma compatibilidad de datos y autorización; después comprueba el resultado.

## Laboratorio guiado
Ejecuta esta compuerta simulada. Espera Hold release; investigate. Cambia health_ok a True y prueba el caso sin aprobación. Crea una matriz de cuatro escenarios con decisión y evidencia. Redacta un procedimiento de reversión conceptual que incluya compatibilidad de datos, respaldo y prueba posterior.

```python
release = {'candidate': 'v2', 'tests_ok': True,
           'health_ok': False, 'approved': True}
if all(release[k] for k in ('tests_ok', 'health_ok', 'approved')):
    print('Promote candidate')
else:
    print('Hold release; investigate')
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
¿Una prueba exitosa autoriza por sí sola un despliegue? No; también deben cumplirse los controles definidos.

Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos entrega continua y reversión. La entrega continua mantiene versiones preparadas para promoción mediante pruebas y controles. Distingue preparación de despliegue automático. Define criterios de aceptación, artefactos identificables, autorización y recuperación. Una reversión de código no siempre revierte cambios de datos. Veamos nuestro caso: Una versión v2 falla la comprobación de salud. La versión v1 se conserva como opción de recuperación. Antes de revertir, confirma compatibilidad de datos y autorización; después comprueba el resultado. Ahora realiza el laboratorio: Ejecuta esta compuerta simulada. Espera Hold release; investigate. Cambia health_ok a True y prueba el caso sin aprobación. Crea una matriz de cuatro escenarios con decisión y evidencia. Redacta un procedimiento de reversión conceptual que incluya compatibilidad de datos, respaldo y prueba posterior. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

# American English
## Foundations
Continuous delivery keeps releases ready for promotion using tests and controls. Distinguish readiness from automatic deployment. Define acceptance criteria, identifiable artifacts, authorization, and recovery. Rolling back code does not always reverse data changes.

## Original case
Version v2 fails its health check. Version v1 remains a recovery option. Before rollback, confirm data compatibility and authorization; afterward verify the outcome.

## Guided lab
Run this simulated gate. Expect Hold release; investigate. Set health_ok to True and test a case without approval. Create a four-scenario decision and evidence matrix. Draft a conceptual rollback procedure including data compatibility, backup, and post-rollback testing.

```python
release = {'candidate': 'v2', 'tests_ok': True,
           'health_ok': False, 'approved': True}
if all(release[k] for k in ('tests_ok', 'health_ok', 'approved')):
    print('Promote candidate')
else:
    print('Hold release; investigate')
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
Does a passing test alone authorize deployment? No; defined controls must also be met.

POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study continuous delivery and rollback. Continuous delivery keeps releases ready for promotion using tests and controls. Distinguish readiness from automatic deployment. Define acceptance criteria, identifiable artifacts, authorization, and recovery. Rolling back code does not always reverse data changes. Consider our case: Version v2 fails its health check. Version v1 remains a recovery option. Before rollback, confirm data compatibility and authorization; afterward verify the outcome. Now complete the lab: Run this simulated gate. Expect Hold release; investigate. Set health_ok to True and test a case without approval. Create a four-scenario decision and evidence matrix. Draft a conceptual rollback procedure including data compatibility, backup, and post-rollback testing. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
