# ALEJANDRO · Módulo 02 / Module 02
## Terminal y sistema Linux / Terminal and Linux system
MINERVA B. ESCORZA · UNIVERSO CREATIVO

![Ubicar / Locate;Crear carpeta / Create folder;Listar / List;Registrar / Record](disenos/modulo-02.svg)

# Español
## Objetivo y fundamentos
La terminal ejecuta comandos; el directorio de trabajo determina cómo se resuelven rutas relativas. Practica en una carpeta propia. No uses privilegios administrativos ni comandos destructivos para estos ejercicios.

## Caso original
En una terminal POSIX, pwd muestra el directorio actual, mkdir crea una carpeta y ls enumera archivos. Los comandos de PowerShell pueden diferir; identifica tu entorno primero.

## Laboratorio guiado
En una carpeta de práctica nueva, ejecuta los comandos de ejemplo, registra la ruta y crea un archivo de notas con un editor. Explica la diferencia entre ruta absoluta y relativa.

```
pwd
mkdir practica-alejandro
cd practica-alejandro
ls -a
```
Usa un nombre de carpeta que no exista previamente. Si falla mkdir, detente y revisa el contexto antes de continuar.

## Evidencia y evaluación
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica.

**1. ¿Qué muestra pwd en una terminal POSIX?**

- A) La lista de archivos.
- B) El directorio actual.
- C) La versión de Python.

**Correcta: B.** El directorio actual.

**Repasa:** módulo 02, apartado Caso original.

**2. ¿Una ruta relativa depende del directorio actual?**

- A) No, siempre es absoluta.
- B) No, depende del nombre del usuario.
- C) Sí.

**Correcta: C.** Sí.

**Repasa:** módulo 02, apartado Objetivo y fundamentos / Laboratorio guiado.


Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de terminal y sistema linux. La terminal ejecuta comandos; el directorio de trabajo determina cómo se resuelven rutas relativas. Practica en una carpeta propia. No uses privilegios administrativos ni comandos destructivos para estos ejercicios. Analicemos un caso: En una terminal POSIX, pwd muestra el directorio actual, mkdir crea una carpeta y ls enumera archivos. Los comandos de PowerShell pueden diferir; identifica tu entorno primero. Ahora realiza este laboratorio: En una carpeta de práctica nueva, ejecuta los comandos de ejemplo, registra la ruta y crea un archivo de notas con un editor. Explica la diferencia entre ruta absoluta y relativa. Usa un nombre de carpeta que no exista previamente. Si falla mkdir, detente y revisa el contexto antes de continuar. Pausa para registrar los resultados. Con los criterios de Polo, revisa tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».

**Demostración para la actividad**

Compara la ruta que muestra la terminal antes y después de entrar en la carpeta nueva. La segunda debería terminar con el nombre de esa carpeta. Si creas una nota allí, ¿desde qué ubicación bastaría con escribir solo el nombre del archivo?


## Ampliación didáctica · Rutas y navegación
Una ruta absoluta comienza en la raíz correspondiente al sistema; una relativa se interpreta desde el directorio de trabajo. Los nombres con espacios deben tratarse como un único argumento mediante comillas apropiadas al intérprete.

**Laboratorio adicional:** En una carpeta de práctica nueva crea dos subcarpetas con un editor de archivos. Navega entre ellas con cd y verifica cada ubicación con pwd en POSIX. Dibuja el árbol; no elimines archivos.

**Autoevaluación:** ¿cd modifica el contenido del archivo? No; cambia el directorio de trabajo del intérprete.

### Guion complementario
[Mostrar el entorno de práctica y la lámina. Pausar para registrar una predicción.] «Profundicemos en rutas y navegación. Una ruta absoluta comienza en la raíz correspondiente al sistema; una relativa se interpreta desde el directorio de trabajo. Los nombres con espacios deben tratarse como un único argumento mediante comillas apropiadas al intérprete. Realiza el siguiente laboratorio: En una carpeta de práctica nueva crea dos subcarpetas con un editor de archivos. Navega entre ellas con cd y verifica cada ubicación con pwd en POSIX. Dibuja el árbol; no elimines archivos. Registra tu evidencia y explica las diferencias. No declares una prueba exitosa sin ejecutarla».

# American English
## Objective and foundations
The terminal runs commands; the working directory determines how relative paths resolve. Practice in your own folder. Do not use administrative privileges or destructive commands for these exercises.

## Original case
In a POSIX shell, pwd displays the working directory, mkdir creates a directory, and ls lists files. PowerShell commands may differ; identify your environment first.

## Guided lab
In a new practice directory, run the example commands, record the path, and create a notes file using an editor. Explain the difference between absolute and relative paths.

```
pwd
mkdir practica-alejandro
cd practica-alejandro
ls -a
```
Use a directory name that does not already exist. If mkdir fails, stop and check context before continuing.

## Evidence and assessment
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data.

**1. What does pwd show in a POSIX terminal?**

- A) The file list.
- B) The current directory.
- C) The Python version.

**Correct: B.** The current directory.

**Review:** module 02, section Original case.

**2. Does a relative path depend on the current directory?**

- A) No, it is always absolute.
- B) No, it depends on the username.
- C) Yes.

**Correct: C.** Yes.

**Review:** module 02, section Objective and foundations / Guided lab.


POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on terminal and linux system. The terminal runs commands; the working directory determines how relative paths resolve. Practice in your own folder. Do not use administrative privileges or destructive commands for these exercises. Consider this case: In a POSIX shell, pwd displays the working directory, mkdir creates a directory, and ls lists files. PowerShell commands may differ; identify your environment first. Now complete the lab: In a new practice directory, run the example commands, record the path, and create a notes file using an editor. Explain the difference between absolute and relative paths. Use a directory name that does not already exist. If mkdir fails, stop and check context before continuing. Pause to record your results. Use Polo’s criteria to review your method, evidence, and safety. You do not need to purchase services for this exercise.”

**Activity demonstration**

Compare the paths shown before and after entering the new folder. The second should end with that folder’s name. If you create a note there, from which location would the filename alone be enough?


## Extended lesson · Paths and navigation
An absolute path starts at the system's relevant root; a relative path is interpreted from the working directory. Names containing spaces must be treated as a single argument using shell-appropriate quoting.

**Additional lab:** In a new practice folder create two subfolders using a file manager. Navigate between them using cd and verify each location with pwd on POSIX. Draw the tree; do not delete files.

**Self-assessment:** Does cd modify file contents? No; it changes the shell's working directory.

### Additional teaching script
[Show the practice environment and illustration. Pause to record a prediction.] “Let's explore paths and navigation. An absolute path starts at the system's relevant root; a relative path is interpreted from the working directory. Names containing spaces must be treated as a single argument using shell-appropriate quoting. Complete the following lab: In a new practice folder create two subfolders using a file manager. Navigate between them using cd and verify each location with pwd on POSIX. Draw the tree; do not delete files. Record evidence and explain differences. Do not declare a test successful without running it.”

Material original; ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, comprehensive review, and video production pending.
