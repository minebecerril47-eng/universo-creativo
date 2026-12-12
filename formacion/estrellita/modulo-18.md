# ESTRELLITA · Módulo 18 / Module 18
## Rendimiento y diagnóstico / Performance and diagnosis
MINERVA B. ESCORZA · UNIVERSO CREATIVO — AVANZADO / ADVANCED

![Medir / Measure;Localizar / Locate;Cambiar / Change;Comparar / Compare](disenos/modulo-18.svg)

# Español
## Fundamentos
Mide antes de optimizar. Para fotogramas uniformes, FPS equivale a 1000 dividido por milisegundos por fotograma. El promedio puede ocultar picos.

## Taller guiado: ESCORZALUZ
Calcula 10,20,40 ms: 100,50,25 FPS. Son cálculos, no mediciones. Si tienes motor, registra equipo, escena y mediciones antes y después de un solo cambio.

## Práctica complementaria
Crea una segunda versión cambiando una condición relevante del taller. Escribe la predicción antes de probar. Compara resultados y conserva ambas versiones. Registra un caso normal, uno de límite y uno de regresión específico de la mecánica del módulo. Si no tienes acceso al motor, distingue simulación y ejecución pendiente.

| Prueba | Esperado | Observado | Estado |
|---|---|---|---|
| Normal | Cumple contrato del taller | Sin ejecutar | Pendiente |
| Límite | Comportamiento definido | Sin ejecutar | Pendiente |
| Regresión | Conserva funciones previas | Sin ejecutar | Pendiente |

## Evaluación POLO
**1. ¿Cuántos FPS corresponden a 40 ms por fotograma uniforme?**

- A) 25 FPS.
- B) 50 FPS.
- C) 100 FPS.

**Correcta: A.** 25 FPS.

**Repasa:** módulo 18, apartado Taller guiado: ESCORZALUZ.

**2. ¿Qué debe hacerse antes de optimizar?**

- A) Cambiar todo sin medir.
- B) Medir el rendimiento.
- C) Declarar que la mejora funcionó.

**Correcta: B.** Medir el rendimiento.

**Repasa:** módulo 18, apartado Fundamentos.

Diseño y reglas 25; implementación 35; evidencia 25; documentación y créditos 15. Total 100. Describe un hallazgo verificable y una limitación. La rúbrica no implica revisión real ni certificación.

## Guion original de Estrellita
[Mostrar lámina conceptual y abrir el proyecto local; comprobar la versión del motor antes de grabar.] «Bienvenidos al Game Lab. Hoy exploraremos rendimiento y diagnóstico. Mide antes de optimizar. Para fotogramas uniformes, FPS equivale a 1000 dividido por milisegundos por fotograma. El promedio puede ocultar picos. Trabajemos con ESCORZALUZ. Calcula 10,20,40 ms: 100,50,25 FPS. Son cálculos, no mediciones. Si tienes motor, registra equipo, escena y mediciones antes y después de un solo cambio. Pausa para registrar tu predicción y ejecutar las pruebas posibles. Cambia una condición y compara. Explica qué funciona, qué necesita corrección y qué aún no se verificó».

**Demostración para la actividad**

Un segundo contiene mil milisegundos. Si cada cuadro tarda veinte, caben cincuenta cuadros en ese segundo. Si tarda cuarenta, caben veinticinco. Separa este cálculo ideal de las mediciones del equipo y anota qué escena estaba activa al medir.

# American English
## Foundations
Measure before optimizing. For uniform frames, FPS equals 1000 divided by milliseconds per frame. Averages may hide spikes.

## Guided workshop: ESCORZALUZ
Calculate 10,20,40 ms: 100,50,25 FPS. These are calculations, not measurements. With an engine, record hardware, scene, and measurements before and after one change.

## Additional practice
Create a second version by changing one relevant workshop condition. Write the prediction before testing. Compare results and retain both versions. Record one normal, one boundary, and one regression case specific to the module's mechanic. Without engine access, distinguish simulation from pending execution.

| Test | Expected | Observed | Status |
|---|---|---|---|
| Normal | Meets workshop contract | Not run | Pending |
| Boundary | Defined behavior | Not run | Pending |
| Regression | Retains previous features | Not run | Pending |

## POLO assessment
**1. How many FPS correspond to 40 ms per uniform frame?**

- A) 25 FPS.
- B) 50 FPS.
- C) 100 FPS.

**Correct: A.** 25 FPS.

**Review:** module 18, section Guided workshop: ESCORZALUZ.

**2. What should be done before optimizing?**

- A) Change everything without measuring.
- B) Measure performance.
- C) Declare the improvement successful.

**Correct: B.** Measure performance.

**Review:** module 18, section Foundations.

Design and rules 25; implementation 35; evidence 25; documentation and credits 15. Total 100. Describe a verifiable finding and a limitation. The rubric does not establish actual review or certification.

## Original Estrellita teaching script
[Show conceptual illustration and open the local project; verify engine version before recording.] “Welcome to Game Lab. Today we will explore performance and diagnosis. Measure before optimizing. For uniform frames, FPS equals 1000 divided by milliseconds per frame. Averages may hide spikes. Let's work with ESCORZALUZ. Calculate 10,20,40 ms: 100,50,25 FPS. These are calculations, not measurements. With an engine, record hardware, scene, and measurements before and after one change. Pause to record your prediction and run available tests. Change one condition and compare. Explain what works, what needs correction, and what remains unverified.”


**Activity demonstration**

A second contains one thousand milliseconds. If each frame takes twenty, fifty frames fit in a second. At forty, only twenty-five fit. Separate this ideal calculation from device measurements and record which scene was active during measurement.

Material original; revisión técnica, ejecución en motores, integración web y producción audiovisual pendientes. / Original material; technical review, engine execution, web integration, and video production pending.
