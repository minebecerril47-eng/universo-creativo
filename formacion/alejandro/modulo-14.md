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
¿Un 200 en /health garantiza disponibilidad de todas las dependencias? No; depende de qué verifica esa ruta.

Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos despliegue y monitoreo local. Un despliegue pone una versión disponible en un entorno definido. Una comprobación de salud informa si una condición concreta se cumple; no equivale a verificar toda la aplicación. Limita servicios de práctica a loopback y documenta cómo detenerlos. Considera este caso: Un servidor ficticio responde a /health con estado 200 y texto OK. Otras rutas devuelven 404. Un registro local permite observar las solicitudes sin almacenar datos sensibles. Ahora realiza el laboratorio: Guarda como health_demo.py y ejecuta python health_demo.py. Abre http://127.0.0.1:8000/health y una ruta inexistente en el navegador local. Registra estados esperados 200 y 404 y los realmente observados. Detén con Ctrl+C. Si el puerto está ocupado, elige otro puerto local libre y documenta el cambio. No uses este servidor en producción. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. POLO revisará tus evidencias. No es necesario contratar servicios de pago para esta práctica».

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
Does a 200 at /health guarantee all dependencies are available? No; it depends on what the route checks.

POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study local deployment and monitoring. Deployment makes a version available in a defined environment. A health check reports whether a particular condition holds; it does not verify the entire application. Restrict practice services to loopback and document how to stop them. Consider this case: A fictional server responds to /health with status 200 and text OK. Other routes return 404. Local logging allows observation of requests without storing sensitive data. Now complete the lab: Save as health_demo.py and run python health_demo.py. Open http://127.0.0.1:8000/health and a missing route in your local browser. Record expected statuses 200 and 404 and actual observations. Stop with Ctrl+C. If the port is occupied, choose another free local port and document the change. Do not use this server in production. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. POLO will review your evidence. Paid services are not required for this exercise.”

Material inicial original. Ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, expanded instruction, comprehensive review, and video production pending.
