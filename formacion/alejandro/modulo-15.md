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
¿Más servicios garantizan escalabilidad? No; depende de cargas, arquitectura y operación.

Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos arquitectura de servicios. Un servicio tiene responsabilidades, interfaces, dependencias y límites definidos. Separa presentación, lógica y almacenamiento cuando ello reduzca acoplamiento. Un sistema distribuido introduce fallos parciales, latencia y costos; no dividas una aplicación pequeña sin justificarlo. Veamos nuestro caso: Un catálogo local recibe una consulta, valida su entrada y recupera datos ficticios. Una dependencia no disponible debe producir un error controlado, no un éxito inventado. Ahora realiza el laboratorio: Dibuja cliente, interfaz, lógica y datos. Ejecuta el ejemplo y predice códigos 200, 404 y 400. Agrega una prueba con None. Documenta qué ocurriría si el almacenamiento falla y cómo se evitarían reintentos ilimitados. El código simula respuestas; no es un servidor HTTP. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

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
Do more services guarantee scalability? No; workload, architecture, and operations matter.

POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study service architecture. A service has defined responsibilities, interfaces, dependencies, and boundaries. Separate presentation, logic, and storage when doing so reduces coupling. Distributed systems introduce partial failures, latency, and costs; do not split a small application without justification. Consider our case: A local catalog receives a request, validates input, and retrieves fictional data. An unavailable dependency must produce a controlled error, not fabricated success. Now complete the lab: Draw client, interface, logic, and data. Run the example and predict codes 200, 404, and 400. Add a test with None. Document what happens if storage fails and how unlimited retries would be avoided. This code simulates responses; it is not an HTTP server. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
