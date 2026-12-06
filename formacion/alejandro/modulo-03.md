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
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica. ¿Todos los usuarios necesitan escritura? No, depende de la función.

Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de archivos, procesos y permisos. Un proceso es una instancia de un programa en ejecución. Los permisos controlan operaciones autorizadas sobre recursos. El principio de mínimo privilegio limita accesos a lo necesario. Nunca copies credenciales a registros de diagnóstico. Analicemos un caso: Un archivo de práctica contiene un texto, pero otro usuario no puede leerlo. Antes de ampliar permisos, confirma quién necesita acceso y para qué. No habilites acceso universal como solución automática. Ahora realiza este laboratorio: Dibuja una matriz de propietario, colaborador y visitante con operaciones de lectura, escritura y ejecución. Examina únicamente un archivo propio y registra permisos sin modificarlos. Ejecuta en POSIX y crea notas.txt con un editor antes del listado. La salida depende del sistema y de los procesos activos. Pausa para registrar los resultados. POLO revisará tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».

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
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data. Do all users need write access? No, it depends on their role.

POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on files, processes, and permissions. A process is an instance of a running program. Permissions control authorized operations on resources. Least privilege limits access to what is needed. Never copy credentials into diagnostic logs. Consider this case: A practice file contains text, but another user cannot read it. Before expanding permissions, confirm who needs access and why. Do not grant universal access as an automatic fix. Now complete the lab: Draw a matrix of owner, collaborator, and visitor with read, write, and execute operations. Examine only a file you own and record permissions without modifying them. Run in POSIX and create notes.txt using an editor before listing. Output depends on the system and running processes. Pause to record your results. POLO will review your method, evidence, and safety. You do not need to purchase services for this exercise.”

Material inicial original; ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, expanded instruction, comprehensive review, and video production pending.
