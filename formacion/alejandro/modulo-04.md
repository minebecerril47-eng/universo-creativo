# ALEJANDRO · Módulo 04 / Module 04
## Redes y servicios web / Networks and web services
MINERVA B. ESCORZA · UNIVERSO CREATIVO

![Cliente / Client;Nombre y puerto / Name and port;Solicitud / Request;Respuesta / Response](disenos/modulo-04.svg)

# Español
## Objetivo y fundamentos
Una dirección IP identifica una interfaz dentro de un contexto de red; DNS traduce nombres mediante registros. HTTP intercambia solicitudes y respuestas; HTTPS protege la comunicación en tránsito mediante TLS cuando se valida correctamente. Un puerto identifica un extremo lógico de transporte.

## Caso original
En un laboratorio local, un servidor responde a una petición GET. Un estado 200 indica éxito de esa solicitud; 404 indica que el recurso solicitado no se encontró. Ninguno garantiza que todo el sistema funcione.

## Laboratorio guiado
Dibuja cliente, resolución de nombre, conexión y servidor. Usa una carpeta de práctica vacía con un index.html ficticio. Inicia el servidor solo en loopback y abre http://127.0.0.1:8000 en tu navegador. Detén con Ctrl+C al terminar.

```
python -m http.server 8000 --bind 127.0.0.1
```
Requiere Python 3. Usa exclusivamente archivos de práctica sin información privada; el servidor es didáctico, no de producción.

## Evidencia y evaluación
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica.

**1. ¿Qué indica HTTP 404 en el caso?**

- A) El recurso solicitado no se encontró.
- B) Todo el sistema funciona.
- C) Se validaron todas las dependencias.

**Correcta: A.** El recurso solicitado no se encontró.

**Repasa:** módulo 04, apartado Caso original.

**2. ¿Un servidor de prueba local es apropiado para producción?**

- A) Sí, siempre.
- B) No.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No.

**Repasa:** módulo 04, apartado Objetivo y fundamentos / Laboratorio guiado.


Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de redes y servicios web. Una dirección IP identifica una interfaz dentro de un contexto de red; DNS traduce nombres mediante registros. HTTP intercambia solicitudes y respuestas; HTTPS protege la comunicación en tránsito mediante TLS cuando se valida correctamente. Un puerto identifica un extremo lógico de transporte. Analicemos un caso: En un laboratorio local, un servidor responde a una petición GET. Un estado 200 indica éxito de esa solicitud; 404 indica que el recurso solicitado no se encontró. Ninguno garantiza que todo el sistema funcione. Ahora realiza este laboratorio: Dibuja cliente, resolución de nombre, conexión y servidor. Usa una carpeta de práctica vacía con un index.html ficticio. Inicia el servidor solo en loopback y abre http://127.0.0.1:8000 en tu navegador. Detén con Ctrl+C al terminar. Requiere Python 3. Usa exclusivamente archivos de práctica sin información privada; el servidor es didáctico, no de producción. Pausa para registrar los resultados. Con los criterios de Polo, revisa tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».


## Ampliación didáctica · Diagnóstico de HTTP
Separa conectividad, resolución de nombres, conexión y respuesta de aplicación. Un error de conexión no tiene necesariamente un código HTTP. Una respuesta 404 confirma que algún servidor respondió, pero no que la ruta exista.

**Laboratorio adicional:** Usa exclusivamente el servidor local del módulo. Compara index.html, una ruta ausente y el estado después de detener el servidor. Registra el resultado del navegador sin compartir información privada.

**Autoevaluación:** ¿404 y conexión rechazada significan lo mismo? No; corresponden a etapas distintas.

### Guion complementario
[Mostrar el entorno de práctica y la lámina. Pausar para registrar una predicción.] «Profundicemos en diagnóstico de http. Separa conectividad, resolución de nombres, conexión y respuesta de aplicación. Un error de conexión no tiene necesariamente un código HTTP. Una respuesta 404 confirma que algún servidor respondió, pero no que la ruta exista. Realiza el siguiente laboratorio: Usa exclusivamente el servidor local del módulo. Compara index.html, una ruta ausente y el estado después de detener el servidor. Registra el resultado del navegador sin compartir información privada. Registra tu evidencia y explica las diferencias. No declares una prueba exitosa sin ejecutarla».

# American English
## Objective and foundations
An IP address identifies an interface within a network context; DNS resolves names using records. HTTP exchanges requests and responses; HTTPS protects communication in transit using TLS when correctly validated. A port identifies a logical transport endpoint.

## Original case
In a local lab, a server responds to a GET request. Status 200 indicates success for that request; 404 indicates the requested resource was not found. Neither guarantees the entire system works.

## Guided lab
Draw client, name resolution, connection, and server. Use an empty practice folder with a fictional index.html. Start the server on loopback only and open http://127.0.0.1:8000 in your browser. Stop with Ctrl+C when finished.

```
python -m http.server 8000 --bind 127.0.0.1
```
Requires Python 3. Use only practice files without private information; this server is educational, not production-grade.

## Evidence and assessment
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data.

**1. What does HTTP 404 indicate in the case?**

- A) The requested resource was not found.
- B) The whole system works.
- C) All dependencies were validated.

**Correct: A.** The requested resource was not found.

**Review:** module 04, section Original case.

**2. Is a local test server appropriate for production?**

- A) Yes, always.
- B) No.
- C) Yes, without further verification.

**Correct: B.** No.

**Review:** module 04, section Objective and foundations / Guided lab.


POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on networks and web services. An IP address identifies an interface within a network context; DNS resolves names using records. HTTP exchanges requests and responses; HTTPS protects communication in transit using TLS when correctly validated. A port identifies a logical transport endpoint. Consider this case: In a local lab, a server responds to a GET request. Status 200 indicates success for that request; 404 indicates the requested resource was not found. Neither guarantees the entire system works. Now complete the lab: Draw client, name resolution, connection, and server. Use an empty practice folder with a fictional index.html. Start the server on loopback only and open http://127.0.0.1:8000 in your browser. Stop with Ctrl+C when finished. Requires Python 3. Use only practice files without private information; this server is educational, not production-grade. Pause to record your results. Use Polo’s criteria to review your method, evidence, and safety. You do not need to purchase services for this exercise.”


## Extended lesson · HTTP diagnosis
Separate connectivity, name resolution, connection, and application response. A connection failure does not necessarily have an HTTP status. A 404 confirms that a server responded, not that the route exists.

**Additional lab:** Use only the local server from this module. Compare index.html, a missing route, and behavior after stopping the server. Record browser results without sharing private information.

**Self-assessment:** Are 404 and connection refused equivalent? No; they occur at different stages.

### Additional teaching script
[Show the practice environment and illustration. Pause to record a prediction.] “Let's explore http diagnosis. Separate connectivity, name resolution, connection, and application response. A connection failure does not necessarily have an HTTP status. A 404 confirms that a server responded, not that the route exists. Complete the following lab: Use only the local server from this module. Compare index.html, a missing route, and behavior after stopping the server. Record browser results without sharing private information. Record evidence and explain differences. Do not declare a test successful without running it.”

Material original; ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, comprehensive review, and video production pending.
