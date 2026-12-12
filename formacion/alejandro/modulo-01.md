# ALEJANDRO · Módulo 01 / Module 01
## Investigación y documentación técnica / Technical research and documentation
MINERVA B. ESCORZA · UNIVERSO CREATIVO

![Preguntar / Ask;Investigar / Research;Reproducir / Reproduce;Documentar / Document](disenos/modulo-01.svg)

# Español
## Objetivo y fundamentos
Formula una pregunta reproducible. Registra versión, entorno, fuente primaria, fecha y resultado observado. Una respuesta generada por IA es una hipótesis hasta que se contrasta con documentación y pruebas.

## Caso original
Un programa falla al abrir un archivo. Antes de cambiar código, reproduce el error con un archivo ficticio, registra el mensaje y comprueba la ruta. Distingue archivo inexistente de permisos insuficientes.

## Laboratorio guiado
Escribe una ficha de incidencia con pregunta, entorno, pasos, resultado esperado, resultado observado y fuente. Si no ejecutaste una prueba, indica pendiente.

```
python --version
```
El comando informa la versión instalada si Python está disponible; no garantiza una versión específica.

## Evidencia y evaluación
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica.

**1. ¿Qué comprobar primero si el programa no abre el archivo?**

- A) Reproducir el error con un archivo ficticio, registrar el mensaje y comprobar la ruta.
- B) Cambiar todo el código.
- C) Conceder permisos universales.

**Correcta: A.** Reproducir el error con un archivo ficticio, registrar el mensaje y comprobar la ruta.

**Repasa:** módulo 01, apartado Caso original.

**2. ¿Una respuesta de IA prueba que un comando funciona?**

- A) Sí, siempre.
- B) No: debe verificarse.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No: debe verificarse.

**Repasa:** módulo 01, apartado Objetivo y fundamentos / Laboratorio guiado.


Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de investigación y documentación técnica. Formula una pregunta reproducible. Registra versión, entorno, fuente primaria, fecha y resultado observado. Una respuesta generada por IA es una hipótesis hasta que se contrasta con documentación y pruebas. Analicemos un caso: Un programa falla al abrir un archivo. Antes de cambiar código, reproduce el error con un archivo ficticio, registra el mensaje y comprueba la ruta. Distingue archivo inexistente de permisos insuficientes. Ahora realiza este laboratorio: Escribe una ficha de incidencia con pregunta, entorno, pasos, resultado esperado, resultado observado y fuente. Si no ejecutaste una prueba, indica pendiente. El comando informa la versión instalada si Python está disponible; no garantiza una versión específica. Pausa para registrar los resultados. Con los criterios de Polo, revisa tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».

**Demostración para la actividad**

Un archivo de práctica no abre. Anota el programa, su versión, la ruta ficticia y el mensaje exacto. Repite el intento sin cambiar nada. Si una herramienta propone una causa, escribe cómo podrías distinguirla de otra explicación antes de modificar el proyecto.


## Ampliación didáctica · Reproducibilidad
Una incidencia reproducible incluye precondiciones, pasos mínimos, entorno y resultado. Reduce el ejemplo hasta conservar solo lo necesario. Registra el mensaje de error exacto, eliminando rutas privadas y secretos.

**Laboratorio adicional:** Compara dos ejecuciones con el mismo archivo de prueba y distintas rutas relativas. Anota el directorio actual y explica por qué cambia el resultado.

**Autoevaluación:** ¿Qué distingue un resultado esperado de uno observado? El primero es una predicción; el segundo exige ejecución.

### Guion complementario
[Mostrar el entorno de práctica y la lámina. Pausar para registrar una predicción.] «Profundicemos en reproducibilidad. Una incidencia reproducible incluye precondiciones, pasos mínimos, entorno y resultado. Reduce el ejemplo hasta conservar solo lo necesario. Registra el mensaje de error exacto, eliminando rutas privadas y secretos. Realiza el siguiente laboratorio: Compara dos ejecuciones con el mismo archivo de prueba y distintas rutas relativas. Anota el directorio actual y explica por qué cambia el resultado. Registra tu evidencia y explica las diferencias. No declares una prueba exitosa sin ejecutarla».

# American English
## Objective and foundations
Form a reproducible question. Record version, environment, primary source, date, and observed result. An AI-generated answer is a hypothesis until checked against documentation and tests.

## Original case
A program fails to open a file. Before changing code, reproduce the error with a fictional file, record the message, and check the path. Distinguish a missing file from insufficient permissions.

## Guided lab
Write an issue record with question, environment, steps, expected result, observed result, and source. If you did not run a test, mark it pending.

```
python --version
```
The command reports the installed version if Python is available; it does not guarantee a specific version.

## Evidence and assessment
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data.

**1. What should you check first when a program cannot open a file?**

- A) Reproduce the error with a fictional file, record the message, and check the path.
- B) Change all code.
- C) Grant universal permissions.

**Correct: A.** Reproduce the error with a fictional file, record the message, and check the path.

**Review:** module 01, section Original case.

**2. Does an AI answer prove a command works?**

- A) Yes, always.
- B) No: verify it.
- C) Yes, without further verification.

**Correct: B.** No: verify it.

**Review:** module 01, section Objective and foundations / Guided lab.


POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on technical research and documentation. Form a reproducible question. Record version, environment, primary source, date, and observed result. An AI-generated answer is a hypothesis until checked against documentation and tests. Consider this case: A program fails to open a file. Before changing code, reproduce the error with a fictional file, record the message, and check the path. Distinguish a missing file from insufficient permissions. Now complete the lab: Write an issue record with question, environment, steps, expected result, observed result, and source. If you did not run a test, mark it pending. The command reports the installed version if Python is available; it does not guarantee a specific version. Pause to record your results. Use Polo’s criteria to review your method, evidence, and safety. You do not need to purchase services for this exercise.”

**Activity demonstration**

A practice file won’t open. Record the application, version, fictional path, and exact message. Try again without changing anything. If a tool suggests a cause, explain how you could distinguish it from another explanation before modifying the project.


## Extended lesson · Reproducibility
A reproducible issue includes preconditions, minimal steps, environment, and outcome. Reduce the example to the essentials. Record the exact error message after removing private paths and secrets.

**Additional lab:** Compare two runs using the same practice file and different relative paths. Record the working directory and explain why the outcome changes.

**Self-assessment:** What distinguishes expected from observed results? The former is a prediction; the latter requires execution.

### Additional teaching script
[Show the practice environment and illustration. Pause to record a prediction.] “Let's explore reproducibility. A reproducible issue includes preconditions, minimal steps, environment, and outcome. Reduce the example to the essentials. Record the exact error message after removing private paths and secrets. Complete the following lab: Compare two runs using the same practice file and different relative paths. Record the working directory and explain why the outcome changes. Record evidence and explain differences. Do not declare a test successful without running it.”

Material original; ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, comprehensive review, and video production pending.
