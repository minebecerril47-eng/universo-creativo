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
**1. ¿Cuál es la tasa de errores de una solicitud fallida entre cinco?**

- A) 20 %.
- B) 5 %.
- C) 80 %.

**Correcta: A.** 20 %.

**Repasa:** módulo 18, apartado Caso original / Laboratorio guiado.

**2. ¿La media permite conocer la latencia de todas las solicitudes?**

- A) Sí, siempre.
- B) No; puede ocultar extremos.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No; puede ocultar extremos.

**Repasa:** módulo 18, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos observabilidad y respuesta a fallos. Los registros describen eventos; las métricas resumen mediciones; las trazas relacionan operaciones dentro de una solicitud. Define indicadores y ventanas de observación. No registres secretos ni datos personales innecesarios. Correlación temporal no demuestra causalidad. Veamos nuestro caso: Cinco solicitudes ficticias duran 80, 120, 100, 200 y 500 milisegundos. Una falla. La media es 200 ms y la tasa de errores 20%. La muestra es pequeña y no representa tráfico real. Ahora realiza el laboratorio: Ejecuta con datos ficticios. Espera media 200 y tasa 0.2. Prueba lista vacía y explica por qué no debe reportarse como cero errores observados. Dibuja un tablero con latencia, errores y volumen, etiquetando unidades y ventana. Propón un protocolo de investigación y escalamiento. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. Con los criterios de Polo, revisa tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».


## Ampliación didáctica · Mediciones y diagnóstico
Un indicador necesita unidad, periodo, fuente y tratamiento de datos faltantes. La media puede ocultar valores extremos; compárala con mediana y máximo. Distingue errores observados de causas hipotéticas y no registres información privada.

**Laboratorio complementario:** Con las latencias ficticias 80, 120, 100, 200 y 500 ms, calcula media 200, mediana 120 y máximo 500. Compara con una segunda muestra ficticia de cinco valores iguales a 200: misma media, distinta distribución. Explica cómo presentar ambas sin inducir a error.

**Autoevaluación con respuesta:** ¿Una media de 200 ms significa que todas las solicitudes tardaron 200 ms? No.

### Guion complementario de Alejandro
[Mostrar la lámina y la matriz de resultados. Pausar para realizar la práctica.] «Profundicemos en mediciones y diagnóstico. Un indicador necesita unidad, periodo, fuente y tratamiento de datos faltantes. La media puede ocultar valores extremos; compárala con mediana y máximo. Distingue errores observados de causas hipotéticas y no registres información privada. Realiza el laboratorio: Con las latencias ficticias 80, 120, 100, 200 y 500 ms, calcula media 200, mediana 120 y máximo 500. Compara con una segunda muestra ficticia de cinco valores iguales a 200: misma media, distinta distribución. Explica cómo presentar ambas sin inducir a error. Compara resultados esperados y observados. Explica las limitaciones y qué evidencia falta. POLO revisará la trazabilidad de tu trabajo. No afirmes haber ejecutado pruebas que siguen pendientes».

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
**1. What is the error rate for one failed request out of five?**

- A) 20%.
- B) 5%.
- C) 80%.

**Correct: A.** 20%.

**Review:** module 18, section Original case / Guided lab.

**2. Does the mean reveal every request's latency?**

- A) Yes, always.
- B) No; it can hide extremes.
- C) Yes, without further verification.

**Correct: B.** No; it can hide extremes.

**Review:** module 18, section Foundations / Guided lab.


POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study observability and incident response. Logs describe events; metrics summarize measurements; traces relate operations within a request. Define indicators and observation windows. Do not log secrets or unnecessary personal data. Temporal correlation does not establish causation. Consider our case: Five fictional requests take 80, 120, 100, 200, and 500 milliseconds. One fails. Mean latency is 200 ms and error rate is 20%. The sample is small and does not represent real traffic. Now complete the lab: Run with fictional data. Expect mean 200 and rate 0.2. Test an empty list and explain why it should not be reported as zero observed errors. Draw a dashboard with latency, errors, and volume, labeling units and window. Propose an investigation and escalation protocol. Compare expected and observed outcomes. Explain what you would change and how you would verify it. Use Polo’s criteria to review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”


## Extended lesson · Measurements and diagnosis
A metric needs a unit, period, source, and handling of missing data. A mean can hide extremes; compare it with median and maximum. Distinguish observed errors from hypothetical causes and do not record private information.

**Additional lab:** For fictional latencies of 80, 120, 100, 200, and 500 ms, calculate mean 200, median 120, and maximum 500. Compare with a second fictional sample of five values equal to 200: same mean, different distribution. Explain how to present both without misleading.

**Self-assessment with answer:** Does a mean of 200 ms mean all requests took 200 ms? No.

### Additional Alejandro teaching script
[Show the illustration and results matrix. Pause for practice.] “Let's explore measurements and diagnosis. A metric needs a unit, period, source, and handling of missing data. A mean can hide extremes; compare it with median and maximum. Distinguish observed errors from hypothetical causes and do not record private information. Complete the lab: For fictional latencies of 80, 120, 100, 200, and 500 ms, calculate mean 200, median 120, and maximum 500. Compare with a second fictional sample of five values equal to 200: same mean, different distribution. Explain how to present both without misleading. Compare expected and observed outcomes. Explain limitations and missing evidence. POLO will review the traceability of your work. Do not claim to have run pending tests.”

Material original; ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; technical execution, comprehensive review, and video production pending.
