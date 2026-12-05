# IVONNE · Módulo 17 — Respaldos y recuperación
## Guion audiovisual bilingüe completo · Español / English (US)

**Nivel:** Avanzado · **Duración:** 36 minutos. **Objetivo:** comprender el propósito de los respaldos, diferenciarlos de sincronización y almacenamiento, interpretar un plan ficticio, identificar RPO/RTO como objetivos definidos por la organización y documentar una prueba de restauración segura.  
**Entregable:** plan de respaldo sintético, calendario, matriz de responsabilidades y registro de una restauración simulada.  
**Límites:** no realizar respaldos, borrados ni restauraciones en sistemas reales; no almacenar información sensible en herramientas personales. Toda prueba utiliza archivos ficticios.  
**Estado:** guion bilingüe completo; video no grabado.

---

# PARTE I · ESPAÑOL

## 1. Guion hablado de IVONNE

### Escena 1 · Bienvenida (00:00–02:30)
**En pantalla:** “Módulo 17 · Respaldos y recuperación”.

**IVONNE dice:**
“¡Hola! Soy IVONNE. En este módulo aprenderemos por qué los respaldos son importantes y cómo se prepara una recuperación controlada.

Un respaldo es una copia de información que se conserva para poder recuperarla cuando ocurre una pérdida, daño o interrupción. Pero tener una copia no basta: debemos comprobar que se puede restaurar.

Trabajaremos con archivos de ejemplo y un plan ficticio. No realizaremos cambios en sistemas reales.”

### Escena 2 · Respaldo, sincronización y archivo (02:30–07:00)
**En pantalla:** tres conceptos separados.

**IVONNE dice:**
“Un respaldo no es lo mismo que sincronizar.

La sincronización mantiene archivos alineados entre ubicaciones. Si un archivo se elimina o modifica y el cambio se sincroniza, el problema puede propagarse.

Un respaldo conserva una copia recuperable de acuerdo con una política de retención y protección.

Un archivo histórico puede conservar información durante un periodo, pero no necesariamente permite restaurar un sistema completo.

Por eso preguntamos qué se protege, con qué frecuencia, dónde se conserva, quién puede acceder y cómo se prueba la recuperación.”

### Escena 3 · RPO y RTO (07:00–11:00)
**En pantalla:** línea de tiempo; RPO y RTO.

**IVONNE dice:**
“Dos conceptos ayudan a planificar la recuperación.

RPO es el objetivo de punto de recuperación: cuánto dato podría perderse, expresado como un intervalo de tiempo, según el objetivo definido.

RTO es el objetivo de tiempo de recuperación: cuánto tiempo se espera que tome restablecer un servicio o proceso.

Estos objetivos los define la organización según el impacto, el riesgo y sus capacidades. No son promesas que un agente de soporte pueda inventar.

En nuestro ejercicio utilizaremos valores ficticios solo para practicar su interpretación.”

### Escena 4 · Política de respaldo (11:00–16:00)
**En pantalla:** alcance, frecuencia, retención, protección, responsable, prueba.

**IVONNE dice:**
“Un plan de respaldo debe indicar qué información está incluida, con qué frecuencia se copia, cuánto tiempo se conserva, quién es responsable y cómo se protege.

También debe explicar dónde se guardan las copias, cómo se controla el acceso y qué ocurre si una tarea falla.

La frecuencia y retención dependen de la política y del riesgo. No existe una única regla para todas las empresas.

El estudiante no debe configurar una copia real. Debe aprender a leer el plan, identificar campos faltantes y escalar dudas.”

### Escena 5 · Restauración segura (16:00–22:00)
**En pantalla:** solicitud aprobada → copia identificada → entorno aislado → prueba → verificación.

**IVONNE dice:**
“Restaurar puede sobrescribir datos o afectar un servicio. Por eso se realiza mediante un procedimiento autorizado.

Antes de restaurar, se confirma la solicitud, el alcance, la copia correcta, el destino, el responsable y el impacto. Cuando corresponde, se utiliza un entorno aislado de prueba.

Después se verifica que los archivos sean legibles, que correspondan al punto de recuperación y que la persona autorizada confirme el resultado.

No restauramos sobre datos de producción ni sobrescribimos archivos reales como parte de este curso.”

### Escena 6 · Demostración con archivos ficticios (22:00–27:00)
**En pantalla:** “Informe-demo-A”, “Informe-demo-B”, fecha de copia ficticia.

**IVONNE dice:**
“En nuestra demostración hay dos archivos ficticios y una copia de práctica.

Primero identificamos el nombre de la copia y la fecha registrada. Después verificamos que corresponde al ejercicio y que el destino es una carpeta aislada de demostración.

Realizamos la restauración simulada, sin tocar archivos reales. Abrimos el archivo restaurado y comprobamos su contenido de muestra.

Finalmente registramos la hora, la copia utilizada, el resultado y cualquier diferencia.

Si el archivo no abre o la copia no coincide, detenemos la prueba y escalamos. No repetimos operaciones destructivas.”

### Escena 7 · Pruebas, fallos y responsabilidades (27:00–31:00)
**En pantalla:** prueba exitosa, fallo de copia, copia no disponible.

**IVONNE dice:**
“Una tarea de respaldo que aparece como completada no demuestra por sí sola que la recuperación funcionará.

Se necesitan pruebas de restauración periódicas según el plan. Registramos qué se probó, quién lo autorizó, cuánto tardó y qué resultado se obtuvo.

Si una copia falla, no ocultamos el evento. Seguimos el proceso de notificación y escalamiento. La responsabilidad puede estar distribuida entre soporte, infraestructura, seguridad y el propietario del servicio.”

### Escena 8 · Actividad y cierre (31:00–34:00)
**IVONNE dice:**
“Tu práctica consiste en diseñar un plan ficticio, identificar RPO y RTO definidos para el escenario y completar un registro de restauración simulada.

Recuerda: una copia no es suficiente si nunca se comprueba que puede recuperarse. ¡Hasta el siguiente módulo!”

## 2. Práctica del estudiante

Escenario ficticio: “Horizonte” protege documentos de trabajo. El plan del ejercicio establece RPO objetivo de 24 horas y RTO objetivo de 8 horas para el servicio de práctica. Estos valores no representan una recomendación universal.

**Tareas:**
1. Identificar alcance y exclusiones.
2. Registrar frecuencia y retención indicadas en la ficha.
3. Explicar RPO y RTO en palabras sencillas.
4. Completar una restauración simulada en carpeta aislada.
5. Registrar resultado y desviaciones.
6. Proponer escalamiento ante copia fallida.

**Entregable:** plan de respaldo, calendario y registro de prueba.

## 3. Plantilla de prueba

| Campo | Registro |
|---|---|
| ID ficticio | |
| Servicio / datos cubiertos | |
| Copia identificada | |
| Fecha de la copia | |
| Autorización | |
| Entorno de restauración | |
| RPO del escenario | |
| RTO del escenario | |
| Resultado esperado | |
| Resultado observado | |
| Diferencias / fallos | |
| Responsable | |
| Escalamiento | |

## 4. Autoevaluación

1. ¿Sincronización y respaldo son iguales? **No.**
2. ¿Una copia completada demuestra restauración exitosa? **No; hay que probarla.**
3. ¿Quién define RPO/RTO? **La organización según riesgo y necesidad.**
4. ¿Se restaura sobre producción en esta práctica? **No.**
5. ¿Qué debe registrar una prueba? **Copia, autorización, entorno, resultado y responsable.**
6. ¿Se oculta una copia fallida? **No; se documenta y escala.**

## 5. Accesibilidad, privacidad y referencias

- Diagramas descritos en voz alta; tablas con encabezados.
- Datos sintéticos y carpeta aislada.
- NIST Backup and Recovery resources: https://csrc.nist.gov/
- Microsoft Learn: https://learn.microsoft.com/es-es/
- Google Workspace Admin Help: https://support.google.com/a/?hl=es

## 6. Control de producción
- [x] Guion bilingüe, plan ficticio, plantilla y rúbrica.
- [ ] Revisión técnica de conceptos y referencias.
- [ ] Aprobación docente.
- [ ] Grabación ES / EN-US.
- [ ] Subtítulos y calidad.

---

# PART II · ENGLISH (US)

## 1. IVONNE's spoken script

### Scene 1 · Welcome (00:00–02:30)
**On screen:** “Module 17 · Backup and Recovery”.

**IVONNE says:**
“Hello! I'm IVONNE. In this module, we'll learn why backups matter and how controlled recovery is planned.

A backup is a copy of information kept so it can be recovered after loss, damage, or an interruption. But having a copy is not enough: we must verify that it can be restored.

We'll use sample files and a fictional plan. We will not make changes to real systems.”

### Scene 2 · Backup, synchronization, and archive (02:30–07:00)
**On screen:** three separate concepts.

**IVONNE says:**
“A backup is not the same as synchronization.

Synchronization keeps files aligned across locations. If a file is deleted or changed and that change synchronizes, the problem may spread.

A backup preserves a recoverable copy under a retention and protection policy.

An archive may retain historical information for a period, but it does not necessarily restore an entire system.

Ask what is protected, how often it is copied, where it is stored, who can access it, and how recovery is tested.”

### Scene 3 · RPO and RTO (07:00–11:00)
**On screen:** timeline; RPO and RTO.

**IVONNE says:**
“Two concepts help plan recovery.

RPO is the recovery point objective: the amount of data, expressed as a time interval, that the organization aims not to lose.

RTO is the recovery time objective: the target time for restoring a service or process.

The organization defines these objectives based on impact, risk, and capability. A support agent must not invent them as promises.

In our exercise, we will use fictional values only to practice interpreting them.”

### Scene 4 · Backup policy (11:00–16:00)
**On screen:** scope, frequency, retention, protection, owner, test.

**IVONNE says:**
“A backup plan should state what information is included, how often it is copied, how long it is retained, who is responsible, and how it is protected.

It should also explain where copies are stored, how access is controlled, and what happens if a job fails.

Frequency and retention depend on policy and risk. There is no single rule for every company.

Learners should not configure a real backup. They should learn to read the plan, identify missing fields, and escalate questions.”

### Scene 5 · Safe restoration (16:00–22:00)
**On screen:** approved request → identified copy → isolated environment → test → verification.

**IVONNE says:**
“Restoration may overwrite data or affect a service. It must follow an authorized procedure.

Before restoring, confirm the request, scope, correct backup, destination, owner, and impact. When appropriate, use an isolated test environment.

Then verify that files are readable, match the recovery point, and are accepted by the authorized person.

We will not restore over production data or overwrite real files in this course.”

### Scene 6 · Demonstration with fictional files (22:00–27:00)
**On screen:** “Sample-Report-A”, “Sample-Report-B”, fictional backup date.

**IVONNE says:**
“Our demonstration contains two fictional files and a practice backup.

First, identify the backup name and recorded date. Then confirm that it belongs to the exercise and that the destination is an isolated demo folder.

Perform the simulated restoration without touching real files. Open the restored sample and verify its example content.

Finally, record the time, backup used, outcome, and any difference.

If the file will not open or the copy does not match, stop the test and escalate. Do not repeat destructive operations.”

### Scene 7 · Testing, failures, and responsibilities (27:00–31:00)
**On screen:** successful test, failed backup, unavailable copy.

**IVONNE says:**
“A backup job marked complete does not by itself prove that recovery will work.

Restoration tests are required at the frequency defined by the plan. Record what was tested, who authorized it, how long it took, and the outcome.

If a backup fails, do not hide the event. Follow notification and escalation procedures. Responsibility may be shared among support, infrastructure, security, and the service owner.”

### Scene 8 · Activity and wrap-up (31:00–34:00)
**IVONNE says:**
“Your practice is to design a fictional plan, identify the RPO and RTO defined for the scenario, and complete a simulated restoration record.

Remember: a copy is not enough if nobody verifies that it can be recovered. See you in the next module!”

## 2. Learner practice

Fictional scenario: “Horizonte” protects work documents. The exercise plan sets an RPO target of 24 hours and an RTO target of 8 hours for the practice service. These values are not universal recommendations.

**Tasks:**
1. Identify scope and exclusions.
2. Record the frequency and retention stated in the exercise sheet.
3. Explain RPO and RTO in plain language.
4. Complete a simulated restore in an isolated folder.
5. Record the outcome and deviations.
6. Propose escalation for a failed backup.

**Deliverable:** backup plan, schedule, and test record.

## 3. Test template

| Field | Record |
|---|---|
| Fictional ID | |
| Service / covered data | |
| Identified backup | |
| Backup date | |
| Authorization | |
| Restore environment | |
| Scenario RPO | |
| Scenario RTO | |
| Expected result | |
| Observed result | |
| Differences / failures | |
| Owner | |
| Escalation | |

## 4. Knowledge check

1. Are synchronization and backup the same? **No.**
2. Does a completed backup prove successful restoration? **No; it must be tested.**
3. Who defines RPO/RTO? **The organization based on risk and need.**
4. Do we restore to production in this exercise? **No.**
5. What should a test record include? **Backup, authorization, environment, result, and owner.**
6. Should a failed backup be hidden? **No; document and escalate it.**

## 5. Accessibility, privacy, and references

- Describe diagrams aloud; use table headers.
- Synthetic data and isolated folder.
- NIST Backup and Recovery resources: https://csrc.nist.gov/
- Microsoft Learn: https://learn.microsoft.com/en-us/
- Google Workspace Admin Help: https://support.google.com/a/?hl=en

## 6. Production control
- [x] Bilingual script, fictional plan, template, and rubric.
- [ ] Technical review of concepts and references.
- [ ] Instructor approval.
- [ ] ES / EN-US recording.
- [ ] Captions and quality review.

**Status:** complete bilingual written script; not approved for recording and no video recorded.


---

## 10. Plataformas para practicar y herramientas profesionales · Respaldos y recuperación

Los recursos gratuitos permiten practicar; los productos comerciales pueden añadir soporte, administración, automatización o funciones empresariales. Revisa siempre las condiciones y licencias vigentes; no se requiere una compra para completar el ejercicio.

**Práctica gratuita:** restic (copias cifradas, software libre): https://restic.net/ · BorgBackup: https://www.borgbackup.org/ · Clonezilla: https://clonezilla.org/ · documentación de Windows Backup: https://support.microsoft.com/windows

**Opciones profesionales de pago:** Acronis Cyber Protect: https://www.acronis.com/products/cyber-protect/ · Veeam Data Platform: https://www.veeam.com/products/data-backup-recovery.html

**Actividad:** crear y restaurar una copia de archivos ficticios en almacenamiento propio de prueba. Verificar restauración, cifrado y custodia de claves; una copia no comprobada no es una recuperación demostrada.

**Regla profesional:** usa datos ficticios y equipos autorizados. No compartas credenciales, claves de recuperación, inventarios reales ni datos personales. El costo de una herramienta no garantiza por sí solo seguridad o cumplimiento.


---

## 11. Practice platforms and professional tools · Backup and recovery

Free resources allow learners to practice; commercial editions may add support, administration, automation, and enterprise capabilities. Features, prices, limits, and license terms change. Check official information before recommending or purchasing. Buying a tool is not required to complete this module.

**Free practice:** restic (encrypted backups, free software): https://restic.net/ · BorgBackup: https://www.borgbackup.org/ · Clonezilla: https://clonezilla.org/ · Windows backup help: https://support.microsoft.com/windows

**Paid professional options:** Acronis Cyber Protect: https://www.acronis.com/products/cyber-protect/ · Veeam Data Platform: https://www.veeam.com/products/data-backup-recovery.html

**Practice:** create and restore a backup of fictional files in your own test storage. Verify restoration, encryption, and key custody; an untested backup is not a demonstrated recovery.

**Professional rule:** use fictional scenarios and data. Respect licenses, authorization, and security policies. Never publish internal information, personal data, or credentials.
