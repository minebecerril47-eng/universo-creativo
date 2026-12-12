# ESTRELLITA · Módulo 08 / Module 08
## Movimiento y tiempo de actualización / Movement and update timing
MINERVA B. ESCORZA · UNIVERSO CREATIVO — INTERMEDIO / INTERMEDIATE

![Entrada / Input;Velocidad / Speed;Tiempo / Time;Posición / Position](disenos/modulo-08.svg)

# Español
## Fundamentos
El desplazamiento ideal sin obstáculos es velocidad por tiempo. No apliques delta dos veces si el motor ya integra el tiempo.

## Taller guiado: ESCORZALUZ
A 120 unidades/s, medio segundo produce 60 unidades. Calcula también 0.25 y 1 segundo: 30 y 120. Implementa movimiento con el mecanismo documentado de tu motor y compara posiciones observadas.

## Práctica complementaria
Crea una segunda versión cambiando una condición relevante del taller. Escribe la predicción antes de probar. Compara resultados y conserva ambas versiones. Registra un caso normal, uno de límite y uno de regresión específico de la mecánica del módulo. Si no tienes acceso al motor, distingue simulación y ejecución pendiente.

| Prueba | Esperado | Observado | Estado |
|---|---|---|---|
| Normal | Cumple contrato del taller | Sin ejecutar | Pendiente |
| Límite | Comportamiento definido | Sin ejecutar | Pendiente |
| Regresión | Conserva funciones previas | Sin ejecutar | Pendiente |

## Evaluación POLO
**1. A 120 unidades/s, ¿cuánto se recorre en 0.25 s?**

- A) 60 unidades.
- B) 30 unidades.
- C) 120 unidades.

**Correcta: B.** 30 unidades.

**Repasa:** módulo 08, apartado Taller guiado: ESCORZALUZ.

**2. ¿Cómo se calcula el desplazamiento ideal?**

- A) Velocidad más tiempo.
- B) Tiempo dividido entre velocidad.
- C) Velocidad por tiempo.

**Correcta: C.** Velocidad por tiempo.

**Repasa:** módulo 08, apartado Fundamentos / Taller guiado.

Diseño y reglas 25; implementación 35; evidencia 25; documentación y créditos 15. Total 100. Describe un hallazgo verificable y una limitación. La rúbrica no implica revisión real ni certificación.

## Guion original de Estrellita
[Mostrar lámina conceptual y abrir el proyecto local; comprobar la versión del motor antes de grabar.] «Bienvenidos al Game Lab. Hoy exploraremos movimiento y tiempo de actualización. El desplazamiento ideal sin obstáculos es velocidad por tiempo. No apliques delta dos veces si el motor ya integra el tiempo. Trabajemos con ESCORZALUZ. A 120 unidades/s, medio segundo produce 60 unidades. Calcula también 0.25 y 1 segundo: 30 y 120. Implementa movimiento con el mecanismo documentado de tu motor y compara posiciones observadas. Pausa para registrar tu predicción y ejecutar las pruebas posibles. Cambia una condición y compara. Explica qué funciona, qué necesita corrección y qué aún no se verificó».

**Demostración para la actividad**

Dividamos el segundo en cuatro intervalos iguales. A ciento veinte unidades por segundo, avanzamos treinta en cada intervalo. Cuatro veces treinta nos devuelve ciento veinte. Compara esa distancia con un único intervalo de un segundo manteniendo la misma dirección.

# American English
## Foundations
Ideal unobstructed displacement equals velocity times time. Do not apply delta twice if the engine already integrates time.

## Guided workshop: ESCORZALUZ
At 120 units/s, half a second yields 60 units. Also calculate 0.25 and 1 second: 30 and 120. Implement movement using your engine's documented mechanism and compare observed positions.

## Additional practice
Create a second version by changing one relevant workshop condition. Write the prediction before testing. Compare results and retain both versions. Record one normal, one boundary, and one regression case specific to the module's mechanic. Without engine access, distinguish simulation from pending execution.

| Test | Expected | Observed | Status |
|---|---|---|---|
| Normal | Meets workshop contract | Not run | Pending |
| Boundary | Defined behavior | Not run | Pending |
| Regression | Retains previous features | Not run | Pending |

## POLO assessment
**1. At 120 units/s, how far is traveled in 0.25 s?**

- A) 60 units.
- B) 30 units.
- C) 120 units.

**Correct: B.** 30 units.

**Review:** module 08, section Guided workshop: ESCORZALUZ.

**2. How is ideal displacement calculated?**

- A) Speed plus time.
- B) Time divided by speed.
- C) Speed multiplied by time.

**Correct: C.** Speed multiplied by time.

**Review:** module 08, section Foundations / Guided workshop.

Design and rules 25; implementation 35; evidence 25; documentation and credits 15. Total 100. Describe a verifiable finding and a limitation. The rubric does not establish actual review or certification.

## Original Estrellita teaching script
[Show conceptual illustration and open the local project; verify engine version before recording.] “Welcome to Game Lab. Today we will explore movement and update timing. Ideal unobstructed displacement equals velocity times time. Do not apply delta twice if the engine already integrates time. Let's work with ESCORZALUZ. At 120 units/s, half a second yields 60 units. Also calculate 0.25 and 1 second: 30 and 120. Implement movement using your engine's documented mechanism and compare observed positions. Pause to record your prediction and run available tests. Change one condition and compare. Explain what works, what needs correction, and what remains unverified.”


**Activity demonstration**

Divide one second into four equal intervals. At one hundred twenty units per second, we move thirty each interval. Four times thirty gives one hundred twenty again. Compare that distance with a single one-second interval in the same direction.

Material original; revisión técnica, ejecución en motores, integración web y producción audiovisual pendientes. / Original material; technical review, engine execution, web integration, and video production pending.
