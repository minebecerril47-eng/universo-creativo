# ALEJANDRO · Módulo 15 / Module 15
## Arquitectura de servicios / Service architecture
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Cliente / Client;Interfaz / Interface;Lógica / Logic;Datos / Data](disenos/modulo-15.svg)

# Español
## Fundamentos
Un servicio tiene responsabilidades, interfaces, dependencias y límites definidos. Separa presentación, lógica y almacenamiento cuando ello reduzca acoplamiento. Un sistema distribuido introduce fallos parciales, latencia y costos; no dividas una aplicación pequeña sin justificarlo.

## Caso original
Un catálogo local recibe una consulta, valida su entrada y recupera datos ficticios. Una dependencia no disponible debe producir un error controlado, no un éxito inventado.

## Laboratorio guiado
Dibuja cliente, interfaz, lógica y datos. Ejecuta el ejemplo y predice códigos 200, 404 y 400. Agrega una prueba con None. Documenta qué ocurriría si el almacenamiento falla y cómo se evitarían reintentos ilimitados. El código simula respuestas; no es un servidor HTTP.

```python
def lookup(items, key):
    if not isinstance(key, str) or not key:
        return 400, 'Invalid key'
    if key not in items:
        return 404, 'Not found'
    return 200, items[key]

items = {'A': 'Notebook'}
for key in ('A', 'B', ''):
    print(lookup(items, key))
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
**1. ¿Cómo debe responder el catálogo si una dependencia no está disponible?**

- A) Con un error controlado.
- B) Con éxito inventado.
- C) Con una respuesta que oculte el fallo.

**Correcta: A.** Con un error controlado.

**Repasa:** módulo 15, apartado Caso original / Laboratorio guiado.

**2. ¿Más servicios garantizan escalabilidad?**

- A) Sí, siempre.
- B) No; depende de cargas, arquitectura y operación.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No; depende de cargas, arquitectura y operación.

**Repasa:** módulo 15, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos arquitectura de servicios. Un servicio tiene responsabilidades, interfaces, dependencias y límites definidos. Separa presentación, lógica y almacenamiento cuando ello reduzca acoplamiento. Un sistema distribuido introduce fallos parciales, latencia y costos; no dividas una aplicación pequeña sin justificarlo. Veamos nuestro caso: Un catálogo local recibe una consulta, valida su entrada y recupera datos ficticios. Una dependencia no disponible debe producir un error controlado, no un éxito inventado. Ahora realiza el laboratorio: Dibuja cliente, interfaz, lógica y datos. Ejecuta el ejemplo y predice códigos 200, 404 y 400. Agrega una prueba con None. Documenta qué ocurriría si el almacenamiento falla y cómo se evitarían reintentos ilimitados. El código simula respuestas; no es un servidor HTTP. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. Con los criterios de Polo, revisa tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».


## Ampliación didáctica · Interfaces y límites de servicios
Define contratos de entrada y salida, responsabilidad y comportamiento ante fallos. Una respuesta de error debe ser distinguible de un resultado válido. Evita introducir dependencias de red cuando una función local satisface la necesidad.

**Laboratorio complementario:** Amplía lookup con una clave válida que contenga una cadena vacía como valor. Comprueba que el estado siga siendo 200, pues existencia y contenido son conceptos distintos. Diseña una prueba con None y otra para una clave inexistente. Dibuja una interfaz conceptual y documenta sus limitaciones.

**Autoevaluación con respuesta:** ¿Un dato vacío implica recurso inexistente? No necesariamente; depende del contrato.

### Guion complementario de Alejandro
[Mostrar la lámina y la matriz de resultados. Pausar para realizar la práctica.] «Profundicemos en interfaces y límites de servicios. Define contratos de entrada y salida, responsabilidad y comportamiento ante fallos. Una respuesta de error debe ser distinguible de un resultado válido. Evita introducir dependencias de red cuando una función local satisface la necesidad. Realiza el laboratorio: Amplía lookup con una clave válida que contenga una cadena vacía como valor. Comprueba que el estado siga siendo 200, pues existencia y contenido son conceptos distintos. Diseña una prueba con None y otra para una clave inexistente. Dibuja una interfaz conceptual y documenta sus limitaciones. Compara resultados esperados y observados. Explica las limitaciones y qué evidencia falta. POLO revisará la trazabilidad de tu trabajo. No afirmes haber ejecutado pruebas que siguen pendientes».

# American English
## Foundations
A service has defined responsibilities, interfaces, dependencies, and boundaries. Separate presentation, logic, and storage when doing so reduces coupling. Distributed systems introduce partial failures, latency, and costs; do not split a small application without justification.

## Original case
A local catalog receives a request, validates input, and retrieves fictional data. An unavailable dependency must produce a controlled error, not fabricated success.

## Guided lab
Draw client, interface, logic, and data. Run the example and predict codes 200, 404, and 400. Add a test with None. Document what happens if storage fails and how unlimited retries would be avoided. This code simulates responses; it is not an HTTP server.

```python
def lookup(items, key):
    if not isinstance(key, str) or not key:
        return 400, 'Invalid key'
    if key not in items:
        return 404, 'Not found'
    return 200, items[key]

items = {'A': 'Notebook'}
for key in ('A', 'B', ''):
    print(lookup(items, key))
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
**1. How should the catalog respond if a dependency is unavailable?**

- A) With a controlled error.
- B) With invented success.
- C) With a response that conceals the failure.

**Correct: A.** With a controlled error.

**Review:** module 15, section Original case / Guided lab.

**2. Do more services guarantee scalability?**

- A) Yes, always.
- B) No; workload, architecture, and operations matter.
- C) Yes, without further verification.

**Correct: B.** No; workload, architecture, and operations matter.

**Review:** module 15, section Foundations / Guided lab.


POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study service architecture. A service has defined responsibilities, interfaces, dependencies, and boundaries. Separate presentation, logic, and storage when doing so reduces coupling. Distributed systems introduce partial failures, latency, and costs; do not split a small application without justification. Consider our case: A local catalog receives a request, validates input, and retrieves fictional data. An unavailable dependency must produce a controlled error, not fabricated success. Now complete the lab: Draw client, interface, logic, and data. Run the example and predict codes 200, 404, and 400. Add a test with None. Document what happens if storage fails and how unlimited retries would be avoided. This code simulates responses; it is not an HTTP server. Compare expected and observed outcomes. Explain what you would change and how you would verify it. Use Polo’s criteria to review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”


## Extended lesson · Service interfaces and boundaries
Define input and output contracts, responsibility, and failure behavior. An error response must be distinguishable from a valid result. Avoid network dependencies when a local function meets the need.

**Additional lab:** Extend lookup with a valid key containing an empty string as its value. Check that the status remains 200, because existence and contents are distinct concepts. Design a test using None and one using a missing key. Draw a conceptual interface and document its limitations.

**Self-assessment with answer:** Does an empty value imply a missing resource? Not necessarily; it depends on the contract.

### Additional Alejandro teaching script
[Show the illustration and results matrix. Pause for practice.] “Let's explore service interfaces and boundaries. Define input and output contracts, responsibility, and failure behavior. An error response must be distinguishable from a valid result. Avoid network dependencies when a local function meets the need. Complete the lab: Extend lookup with a valid key containing an empty string as its value. Check that the status remains 200, because existence and contents are distinct concepts. Design a test using None and one using a missing key. Draw a conceptual interface and document its limitations. Compare expected and observed outcomes. Explain limitations and missing evidence. POLO will review the traceability of your work. Do not claim to have run pending tests.”

Material original; ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; technical execution, comprehensive review, and video production pending.
