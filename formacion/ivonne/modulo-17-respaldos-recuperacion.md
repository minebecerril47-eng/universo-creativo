# IVONNE · Módulo 17 — Respaldos y recuperación

![Lámina técnica bilingüe / Bilingual technical illustration · 17](disenos/modulo-17.svg)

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

La frecuencia y retención dependen de la política y del riesgo. No existe una única regla para todas las empresas. Como referencia, algunas organizaciones aplican el patrón 3-2-1: tres copias, dos tipos de medio y una copia fuera del sitio o aislada. Es una guía de diseño, no una garantía ni sustituto de las pruebas de restauración. Una extensión utilizada en entornos empresariales es 3-2-1-1-0: añade una copia fuera de línea, aislada o inmutable y busca cero errores en las verificaciones de recuperación. No es una obligación universal ni reemplaza la política de la organización. CISA recomienda conservar copias de seguridad cifradas y fuera de línea, y probar periódicamente su disponibilidad e integridad.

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

**Plan ficticio HZ-BK-01 — Horizonte**
- Datos protegidos: 20 documentos sintéticos en la carpeta PracticeData/Reports/; no contiene datos personales.
- Copia incremental: todos los días a las 20:00, zona America/Mexico_City (UTC−6).
- Copia completa: cada domingo a la 01:00.
- Retención: 14 copias diarias, 8 semanales y 12 mensuales.
- Protección: cifrado en tránsito y reposo; la clave queda bajo custodia de un rol autorizado y nunca se copia a la ficha.
- Destino: repositorio principal más una copia aislada fuera del entorno de trabajo.
- RPO objetivo: 24 horas. RTO objetivo: 8 horas. Son objetivos ficticios del ejercicio, no recomendaciones universales.
- Última copia exitosa: jueves 3 de diciembre de 2026, 20:00.
- Trabajo programado: viernes 4 de diciembre, 20:00; resultado: fallido.
- Hora de análisis: sábado 5 de diciembre de 2026, 10:00. No se ha confirmado una nueva copia exitosa.
- Incidente de indisponibilidad declarado: sábado 5 de diciembre, 09:00. Para este ejercicio, el RTO se cuenta en horas calendario.

**Tareas:**
1. Identificar alcance, exclusiones, frecuencia, retención, cifrado y responsables.
2. Calcular la antigüedad de la última copia exitosa y compararla con el RPO.
3. Calcular el objetivo de RTO desde la hora de declaración del incidente.
4. Explicar la diferencia entre sincronización y respaldo.
5. Planear una restauración simulada de un archivo de muestra en carpeta aislada; no usar producción.
6. Registrar resultado, desviaciones y escalamiento por la copia fallida.

**Entregable:** plan de respaldo, calendario, cálculos RPO/RTO y registro de prueba.

## 3. Plantilla de prueba

| Campo | Registro |
|---|---|
| ID ficticio | |
| Plan / versión | |
| Alcance y exclusiones | |
| Frecuencia y retención | |
| Ubicación y tipo de copia | |
| Última copia exitosa | |
| Trabajo fallido y hora | |
| Cifrado y custodia de clave (sin revelar clave) | |
| Hora de declaración del incidente | |
| Objetivo RPO / antigüedad de copia | |
| Objetivo RTO / vencimiento | |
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

**1. ¿Sincronización y respaldo son iguales?**
A) Sí, siempre.  
B) Sí, si los archivos tienen el mismo nombre.  
C) No.

**Correcta: C.** No.

**Repasa:** módulo 17, escena 2 · Respaldo, sincronización y archivo.

**2. ¿Una copia completada demuestra restauración exitosa?**
A) No; hay que probarla.  
B) Sí, basta el estado completado.  
C) Sí, sin verificar el contenido.

**Correcta: A.** No; hay que probarla.

**Repasa:** módulo 17, escena 7 · Pruebas, fallos y responsabilidades.

**3. ¿Quién define RPO/RTO?**
A) Cada agente por su cuenta.  
B) La organización según riesgo y necesidad.  
C) El estudiante sin consultar el riesgo.

**Correcta: B.** La organización según riesgo y necesidad.

**Repasa:** módulo 17, escena 3 · RPO y RTO.

**4. ¿Se restaura sobre producción en esta práctica?**
A) Sí, sobre archivos reales.  
B) Sí, sin autorización.  
C) No.

**Correcta: C.** No.

**Repasa:** módulo 17, escena 5 · Restauración segura.

**5. ¿Qué debe registrar una prueba?**
A) Copia, autorización, entorno, resultado y responsable.  
B) Solo el nombre del archivo.  
C) Solo la duración.

**Correcta: A.** Copia, autorización, entorno, resultado y responsable.

**Repasa:** módulo 17, escena 7 · Pruebas, fallos y responsabilidades.

**6. ¿Se oculta una copia fallida?**
A) Sí, para mejorar las estadísticas.  
B) No; se documenta y escala.  
C) Sí, si ocurre una sola vez.

**Correcta: B.** No; se documenta y escala.

**Repasa:** módulo 17, escena 7 · Pruebas, fallos y responsabilidades.
## 5. Accesibilidad, privacidad y referencias

- Entregar el plan y la plantilla en formato compatible con lectores de pantalla, con encabezados estructurados, campos identificados y tablas con encabezados.
- Comprobar navegación por teclado y foco visible.
- Expresar fechas, horas, zona y objetivos con texto; no depender solo de colores o diagramas.
- Describir verbalmente líneas de tiempo y pasos de restauración para personas invidentes.
- Para personas con discapacidad auditiva, ofrecer subtítulos sincronizados y transcripción completa.
- Usar solo archivos sintéticos y carpetas aisladas.
- No incluir claves, contraseñas, rutas internas, datos personales ni información de clientes.
- No restaurar sobre producción, sobrescribir archivos reales ni ejecutar pruebas destructivas.
- Registrar autorización, copia, destino, resultado y responsable.

**Referencias oficiales**
- NIST SP 800-34 Rev. 1 — guía de planificación de contingencia: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- NIST SP 800-209 — pautas de seguridad para infraestructura de almacenamiento: https://csrc.nist.gov/pubs/sp/800/209/final
- CISA — guía contra ransomware y protección de respaldos: https://www.cisa.gov/stopransomware/ransomware-guide
- Veeam — guía de buenas prácticas 3-2-1-1-0: https://bp.veeam.com/vbr/1_Assessment/A_Infra_Overview/infra_overview.html
- Restic — documentación oficial: https://restic.readthedocs.io/
- BorgBackup — documentación oficial: https://borgbackup.readthedocs.io/
- Clonezilla — documentación oficial: https://clonezilla.org/clonezilla-live-doc.php
- Microsoft — copia de seguridad de Windows: https://support.microsoft.com/es-es/windows/experience/backup-recovery/backup-restore-and-recovery-in-windows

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

Frequency and retention depend on policy and risk. There is no single rule for every company. As a design reference, some organizations use the 3-2-1 pattern: three copies, two types of media, and one copy off-site or isolated. It is a planning guideline, not a guarantee or a replacement for restore testing. An extension used in enterprise environments is 3-2-1-1-0: it adds one offline, air-gapped, or immutable copy and aims for zero errors in recovery verification. It is not a universal requirement and does not replace the organization's policy. CISA recommends keeping encrypted backups offline and regularly testing their availability and integrity.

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

**Fictional plan HZ-BK-01 — Horizon**
- Protected data: 20 synthetic documents in the PracticeData/Reports/ folder; no personal data.
- Incremental backup: daily at 8:00 PM, America/Mexico_City (UTC−6).
- Full backup: every Sunday at 1:00 AM.
- Retention: 14 daily copies, 8 weekly copies, and 12 monthly copies.
- Protection: encryption in transit and at rest; the key is held by an authorized role and is never copied into the worksheet.
- Destination: primary repository plus an isolated copy outside the working environment.
- RPO target: 24 hours. RTO target: 8 hours. These are fictional exercise objectives, not universal recommendations.
- Last successful backup: Thursday, December 3, 2026, 8:00 PM.
- Scheduled job: Friday, December 4, 8:00 PM; result: failed.
- Analysis time: Saturday, December 5, 2026, 10:00 AM. No newer successful backup has been confirmed.
- Service outage declared: Saturday, December 5, 9:00 AM. For this exercise, the RTO uses elapsed calendar hours.

**Tasks:**
1. Identify scope, exclusions, frequency, retention, encryption, and owners.
2. Calculate the age of the last successful backup and compare it with the RPO.
3. Calculate the RTO target from the incident declaration time.
4. Explain the difference between synchronization and backup.
5. Plan a simulated restore of a sample file in an isolated folder; do not use production.
6. Record the outcome, deviations, and escalation for the failed backup.

**Deliverable:** backup plan, schedule, RPO/RTO calculations, and test record.

## 3. Test template

| Field | Record |
|---|---|
| Fictional ID | |
| Plan / version | |
| Scope and exclusions | |
| Frequency and retention | |
| Backup location and type | |
| Last successful backup | |
| Failed job and time | |
| Encryption and key custody (never reveal key) | |
| Incident declaration time | |
| RPO target / backup age | |
| RTO target / deadline | |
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

**1. Are synchronization and backup the same?**
A) Yes, always.  
B) Yes, if file names match.  
C) No.

**Correct: C.** No.

**Review:** module 17, scene 2 · Backup, synchronization, and archive.

**2. Does a completed backup prove successful restoration?**
A) No; it must be tested.  
B) Yes, completed status is enough.  
C) Yes, without checking content.

**Correct: A.** No; it must be tested.

**Review:** module 17, scene 7 · Testing, failures, and responsibilities.

**3. Who defines RPO/RTO?**
A) Each agent independently.  
B) The organization based on risk and need.  
C) The learner without reviewing risk.

**Correct: B.** The organization based on risk and need.

**Review:** module 17, scene 3 · RPO and RTO.

**4. Do we restore to production in this exercise?**
A) Yes, over real files.  
B) Yes, without authorization.  
C) No.

**Correct: C.** No.

**Review:** module 17, scene 5 · Safe restoration.

**5. What should a test record include?**
A) Backup, authorization, environment, result, and owner.  
B) Only the file name.  
C) Only the duration.

**Correct: A.** Backup, authorization, environment, result, and owner.

**Review:** module 17, scene 7 · Testing, failures, and responsibilities.

**6. Should a failed backup be hidden?**
A) Yes, to improve statistics.  
B) No; document and escalate it.  
C) Yes, if it happens only once.

**Correct: B.** No; document and escalate it.

**Review:** module 17, scene 7 · Testing, failures, and responsibilities.
## 5. Accessibility, privacy, and references

- Provide the plan and worksheet in a screen-reader-friendly format, with structured headings, labeled fields, and properly identified table headers.
- Check keyboard navigation and visible focus.
- Express dates, times, time zone, and targets in text; do not rely only on colors or diagrams.
- Verbally describe timelines and restore steps for blind people.
- Provide synchronized captions and a complete transcript for people with hearing disabilities.
- Use synthetic files and isolated folders only.
- Do not include keys, passwords, internal paths, personal data, or customer information.
- Do not restore over production, overwrite real files, or run destructive tests.
- Record authorization, backup, destination, result, and owner.

**Official references**
- NIST SP 800-34 Rev. 1 — Contingency Planning Guide: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- NIST SP 800-209 — Security Guidelines for Storage Infrastructure: https://csrc.nist.gov/pubs/sp/800/209/final
- CISA — StopRansomware Guide and backup protection: https://www.cisa.gov/stopransomware/ransomware-guide
- Veeam — 3-2-1-1-0 best-practice guide: https://bp.veeam.com/vbr/1_Assessment/A_Infra_Overview/infra_overview.html
- Restic — official documentation: https://restic.readthedocs.io/
- BorgBackup — official documentation: https://borgbackup.readthedocs.io/
- Clonezilla — official documentation: https://clonezilla.org/clonezilla-live-doc.php
- Microsoft — Windows backup and restore: https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-restore-and-recovery-in-windows

## 6. Production control
- [x] Bilingual script, fictional plan, template, and rubric.
- [ ] Technical review of concepts and references.
- [ ] Instructor approval.
- [ ] ES / EN-US recording.
- [ ] Captions and quality review.

**Status:** complete bilingual written script; not approved for recording and no video recorded.


---

## 7. Plataformas para practicar y herramientas profesionales · Respaldos y recuperación

Los recursos gratuitos permiten practicar; los productos comerciales pueden añadir soporte, administración, automatización o funciones empresariales. Revisa siempre las condiciones y licencias vigentes; no se requiere una compra para completar el ejercicio.

**Práctica gratuita y software de código abierto:**
- restic: software libre con cifrado; herramienta técnica para copias de archivos: https://restic.net/
- BorgBackup: software libre de copias deduplicadas; requiere conocimientos de administración: https://www.borgbackup.org/
- Clonezilla: software libre para imágenes de disco; solo laboratorio docente con máquina virtual o disco desechable, nunca el disco principal del estudiante: https://clonezilla.org/
- Copia de seguridad de Windows: función integrada con alcance limitado; revisar qué elementos protege. No equivale automáticamente a un respaldo empresarial completo: https://support.microsoft.com/es-es/windows/experience/backup-recovery/backup-restore-and-recovery-in-windows

**Opciones profesionales de pago:**
- Acronis Cyber Protect Cloud: licenciamiento comercial por cargas de trabajo y servicios; precio mediante proveedor/partner y alcance contratado.
- Veeam Data Platform: licencias comerciales según edición, cargas protegidas y modalidad; cotización con proveedor o partner.
Los precios dependen de cantidad de datos, cargas, retención, soporte, región y contrato. La práctica se realiza con copias de archivos sintéticos; no se necesita comprar ni instalar estas herramientas.

**Actividad:** crear y restaurar una copia de archivos ficticios en almacenamiento propio de prueba. Verificar restauración, cifrado y custodia de claves; una copia no comprobada no es una recuperación demostrada.

**Regla profesional:** usa datos ficticios y equipos autorizados. No compartas credenciales, claves de recuperación, inventarios reales ni datos personales. El costo de una herramienta no garantiza por sí solo seguridad o cumplimiento.


---

## 8. Practice platforms and professional tools · Backup and recovery

Free resources allow learners to practice; commercial editions may add support, administration, automation, and enterprise capabilities. Features, prices, limits, and license terms change. Check official information before recommending or purchasing. Buying a tool is not required to complete this module.

**Free practice and open-source software:**
- restic: free, open-source software with encryption; a technical file-backup tool: https://restic.net/
- BorgBackup: free, open-source deduplicating backup software; requires administration skills: https://www.borgbackup.org/
- Clonezilla: free disk-imaging software; instructor-led lab with a virtual machine or disposable disk only, never the learner's primary drive: https://clonezilla.org/
- Windows Backup: built-in feature with limited scope; verify exactly what it protects. It is not automatically a complete enterprise backup: https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-restore-and-recovery-in-windows

**Paid professional options:**
- Acronis Cyber Protect Cloud: commercial licensing by workload and service; pricing is provided by a reseller/partner based on the contracted scope.
- Veeam Data Platform: commercial licensing depends on edition, protected workloads, and licensing model; obtain a quote from a provider or partner.
Prices depend on data volume, workloads, retention, support, region, and contract. Practice uses synthetic file copies; you do not need to buy or install these tools.

**Practice:** create and restore a backup of fictional files in your own test storage. Verify restoration, encryption, and key custody; an untested backup is not a demonstrated recovery.

**Professional rule:** use fictional scenarios and data. Respect licenses, authorization, and security policies. Never publish internal information, personal data, or credentials.
