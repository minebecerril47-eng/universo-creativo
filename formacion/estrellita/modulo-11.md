# ESTRELLITA · Módulo 11 / Module 11
## Comportamiento de personajes / Character behavior
MINERVA B. ESCORZA · UNIVERSO CREATIVO — INTERMEDIO / INTERMEDIATE

![Espera / Idle;Patrulla / Patrol;Llegada / Arrival;Regreso / Return](disenos/modulo-11.svg)

# Español
## Fundamentos
Un personaje puede patrullar con reglas y estados sin aprendizaje automático. Usa tolerancia de llegada en lugar de exigir igualdad exacta de coordenadas.

## Taller guiado: ESCORZALUZ
Define dos puntos de patrulla para un guardián amistoso. Simula cuatro transiciones y prueba que no oscile cerca de los extremos. Si no hay motor, documenta la simulación en papel.

## Práctica complementaria
Crea una segunda versión cambiando una condición relevante del taller. Escribe la predicción antes de probar. Compara resultados y conserva ambas versiones. Registra un caso normal, uno de límite y uno de regresión específico de la mecánica del módulo. Si no tienes acceso al motor, distingue simulación y ejecución pendiente.

| Prueba | Esperado | Observado | Estado |
|---|---|---|---|
| Normal | Cumple contrato del taller | Sin ejecutar | Pendiente |
| Límite | Comportamiento definido | Sin ejecutar | Pendiente |
| Regresión | Conserva funciones previas | Sin ejecutar | Pendiente |

## Evaluación POLO
**1. ¿Cómo evitar exigir igualdad exacta de coordenadas?**

- A) Exigir coincidencia exacta.
- B) Usar tolerancia de llegada.
- C) Duplicar velocidad sin control.

**Correcta: B.** Usar tolerancia de llegada.

**Repasa:** módulo 11, apartado Taller guiado: ESCORZALUZ.

**2. ¿Es obligatorio el aprendizaje automático para patrullar?**

- A) Sí, siempre.
- B) Sí, aunque haya dos puntos fijos.
- C) No; bastan reglas y estados.

**Correcta: C.** No; bastan reglas y estados.

**Repasa:** módulo 11, apartado Fundamentos / Taller guiado.

Diseño y reglas 25; implementación 35; evidencia 25; documentación y créditos 15. Total 100. Describe un hallazgo verificable y una limitación. La rúbrica no implica revisión real ni certificación.

## Guion original de Estrellita
[Mostrar lámina conceptual y abrir el proyecto local; comprobar la versión del motor antes de grabar.] «Bienvenidos al Game Lab. Hoy exploraremos comportamiento de personajes. Un personaje puede patrullar con reglas y estados sin aprendizaje automático. Usa tolerancia de llegada en lugar de exigir igualdad exacta de coordenadas. Trabajemos con ESCORZALUZ. Define dos puntos de patrulla para un guardián amistoso. Simula cuatro transiciones y prueba que no oscile cerca de los extremos. Si no hay motor, documenta la simulación en papel. Pausa para registrar tu predicción y ejecutar las pruebas posibles. Cambia una condición y compara. Explica qué funciona, qué necesita corrección y qué aún no se verificó».

**Demostración para la actividad**

Cuando el guardián llega al primer punto, cambia su destino al segundo. En la siguiente actualización comprueba cuál es su destino actual antes de volver a cambiarlo. Si gira repetidamente en el mismo sitio, registra en qué momento se repite la transición.

# American English
## Foundations
A character can patrol using rules and states without machine learning. Use arrival tolerance instead of exact coordinate equality.

## Guided workshop: ESCORZALUZ
Define two patrol points for a friendly guardian. Simulate four transitions and test against oscillation near endpoints. Without an engine, document a paper simulation.

## Additional practice
Create a second version by changing one relevant workshop condition. Write the prediction before testing. Compare results and retain both versions. Record one normal, one boundary, and one regression case specific to the module's mechanic. Without engine access, distinguish simulation from pending execution.

| Test | Expected | Observed | Status |
|---|---|---|---|
| Normal | Meets workshop contract | Not run | Pending |
| Boundary | Defined behavior | Not run | Pending |
| Regression | Retains previous features | Not run | Pending |

## POLO assessment
**1. How can exact coordinate equality be avoided?**

- A) Require exact equality.
- B) Use an arrival tolerance.
- C) Double speed without control.

**Correct: B.** Use an arrival tolerance.

**Review:** module 11, section Guided workshop: ESCORZALUZ.

**2. Is machine learning required for patrol behavior?**

- A) Yes, always.
- B) Yes, even with two fixed points.
- C) No; rules and states can suffice.

**Correct: C.** No; rules and states can suffice.

**Review:** module 11, section Foundations / Guided workshop.

Design and rules 25; implementation 35; evidence 25; documentation and credits 15. Total 100. Describe a verifiable finding and a limitation. The rubric does not establish actual review or certification.

## Original Estrellita teaching script
[Show conceptual illustration and open the local project; verify engine version before recording.] “Welcome to Game Lab. Today we will explore character behavior. A character can patrol using rules and states without machine learning. Use arrival tolerance instead of exact coordinate equality. Let's work with ESCORZALUZ. Define two patrol points for a friendly guardian. Simulate four transitions and test against oscillation near endpoints. Without an engine, document a paper simulation. Pause to record your prediction and run available tests. Change one condition and compare. Explain what works, what needs correction, and what remains unverified.”


**Activity demonstration**

When the guardian reaches the first point, change its destination to the second. On the next update, check its current destination before changing it again. If it keeps turning in place, record when the transition repeats.

Material original; revisión técnica, ejecución en motores, integración web y producción audiovisual pendientes. / Original material; technical review, engine execution, web integration, and video production pending.
