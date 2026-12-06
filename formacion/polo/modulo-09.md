# POLO · Módulo 09 / Module 09
## Revisión de código / Code review
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Contrato / Contract;Inspección / Inspection;Pruebas / Tests;Mejora / Improvement](disenos/modulo-09.svg)

# Español
## Fundamentos y objetivo
La revisión de código examina contratos, lógica, entradas, errores, pruebas y claridad. La inspección estática no equivale a ejecución; no ejecutes código desconocido ni uses credenciales reales.

## Caso original
Una función unit_cost(total, quantity) devuelve total / quantity. Con 100 y 5 se espera 20; con cero ocurriría un error de división. Una cantidad negativa también contradice el contrato de cantidad positiva.

## Taller guiado
Revisa la función y propone validación previa con ValueError para cantidades no positivas. Diseña casos (100,5), (100,0) y (100,-2). Si ejecutas tu propia versión local, registra salidas y excepciones; no marques pruebas no realizadas como exitosas.

## Ampliación didáctica
Antes de revisar, declara el alcance y define criterios observables. Aplica el método del caso a una segunda entrega ficticia que incluya un requisito incumplido y otro sin evidencia. Compara ambos estados y explica por qué no son equivalentes. Conserva una versión inicial y una corregida; repite las comprobaciones afectadas antes de actualizar su estado.

| Registro | Evidencia requerida |
|---|---|
| Objetivo | Resultado y alcance |
| Criterio | Condición observable |
| Evidencia | Fuente, versión, resultado observado |
| Estado | Conforme, no conforme, pendiente o no aplicable justificado |
| Acción | Corrección, responsable y nueva comprobación |

## Autoevaluación con respuesta
¿Una inspección visual garantiza funcionamiento? No; complementa con pruebas.

Rúbrica de práctica: comprensión 25; aplicación de criterios 35; calidad de evidencia 25; claridad y trato respetuoso 15. Total 100. Una condición crítica pendiente impide aprobación, independientemente de la puntuación. No se afirma que un profesor real haya revisado el trabajo.

## Guion original de POLO
[Mostrar lámina, presentar el caso ficticio y una tabla vacía de revisión.] «Bienvenidos. Hoy trabajaremos revisión de código. La revisión de código examina contratos, lógica, entradas, errores, pruebas y claridad. La inspección estática no equivale a ejecución; no ejecutes código desconocido ni uses credenciales reales. Analicemos el caso: Una función unit_cost(total, quantity) devuelve total / quantity. Con 100 y 5 se espera 20; con cero ocurriría un error de división. Una cantidad negativa también contradice el contrato de cantidad positiva. Pausa para hacer el taller: Revisa la función y propone validación previa con ValueError para cantidades no positivas. Diseña casos (100,5), (100,0) y (100,-2). Si ejecutas tu propia versión local, registra salidas y excepciones; no marques pruebas no realizadas como exitosas. Ahora compara tus evidencias con los criterios. Explica una fortaleza comprobada, un hallazgo y una acción verificable. No confundas lo que observaste con lo que supusiste».

# American English
## Foundations and objective
Code review examines contracts, logic, inputs, errors, tests, and clarity. Static inspection is not execution; do not run unknown code or use real credentials.

## Original case
A function unit_cost(total, quantity) returns total / quantity. With 100 and 5 expect 20; zero would cause a division error. A negative quantity also contradicts the positive-quantity contract.

## Guided workshop
Review the function and propose upfront validation using ValueError for nonpositive quantities. Design cases (100,5), (100,0), and (100,-2). If you run your own local version, record outputs and exceptions; never mark unperformed tests as passing.

## Extended lesson
Before review, declare scope and define observable criteria. Apply the case method to a second fictional submission containing one unmet requirement and one unsupported requirement. Compare both statuses and explain why they differ. Keep initial and corrected versions; repeat affected checks before updating their status.

| Record | Required evidence |
|---|---|
| Objective | Outcome and scope |
| Criterion | Observable condition |
| Evidence | Source, version, observed result |
| Status | Pass, fail, pending, or justified not applicable |
| Action | Correction, owner, and recheck |

## Self-assessment with answer
Does visual inspection guarantee functionality? No; supplement it with tests.

Practice rubric: understanding 25; application of criteria 35; evidence quality 25; clarity and respectful feedback 15. Total 100. A pending critical condition prevents approval regardless of score. No claim is made that a real instructor reviewed the work.

## Original POLO teaching script
[Show illustration, present the fictional case and a blank review table.] “Welcome. Today we will cover code review. Code review examines contracts, logic, inputs, errors, tests, and clarity. Static inspection is not execution; do not run unknown code or use real credentials. Consider the case: A function unit_cost(total, quantity) returns total / quantity. With 100 and 5 expect 20; zero would cause a division error. A negative quantity also contradicts the positive-quantity contract. Pause to complete the workshop: Review the function and propose upfront validation using ValueError for nonpositive quantities. Design cases (100,5), (100,0), and (100,-2). If you run your own local version, record outputs and exceptions; never mark unperformed tests as passing. Now compare your evidence with the criteria. Explain one verified strength, one finding, and one verifiable action. Do not confuse what you observed with what you assumed.”

Material original; revisión académica, integración web y producción audiovisual pendientes. / Original material; academic review, web integration, and video production pending.
