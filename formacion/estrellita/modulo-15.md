# ESTRELLITA · Módulo 15 / Module 15
## Arquitectura de sistemas de juego / Game system architecture
MINERVA B. ESCORZA · UNIVERSO CREATIVO — AVANZADO / ADVANCED

![Entrada / Input;Mecánicas / Mechanics;Estado / State;Interfaz / Interface](disenos/modulo-15.svg)

# Español
## Fundamentos
Separa entrada, movimiento, colección, progreso e interfaz. El HUD presenta el estado; no es su única fuente de verdad.

## Taller guiado: ESCORZALUZ
Dibuja seis componentes con contratos. Modela un registro de semillas por identificador. La secuencia A,A,B,C debe producir conteos 1,1,2,3. Registra si fue simulada o ejecutada.

## Práctica complementaria
Crea una segunda versión cambiando una condición relevante del taller. Escribe la predicción antes de probar. Compara resultados y conserva ambas versiones. Registra un caso normal, uno de límite y uno de regresión específico de la mecánica del módulo. Si no tienes acceso al motor, distingue simulación y ejecución pendiente.

| Prueba | Esperado | Observado | Estado |
|---|---|---|---|
| Normal | Cumple contrato del taller | Sin ejecutar | Pendiente |
| Límite | Comportamiento definido | Sin ejecutar | Pendiente |
| Regresión | Conserva funciones previas | Sin ejecutar | Pendiente |

## Evaluación POLO
**1. ¿Qué conteos produce la secuencia A,A,B,C?**

- A) 1, 1, 2, 3.
- B) 1, 2, 3, 4.
- C) 0, 0, 1, 2.

**Correcta: A.** 1, 1, 2, 3.

**Repasa:** módulo 15, apartado Taller guiado: ESCORZALUZ.

**2. ¿El HUD debe ser la única fuente del estado?**

- A) Sí, siempre.
- B) No; presenta el estado de otros componentes.
- C) Sí, porque contiene el contador.

**Correcta: B.** No; presenta el estado de otros componentes.

**Repasa:** módulo 15, apartado Fundamentos.

Diseño y reglas 25; implementación 35; evidencia 25; documentación y créditos 15. Total 100. Describe un hallazgo verificable y una limitación. La rúbrica no implica revisión real ni certificación.

## Guion original de Estrellita
[Mostrar lámina conceptual y abrir el proyecto local; comprobar la versión del motor antes de grabar.] «Bienvenidos al Game Lab. Hoy exploraremos arquitectura de sistemas de juego. Separa entrada, movimiento, colección, progreso e interfaz. El HUD presenta el estado; no es su única fuente de verdad. Trabajemos con ESCORZALUZ. Dibuja seis componentes con contratos. Modela un registro de semillas por identificador. La secuencia A,A,B,C debe producir conteos 1,1,2,3. Registra si fue simulada o ejecutada. Pausa para registrar tu predicción y ejecutar las pruebas posibles. Cambia una condición y compara. Explica qué funciona, qué necesita corrección y qué aún no se verificó».

**Demostración para la actividad**

Leo los identificadores en orden. A se registra una vez. La segunda A ya existe y el contador sigue en uno. B lo lleva a dos y C a tres. Señala qué componente guarda los identificadores y cuál se limita a mostrar el total.

# American English
## Foundations
Separate input, movement, collection, progress, and interface. The HUD presents state; it is not its sole source of truth.

## Guided workshop: ESCORZALUZ
Draw six components with contracts. Model a seed-ID registry. Sequence A,A,B,C should yield counts 1,1,2,3. Record whether simulated or executed.

## Additional practice
Create a second version by changing one relevant workshop condition. Write the prediction before testing. Compare results and retain both versions. Record one normal, one boundary, and one regression case specific to the module's mechanic. Without engine access, distinguish simulation from pending execution.

| Test | Expected | Observed | Status |
|---|---|---|---|
| Normal | Meets workshop contract | Not run | Pending |
| Boundary | Defined behavior | Not run | Pending |
| Regression | Retains previous features | Not run | Pending |

## POLO assessment
**1. What counts does sequence A,A,B,C produce?**

- A) 1, 1, 2, 3.
- B) 1, 2, 3, 4.
- C) 0, 0, 1, 2.

**Correct: A.** 1, 1, 2, 3.

**Review:** module 15, section Guided workshop: ESCORZALUZ.

**2. Should the HUD be the only source of game state?**

- A) Yes, always.
- B) No; it displays state from other components.
- C) Yes, because it contains the counter.

**Correct: B.** No; it displays state from other components.

**Review:** module 15, section Foundations.

Design and rules 25; implementation 35; evidence 25; documentation and credits 15. Total 100. Describe a verifiable finding and a limitation. The rubric does not establish actual review or certification.

## Original Estrellita teaching script
[Show conceptual illustration and open the local project; verify engine version before recording.] “Welcome to Game Lab. Today we will explore game system architecture. Separate input, movement, collection, progress, and interface. The HUD presents state; it is not its sole source of truth. Let's work with ESCORZALUZ. Draw six components with contracts. Model a seed-ID registry. Sequence A,A,B,C should yield counts 1,1,2,3. Record whether simulated or executed. Pause to record your prediction and run available tests. Change one condition and compare. Explain what works, what needs correction, and what remains unverified.”


**Activity demonstration**

Read the identifiers in order. A is recorded once. The second A already exists, so the count stays at one. B brings it to two and C to three. Identify which component stores identifiers and which simply displays the total.

Material original; revisión técnica, ejecución en motores, integración web y producción audiovisual pendientes. / Original material; technical review, engine execution, web integration, and video production pending.
