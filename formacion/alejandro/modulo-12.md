# ALEJANDRO · Módulo 12 / Module 12
## Contenedores Docker / Docker containers
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Código / Code;Imagen / Image;Contenedor / Container;Resultado / Result](disenos/modulo-12.svg)

# Español
## Fundamentos
Una imagen empaqueta el entorno de una aplicación; un contenedor es una instancia que se ejecuta a partir de una imagen. Los contenedores comparten el núcleo del sistema anfitrión o de una máquina virtual intermedia. No equivalen automáticamente a aislamiento absoluto. Evita privilegios elevados y secretos en imágenes.

## Caso original
Un programa de práctica imprime un mensaje. Empaquetarlo permite describir su entorno. Una etiqueta de imagen puede cambiar; para producción se debe gestionar versión, procedencia, actualizaciones y huella verificable.

## Laboratorio guiado
Crea hello.py con print('Local practice') y Dockerfile solo con las cinco instrucciones FROM a CMD. Si Docker está instalado y autorizado, ejecuta los comandos comentados por separado en la terminal. La construcción puede descargar una imagen y requiere conexión; no abras cuentas de pago. Espera Local practice. Si no puedes ejecutar, entrega el diseño marcado no probado.

```
# Dockerfile (save in an empty practice folder)
FROM python:3.13-slim
WORKDIR /app
COPY hello.py /app/hello.py
USER 10001
CMD ["python", "/app/hello.py"]

# hello.py (separate file)
# print('Local practice')

# Terminal commands (not part of Dockerfile)
# docker build -t uc-local-demo .
# docker run --rm --network none uc-local-demo
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
¿La etiqueta de una imagen garantiza que siempre sea idéntica? No; puede cambiar.

Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos contenedores docker. Una imagen empaqueta el entorno de una aplicación; un contenedor es una instancia que se ejecuta a partir de una imagen. Los contenedores comparten el núcleo del sistema anfitrión o de una máquina virtual intermedia. No equivalen automáticamente a aislamiento absoluto. Evita privilegios elevados y secretos en imágenes. Considera este caso: Un programa de práctica imprime un mensaje. Empaquetarlo permite describir su entorno. Una etiqueta de imagen puede cambiar; para producción se debe gestionar versión, procedencia, actualizaciones y huella verificable. Ahora realiza el laboratorio: Crea hello.py con print('Local practice') y Dockerfile solo con las cinco instrucciones FROM a CMD. Si Docker está instalado y autorizado, ejecuta los comandos comentados por separado en la terminal. La construcción puede descargar una imagen y requiere conexión; no abras cuentas de pago. Espera Local practice. Si no puedes ejecutar, entrega el diseño marcado no probado. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. POLO revisará tus evidencias. No es necesario contratar servicios de pago para esta práctica».

# American English
## Foundations
An image packages an application environment; a container is a running instance of an image. Containers share the kernel of a host or intermediary virtual machine. They do not automatically provide absolute isolation. Avoid elevated privileges and secrets in images.

## Original case
A practice program prints a message. Packaging it describes its environment. An image tag can change; production needs version, provenance, update, and verifiable digest management.

## Guided lab
Create hello.py containing print('Local practice') and a Dockerfile with only the five FROM-through-CMD instructions. If Docker is installed and authorized, run the commented commands separately in the terminal. Building may download an image and require network access; do not open paid accounts. Expect Local practice. If execution is unavailable, submit the design marked untested.

```
# Dockerfile (save in an empty practice folder)
FROM python:3.13-slim
WORKDIR /app
COPY hello.py /app/hello.py
USER 10001
CMD ["python", "/app/hello.py"]

# hello.py (separate file)
# print('Local practice')

# Terminal commands (not part of Dockerfile)
# docker build -t uc-local-demo .
# docker run --rm --network none uc-local-demo
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
Does an image tag guarantee identical content forever? No; it can change.

POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study docker containers. An image packages an application environment; a container is a running instance of an image. Containers share the kernel of a host or intermediary virtual machine. They do not automatically provide absolute isolation. Avoid elevated privileges and secrets in images. Consider this case: A practice program prints a message. Packaging it describes its environment. An image tag can change; production needs version, provenance, update, and verifiable digest management. Now complete the lab: Create hello.py containing print('Local practice') and a Dockerfile with only the five FROM-through-CMD instructions. If Docker is installed and authorized, run the commented commands separately in the terminal. Building may download an image and require network access; do not open paid accounts. Expect Local practice. If execution is unavailable, submit the design marked untested. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. POLO will review your evidence. Paid services are not required for this exercise.”

Material inicial original. Ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, expanded instruction, comprehensive review, and video production pending.
