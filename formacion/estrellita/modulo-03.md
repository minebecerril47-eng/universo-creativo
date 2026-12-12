# ESTRELLITA · Módulo 03 / Module 03
## Variables y puntuación / Variables and scoring
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Game Lab

![Estado / State;Recolectar / Collect;Actualizar / Update;Verificar / Verify](disenos/modulo-03.svg)

# Español
## Fundamentos
Una variable representa estado mutable. Actualiza puntos únicamente cuando ocurre la recolección válida. Desactiva el objeto recolectado para evitar puntuación duplicada.

## Caso original: ESCORZALUZ
Tres semillas valen 10 puntos cada una; el máximo esperado es 30.

## Taller guiado
Construye una variable puntos en Scratch, inicialízala en cero y suma 10 al recolectar cada semilla una vez. Prueba contacto repetido, tres recolecciones y reinicio.

## Actividad complementaria
Modifica una sola regla o condición del taller, predice su efecto y repite las pruebas pertinentes. Conserva la versión anterior. Registra un hallazgo, una mejora y una comprobación pendiente si corresponde.

| Prueba | Resultado esperado | Observado | Estado |
|---|---|---|---|
| Inicio | Estado inicial definido | Sin ejecutar | Pendiente |
| Mecánica principal | Cumple la regla del taller | Sin ejecutar | Pendiente |
| Reinicio | Recupera estado inicial | Sin ejecutar | Pendiente |

## Evaluación POLO
**1. ¿Cuántos puntos valen tres semillas?**

- A) 10.
- B) 60.
- C) 30.

**Correcta: C.** 30.

**Repasa:** módulo 03, apartado Caso original: ESCORZALUZ / Taller guiado.

**2. ¿Cómo evitar puntuación duplicada?**

- A) Desactivar cada semilla recolectada.
- B) Sumar en cada contacto continuo.
- C) Reiniciar el contador en cada fotograma.

**Correcta: A.** Desactivar cada semilla recolectada.

**Repasa:** módulo 03, apartado Fundamentos / Taller guiado.

Reglas y diseño 25; implementación 35; evidencia de pruebas 25; documentación y créditos 15. Total 100. Explica por qué un resultado previsto no es una prueba ejecutada. No se atribuye una revisión real a un profesor virtual.

## Guion original de Estrellita
[Mostrar lámina y entorno de práctica. Los pasos deben verificarse en la versión del editor utilizada.] «Bienvenidos al Game Lab. Hoy exploraremos variables y puntuación. Una variable representa estado mutable. Actualiza puntos únicamente cuando ocurre la recolección válida. Desactiva el objeto recolectado para evitar puntuación duplicada. Nuestro ejemplo es ESCORZALUZ: Tres semillas valen 10 puntos cada una; el máximo esperado es 30. Ahora realiza el taller: Construye una variable puntos en Scratch, inicialízala en cero y suma 10 al recolectar cada semilla una vez. Prueba contacto repetido, tres recolecciones y reinicio. Pausa para probar. Registra qué funcionó, qué debes corregir y qué todavía no se ejecutó. Usa recursos propios o con licencia comprobada».

**Demostración para la actividad**

Pasa dos veces por la primera semilla. El contador debería seguir en diez. Recoge las otras dos y comprueba que llegas a treinta. Si el marcador cambia al quedarte quieto, revisa si el evento vuelve a sumar mientras dura el contacto.

# American English
## Foundations
A variable represents mutable state. Update score only on valid collection. Disable a collected object to prevent duplicate scoring.

## Original case: ESCORZALUZ
Three seeds are worth 10 points each; expected maximum is 30.

## Guided workshop
Build a score variable in Scratch, initialize it to zero, and add 10 for each seed collected once. Test repeated contact, three pickups, and reset.

## Additional activity
Change only one workshop rule or condition, predict its effect, and repeat relevant tests. Retain the previous version. Record a finding, an improvement, and a pending check if applicable.

| Test | Expected outcome | Observed | Status |
|---|---|---|---|
| Start | Defined initial state | Not run | Pending |
| Core mechanic | Meets workshop rule | Not run | Pending |
| Reset | Restores initial state | Not run | Pending |

## POLO assessment
**1. How many points are three seeds worth?**

- A) 10.
- B) 60.
- C) 30.

**Correct: C.** 30.

**Review:** module 03, section Original case: ESCORZALUZ / Guided workshop.

**2. How can duplicate scoring be avoided?**

- A) Deactivate each collected seed.
- B) Add points continuously during contact.
- C) Reset the counter every frame.

**Correct: A.** Deactivate each collected seed.

**Review:** module 03, section Foundations / Guided workshop.

Rules and design 25; implementation 35; test evidence 25; documentation and credits 15. Total 100. Explain why an expected result is not an executed test. No actual review by a virtual teacher is claimed.

## Original Estrellita teaching script
[Show illustration and practice environment. Verify steps against the editor version used.] “Welcome to Game Lab. Today we will explore variables and scoring. A variable represents mutable state. Update score only on valid collection. Disable a collected object to prevent duplicate scoring. Our example is ESCORZALUZ: Three seeds are worth 10 points each; expected maximum is 30. Now complete the workshop: Build a score variable in Scratch, initialize it to zero, and add 10 for each seed collected once. Test repeated contact, three pickups, and reset. Pause to test. Record what worked, what needs correction, and what remains untested. Use original or verified licensed assets.”


**Activity demonstration**

Cross the first seed twice. The counter should stay at ten. Collect the other two and check that you reach thirty. If the score changes while you stand still, check whether the event keeps adding points during contact.

Material original; revisión técnica, ejecución en motores, integración web y producción audiovisual pendientes. / Original material; technical review, engine execution, web integration, and video production pending.
