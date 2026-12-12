# ESTRELLITA · Módulo 04 / Module 04
## Colisiones y condiciones / Collisions and conditions
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Game Lab

![Contacto / Contact;Condición / Condition;Respuesta / Response;Estado / State](disenos/modulo-04.svg)

# Español
## Fundamentos
Una colisión detecta contacto entre elementos; una condición decide qué sucede. Separa paredes, objetos coleccionables y meta. La detección continua puede activar varias veces una acción.

## Caso original: ESCORZALUZ
La salida solo concede victoria si semillas=3, incluso si el personaje toca la puerta antes.

## Taller guiado
Diseña condiciones para contacto con pared, semilla y salida. Comprueba salida con 0, 2 y 3 semillas. Registra por separado resultados previstos y observados.

## Actividad complementaria
Modifica una sola regla o condición del taller, predice su efecto y repite las pruebas pertinentes. Conserva la versión anterior. Registra un hallazgo, una mejora y una comprobación pendiente si corresponde.

| Prueba | Resultado esperado | Observado | Estado |
|---|---|---|---|
| Inicio | Estado inicial definido | Sin ejecutar | Pendiente |
| Mecánica principal | Cumple la regla del taller | Sin ejecutar | Pendiente |
| Reinicio | Recupera estado inicial | Sin ejecutar | Pendiente |

## Evaluación POLO
**1. ¿Qué pasa al tocar la salida con dos semillas?**

- A) No se concede victoria.
- B) Se gana.
- C) Se agregan todas las semillas faltantes.

**Correcta: A.** No se concede victoria.

**Repasa:** módulo 04, apartado Caso original: ESCORZALUZ / Taller guiado.

**2. ¿Qué diferencia hay entre colisión y condición?**

- A) Ambas dibujan el escenario.
- B) La colisión detecta contacto; la condición decide la acción.
- C) La condición sustituye todo el estado.

**Correcta: B.** La colisión detecta contacto; la condición decide la acción.

**Repasa:** módulo 04, apartado Fundamentos / Taller guiado.

Reglas y diseño 25; implementación 35; evidencia de pruebas 25; documentación y créditos 15. Total 100. Explica por qué un resultado previsto no es una prueba ejecutada. No se atribuye una revisión real a un profesor virtual.

## Guion original de Estrellita
[Mostrar lámina y entorno de práctica. Los pasos deben verificarse en la versión del editor utilizada.] «Bienvenidos al Game Lab. Hoy exploraremos colisiones y condiciones. Una colisión detecta contacto entre elementos; una condición decide qué sucede. Separa paredes, objetos coleccionables y meta. La detección continua puede activar varias veces una acción. Nuestro ejemplo es ESCORZALUZ: La salida solo concede victoria si semillas=3, incluso si el personaje toca la puerta antes. Ahora realiza el taller: Diseña condiciones para contacto con pared, semilla y salida. Comprueba salida con 0, 2 y 3 semillas. Registra por separado resultados previstos y observados. Pausa para probar. Registra qué funcionó, qué debes corregir y qué todavía no se ejecutó. Usa recursos propios o con licencia comprobada».

**Demostración para la actividad**

Con dos semillas toca la salida. Anota si la partida continúa. Ahora recoge la tercera sin tocar la salida. ¿Ya ganaste? Comprueba las dos condiciones juntas cuando vuelvas a la meta. Repite la prueba desde cero y compara los resultados.

# American English
## Foundations
A collision detects contact between elements; a condition decides what happens. Separate walls, collectibles, and goals. Continuous detection can trigger actions repeatedly.

## Original case: ESCORZALUZ
The exit grants victory only if seeds=3, even if the character touches the door earlier.

## Guided workshop
Design conditions for wall, seed, and exit contact. Check exit with 0, 2, and 3 seeds. Record expected and observed outcomes separately.

## Additional activity
Change only one workshop rule or condition, predict its effect, and repeat relevant tests. Retain the previous version. Record a finding, an improvement, and a pending check if applicable.

| Test | Expected outcome | Observed | Status |
|---|---|---|---|
| Start | Defined initial state | Not run | Pending |
| Core mechanic | Meets workshop rule | Not run | Pending |
| Reset | Restores initial state | Not run | Pending |

## POLO assessment
**1. What happens if the exit is reached with two seeds?**

- A) Victory is not granted.
- B) The player wins.
- C) All missing seeds are added.

**Correct: A.** Victory is not granted.

**Review:** module 04, section Original case: ESCORZALUZ / Guided workshop.

**2. What is the difference between collision and condition?**

- A) Both draw the scene.
- B) Collision detects contact; a condition decides the action.
- C) The condition replaces all state.

**Correct: B.** Collision detects contact; a condition decides the action.

**Review:** module 04, section Foundations / Guided workshop.

Rules and design 25; implementation 35; test evidence 25; documentation and credits 15. Total 100. Explain why an expected result is not an executed test. No actual review by a virtual teacher is claimed.

## Original Estrellita teaching script
[Show illustration and practice environment. Verify steps against the editor version used.] “Welcome to Game Lab. Today we will explore collisions and conditions. A collision detects contact between elements; a condition decides what happens. Separate walls, collectibles, and goals. Continuous detection can trigger actions repeatedly. Our example is ESCORZALUZ: The exit grants victory only if seeds=3, even if the character touches the door earlier. Now complete the workshop: Design conditions for wall, seed, and exit contact. Check exit with 0, 2, and 3 seeds. Record expected and observed outcomes separately. Pause to test. Record what worked, what needs correction, and what remains untested. Use original or verified licensed assets.”


**Activity demonstration**

Touch the exit with two seeds. Record whether play continues. Now collect the third without touching the exit. Have you won yet? Check both conditions together when you return to the goal. Repeat from zero and compare results.

Material original; revisión técnica, ejecución en motores, integración web y producción audiovisual pendientes. / Original material; technical review, engine execution, web integration, and video production pending.
