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
**1. ¿Qué requiere una imagen de producción?**

- A) Confiar siempre en una etiqueta mutable.
- B) Incluir secretos dentro de la imagen.
- C) Gestionar versión, procedencia, actualizaciones y huella verificable.

**Correcta: C.** Gestionar versión, procedencia, actualizaciones y huella verificable.

**Repasa:** módulo 12, apartado Caso original.

**2. ¿La etiqueta de una imagen garantiza que siempre sea idéntica?**

- A) No; puede cambiar.
- B) Sí, siempre.
- C) Sí, sin comprobación adicional.

**Correcta: A.** No; puede cambiar.

**Repasa:** módulo 12, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos contenedores docker. Una imagen empaqueta el entorno de una aplicación; un contenedor es una instancia que se ejecuta a partir de una imagen. Los contenedores comparten el núcleo del sistema anfitrión o de una máquina virtual intermedia. No equivalen automáticamente a aislamiento absoluto. Evita privilegios elevados y secretos en imágenes. Considera este caso: Un programa de práctica imprime un mensaje. Empaquetarlo permite describir su entorno. Una etiqueta de imagen puede cambiar; para producción se debe gestionar versión, procedencia, actualizaciones y huella verificable. Ahora realiza el laboratorio: Crea hello.py con print('Local practice') y Dockerfile solo con las cinco instrucciones FROM a CMD. Si Docker está instalado y autorizado, ejecuta los comandos comentados por separado en la terminal. La construcción puede descargar una imagen y requiere conexión; no abras cuentas de pago. Espera Local practice. Si no puedes ejecutar, entrega el diseño marcado no probado. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Imagen, proceso y aislamiento
Distingue archivo de construcción, imagen y contenedor. El contexto de construcción puede incluir archivos innecesarios; delimítalo a una carpeta de práctica y excluye secretos. Una imagen base requiere revisión de procedencia y mantenimiento. Un contenedor sin red sigue necesitando límites de recursos y permisos adecuados.

**Laboratorio complementario:** Dibuja el ciclo Dockerfile, imagen y contenedor. Si Docker está disponible y autorizado, realiza el laboratorio original y registra versión, etiqueta, salida y código de salida. Compara la salida con python hello.py. Si no está disponible, entrega el diagrama y marca la ejecución pendiente.

**Autoevaluación con respuesta:** ¿Un contenedor sin red garantiza que no exista riesgo? No; también importan archivos, permisos y recursos.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en imagen, proceso y aislamiento. Distingue archivo de construcción, imagen y contenedor. El contexto de construcción puede incluir archivos innecesarios; delimítalo a una carpeta de práctica y excluye secretos. Una imagen base requiere revisión de procedencia y mantenimiento. Un contenedor sin red sigue necesitando límites de recursos y permisos adecuados. Ahora realiza el laboratorio: Dibuja el ciclo Dockerfile, imagen y contenedor. Si Docker está disponible y autorizado, realiza el laboratorio original y registra versión, etiqueta, salida y código de salida. Compara la salida con python hello.py. Si no está disponible, entrega el diagrama y marca la ejecución pendiente. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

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
**1. What does a production image require?**

- A) Always trust a mutable tag.
- B) Include secrets inside the image.
- C) Manage version, provenance, updates, and verifiable digest.

**Correct: C.** Manage version, provenance, updates, and verifiable digest.

**Review:** module 12, section Original case.

**2. Does an image tag guarantee identical content forever?**

- A) No; it can change.
- B) Yes, always.
- C) Yes, without further verification.

**Correct: A.** No; it can change.

**Review:** module 12, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study docker containers. An image packages an application environment; a container is a running instance of an image. Containers share the kernel of a host or intermediary virtual machine. They do not automatically provide absolute isolation. Avoid elevated privileges and secrets in images. Consider this case: A practice program prints a message. Packaging it describes its environment. An image tag can change; production needs version, provenance, update, and verifiable digest management. Now complete the lab: Create hello.py containing print('Local practice') and a Dockerfile with only the five FROM-through-CMD instructions. If Docker is installed and authorized, run the commented commands separately in the terminal. Building may download an image and require network access; do not open paid accounts. Expect Local practice. If execution is unavailable, submit the design marked untested. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Image, process, and isolation
Distinguish build file, image, and container. Build context can contain unnecessary files; restrict it to a practice folder and exclude secrets. A base image needs provenance and maintenance review. A network-disabled container still needs appropriate resource and permission controls.

**Additional lab:** Draw the Dockerfile, image, and container lifecycle. If Docker is available and authorized, perform the original lab and record version, tag, output, and exit code. Compare with python hello.py. If unavailable, submit the diagram and mark execution pending.

**Self-assessment with answer:** Does a network-disabled container guarantee no risk? No; files, permissions, and resources also matter.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore image, process, and isolation. Distinguish build file, image, and container. Build context can contain unnecessary files; restrict it to a practice folder and exclude secrets. A base image needs provenance and maintenance review. A network-disabled container still needs appropriate resource and permission controls. Now complete the lab: Draw the Dockerfile, image, and container lifecycle. If Docker is available and authorized, perform the original lab and record version, tag, output, and exit code. Compare with python hello.py. If unavailable, submit the diagram and mark execution pending. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
