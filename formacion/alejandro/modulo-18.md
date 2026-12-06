# ALEJANDRO · Módulo 18 / Module 18
## Observabilidad y respuesta a fallos / Observability and incident response
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Eventos / Events;Mediciones / Metrics;Contexto / Context;Respuesta / Response](disenos/modulo-18.svg)

# Español
## Fundamentos
Los registros describen eventos; las métricas resumen mediciones; las trazas relacionan operaciones dentro de una solicitud. Define indicadores y ventanas de observación. No registres secretos ni datos personales innecesarios. Correlación temporal no demuestra causalidad.

## Caso original
Cinco solicitudes ficticias duran 80, 120, 100, 200 y 500 milisegundos. Una falla. La media es 200 ms y la tasa de errores 20%. La muestra es pequeña y no representa tráfico real.

## Laboratorio guiado
Ejecuta con datos ficticios. Espera media 200 y tasa 0.2. Prueba lista vacía y explica por qué no debe reportarse como cero errores observados. Dibuja un tablero con latencia, errores y volumen, etiquetando unidades y ventana. Propón un protocolo de investigación y escalamiento.

```python
from statistics import mean

samples = [(80, 200), (120, 200), (100, 200), (200, 200), (500, 503)]
if samples:
    print('Mean ms:', mean(ms for ms, status in samples))
    print('5xx rate:', sum(500 <= status < 600 for ms, status in samples) / len(samples))
else:
    print('No data')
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
¿La media permite conocer la latencia de todas las solicitudes? No; puede ocultar extremos.

Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos observabilidad y respuesta a fallos. Los registros describen eventos; las métricas resumen mediciones; las trazas relacionan operaciones dentro de una solicitud. Define indicadores y ventanas de observación. No registres secretos ni datos personales innecesarios. Correlación temporal no demuestra causalidad. Veamos nuestro caso: Cinco solicitudes ficticias duran 80, 120, 100, 200 y 500 milisegundos. Una falla. La media es 200 ms y la tasa de errores 20%. La muestra es pequeña y no representa tráfico real. Ahora realiza el laboratorio: Ejecuta con datos ficticios. Espera media 200 y tasa 0.2. Prueba lista vacía y explica por qué no debe reportarse como cero errores observados. Dibuja un tablero con latencia, errores y volumen, etiquetando unidades y ventana. Propón un protocolo de investigación y escalamiento. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

# American English
## Foundations
Logs describe events; metrics summarize measurements; traces relate operations within a request. Define indicators and observation windows. Do not log secrets or unnecessary personal data. Temporal correlation does not establish causation.

## Original case
Five fictional requests take 80, 120, 100, 200, and 500 milliseconds. One fails. Mean latency is 200 ms and error rate is 20%. The sample is small and does not represent real traffic.

## Guided lab
Run with fictional data. Expect mean 200 and rate 0.2. Test an empty list and explain why it should not be reported as zero observed errors. Draw a dashboard with latency, errors, and volume, labeling units and window. Propose an investigation and escalation protocol.

```python
from statistics import mean

samples = [(80, 200), (120, 200), (100, 200), (200, 200), (500, 503)]
if samples:
    print('Mean ms:', mean(ms for ms, status in samples))
    print('5xx rate:', sum(500 <= status < 600 for ms, status in samples) / len(samples))
else:
    print('No data')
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
Does the mean reveal every request's latency? No; it can hide extremes.

POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study observability and incident response. Logs describe events; metrics summarize measurements; traces relate operations within a request. Define indicators and observation windows. Do not log secrets or unnecessary personal data. Temporal correlation does not establish causation. Consider our case: Five fictional requests take 80, 120, 100, 200, and 500 milliseconds. One fails. Mean latency is 200 ms and error rate is 20%. The sample is small and does not represent real traffic. Now complete the lab: Run with fictional data. Expect mean 200 and rate 0.2. Test an empty list and explain why it should not be reported as zero observed errors. Draw a dashboard with latency, errors, and volume, labeling units and window. Propose an investigation and escalation protocol. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
