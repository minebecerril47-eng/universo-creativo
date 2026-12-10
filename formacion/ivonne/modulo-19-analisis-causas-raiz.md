# IVONNE · Módulo 19 — Análisis de causas raíz

![Lámina técnica bilingüe / Bilingual technical illustration · 19](disenos/modulo-19.svg)

## Guion audiovisual bilingüe completo · Español / English (US)

**Nivel:** Avanzado · **Duración:** 36 minutos. **Objetivo:** analizar un incidente ficticio separando síntomas, causa inmediata, factores contribuyentes y causa raíz sustentada; utilizar línea de tiempo, cinco porqués y diagrama causa-efecto; proponer acciones correctivas y preventivas verificables.  
**Entregable:** informe de análisis de causa raíz con evidencias, límites, acciones, responsables y fechas objetivo.  
**Regla:** no culpar personas ni presentar hipótesis como hechos. No analizar incidentes reales ni datos confidenciales en esta práctica.  
**Estado:** guion bilingüe completo; video no grabado.

---

# PARTE I · ESPAÑOL

## 1. Guion de IVONNE

### Escena 1 · Bienvenida (00:00–02:30)
**En pantalla:** “Módulo 19 · Análisis de causas raíz”.

**IVONNE dice:**
“¡Hola! Soy IVONNE. En este módulo aprenderemos a investigar por qué ocurrió un problema para reducir la posibilidad de que vuelva a suceder.

El análisis de causa raíz no busca encontrar a quién culpar. Busca comprender qué condiciones permitieron que ocurriera un incidente y qué podemos mejorar.

Trabajaremos con un caso ficticio y evidencia limitada. Aprenderemos a reconocer qué sabemos y qué todavía no podemos afirmar.”

### Escena 2 · Síntoma, causa y factor contribuyente (02:30–07:00)
**En pantalla:** síntoma → causa inmediata → factores contribuyentes → causa raíz sustentada.

**IVONNE dice:**
“El síntoma describe lo que se observó. La causa inmediata es el evento o condición que produjo directamente el efecto. Los factores contribuyentes son condiciones que facilitaron el incidente.

La causa raíz es una explicación sustentada que, si se aborda, puede reducir la probabilidad de repetición. No siempre existe una sola causa y no siempre podemos determinarla con la evidencia disponible.

Si falta información, lo escribimos. No inventamos una explicación para completar el informe.”

### Escena 3 · Línea de tiempo y evidencia (07:00–12:00)
**En pantalla:** secuencia de eventos ficticios.

**IVONNE dice:**
“Comenzamos con una línea de tiempo. Registramos qué ocurrió, cuándo, qué fuente lo confirma y qué nivel de certeza tiene.

Diferenciamos registros verificados, declaraciones, observaciones y suposiciones. No modificamos registros ni buscamos información fuera de nuestra autorización.

Una línea de tiempo ordenada permite ver qué ocurrió antes y después sin saltar directamente a una conclusión.”

### Escena 4 · Técnica de los cinco porqués (12:00–17:00)
**En pantalla:** cinco preguntas encadenadas.

**IVONNE dice:**
“Los cinco porqués son una técnica para profundizar en una explicación. No es obligatorio detenerse exactamente en cinco preguntas ni aceptar cualquier respuesta.

Cada respuesta debe apoyarse en evidencia. Si una respuesta es una suposición, hacemos una pregunta adicional o la marcamos como pendiente.

No usamos la técnica para culpar a una persona. Buscamos condiciones del proceso, diseño, comunicación, controles o recursos.”

### Escena 5 · Diagrama causa-efecto (17:00–21:00)
**En pantalla:** categorías: proceso, tecnología, información, personas/roles, entorno, medición.

**IVONNE dice:**
“Un diagrama causa-efecto ayuda a organizar posibles factores por categorías.

Podemos revisar proceso, tecnología, información, roles, entorno y medición. Estas categorías sirven para generar preguntas, no para afirmar que todas contribuyeron.

Después contrastamos cada factor con evidencia. Los factores sin respaldo quedan como hipótesis.”

### Escena 6 · Caso guiado (21:00–27:00)
**En pantalla:** caso ficticio HZ-901.

**Escenario:** una tarea de generación de reportes no se completó. El equipo detectó que el archivo de entrada tenía un formato diferente al esperado. No hay evidencia de pérdida de datos ni de acceso no autorizado.

**IVONNE dice:**
“En el caso HZ-901, un reporte no se generó.

El síntoma es que el archivo de salida no apareció. La evidencia indica que el archivo de entrada tenía un formato distinto al documentado.

Una hipótesis es que el proceso no reconoció ese formato. Para comprobarlo, el equipo autorizado reproduce el caso en un entorno de prueba con datos sintéticos.

También revisamos si el procedimiento explicaba los formatos aceptados y si existía una validación previa.

No afirmamos que una persona cometió un error. Puede existir una brecha en la documentación o en el control de entrada.

La causa raíz solo se declara cuando la evidencia la respalda. Si no, el informe queda como análisis provisional.”

### Escena 7 · Acciones correctivas y preventivas (27:00–31:00)
**En pantalla:** acción, responsable, fecha, evidencia de eficacia.

**IVONNE dice:**
“Una recomendación debe convertirse en una acción verificable.

Por ejemplo, actualizar la guía de formatos, incorporar una validación previa o definir un aviso cuando el archivo no cumple los requisitos.

Cada acción necesita responsable por rol, fecha objetivo, prioridad y una forma de comprobar su eficacia.

‘Tener más cuidado’ no es una acción suficientemente concreta. Debemos describir qué cambiará y cómo sabremos si funcionó.”

### Escena 8 · Cierre (31:00–33:00)
**IVONNE dice:**
“Tu práctica es elaborar una línea de tiempo, aplicar cinco porqués, organizar factores y proponer acciones medibles.

Recuerda: evidencia antes que suposición, mejora antes que culpa. ¡Hasta el siguiente módulo!”

## 2. Práctica del estudiante

**Caso ficticio HZ-901 — formato de archivo no reconocido**

| Hora | Evento | Fuente | Certeza |
|---|---|---|---|
| 09:00 | Se recibe el archivo sintético informe_demo.json | Registro de recepción REC-901 | Verificado |
| 09:05 | Inicia el proceso de importación | Registro de ejecución JOB-901 | Verificado |
| 09:06 | No se genera el archivo de salida; el registro indica “formato no compatible” | Registro de aplicación LOG-901 | Verificado |
| 09:12 | La guía vigente v1.2 documenta CSV, pero no JSON | Guía aprobada v1.2 | Verificado |
| 09:30 | El mismo archivo de muestra reproduce el error en entorno aislado | Registro de prueba TEST-901 | Verificado |
| 10:00 | El propietario del proceso comenta que el proveedor podría haber cambiado a JSON el día anterior | Declaración del propietario | Pendiente de corroborar |

**Límites de la evidencia:** no se ha localizado un aviso de cambio aprobado en el repositorio consultado; esto no demuestra que no exista en otro canal. La declaración del propietario no confirma por sí sola la fecha ni el alcance del cambio. No se modifica el proceso de producción.

**Tareas:**
1. Crear la línea de tiempo con fuente y nivel de certeza.
2. Distinguir síntoma, causa inmediata, factores contribuyentes y causa raíz confirmada o provisional.
3. Aplicar cinco porqués sin culpar personas; cada respuesta debe tener evidencia o quedar pendiente.
4. Completar un diagrama causa-efecto con categorías pertinentes.
5. Proponer tres acciones correctivas/preventivas con responsable por rol, fecha y evidencia de cierre.
6. Definir un indicador que permita comprobar si las acciones reducen la repetición.

**Entregable:** informe RCA sintético con hechos, hipótesis, acciones y métrica.

## 3. Plantilla RCA

| Campo | Registro |
|---|---|
| ID ficticio | |
| Problema observado | |
| Impacto | |
| Línea de tiempo | |
| Evidencia y fuente | |
| Causa inmediata | |
| Factores contribuyentes | |
| Causa raíz / provisional | |
| Hipótesis pendientes | |
| Acción | |
| Responsable por rol | |
| Fecha objetivo | |
| Indicador de eficacia | |

## 4. Autoevaluación

**1. ¿El RCA busca culpables?**
A) Sí, busca sancionar a una persona.  
B) No; busca causas y mejoras del sistema.  
C) Sí, busca asignar culpa antes de revisar datos.

**Correcta: B.** No; busca causas y mejoras del sistema.

**Repasa:** módulo 19, escena 1 · Bienvenida.

**2. ¿Una hipótesis es un hecho?**
A) Sí, si parece probable.  
B) Sí, aunque falten pruebas.  
C) No.

**Correcta: C.** No.

**Repasa:** módulo 19, escena 2 · Síntoma, causa y factor contribuyente.

**3. ¿Cada porqué debe tener evidencia?**
A) Sí, o quedar marcado como pendiente.  
B) No, basta con una opinión.  
C) No, se inventan respuestas para completar cinco.

**Correcta: A.** Sí, o quedar marcado como pendiente.

**Repasa:** módulo 19, escena 4 · Técnica de los cinco porqués.

**4. ¿Existe siempre una sola causa raíz?**
A) Sí, exactamente una en todos los casos.  
B) No necesariamente.  
C) Sí, aunque la evidencia muestre varios factores.

**Correcta: B.** No necesariamente.

**Repasa:** módulo 19, escena 2 · Síntoma, causa y factor contribuyente.

**5. ¿Una acción debe ser medible?**
A) No, basta decir que se tendrá cuidado.  
B) No, basta registrar una intención.  
C) Sí.

**Correcta: C.** Sí.

**Repasa:** módulo 19, escena 7 · Acciones correctivas y preventivas.

**6. ¿Se debe alterar evidencia?**
A) Nunca.  
B) Sí, para simplificar el informe.  
C) Sí, cuando contradice una hipótesis.

**Correcta: A.** Nunca.

**Repasa:** módulo 19, escena 3 · Línea de tiempo y evidencia.
## 5. Accesibilidad, privacidad y referencias

- Entregar línea de tiempo, diagrama y plantilla en formato compatible con lectores de pantalla, con encabezados estructurados, tablas con encabezados y orden de lectura claro.
- Proporcionar una descripción textual del diagrama causa-efecto; no depender solo de la distribución visual o los colores.
- Comprobar navegación por teclado y foco visible.
- Describir verbalmente eventos y cambios para personas invidentes.
- Para personas con discapacidad auditiva, incluir subtítulos sincronizados y transcripción completa.
- Usar únicamente nombres, archivos, registros y equipos ficticios.
- No modificar registros, capturas ni evidencia; no buscar información fuera de autorización.
- Separar hechos, declaraciones, hipótesis y conclusiones provisionales.
- No culpar personas ni publicar datos internos o personales.

**Referencias oficiales**
- ASQ — Root Cause Analysis: https://asq.org/quality-resources/root-cause-analysis
- Google SRE Workbook — cultura de postmortem sin culpa: https://sre.google/workbook/postmortem-culture/
- Atlassian — análisis post-incidente y postmortems: https://www.atlassian.com/incident-management/postmortem
- NIST SP 800-61 Rev. 3 — respuesta a incidentes: https://csrc.nist.gov/pubs/sp/800/61/r3/final

## 6. Control de producción
- [x] Guion bilingüe, caso, plantilla y rúbrica.
- [ ] Validación técnica de la metodología y referencias.
- [ ] Aprobación docente.
- [ ] Grabación y control de calidad.

---

# PART II · ENGLISH (US)

## 1. IVONNE's spoken script

### Scene 1 · Welcome (00:00–02:30)
**On screen:** “Module 19 · Root Cause Analysis”.

**IVONNE says:**
“Hello! I'm IVONNE. In this module, we'll learn how to investigate why an issue occurred so we can reduce the chance of it happening again.

Root cause analysis is not about finding someone to blame. It is about understanding which conditions allowed an incident to happen and what can be improved.

We'll work with a fictional case and limited evidence. We'll learn to identify what we know and what we cannot yet claim.”

### Scene 2 · Symptom, cause, and contributing factor (02:30–07:00)
**On screen:** symptom → immediate cause → contributing factors → evidence-supported root cause.

**IVONNE says:**
“A symptom describes what was observed. The immediate cause is the event or condition that directly produced the effect. Contributing factors are conditions that made the incident more likely.

A root cause is an evidence-supported explanation that, if addressed, may reduce recurrence. There may be more than one cause, and the available evidence may not be enough to determine it.

If information is missing, say so. Do not invent an explanation just to complete the report.”

### Scene 3 · Timeline and evidence (07:00–12:00)
**On screen:** fictional event sequence.

**IVONNE says:**
“Start with a timeline. Record what happened, when, which source supports it, and how certain it is.

Distinguish verified records, statements, observations, and assumptions. Do not alter records or seek information outside your authorization.

An organized timeline helps us see what happened before and after without jumping to a conclusion.”

### Scene 4 · Five Whys technique (12:00–17:00)
**On screen:** five connected questions.

**IVONNE says:**
“The Five Whys technique helps explore an explanation. You do not have to stop at exactly five questions, and you should not accept every answer automatically.

Each answer must be supported by evidence. If an answer is an assumption, ask another question or mark it as pending.

Do not use the technique to blame a person. Look for process, design, communication, control, or resource conditions.”

### Scene 5 · Cause-and-effect diagram (17:00–21:00)
**On screen:** categories: process, technology, information, people/roles, environment, measurement.

**IVONNE says:**
“A cause-and-effect diagram helps organize possible factors into categories.

You may review process, technology, information, roles, environment, and measurement. These categories generate questions; they do not prove that every factor contributed.

Then compare each factor with evidence. Unsupported factors remain hypotheses.”

### Scene 6 · Guided case (21:00–27:00)
**On screen:** fictional case HZ-901.

**Scenario:** a report-generation task did not complete. The team found that the input file used a different format than expected. There is no evidence of data loss or unauthorized access.

**IVONNE says:**
“In case HZ-901, a report was not generated.

The symptom is that the output file did not appear. The evidence indicates that the input file used a different format than the one documented.

One hypothesis is that the process did not recognize that format. To test it, the authorized team reproduces the case in a test environment using synthetic data.

We also check whether the procedure described accepted formats and whether an input validation step existed.

We do not claim that a person made a mistake. There may be a gap in documentation or input controls.

A root cause should be stated only when evidence supports it. Otherwise, the report remains provisional.”

### Scene 7 · Corrective and preventive actions (27:00–31:00)
**On screen:** action, owner, due date, effectiveness evidence.

**IVONNE says:**
“A recommendation must become a verifiable action.

For example, update the format guide, add an input validation step, or define a warning when a file does not meet requirements.

Each action needs a role-based owner, target date, priority, and a way to measure effectiveness.

‘Be more careful’ is not a sufficiently concrete action. Describe what will change and how you will know whether it worked.”

### Scene 8 · Wrap-up (31:00–33:00)
**IVONNE says:**
“Your practice is to build a timeline, apply the Five Whys, organize contributing factors, and propose measurable actions.

Remember: evidence before assumption, improvement before blame. See you in the next module!”

## 2. Learner practice

**Fictional case HZ-901 — unrecognized file format**

| Time | Event | Source | Certainty |
|---|---|---|---|
| 9:00 AM | Synthetic file informe_demo.json is received | Receipt log REC-901 | Verified |
| 9:05 AM | Import process starts | Job log JOB-901 | Verified |
| 9:06 AM | No output file is generated; log states “unsupported format” | Application log LOG-901 | Verified |
| 9:12 AM | Current guide v1.2 documents CSV but not JSON | Approved guide v1.2 | Verified |
| 9:30 AM | The same sample file reproduces the error in an isolated test environment | Test record TEST-901 | Verified |
| 10:00 AM | Process owner says the supplier may have switched to JSON the previous day | Owner statement | Pending corroboration |

**Evidence limits:** no approved change notice was found in the repository checked; this does not prove one does not exist in another channel. The owner's statement alone does not confirm the date or scope of the change. Do not modify the production process.

**Tasks:**
1. Create a timeline with source and confidence level.
2. Distinguish symptom, immediate cause, contributing factors, and confirmed or provisional root cause.
3. Apply the Five Whys without blaming people; support each answer with evidence or mark it pending.
4. Complete a cause-and-effect diagram using relevant categories.
5. Propose three corrective/preventive actions with role-based owner, due date, and closure evidence.
6. Define a metric that can show whether the actions reduce recurrence.

**Deliverable:** concise RCA report with facts, hypotheses, actions, and a metric.

## 3. RCA template

| Field | Record |
|---|---|
| Fictional ID | |
| Observed problem | |
| Impact | |
| Timeline | |
| Evidence and source | |
| Immediate cause | |
| Contributing factors | |
| Root cause / provisional | |
| Pending hypotheses | |
| Action | |
| Role-based owner | |
| Target date | |
| Effectiveness measure | |

## 4. Knowledge check

**1. Is RCA about blame?**
A) Yes, it seeks to punish a person.  
B) No; it is about causes and system improvement.  
C) Yes, it assigns blame before reviewing evidence.

**Correct: B.** No; it is about causes and system improvement.

**Review:** module 19, scene 1 · Welcome.

**2. Is a hypothesis a fact?**
A) Yes, if it seems likely.  
B) Yes, even without evidence.  
C) No.

**Correct: C.** No.

**Review:** module 19, scene 2 · Symptom, cause, and contributing factor.

**3. Does each Why need evidence?**
A) Yes, or it must be marked pending.  
B) No, an opinion is enough.  
C) No, invent answers to reach five.

**Correct: A.** Yes, or it must be marked pending.

**Review:** module 19, scene 4 · Five Whys technique.

**4. Is there always one root cause?**
A) Yes, exactly one in every case.  
B) Not necessarily.  
C) Yes, even if evidence shows several factors.

**Correct: B.** Not necessarily.

**Review:** module 19, scene 2 · Symptom, cause, and contributing factor.

**5. Should an action be measurable?**
A) No, saying to be more careful is enough.  
B) No, recording an intention is enough.  
C) Yes.

**Correct: C.** Yes.

**Review:** module 19, scene 7 · Corrective and preventive actions.

**6. Should evidence be altered?**
A) Never.  
B) Yes, to simplify the report.  
C) Yes, when it contradicts a hypothesis.

**Correct: A.** Never.

**Review:** module 19, scene 3 · Timeline and evidence.
## 5. Accessibility, privacy, and references

- Provide the timeline, diagram, and template in a screen-reader-friendly format, with structured headings, properly identified table headers, and a clear reading order.
- Provide a text description of the cause-and-effect diagram; do not rely only on visual layout or color.
- Check keyboard navigation and visible focus.
- Verbally describe events and changes for blind people.
- Provide synchronized captions and a complete transcript for people with hearing disabilities.
- Use fictional names, files, logs, and devices only.
- Do not alter logs, screenshots, or evidence; do not seek information outside authorization.
- Separate facts, statements, hypotheses, and provisional conclusions.
- Do not blame people or publish internal or personal data.

**Official references**
- ASQ — Root Cause Analysis: https://asq.org/quality-resources/root-cause-analysis
- Google SRE Workbook — blameless postmortem culture: https://sre.google/workbook/postmortem-culture/
- Atlassian — incident postmortems: https://www.atlassian.com/incident-management/postmortem
- PagerDuty — Incident Management and PD Reliability Platform pricing: https://www.pagerduty.com/pricing/
- PagerDuty — precios de Incident Management y PD Reliability Platform: https://www.pagerduty.com/pricing/
- NIST SP 800-61 Rev. 3 — incident response: https://csrc.nist.gov/pubs/sp/800/61/r3/final

## 6. Production control
- [x] Bilingual script, case, template, and rubric.
- [ ] Technical validation of methodology and references.
- [ ] Instructor approval.
- [ ] Recording and quality review.

**Status:** complete bilingual written script; not approved for recording and no video recorded.


---

## 7. Plataformas para practicar y herramientas profesionales · Análisis de causas raíz

Los recursos gratuitos permiten aprender y practicar; las ediciones comerciales pueden ofrecer soporte, administración, automatización y capacidades empresariales. Funciones, precios, límites y licencias cambian; comprueba siempre la información oficial. La compra de una herramienta no es requisito para completar el módulo.

**Práctica gratuita:**
- diagrams.net para diagramas causa-efecto y flujos: https://www.diagrams.net/
- LibreOffice Calc para cronologías, tablas e indicadores: https://www.libreoffice.org/
- Google Sheets con cuenta personal para cálculos y tablas ficticias: https://www.google.com/sheets/about/
- Google SRE Workbook y guías de Atlassian para postmortems: recursos gratuitos de aprendizaje, no un sistema de RCA empresarial.

**Opciones profesionales de pago (precios publicados consultados el 5 de diciembre de 2026):**
- PagerDuty Incident Management Free: hasta 5 usuarios, una guardia y una política de escalamiento; limita notificaciones SMS/teléfono a 100 al mes. Professional: USD 21 por usuario/mes anual o USD 25 mensual. Complementos como AIOps, PagerDuty Advance, Runbook Automation y Status Pages se cotizan por separado.
- PagerDuty PD Reliability Platform: oferta distinta con tarifa anual de plataforma: Starter USD 2,800/año; Essential USD 12,000/año; Plus USD 48,000/año; Ultimate por cotización. No confundir estos planes con Incident Management Professional por usuario.
- ServiceNow ITSM: plataforma empresarial por cotización, según módulos, usuarios y contrato.
Estas herramientas ayudan a registrar incidentes y coordinar acciones; no determinan automáticamente una causa raíz. La práctica se completa sin comprar una plataforma.

**Actividad:** aplicar 5 porqués y diagrama causa-efecto a un caso ficticio; separar causa confirmada, hipótesis y factores contribuyentes. No atribuir culpas sin evidencia.

**Regla profesional:** utiliza escenarios y datos ficticios. Respeta licencias, autorización y políticas de seguridad; no publiques información interna, datos personales ni credenciales.


---

## 8. Practice platforms and professional tools · Root-cause analysis

Free resources allow learners to practice; commercial editions may add support, administration, automation, and enterprise capabilities. Features, prices, limits, and license terms change. Check official information before recommending or purchasing. Buying a tool is not required to complete this module.

**Free practice:**
- diagrams.net for cause-and-effect and process diagrams: https://www.diagrams.net/
- LibreOffice Calc for timelines, tables, and metrics: https://www.libreoffice.org/
- Google Sheets with a personal account for fictional calculations and tables: https://www.google.com/sheets/about/
- Google SRE Workbook and Atlassian postmortem guidance: free learning resources, not an enterprise RCA system.

**Paid professional options (published prices checked December 5, 2026):**
- PagerDuty Incident Management Free: up to 5 users, one on-call schedule, and one escalation policy; SMS/phone notifications are limited to 100 per month. Professional: USD 21 per user/month billed annually or USD 25 billed monthly. Add-ons such as AIOps, PagerDuty Advance, Runbook Automation, and Status Pages are priced separately.
- PagerDuty PD Reliability Platform: a separate annual platform-fee offer: Starter USD 2,800/year; Essential USD 12,000/year; Plus USD 48,000/year; Ultimate is quote-based. Do not confuse these plans with per-user Incident Management Professional.
- ServiceNow ITSM: enterprise platform with quote-based pricing depending on modules, users, and contract.
These tools help record incidents and coordinate actions; they do not automatically determine a root cause. The practice can be completed without purchasing a platform.

**Practice:** apply the 5 Whys and a cause-and-effect diagram to a fictional case. Separate confirmed causes, hypotheses, and contributing factors. Do not assign blame without evidence.

**Professional rule:** use fictional scenarios and data. Respect licenses, authorization, and security policies. Never publish internal information, personal data, or credentials.
