# ALEJANDRO · Módulo 14 / Module 14
## Despliegue y monitoreo local / Local deployment and monitoring
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Versión / Release;Servicio local / Local service;Comprobación / Health check;Registro / Log](disenos/modulo-14.svg)

# Español
## Fundamentos
Un despliegue pone una versión disponible en un entorno definido. Una comprobación de salud informa si una condición concreta se cumple; no equivale a verificar toda la aplicación. Limita servicios de práctica a loopback y documenta cómo detenerlos.

## Caso original
Un servidor ficticio responde a /health con estado 200 y texto OK. Otras rutas devuelven 404. Un registro local permite observar las solicitudes sin almacenar datos sensibles.

## Laboratorio guiado
Guarda como health_demo.py y ejecuta python health_demo.py. Abre http://127.0.0.1:8000/health y una ruta inexistente en el navegador local. Registra estados esperados 200 y 404 y los realmente observados. Detén con Ctrl+C. Si el puerto está ocupado, elige otro puerto local libre y documenta el cambio. No uses este servidor en producción.

```
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        status = 200 if self.path == '/health' else 404
        self.send_response(status)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write(b'OK' if status == 200 else b'Not found')

with HTTPServer(('127.0.0.1', 8000), Handler) as server:
    server.serve_forever()
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
**1. ¿Qué devuelve /health en el caso ficticio?**

- A) 404 en todas las rutas.
- B) 200 y texto OK.
- C) 500 y contraseña.

**Correcta: B.** 200 y texto OK.

**Repasa:** módulo 14, apartado Caso original.

**2. ¿Un 200 en /health garantiza disponibilidad de todas las dependencias?**

- A) Sí, siempre.
- B) Sí, sin comprobación adicional.
- C) No; depende de qué verifica esa ruta.

**Correcta: C.** No; depende de qué verifica esa ruta.

**Repasa:** módulo 14, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos despliegue y monitoreo local. Un despliegue pone una versión disponible en un entorno definido. Una comprobación de salud informa si una condición concreta se cumple; no equivale a verificar toda la aplicación. Limita servicios de práctica a loopback y documenta cómo detenerlos. Considera este caso: Un servidor ficticio responde a /health con estado 200 y texto OK. Otras rutas devuelven 404. Un registro local permite observar las solicitudes sin almacenar datos sensibles. Ahora realiza el laboratorio: Guarda como health_demo.py y ejecuta python health_demo.py. Abre http://127.0.0.1:8000/health y una ruta inexistente en el navegador local. Registra estados esperados 200 y 404 y los realmente observados. Detén con Ctrl+C. Si el puerto está ocupado, elige otro puerto local libre y documenta el cambio. No uses este servidor en producción. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Comprobaciones de salud y límites
Distingue disponibilidad de un proceso y capacidad de atender una solicitud. Un endpoint de salud simple puede responder correctamente aunque una dependencia no funcione. Define qué condición prueba cada comprobación y conserva un procedimiento de parada.

**Laboratorio complementario:** Con el servidor original enlazado solo a 127.0.0.1, consulta /health y /missing, registra estados esperados 200 y 404 y detén el proceso. Verifica después que ya no responde. No expongas el servidor a internet. Dibuja una comprobación adicional conceptual para una dependencia local.

**Autoevaluación con respuesta:** ¿Un estado 200 demuestra que todos los datos son correctos? No; solo informa el resultado de esa solicitud.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en comprobaciones de salud y límites. Distingue disponibilidad de un proceso y capacidad de atender una solicitud. Un endpoint de salud simple puede responder correctamente aunque una dependencia no funcione. Define qué condición prueba cada comprobación y conserva un procedimiento de parada. Ahora realiza el laboratorio: Con el servidor original enlazado solo a 127.0.0.1, consulta /health y /missing, registra estados esperados 200 y 404 y detén el proceso. Verifica después que ya no responde. No expongas el servidor a internet. Dibuja una comprobación adicional conceptual para una dependencia local. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

# American English
## Foundations
Deployment makes a version available in a defined environment. A health check reports whether a particular condition holds; it does not verify the entire application. Restrict practice services to loopback and document how to stop them.

## Original case
A fictional server responds to /health with status 200 and text OK. Other routes return 404. Local logging allows observation of requests without storing sensitive data.

## Guided lab
Save as health_demo.py and run python health_demo.py. Open http://127.0.0.1:8000/health and a missing route in your local browser. Record expected statuses 200 and 404 and actual observations. Stop with Ctrl+C. If the port is occupied, choose another free local port and document the change. Do not use this server in production.

```
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        status = 200 if self.path == '/health' else 404
        self.send_response(status)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write(b'OK' if status == 200 else b'Not found')

with HTTPServer(('127.0.0.1', 8000), Handler) as server:
    server.serve_forever()
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
**1. What does /health return in the fictional case?**

- A) 404 on every route.
- B) 200 and text OK.
- C) 500 and a password.

**Correct: B.** 200 and text OK.

**Review:** module 14, section Original case.

**2. Does a 200 at /health guarantee all dependencies are available?**

- A) Yes, always.
- B) Yes, without further verification.
- C) No; it depends on what the route checks.

**Correct: C.** No; it depends on what the route checks.

**Review:** module 14, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study local deployment and monitoring. Deployment makes a version available in a defined environment. A health check reports whether a particular condition holds; it does not verify the entire application. Restrict practice services to loopback and document how to stop them. Consider this case: A fictional server responds to /health with status 200 and text OK. Other routes return 404. Local logging allows observation of requests without storing sensitive data. Now complete the lab: Save as health_demo.py and run python health_demo.py. Open http://127.0.0.1:8000/health and a missing route in your local browser. Record expected statuses 200 and 404 and actual observations. Stop with Ctrl+C. If the port is occupied, choose another free local port and document the change. Do not use this server in production. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Health checks and limits
Distinguish process availability from the ability to handle a request. A simple health endpoint can respond successfully even when a dependency fails. Define the condition each check tests and keep a shutdown procedure.

**Additional lab:** With the original server bound only to 127.0.0.1, request /health and /missing, record expected 200 and 404 statuses, and stop the process. Verify afterward that it no longer responds. Do not expose the server to the internet. Draw an additional conceptual check for a local dependency.

**Self-assessment with answer:** Does a 200 status prove all data is correct? No; it reports the outcome of that request.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore health checks and limits. Distinguish process availability from the ability to handle a request. A simple health endpoint can respond successfully even when a dependency fails. Define the condition each check tests and keep a shutdown procedure. Now complete the lab: With the original server bound only to 127.0.0.1, request /health and /missing, record expected 200 and 404 statuses, and stop the process. Verify afterward that it no longer responds. Do not expose the server to the internet. Draw an additional conceptual check for a local dependency. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
