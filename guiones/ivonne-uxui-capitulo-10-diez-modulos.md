# IVONNE · Capítulo 10 · Accesibilidad avanzada y diseño inclusivo
Nivel avanzado. Audio EN-US y subtítulos ES. Caso ficticio original: biblioteca digital. Sin desarrollo web.

## 01 · Accessibility scope / Alcance de accesibilidad
**EN:** Welcome to Minerva B. Escorza's Creative Universe. Accessibility starts with understanding barriers, not assigning labels to people. Define the product, platforms, tasks, and relevant accessibility requirements. A prototype review can uncover design issues but cannot certify a functioning application.

**ES:** Bienvenidos a Minerva B. Escorza Universo Creativo. La accesibilidad comienza al comprender barreras, no al etiquetar personas. Define el producto, plataformas, tareas y requisitos pertinentes. Una revisión del prototipo puede descubrir problemas de diseño, pero no certificar una aplicación funcional.

**Práctica / Practice:** Define scope and three critical tasks. / Define alcance y tres tareas críticas.

## 02 · Standards and evidence / Normas y evidencia
**EN:** Use the official W3C accessibility guidance to identify applicable requirements. Distinguish a design recommendation from a testable success criterion. Record the standard version and criterion you consult, the evidence you collect, and the limitations of your review. Do not claim conformance based on a checklist alone.

**ES:** Utiliza las orientaciones oficiales de accesibilidad del W3C para identificar requisitos aplicables. Distingue una recomendación de diseño de un criterio verificable. Registra la versión de la norma y el criterio consultado, la evidencia recopilada y las limitaciones de tu revisión. No declares conformidad basándote únicamente en una lista.

**Práctica / Practice:** Consult three relevant criteria at https://www.w3.org/WAI/standards-guidelines/wcag/ and create an evidence record. / Consulta tres criterios pertinentes y crea un registro de evidencia.

## 03 · Contrast and visual perception / Contraste y percepción visual
**EN:** Evaluate the foreground and background combinations used in text and essential controls. Examine the actual rendered colors rather than guessing from a palette. Ensure that availability, errors, and selection are communicated through text or other meaningful cues in addition to color. Record the method and results.

**ES:** Evalúa combinaciones de primer plano y fondo utilizadas en texto y controles esenciales. Examina los colores realmente representados en lugar de adivinar desde una paleta. Asegúrate de comunicar disponibilidad, errores y selección mediante texto u otras señales significativas además del color. Registra método y resultados.

**Práctica / Practice:** Check six color combinations and redesign two problematic states. / Comprueba seis combinaciones de color y rediseña dos estados problemáticos.

## 04 · Keyboard and focus / Teclado y foco
**EN:** Review the reservation journey without relying on a pointing device. Check that controls can be reached in a logical order, focus remains visible, and dialogs do not trap users without an appropriate exit. Document the expected focus destination after opening and closing a dialog. Test implementation separately from visual specifications.

**ES:** Revisa el recorrido de reserva sin depender de un dispositivo apuntador. Comprueba que los controles puedan alcanzarse en orden lógico, el foco permanezca visible y los diálogos no atrapen al usuario sin una salida apropiada. Documenta el destino esperado del foco al abrir y cerrar un diálogo. Prueba la implementación por separado de las especificaciones visuales.

**Práctica / Practice:** Create a focus map and record actual or pending keyboard checks. / Crea un mapa de foco y registra comprobaciones de teclado realizadas o pendientes.

## 05 · Screen readers and semantics / Lectores de pantalla y semántica
**EN:** For people who are blind or have low vision, meaningful control names, roles, and states support navigation with assistive technology. Specify what each control should communicate and how dynamic updates should be announced. A visual label alone is not evidence that a screen reader receives the intended information. Use an available screen reader on a functioning implementation where possible.

**ES:** Para personas invidentes o con baja visión, los nombres, funciones y estados significativos facilitan la navegación mediante tecnología de asistencia. Especifica qué debe comunicar cada control y cómo anunciar actualizaciones dinámicas. Una etiqueta visual por sí sola no demuestra que un lector de pantalla reciba la información prevista. Utiliza un lector de pantalla disponible en una implementación funcional cuando sea posible.

**Práctica / Practice:** Document accessible names, roles, states, and announcements for six controls. / Documenta nombres accesibles, funciones, estados y anuncios de seis controles.

## 06 · Hearing accessibility / Accesibilidad auditiva
**EN:** People who are deaf or hard of hearing must not depend on audio alone to understand essential information. Provide accurate captions for spoken content, identify important non-speech sounds where relevant, and ensure visual equivalents for audio alerts. A written transcript supports access but does not replace synchronized captions when they are required.

**ES:** Las personas con discapacidad auditiva no deben depender únicamente del audio para comprender información esencial. Proporciona subtítulos precisos para contenido hablado, identifica sonidos no verbales importantes cuando corresponda y garantiza equivalentes visuales de alertas sonoras. Una transcripción facilita el acceso, pero no sustituye subtítulos sincronizados cuando son necesarios.

**Práctica / Practice:** Draft captions, transcript, and visual alert alternatives for a tutorial. / Redacta subtítulos, transcripción y alternativas visuales de alertas para un tutorial.

## 07 · Cognitive and motor access / Accesibilidad cognitiva y motriz
**EN:** Reduce unnecessary memory demands with clear instructions, consistent navigation, and recoverable errors. Make controls easy to identify and activate. Avoid requiring complex gestures or unnecessarily short time limits. Test the task in relevant contexts and document alternatives instead of assuming one solution fits everyone.

**ES:** Reduce exigencias innecesarias de memoria mediante instrucciones claras, navegación coherente y errores recuperables. Facilita identificar y activar controles. Evita exigir gestos complejos o límites de tiempo innecesariamente breves. Prueba la tarea en contextos pertinentes y documenta alternativas en lugar de suponer que una solución sirve a todos.

**Práctica / Practice:** Review four barriers and specify accessible alternatives. / Revisa cuatro barreras y especifica alternativas accesibles.

## 08 · Inclusive user testing / Pruebas inclusivas con usuarios
**EN:** Invite participants with relevant access needs and ask about their preferred accommodations without demanding unnecessary medical information. Offer accessible materials and voluntary participation. Record assistive technology and task conditions only as needed. Treat participants as collaborators, not as representatives of every person with a disability.

**ES:** Invita a participantes con necesidades de acceso pertinentes y pregunta por sus adaptaciones preferidas sin exigir información médica innecesaria. Ofrece materiales accesibles y participación voluntaria. Registra tecnología de asistencia y condiciones de tarea únicamente según necesidad. Considera a los participantes colaboradores, no representantes de todas las personas con discapacidad.

**Práctica / Practice:** Prepare an inclusive recruitment and session plan. / Prepara un plan de reclutamiento y sesiones inclusivas.

## 09 · Audit and remediation / Auditoría y corrección
**EN:** Record each barrier with its location, relevant requirement, observed behavior, impact, and proposed correction. Separate confirmed failures from suspected issues and tests that have not been run. Prioritize barriers that prevent essential tasks and assign retesting criteria. Keep the original evidence alongside the revised design.

**ES:** Registra cada barrera con ubicación, requisito pertinente, comportamiento observado, impacto y corrección propuesta. Separa fallos confirmados de problemas sospechados y pruebas no ejecutadas. Prioriza barreras que impidan tareas esenciales y asigna criterios para volver a probar. Conserva la evidencia original junto al diseño revisado.

**Práctica / Practice:** Create an audit register with five findings and remediation criteria. / Crea un registro de auditoría con cinco hallazgos y criterios de corrección.

## 10 · Inclusive design project / Proyecto de diseño inclusivo
**EN:** Complete an accessibility review of the fictional library prototype. Include visual checks, keyboard and assistive technology specifications, media alternatives, inclusive testing plans, and a prioritized remediation register. Revise the reservation flow and distinguish verified results from pending implementation checks. Explain why accessibility requires continued evaluation rather than a one-time approval.

**ES:** Completa una revisión de accesibilidad del prototipo ficticio de biblioteca. Incluye comprobaciones visuales, especificaciones de teclado y tecnología de asistencia, alternativas multimedia, planes de pruebas inclusivas y registro priorizado de correcciones. Revisa el flujo de reserva y distingue resultados verificados de comprobaciones pendientes de implementación. Explica por qué la accesibilidad requiere evaluación continua y no una aprobación única.

**Práctica / Practice:** Submit the audit, revised design, evidence, and limitations. / Entrega auditoría, diseño revisado, evidencia y limitaciones.

## POLO · Evaluación / Assessment
Cinco criterios de 0–3: alcance y requisitos; acceso visual, teclado y tecnología de asistencia; alternativas multimedia y cognitivas; pruebas inclusivas y ética; evidencia, correcciones y límites. Máximo 15. Umbral propuesto 12/15 sin ceros, con retroalimentación y nueva oportunidad. / Five criteria scored 0–3: scope and requirements; visual, keyboard, and assistive technology access; media and cognitive alternatives; inclusive testing and ethics; evidence, remediation, and limitations. Proposed threshold 12/15 with no zero scores, feedback and another attempt.

Estado: diez guiones breves escritos. No se afirma conformidad WCAG ni ejecución de pruebas con estudiantes. Videos y sincronización de subtítulos pendientes.