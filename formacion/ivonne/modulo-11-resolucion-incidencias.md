# IVONNE · Módulo 11 — Resolución de incidencias

![Lámina técnica bilingüe / Bilingual technical illustration · 11](disenos/modulo-11.svg)

## Guion audiovisual bilingüe completo · Español / English (US)

**Nivel:** Intermedio · **Duración:** 35–40 minutos más práctica.  
**Objetivo:** aplicar un ciclo seguro y reproducible para investigar una incidencia: registrar el síntoma, determinar alcance, revisar información, formular una hipótesis, realizar una prueba autorizada, verificar el resultado, documentar y escalar cuando sea necesario.  
**Prerrequisitos:** M08 tickets y M09 clasificación y prioridad.  
**Entregable:** tres casos ficticios resueltos mediante un registro antes/después, pruebas realizadas, resultado y decisión de cierre o escalamiento.  
**Límites:** no ejecutar comandos, restablecimientos, cambios de red, permisos, antivirus, cuentas o configuraciones en sistemas reales sin autorización explícita. No investigar incidentes de seguridad por cuenta propia.  
**Estado:** guion completo bilingüe; no grabado. Requiere comprobación final de referencias y revisión de producción.

---

# PARTE I · ESPAÑOL

## 1. Preparación de la clase

Usar únicamente un entorno de demostración controlado y datos sintéticos. Los casos son inventados. No mostrar información de clientes, contraseñas, códigos, direcciones internas, registros privados ni identificadores reales.

**Ciclo de resolución que aprenderá el estudiante:**

1. Recibir y registrar el síntoma.
2. Confirmar alcance e impacto.
3. Consultar antecedentes y cambios recientes autorizados.
4. Formular una hipótesis comprobable.
5. Elegir una prueba segura y proporcional.
6. Obtener autorización antes de cualquier cambio.
7. Realizar una sola prueba a la vez.
8. Verificar con la persona y con evidencia.
9. Documentar el resultado.
10. Cerrar o escalar según el procedimiento.

## 2. Guion hablado de IVONNE

### Escena 1 · Bienvenida (00:00–02:30)

**En pantalla:** “Módulo 11 · Resolución de incidencias”. Subtítulo: “Investigar con método, no a prueba y error”.

**IVONNE dice:**

“¡Hola! Soy IVONNE. Ya sabemos registrar y clasificar tickets. Ahora vamos a trabajar en la resolución de incidencias.

Resolver no significa probar todos los botones hasta que algo funcione. Significa seguir un proceso ordenado, seguro y documentado.

Vamos a aprender a separar hechos de suposiciones, elegir una prueba a la vez, comprobar el resultado y reconocer cuándo debemos pedir apoyo.

Trabajaremos con tres situaciones ficticias. Ninguna requiere utilizar equipos ni cuentas reales.”

### Escena 2 · Síntoma, causa e impacto (02:30–06:00)

**En pantalla:** tres tarjetas: síntoma observado, causa posible, impacto confirmado.

**IVONNE dice:**

“Primero, diferenciemos tres conceptos.

El síntoma es lo que la persona observa: por ejemplo, ‘la aplicación no abre’.

La causa es el motivo que podría explicar ese comportamiento. Puede ser una conexión, una cuenta, un permiso, una actualización o una interrupción del servicio, pero no lo sabemos hasta comprobarlo.

El impacto describe qué tarea está afectada, a quién y con qué consecuencia.

No escribas una causa como si fuera un hecho. Si todavía no está comprobada, utiliza expresiones como ‘posible’, ‘pendiente de verificar’ o ‘hipótesis’.

Esta distinción evita diagnósticos apresurados y ayuda a que otra persona pueda continuar el trabajo.”

### Escena 3 · Alcance y preguntas de diagnóstico (06:00–10:00)

**En pantalla:** preguntas: una persona o varias; una aplicación o varias; desde cuándo; qué cambió; alternativa disponible.

**IVONNE dice:**

“Antes de cambiar nada, necesitamos comprender el alcance.

¿Afecta a una sola persona o a varias? ¿Ocurre en una aplicación o en diferentes servicios? ¿Desde cuándo sucede? ¿Qué mensaje aparece? ¿Hubo un cambio reciente conocido? ¿Existe una alternativa autorizada?

Pregunta por hechos observables. No pidas contraseñas, códigos, documentos privados ni acceso remoto fuera del procedimiento.

Si el caso puede implicar seguridad, privacidad o una cuenta comprometida, detén la resolución ordinaria y utiliza el canal de escalamiento correspondiente.”

### Escena 4 · Hipótesis y prueba controlada (10:00–15:00)

**En pantalla:** “hipótesis → prueba → resultado → siguiente decisión”.

**IVONNE dice:**

“Una hipótesis debe poder comprobarse y debe estar relacionada con la evidencia.

Por ejemplo, si una aplicación no abre para una persona, una hipótesis podría ser que la sesión necesita actualizarse. Pero antes de pedir una acción, revisamos la guía oficial y comprobamos si el procedimiento está autorizado.

No proponemos diez acciones al mismo tiempo. Si hacemos varios cambios, no sabremos cuál influyó en el resultado.

Elegimos una prueba segura, explicamos qué esperamos observar y registramos el resultado. Si no funciona, no culpamos a la persona ni repetimos sin sentido. Revisamos la evidencia y decidimos el siguiente paso.”

### Escena 5 · Autorización, riesgo y reversión (15:00–19:00)

**En pantalla:** tres columnas: permitido en práctica, requiere autorización, escalar.

**IVONNE dice:**

“Hay acciones que pueden parecer sencillas, pero tienen consecuencias.

Consultar un mensaje de error ficticio o revisar una guía pública puede formar parte de una práctica segura.

Cambiar permisos, restablecer una cuenta, modificar la red, instalar software, desactivar una protección o reiniciar un servicio requiere autorización y el procedimiento de la organización.

Si una acción puede afectar a otras personas o provocar pérdida de información, no la ejecutamos sin aprobación, plan de reversión y responsable definido.

Ante una alerta de seguridad, no borramos archivos, no limpiamos registros y no intentamos investigar por nuestra cuenta. Escalamos.”

### Escena 6 · Demostración: caso A, aplicación que no abre (19:00–24:00)

**En pantalla:** ticket ficticio HZ-501.

**Ticket:** “La aplicación de práctica no abre”. Una persona afectada. Mensaje ficticio: “No se pudo cargar la página”. No hay alerta de seguridad ni otros reportes.

**IVONNE dice:**

“En el caso A, una persona informa que la aplicación de práctica no abre.

Paso uno: registramos el síntoma exacto y cuándo empezó.

Paso dos: confirmamos si afecta solo a esa aplicación o a otros servicios autorizados.

Paso tres: consultamos el estado oficial del servicio, si existe una página de estado.

Paso cuatro: verificamos la guía de soporte y la cuenta de práctica, sin solicitar secretos.

Paso cinco: elegimos una comprobación permitida, como volver a cargar la página de demostración, si el procedimiento lo permite.

Después comprobamos si la aplicación abre. Si el problema continúa, registramos el resultado y escalamos al equipo responsable.

No afirmamos que la causa sea la conexión, el navegador o el servidor sin evidencia.”

### Escena 7 · Demostración: caso B, varias personas afectadas (24:00–29:00)

**En pantalla:** ticket ficticio HZ-502 y tres reportes relacionados.

**IVONNE dice:**

“En el caso B, tres personas informan que no pueden acceder a la misma herramienta.

Ahora el alcance es diferente. Relacionamos los tickets según el sistema disponible, registramos el horario de los reportes y comprobamos si existe una interrupción anunciada.

No pedimos a cada persona que haga cambios distintos. Eso podría complicar el diagnóstico.

El equipo responsable revisa el servicio y determina si existe una incidencia compartida. Nosotros mantenemos informadas a las personas con mensajes claros y sin prometer una hora de solución que no esté confirmada.

La evidencia nueva puede cambiar el impacto y la prioridad. Si eso sucede, actualizamos el ticket y explicamos el motivo.”

### Escena 8 · Demostración: caso C, posible riesgo de seguridad (29:00–32:00)

**En pantalla:** ticket ficticio HZ-503. Aviso: “No interactuar con enlaces ni archivos sospechosos”.

**IVONNE dice:**

“En el caso C, una persona informa que recibió un mensaje inesperado que podría ser una suplantación.

Este caso no se resuelve como una falla ordinaria. No pedimos que abra el enlace para probarlo, no solicitamos que nos envíe contraseñas y no investigamos el remitente desde una cuenta personal.

Registramos la descripción mínima necesaria y seguimos el procedimiento de seguridad. Si la persona ya interactuó con el mensaje, le indicamos que siga las instrucciones oficiales de su organización y escalamos inmediatamente por el canal definido.

No prometemos que la cuenta está segura hasta que el equipo autorizado lo confirme.”

### Escena 9 · Verificación y cierre (32:00–36:00)

**En pantalla:** antes / acción autorizada / después / confirmación.

**IVONNE dice:**

“Una incidencia no está resuelta solo porque realizamos una acción.

Necesitamos comprobar el resultado esperado. Cuando sea posible, la persona confirma que puede completar la tarea. Registramos la prueba, la fecha, el resultado y cualquier limitación.

Si la solución es temporal, lo decimos claramente y dejamos el seguimiento correspondiente. Si no se resolvió o excede nuestras funciones, transferimos el caso con el contexto necesario.

Un cierre profesional permite que otra persona entienda qué pasó, qué se probó y qué falta.”

### Escena 10 · Actividad y cierre (36:00–38:00)

**En pantalla:** tres casos y registro antes/después.

**IVONNE dice:**

“Ahora resolverás tres casos ficticios. Para cada uno documentarás el síntoma, el alcance, la hipótesis, la prueba autorizada, el resultado y la decisión final.

Recuerda: una hipótesis no es un hecho; una acción no es una solución hasta que se verifica; y pedir apoyo a tiempo también es resolver.

¡Gracias por tu trabajo!”

## 3. Práctica del estudiante

### Caso A · Aplicación de práctica

Una persona no puede abrir una aplicación de demostración. Solo hay un reporte. El mensaje indica “No se pudo cargar la página”. No se conoce la causa.

### Caso B · Herramienta compartida

Tres personas reportan que no pueden acceder a la misma herramienta. Los reportes comenzaron en un periodo similar. No hay todavía confirmación oficial de interrupción.

### Caso C · Mensaje sospechoso

Una persona recibió un mensaje inesperado que solicita iniciar sesión desde un enlace. No se sabe si hizo clic.

**Para cada caso entrega:**
1. Síntoma exacto.
2. Alcance confirmado y datos faltantes.
3. Impacto y prioridad orientativa.
4. Dos hipótesis posibles, claramente marcadas.
5. Prueba segura y autorización necesaria.
6. Resultado esperado y resultado observado (si no se ejecutó, indicar “no ejecutado”).
7. Decisión: continuar, cerrar o escalar.
8. Mensaje de seguimiento.

### Plantilla de resolución

| Campo | Registro |
|---|---|
| ID ficticio | |
| Síntoma | |
| Inicio y frecuencia | |
| Personas / servicios afectados | |
| Hechos confirmados | |
| Información pendiente | |
| Hipótesis | |
| Prueba propuesta | |
| Autorización | |
| Resultado esperado | |
| Resultado observado | |
| Siguiente paso | |
| Responsable | |
| Mensaje al usuario | |

**Entregable:** tres registros de resolución con evidencia y decisiones justificadas.

## 4. Autoevaluación

**1. ¿Qué es un síntoma?**  
A) La causa confirmada. B) Lo que se observa. C) La solución.  
**Correcta: B.** El síntoma describe el comportamiento observado.

**Repasa:** módulo 11, escena 2 · Síntoma, causa e impacto.

**2. ¿Cuántas hipótesis conviene probar a la vez?**  
A) Todas las posibles. B) Una prueba controlada cada vez. C) Ninguna debe registrarse.  
**Correcta: B.** Así se puede relacionar el resultado con la prueba.

**Repasa:** módulo 11, escena 4 · Hipótesis y prueba controlada.

**3. ¿Qué haces si varias personas reportan el mismo problema?**  
A) Las ignoras por separado. B) Relacionas los reportes y revisas el alcance. C) Cambias sus cuentas.  
**Correcta: B.** Los reportes relacionados pueden indicar una incidencia compartida.

**Repasa:** módulo 11, escena 7 · Demostración: caso B, varias personas afectadas.

**4. ¿Qué haces ante un posible mensaje de suplantación?**  
A) Abrir el enlace. B) Reenviarlo a tu correo personal. C) Seguir el procedimiento de seguridad y escalar.  
**Correcta: C.** No se investiga ni se manipula fuera de autorización.

**Repasa:** módulo 11, escena 8 · Demostración: caso C, posible riesgo de seguridad.

**5. ¿Cuándo se considera verificada una solución?**  
A) Cuando se intenta una acción. B) Cuando se confirma el resultado esperado y se documenta. C) Cuando el ticket lleva mucho tiempo abierto.  
**Correcta: B.**

**Repasa:** módulo 11, escena 9 · Verificación y cierre.

**6. ¿Qué debe hacerse si una acción requiere permisos administrativos?**  
A) Utilizar la cuenta de otra persona. B) Solicitar autorización y seguir el procedimiento. C) Buscar una forma de evitar el control.  
**Correcta: B.**

**Repasa:** módulo 11, escena 5 · Autorización, riesgo y reversión.

## 5. Accesibilidad, privacidad y calidad

- Entregar las tres fichas de resolución en formato compatible con lectores de pantalla, con encabezados estructurados, campos identificados, tablas con encabezados y orden de lectura claro.
- Comprobar navegación por teclado y foco visible.
- Describir verbalmente los mensajes, estados y resultados para personas invidentes; no depender solo de capturas, iconos o colores.
- Para personas con discapacidad auditiva, ofrecer subtítulos sincronizados y transcripción completa; no comunicar instrucciones solo mediante voz o sonidos.
- Utilizar nombres, tickets y mensajes ficticios.
- No mostrar credenciales, sesiones, direcciones internas ni datos de clientes.
- Mantener las acciones administrativas fuera de la demostración del estudiante.
- No pedir acceso remoto ni compartir pantalla privada.
- Explicar cuándo detenerse y escalar.
- Mantener separada la clave de POLO.

## 6. Referencias oficiales

- Microsoft Support — solucionadores de problemas de Windows: https://support.microsoft.com/es-es/support/get-help/windows-troubleshooters
- Ubuntu — ayuda y documentación: https://help.ubuntu.com/
- Microsoft Sysinternals — conjunto de herramientas de diagnóstico (recurso avanzado, solo laboratorio autorizado): https://learn.microsoft.com/es-mx/sysinternals/downloads/sysinternals-suite
- RustDesk — documentación del servidor OSS autohospedado: https://rustdesk.com/docs/en/self-host/rustdesk-server-oss/
- Atlassian — gestión de incidentes: https://www.atlassian.com/itsm/incident-management
- NIST — SP 800-61 Rev. 3, respuesta a incidentes (documento oficial en inglés): https://csrc.nist.gov/pubs/sp/800/61/r3/final
- INCIBE — información sobre cómo reconocer y actuar ante el phishing: https://www.incibe.es/aprendeciberseguridad/phishing

Las referencias de soporte pueden incluir acciones que reinician, reinstalan, restablecen o modifican equipos y cuentas. No se ejecutan sin autorización, procedimiento, respaldo cuando corresponda y evaluación del impacto. Las herramientas de acceso remoto requieren consentimiento informado de la persona y autorización organizacional; nunca se solicitan contraseñas ni códigos.

## 7. Lista de control previa a grabación

- [ ] Tres escenarios ficticios y reproducibles.
- [ ] Cada prueba tiene propósito, autorización y resultado esperado.
- [ ] No se ejecutan cambios sobre sistemas reales.
- [ ] Las alertas de seguridad se escalan.
- [ ] Respuestas y rúbrica coinciden.
- [ ] Referencias verificadas.
- [ ] Subtítulos y transcripción preparados.
- [ ] La grabación y aprobación se registran solo cuando existan.

---

# PART II · ENGLISH (US)

## 1. Lesson preparation

Use only a controlled demonstration environment and synthetic data. All cases are fictional. Do not show customer information, passwords, codes, internal addresses, private logs, or real identifiers.

**The incident-resolution cycle:**

1. Receive and record the symptom.
2. Confirm scope and impact.
3. Review authorized history and recent changes.
4. Form a testable hypothesis.
5. Choose a safe and proportionate test.
6. Obtain authorization before making any change.
7. Perform one test at a time.
8. Verify the result with the person and supporting evidence.
9. Document the outcome.
10. Close or escalate according to procedure.

## 2. IVONNE's spoken script

### Scene 1 · Welcome (00:00–02:30)

**On screen:** “Module 11 · Incident Resolution”. Subtitle: “Investigate methodically, not by trial and error”.

**IVONNE says:**

“Hello! I'm IVONNE. We already know how to record and classify tickets. Now we'll work on incident resolution.

Resolving an issue does not mean clicking every button until something works. It means following an organized, safe, and documented process.

We'll learn to separate facts from assumptions, choose one test at a time, verify the outcome, and recognize when to ask for help.

We'll work through three fictional situations. None requires a real device or account.”

### Scene 2 · Symptom, cause, and impact (02:30–06:00)

**On screen:** three cards: observed symptom, possible cause, confirmed impact.

**IVONNE says:**

“First, let's distinguish three concepts.

A symptom is what the person observes. For example, ‘the application will not open’.

A cause is a possible reason for that behavior. It could involve connectivity, an account, a permission, an update, or a service interruption, but we do not know until we verify it.

Impact describes which task is affected, who is affected, and what the consequence is.

Do not write a cause as though it were a fact. If it has not been verified, use wording such as ‘possible’, ‘pending verification’, or ‘hypothesis’.

This distinction prevents rushed diagnoses and helps another person continue the work.”

### Scene 3 · Scope and diagnostic questions (06:00–10:00)

**On screen:** questions: one person or several; one app or several; when it started; what changed; available alternative.

**IVONNE says:**

“Before changing anything, we need to understand the scope.

Does it affect one person or several? Does it happen in one application or across different services? When did it start? What message appears? Was there a known recent change? Is an authorized alternative available?

Ask about observable facts. Do not request passwords, codes, private documents, or remote access outside the approved procedure.

If the case may involve security, privacy, or a compromised account, stop ordinary troubleshooting and use the appropriate escalation channel.”

### Scene 4 · Hypothesis and controlled test (10:00–15:00)

**On screen:** “hypothesis → test → result → next decision”.

**IVONNE says:**

“A hypothesis must be testable and related to the evidence.

For example, if an application will not open for one person, one hypothesis might be that the session needs to be refreshed. But before suggesting an action, check the official guidance and confirm that the procedure is authorized.

Do not suggest ten actions at once. If we make several changes, we will not know which one affected the result.

Choose one safe test, explain what we expect to observe, and record the outcome. If it does not work, do not blame the person or repeat the same action without a reason. Review the evidence and decide what to do next.”

### Scene 5 · Authorization, risk, and rollback (15:00–19:00)

**On screen:** three columns: allowed in practice, requires authorization, escalate.

**IVONNE says:**

“Some actions may look simple but have consequences.

Reading a fictional error message or checking a public help page may be part of a safe practice exercise.

Changing permissions, resetting an account, modifying a network, installing software, disabling protection, or restarting a service requires authorization and the organization's procedure.

If an action could affect other people or cause data loss, do not perform it without approval, a rollback plan, and an identified owner.

For a security alert, do not delete files, clear logs, or investigate on your own. Escalate.”

### Scene 6 · Demonstration: case A, application will not open (19:00–24:00)

**On screen:** fictional ticket HZ-501.

**Ticket:** “The practice application will not open”. One person affected. Fictional message: “The page could not be loaded”. No security alert or other reports.

**IVONNE says:**

“In case A, one person reports that the practice application will not open.

Step one: record the exact symptom and when it started.

Step two: confirm whether only that application is affected or whether other approved services are affected too.

Step three: check the official service status, if a status page exists.

Step four: review the support guidance and the practice account without requesting secrets.

Step five: choose an allowed check, such as reloading the demonstration page, if the procedure permits it.

Then verify whether the application opens. If the issue continues, record the result and escalate to the responsible team.

Do not claim the cause is the connection, browser, or server without evidence.”

### Scene 7 · Demonstration: case B, multiple people affected (24:00–29:00)

**On screen:** fictional ticket HZ-502 and three related reports.

**IVONNE says:**

“In case B, three people report that they cannot access the same tool.

The scope is now different. Link the tickets according to the available system, record when the reports arrived, and check whether an interruption has been announced.

Do not ask each person to make different changes. That could complicate the diagnosis.

The responsible team reviews the service and determines whether there is a shared incident. We keep people informed with clear messages and do not promise a resolution time that has not been confirmed.

New evidence may change impact and priority. If it does, update the ticket and explain why.”

### Scene 8 · Demonstration: case C, possible security risk (29:00–32:00)

**On screen:** fictional ticket HZ-503. Notice: “Do not interact with suspicious links or files”.

**IVONNE says:**

“In case C, someone reports receiving an unexpected message that may be an impersonation attempt.

This is not handled as an ordinary technical failure. Do not ask the person to open the link for testing, do not request passwords, and do not investigate the sender using a personal account.

Record only the minimum necessary description and follow the security procedure. If the person already interacted with the message, tell them to follow their organization's official instructions and escalate immediately through the defined channel.

Do not promise that the account is safe until the authorized team confirms it.”

### Scene 9 · Verification and closure (32:00–36:00)

**On screen:** before / authorized action / after / confirmation.

**IVONNE says:**

“An incident is not resolved merely because we performed an action.

We need to verify the expected result. When possible, the person confirms that they can complete the task. Record the test, date, result, and any limitations.

If the solution is temporary, say so clearly and create the required follow-up. If the issue remains unresolved or exceeds our role, transfer it with the necessary context.

A professional closure lets another person understand what happened, what was tested, and what remains.”

### Scene 10 · Activity and wrap-up (36:00–38:00)

**On screen:** three cases and before/after record.

**IVONNE says:**

“Now you'll resolve three fictional cases. For each one, document the symptom, scope, hypothesis, authorized test, result, and final decision.

Remember: a hypothesis is not a fact; an action is not a solution until it is verified; and asking for help at the right time is part of resolving an issue.

Thank you for your work!”

## 3. Learner practice

### Case A · Practice application

One person cannot open a demo application. There is only one report. The message says, “The page could not be loaded”. The cause is unknown.

### Case B · Shared tool

Three people report that they cannot access the same tool. The reports began around the same time. There is no official confirmation of an interruption yet.

### Case C · Suspicious message

A person received an unexpected message asking them to sign in through a link. It is not known whether they clicked it.

**For each case, submit:**
1. Exact symptom.
2. Confirmed scope and missing information.
3. Impact and suggested priority.
4. Two possible hypotheses, clearly labeled.
5. Safe test and required authorization.
6. Expected result and observed result (if not performed, state “not performed”).
7. Decision: continue, close, or escalate.
8. Follow-up message.

### Resolution template

| Field | Record |
|---|---|
| Fictional ID | |
| Symptom | |
| Start time and frequency | |
| People / services affected | |
| Confirmed facts | |
| Missing information | |
| Hypothesis | |
| Proposed test | |
| Authorization | |
| Expected result | |
| Observed result | |
| Next step | |
| Owner | |
| User message | |

**Deliverable:** three resolution records with evidence and justified decisions.

## 4. Knowledge check

**1. What is a symptom?**  
A) A confirmed cause. B) What is observed. C) The solution.  
**Correct: B.** A symptom describes the observed behavior.

**Review:** module 11, scene 2 · Symptom, cause, and impact.

**2. How many hypotheses should be tested at a time?**  
A) All possible ones. B) One controlled test at a time. C) None should be recorded.  
**Correct: B.** This helps connect the outcome to the test.

**Review:** module 11, scene 4 · Hypothesis and controlled test.

**3. What should you do when several people report the same issue?**  
A) Ignore the reports separately. B) Link the reports and review the scope. C) Change their accounts.  
**Correct: B.** Related reports may indicate a shared incident.

**Review:** module 11, scene 7 · Demonstration: case B, multiple people affected.

**4. What should you do with a possible impersonation message?**  
A) Open the link. B) Forward it to your personal email. C) Follow the security procedure and escalate.  
**Correct: C.** Do not investigate or handle it outside authorization.

**Review:** module 11, scene 8 · Demonstration: case C, possible security risk.

**5. When is a solution verified?**  
A) When an action is attempted. B) When the expected result is confirmed and documented. C) When the ticket has been open for a long time.  
**Correct: B.**

**Review:** module 11, scene 9 · Verification and closure.

**6. What should happen if an action requires administrator permissions?**  
A) Use another person's account. B) Obtain authorization and follow the procedure. C) Find a way around the control.  
**Correct: B.**

**Review:** module 11, scene 5 · Authorization, risk, and rollback.

## 5. Accessibility, privacy, and quality

- Provide the three incident worksheets in a screen-reader-friendly format, with structured headings, labeled fields, properly identified table headers, and a clear reading order.
- Check keyboard navigation and visible focus.
- Verbally describe messages, states, and outcomes for blind people; do not rely only on screenshots, icons, or color.
- Provide synchronized captions and a complete transcript for people with hearing disabilities; do not communicate instructions through speech or sound alone.
- Use fictional names, tickets, and messages.
- Do not show credentials, sessions, internal addresses, or customer data.
- Keep administrative actions out of the learner demonstration.
- Do not request remote access or private screen sharing.
- Explain when to stop and escalate.
- Keep POLO's answer key separate.

## 6. Official references

- Microsoft Support — Windows troubleshooters: https://support.microsoft.com/en-us/support/get-help/windows-troubleshooters
- Ubuntu — Help and documentation: https://help.ubuntu.com/
- Microsoft Sysinternals — troubleshooting suite (advanced resource, authorized lab only): https://learn.microsoft.com/en-us/sysinternals/downloads/sysinternals-suite
- RustDesk — self-hosted OSS server documentation: https://rustdesk.com/docs/en/self-host/rustdesk-server-oss/
- Atlassian — incident management: https://www.atlassian.com/itsm/incident-management
- NIST — SP 800-61 Rev. 3, Incident Response Recommendations: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- CISA — recognize and report phishing: https://www.cisa.gov/secure-our-world/recognize-and-report-phishing

Support references may include actions that restart, reinstall, reset, or modify devices and accounts. Do not perform them without authorization, a defined procedure, backups where applicable, and impact assessment. Remote access tools require the person's informed consent and organizational authorization; never request passwords or authentication codes.

## 7. Pre-recording checklist

- [ ] Three fictional, reproducible scenarios.
- [ ] Each test has a purpose, authorization, and expected result.
- [ ] No changes are performed on real systems.
- [ ] Security alerts are escalated.
- [ ] Answers and rubric match.
- [ ] References verified.
- [ ] Captions and transcript prepared.
- [ ] Recording and approval are marked only when they actually exist.

---

## Control de producción / Production status

- [x] Guion hablado completo en español.
- [x] Complete spoken script in English (US).
- [x] Tres demostraciones, prácticas, plantillas y evaluación.
- [x] Clave interna de POLO separada.
- [x] Seguridad, autorización, privacidad y accesibilidad.
- [ ] Verificación de enlaces y referencias.
- [ ] Revisión lingüística final.
- [ ] Aprobación académica.
- [ ] Grabación ES y EN-US.
- [ ] Subtítulos y transcripciones revisadas.
- [ ] Control de calidad audiovisual.

**Estado:** primera edición completa del guion bilingüe; no aprobado para grabación y video no grabado.


---

## 8. Plataformas para practicar y herramientas profesionales · Resolución de incidencias

Distingue herramientas gratuitas de aprendizaje de planes comerciales. Las funciones, límites, precios y disponibilidad regional pueden cambiar; revisa siempre la información oficial vigente. No se necesita comprar una herramienta para realizar el ejercicio básico.

**Práctica gratuita y software de código abierto:**
- Microsoft Support y Ubuntu Help: consulta de guías oficiales; no es necesario ejecutar cambios.
- Microsoft Sysinternals: herramientas gratuitas pero avanzadas; solo demostración docente en laboratorio autorizado, no necesarias para principiantes.
- RustDesk Client y RustDesk Server OSS: código abierto y autohospedado sin costo de licencia; requiere desplegar y mantener servidor, red y actualizaciones. No equivale a un servicio SaaS gratuito ni debe usarse para acceder a equipos reales en esta práctica.
Enlaces: https://support.microsoft.com/es-es · https://help.ubuntu.com/ · https://learn.microsoft.com/es-mx/sysinternals/downloads/sysinternals-suite · https://rustdesk.com/docs/en/self-host/rustdesk-server-oss/

**Opciones profesionales de pago (precios publicados consultados el 5 de diciembre de 2026):**
- TeamViewer Business: USD 50.90/mes, con suscripción anual y antes de impuestos; incluye 1 usuario, 1 conexión simultánea y hasta 200 dispositivos administrados. La persona técnica debe tener licencia; la persona que recibe soporte no necesita una licencia propia para esa sesión.
- Splashtop Remote Support SOS: desde USD 22/mes por licencia de técnico concurrente, facturada anualmente a USD 259 o USD 399 por técnico; las opciones incluyen distintas cantidades de equipos administrados (10 o 300 por licencia, según el plan).
- RustDesk Server Pro autohospedado: Individual USD 11.88/mes y Basic USD 23.88/mes, ambos facturados anualmente; Individual incluye 1 usuario y 20 dispositivos administrados, Basic 10 usuarios y 100 dispositivos. El servidor y la infraestructura propios generan costos adicionales. No es una suscripción SaaS.
**Nota de versión:** al 5 de diciembre de 2026, la página oficial de versiones de RustDesk muestra 1.5.3 como versión estable más reciente (publicada el 9 de noviembre de 2026). Antes de grabar, revisar las notas y descargar desde el repositorio oficial; no utilizar versiones nightly o pre-release en la demostración.
Los precios, impuestos, regiones y límites pueden cambiar. Ninguna herramienta de acceso remoto es necesaria para completar el módulo. Antes de una sesión real se requieren identidad verificada, consentimiento informado, autorización organizacional, alcance limitado, registro y cierre de la sesión.

**Actividad:** resolver un caso simulado, documentar cada prueba y obtener consentimiento informado y autorización organizacional antes de cualquier acceso remoto; verificar identidad, propósito y alcance, registrar la sesión y cerrarla al terminar. No solicitar contraseñas ni códigos.

**Privacidad y licencias:** trabaja con información ficticia y no publiques documentos internos, datos personales o material protegido sin permiso. El pago de una plataforma no concede automáticamente derechos de autor ni permisos sobre el contenido de terceros.


---

## 9. Practice platforms and professional tools · Incident resolution

Free resources are suitable for learning and practice; commercial plans may add administration, support, automation, or enterprise capabilities. Features, limits, prices, and regional availability can change. Check current official information. You do not need to buy a tool to complete the basic exercise.

**Free practice and open-source software:**
- Microsoft Support and Ubuntu Help: consult official guidance; no changes need to be performed.
- Microsoft Sysinternals: free but advanced tools; instructor-led demonstration in an authorized lab only, not required for beginners.
- RustDesk Client and RustDesk Server OSS: open-source and self-hosted with no license fee; you must deploy and maintain the server, network, and updates. This is not a free SaaS service and must not be used to access real devices in this practice.
Links: https://support.microsoft.com/en-us · https://help.ubuntu.com/ · https://learn.microsoft.com/en-us/sysinternals/downloads/sysinternals-suite · https://rustdesk.com/docs/en/self-host/rustdesk-server-oss/

**Paid professional options (published prices checked December 5, 2026):**
- TeamViewer Business: USD 50.90/month on an annual subscription, before tax; includes 1 user, 1 concurrent connection, and up to 200 managed devices. The technician needs a license; the person receiving support does not need their own license for that session.
- Splashtop Remote Support SOS: starting at USD 22/month per concurrent technician license, billed annually at USD 259 or USD 399 per technician; options include different numbers of managed computers (10 or 300 per license, depending on the plan).
- RustDesk Server Pro self-hosted: Individual USD 11.88/month and Basic USD 23.88/month, both billed annually; Individual includes 1 user and 20 managed devices, Basic 10 users and 100 devices. Your own server and infrastructure create additional costs. This is not a SaaS subscription.
**Release note:** as of December 5, 2026, the official RustDesk releases page lists 1.5.3 as the latest stable version (released November 9, 2026). Before recording, review the release notes and download from the official repository; do not use nightly or pre-release builds in the demonstration.
Prices, taxes, regions, and limits may change. No remote access tool is required to complete this module. A real session requires verified identity, informed consent, organizational authorization, limited scope, session logging, and closure.

**Practice:** resolve a simulated case, document each test, and obtain informed consent and organizational authorization before any remote access; verify identity, purpose, and scope, record the session, and end it when finished. Never request passwords or authentication codes.

**Privacy and licensing:** use fictional information. Do not publish internal documents, personal data, or protected material without permission. Paying for a platform does not automatically grant copyright or permission to use third-party content.
