# ALEJANDRO · Módulo 05 / Module 05
## Git y control de versiones / Git and version control
MINERVA B. ESCORZA · UNIVERSO CREATIVO

![Editar / Edit;Revisar / Review;Preparar / Stage;Confirmar / Commit](disenos/modulo-05.svg)

# Español
## Objetivo y fundamentos
Git registra cambios mediante commits. El área de preparación permite seleccionar qué entra en un commit. Una rama permite desarrollar cambios separados. Un repositorio local no es automáticamente una copia de seguridad remota.

## Caso original
Crea un archivo README.md ficticio, inicializa un repositorio local y revisa diferencias antes de confirmar. Nunca incluyas claves, contraseñas o datos personales; ignorar un archivo posteriormente no elimina versiones anteriores.

## Laboratorio guiado
En una carpeta nueva, ejecuta los comandos y modifica README.md con un editor. Revisa git diff antes de preparar otro cambio. Documenta dos versiones y su propósito.

```
git init
git status
git add README.md
git diff --cached
git commit -m "Initial practice documentation"
```
Crea README.md antes de git add. Si Git solicita identidad, configura un nombre y correo de práctica apropiados para ese repositorio; no publiques nada.

## Evidencia y evaluación
Entrega una ficha con entorno, versión, entrada, resultado esperado, resultado observado, errores y correcciones. Usa únicamente datos propios de práctica. ¿git add publica archivos en internet? No, prepara cambios locales.

Rúbrica POLO: comprensión 25; ejecución y razonamiento 35; evidencia reproducible 25; seguridad y claridad 15. Total 100. No se atribuyen resultados a pruebas no realizadas.

## Guion docente original
[Mostrar lámina. Abrir entorno local de práctica.] «Bienvenidos a la clase de git y control de versiones. Git registra cambios mediante commits. El área de preparación permite seleccionar qué entra en un commit. Una rama permite desarrollar cambios separados. Un repositorio local no es automáticamente una copia de seguridad remota. Analicemos un caso: Crea un archivo README.md ficticio, inicializa un repositorio local y revisa diferencias antes de confirmar. Nunca incluyas claves, contraseñas o datos personales; ignorar un archivo posteriormente no elimina versiones anteriores. Ahora realiza este laboratorio: En una carpeta nueva, ejecuta los comandos y modifica README.md con un editor. Revisa git diff antes de preparar otro cambio. Documenta dos versiones y su propósito. Crea README.md antes de git add. Si Git solicita identidad, configura un nombre y correo de práctica apropiados para ese repositorio; no publiques nada. Pausa para registrar los resultados. POLO revisará tu procedimiento, evidencia y seguridad. No necesitas contratar servicios para este ejercicio».

# American English
## Objective and foundations
Git records changes through commits. The staging area selects what goes into a commit. A branch allows separate development. A local repository is not automatically a remote backup.

## Original case
Create a fictional README.md, initialize a local repository, and review changes before committing. Never include keys, passwords, or personal data; ignoring a file later does not erase prior versions.

## Guided lab
In a new directory, run the commands and edit README.md with an editor. Review git diff before staging another change. Document two versions and their purpose.

```
git init
git status
git add README.md
git diff --cached
git commit -m "Initial practice documentation"
```
Create README.md before git add. If Git requests identity, configure an appropriate practice name and email for that repository; do not publish anything.

## Evidence and assessment
Submit a record with environment, version, input, expected outcome, observed outcome, errors, and corrections. Use only your own practice data. Does git add publish files online? No, it stages local changes.

POLO rubric: understanding 25; execution and reasoning 35; reproducible evidence 25; safety and clarity 15. Total 100. Do not attribute results to tests that were not performed.

## Original teaching script
[Show illustration. Open local practice environment.] “Welcome to our lesson on git and version control. Git records changes through commits. The staging area selects what goes into a commit. A branch allows separate development. A local repository is not automatically a remote backup. Consider this case: Create a fictional README.md, initialize a local repository, and review changes before committing. Never include keys, passwords, or personal data; ignoring a file later does not erase prior versions. Now complete the lab: In a new directory, run the commands and edit README.md with an editor. Review git diff before staging another change. Document two versions and their purpose. Create README.md before git add. If Git requests identity, configure an appropriate practice name and email for that repository; do not publish anything. Pause to record your results. POLO will review your method, evidence, and safety. You do not need to purchase services for this exercise.”

Material inicial original; ejecución de ejemplos, ampliación didáctica, revisión integral y producción audiovisual pendientes. / Original initial material; example execution, expanded instruction, comprehensive review, and video production pending.
