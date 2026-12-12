# ALEJANDRO · Módulo 03 / Module 03
## Archivos, procesos y permisos / Files, processes, and permissions
MINERVA B. ESCORZA · UNIVERSO CREATIVO

![Recurso / Resource;Identidad / Identity;Permiso / Permission;Revisión / Review](disenos/modulo-03.svg)

# Español
## Objetivo y fundamentos
Un proceso es una instancia de un programa en ejecución. Los permisos controlan operaciones autorizadas sobre recursos. El principio de mínimo privilegio limita accesos a lo necesario. Nunca copies credenciales a registros de diagnóstico.

## Caso original
Un archivo de práctica contiene un texto, pero otro usuario no puede leerlo. Antes de ampliar permisos, confirma quién necesita acceso y para qué. No habilites acceso universal como solución automática.

## Laboratorio guiado
Dibuja una matriz de propietario, colaborador y visitante con operaciones de lectura, escritura y ejecución. Examina únicamente un archivo propio y registra permisos sin modificarlos.

```
ls -l notas.txt
ps
```
Ejecuta en POSIX y crea notas.txt con un editor antes del listado. La salida depende del sistema y de los procesos activos.

## Evidencia y evaluación
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica.

**1. ¿Qué hacer antes de ampliar permisos?**

- A) Permitir acceso universal.
- B) Publicar el archivo.
- C) Confirmar quién necesita acceso y para qué.

**Correcta: C.** Confirmar quién necesita acceso y para qué.

**Repasa:** módulo 03, apartado Caso original.

**2. ¿Todos los usuarios necesitan escritura?**

- A) No, depende de la función.
- B) Sí, siempre.
- C) Sí, sin comprobación adicional.

**Correcta: A.** No, depende de la función.

**Repasa:** módulo 03, apartado Objetivo y fundamentos / Laboratorio guiado.


Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de archivos, procesos y permisos. Un proceso es una instancia de un programa en ejecución. Los permisos controlan operaciones autorizadas sobre recursos. El principio de mínimo privilegio limita accesos a lo necesario. Nunca copies credenciales a registros de diagnóstico. Analicemos un caso: Un archivo de práctica contiene un texto, pero otro usuario no puede leerlo. Antes de ampliar permisos, confirma quién necesita acceso y para qué. No habilites acceso universal como solución automática. Ahora realiza este laboratorio: Dibuja una matriz de propietario, colaborador y visitante con operaciones de lectura, escritura y ejecución. Examina únicamente un archivo propio y registra permisos sin modificarlos. Ejecuta en POSIX y crea notas.txt con un editor antes del listado. La salida depende del sistema y de los procesos activos. Pausa para registrar los resultados. Con los criterios de Polo, revisa tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».


## Ampliación didáctica · Permisos y diagnóstico
Distingue lectura, escritura y ejecución. En POSIX, los permisos sobre directorios tienen semántica diferente a los archivos; recorrer un directorio requiere permiso de búsqueda. No modifiques permisos para resolver un problema cuya causa todavía no conoces.

**Laboratorio adicional:** Representa un archivo compartido por dos roles ficticios. El propietario edita; el revisor solo lee. Examina un archivo propio con ls -l y compara los permisos observados con tu matriz conceptual.

**Autoevaluación:** ¿Es adecuado conceder escritura a todos para evitar errores? No; aplica mínimo privilegio.

### Guion complementario
[Mostrar el entorno de práctica y la lámina. Pausar para registrar una predicción.] «Profundicemos en permisos y diagnóstico. Distingue lectura, escritura y ejecución. En POSIX, los permisos sobre directorios tienen semántica diferente a los archivos; recorrer un directorio requiere permiso de búsqueda. No modifiques permisos para resolver un problema cuya causa todavía no conoces. Realiza el siguiente laboratorio: Representa un archivo compartido por dos roles ficticios. El propietario edita; el revisor solo lee. Examina un archivo propio con ls -l y compara los permisos observados con tu matriz conceptual. Registra tu evidencia y explica las diferencias. No declares una prueba exitosa sin ejecutarla».

# American English
## Objective and foundations
A process is an instance of a running program. Permissions control authorized operations on resources. Least privilege limits access to what is needed. Never copy credentials into diagnostic logs.

## Original case
A practice file contains text, but another user cannot read it. Before expanding permissions, confirm who needs access and why. Do not grant universal access as an automatic fix.

## Guided lab
Draw a matrix of owner, collaborator, and visitor with read, write, and execute operations. Examine only a file you own and record permissions without modifying them.

```
ls -l notas.txt
ps
```
Run in POSIX and create notes.txt using an editor before listing. Output depends on the system and running processes.

## Evidence and assessment
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data.

**1. What should you do before expanding permissions?**

- A) Allow universal access.
- B) Publish the file.
- C) Confirm who needs access and why.

**Correct: C.** Confirm who needs access and why.

**Review:** module 03, section Original case.

**2. Do all users need write access?**

- A) No, it depends on their role.
- B) Yes, always.
- C) Yes, without further verification.

**Correct: A.** No, it depends on their role.

**Review:** module 03, section Objective and foundations / Guided lab.


POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on files, processes, and permissions. A process is an instance of a running program. Permissions control authorized operations on resources. Least privilege limits access to what is needed. Never copy credentials into diagnostic logs. Consider this case: A practice file contains text, but another user cannot read it. Before expanding permissions, confirm who needs access and why. Do not grant universal access as an automatic fix. Now complete the lab: Draw a matrix of owner, collaborator, and visitor with read, write, and execute operations. Examine only a file you own and record permissions without modifying them. Run in POSIX and create notes.txt using an editor before listing. Output depends on the system and running processes. Pause to record your results. Use Polo’s criteria to review your method, evidence, and safety. You do not need to purchase services for this exercise.”


## Extended lesson · Permissions and diagnosis
Distinguish read, write, and execute. On POSIX, directory permissions differ from file permissions; traversing a directory requires search permission. Do not change permissions to fix an issue whose cause remains unknown.

**Additional lab:** Represent a file shared by two fictional roles. The owner edits; the reviewer only reads. Examine your own file with ls -l and compare observed permissions with your conceptual matrix.

**Self-assessment:** Is granting write access to everyone appropriate to avoid errors? No; apply least privilege.

### Additional teaching script
[Show the practice environment and illustration. Pause to record a prediction.] “Let's explore permissions and diagnosis. Distinguish read, write, and execute. On POSIX, directory permissions differ from file permissions; traversing a directory requires search permission. Do not change permissions to fix an issue whose cause remains unknown. Complete the following lab: Represent a file shared by two fictional roles. The owner edits; the reviewer only reads. Examine your own file with ls -l and compare observed permissions with your conceptual matrix. Record evidence and explain differences. Do not declare a test successful without running it.”

Material original; ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, comprehensive review, and video production pending.
