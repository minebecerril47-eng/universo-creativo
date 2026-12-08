# IVONNE · Capítulo 11 · Especificaciones profesionales y entrega de diseño
Nivel avanzado. Audio EN-US y subtítulos ES. Caso ficticio original: biblioteca digital. Diseño y colaboración técnica, sin enseñanza de desarrollo web.

## 01 · Handoff scope / Alcance de entrega
**EN:** Welcome to Minerva B. Escorza's Creative Universe. A professional handoff explains what a design should accomplish and how it should behave. Start with the approved prototype version, user goals, and boundaries. For our fictional library, identify which reservation features are included and which remain proposed.

**ES:** Bienvenidos a Minerva B. Escorza Universo Creativo. Una entrega profesional explica qué debe lograr un diseño y cómo debe comportarse. Comienza con la versión aprobada del prototipo, objetivos del usuario y límites. Para nuestra biblioteca ficticia, identifica qué funciones de reserva están incluidas y cuáles siguen siendo propuestas.

**Práctica / Practice:** Prepare a scope statement and version reference. / Prepara una declaración de alcance y referencia de versión.

## 02 · Screen specifications / Especificaciones de pantallas
**EN:** Document each screen's purpose, required content, layout behavior, and main actions. Refer to shared design-system components instead of repeating every specification. Describe how long titles and enlarged text should be accommodated. Identify unresolved decisions explicitly.

**ES:** Documenta el propósito, contenido obligatorio, comportamiento de distribución y acciones principales de cada pantalla. Remite a componentes compartidos del sistema de diseño en lugar de repetir cada especificación. Describe cómo se acomodarán títulos largos y texto ampliado. Identifica expresamente las decisiones pendientes.

**Práctica / Practice:** Write specifications for search and book-detail screens. / Redacta especificaciones para búsqueda y detalle del libro.

## 03 · Interaction contracts / Contratos de interacción
**EN:** Describe an interaction using its trigger, preconditions, expected response, and possible outcomes. Selecting Reserve should not display confirmation until the request succeeds. Explain what happens during processing, failure, cancellation, and retry. A prototype transition is not proof that a backend operation works.

**ES:** Describe una interacción mediante su activador, condiciones previas, respuesta esperada y resultados posibles. Seleccionar Reservar no debe mostrar confirmación hasta que la solicitud tenga éxito. Explica qué ocurre durante procesamiento, fallo, cancelación y reintento. Una transición del prototipo no demuestra que funcione una operación del sistema.

**Práctica / Practice:** Specify three interactions with success and failure outcomes. / Especifica tres interacciones con resultados de éxito y fallo.

## 04 · Acceptance criteria / Criterios de aceptación
**EN:** Acceptance criteria turn design intent into observable requirements. Given a reader has applied filters, when they return from book details, then the selected filters should remain available as specified. Avoid vague criteria such as the screen must look good. Define the expected result and relevant exceptions.

**ES:** Los criterios de aceptación convierten la intención del diseño en requisitos observables. Dado que un lector aplicó filtros, cuando regrese del detalle del libro, los filtros seleccionados deben conservarse según lo especificado. Evita criterios vagos como la pantalla debe verse bien. Define el resultado esperado y las excepciones pertinentes.

**Práctica / Practice:** Write six observable acceptance criteria for the reservation flow. / Redacta seis criterios observables de aceptación para el flujo de reserva.

## 05 · Data and content requirements / Requisitos de datos y contenido
**EN:** Identify which information the interface needs and what happens when it is missing or outdated. A book's availability may change between search and reservation. Document the expected response to that change without inventing the technical architecture. Use fictitious data for demonstrations and avoid exposing personal information.

**ES:** Identifica qué información necesita la interfaz y qué ocurre cuando falta o está desactualizada. La disponibilidad de un libro puede cambiar entre búsqueda y reserva. Documenta la respuesta esperada a ese cambio sin inventar la arquitectura técnica. Utiliza datos ficticios en demostraciones y evita exponer información personal.

**Práctica / Practice:** Create a data-and-content requirements table with three missing-data scenarios. / Crea una tabla de requisitos de datos y contenido con tres escenarios de información ausente.

## 06 · Accessibility handoff / Entrega de accesibilidad
**EN:** Include accessible names, reading order, keyboard focus, status announcements, contrast requirements, and media alternatives in your handoff. Assign each requirement to an observable verification method. Distinguish design checks from implementation checks. Never mark a requirement as verified when the corresponding test has not been performed.

**ES:** Incluye nombres accesibles, orden de lectura, foco de teclado, anuncios de estado, requisitos de contraste y alternativas multimedia en tu entrega. Asigna a cada requisito un método de verificación observable. Distingue comprobaciones de diseño de las de implementación. Nunca marques un requisito como verificado si no se realizó la prueba correspondiente.

**Práctica / Practice:** Create an accessibility handoff checklist with evidence and pending columns. / Crea una lista de entrega de accesibilidad con columnas de evidencia y pendientes.

## 07 · Technical collaboration / Colaboración técnica
**EN:** Discuss feasibility with the people responsible for implementation. Ask about constraints, dependencies, and alternative approaches before changing requirements. Record agreed decisions and unresolved questions. Designers should explain user impact while technical specialists explain implementation risks. Avoid promising a feature before feasibility has been established.

**ES:** Conversa sobre viabilidad con las personas responsables de la implementación. Pregunta por limitaciones, dependencias y alternativas antes de cambiar requisitos. Registra decisiones acordadas y preguntas pendientes. Los diseñadores deben explicar el impacto en usuarios y los especialistas técnicos los riesgos de implementación. Evita prometer una función antes de establecer su viabilidad.

**Práctica / Practice:** Prepare a handoff meeting agenda and decision log. / Prepara una agenda de reunión de entrega y registro de decisiones.

## 08 · Design quality review / Revisión de calidad
**EN:** Compare a delivered interface against agreed requirements and the reference design. Record the environment, version, observed behavior, expected behavior, and evidence. Distinguish functional failures from cosmetic differences. Prioritize issues according to their impact on users and do not claim implementation testing when only a prototype was reviewed.

**ES:** Compara una interfaz entregada con los requisitos acordados y el diseño de referencia. Registra entorno, versión, comportamiento observado, comportamiento esperado y evidencia. Distingue fallos funcionales de diferencias estéticas. Prioriza según el impacto en usuarios y no declares pruebas de implementación cuando solo revisaste un prototipo.

**Práctica / Practice:** Create five quality-review cases with explicit expected results. / Crea cinco casos de revisión de calidad con resultados esperados explícitos.

## 09 · Change management / Gestión de cambios
**EN:** When a requirement changes, identify its reason, affected screens, components, accessibility implications, and acceptance criteria. Keep prior versions and record the decision date. Discuss tradeoffs before accepting a change. Retest affected interactions rather than assuming an unrelated successful test still applies.

**ES:** Cuando cambie un requisito, identifica su motivo, pantallas afectadas, componentes, implicaciones de accesibilidad y criterios de aceptación. Conserva versiones anteriores y registra la fecha de decisión. Conversa sobre las implicaciones antes de aceptar un cambio. Vuelve a probar interacciones afectadas en lugar de suponer que una prueba exitosa no relacionada sigue siendo válida.

**Práctica / Practice:** Document one fictional change request and its retest plan. / Documenta una solicitud ficticia de cambio y su plan de nuevas pruebas.

## 10 · Professional handoff project / Proyecto de entrega profesional
**EN:** Prepare a complete handoff package for the library prototype. Include the versioned design, screen specifications, interaction contracts, data requirements, accessibility annotations, acceptance criteria, and quality-review plan. Explain unresolved issues and proposed next steps. Your package should allow another professional to understand the design without guessing your intentions.

**ES:** Prepara un paquete completo de entrega para el prototipo de biblioteca. Incluye diseño versionado, especificaciones de pantallas, contratos de interacción, requisitos de datos, anotaciones de accesibilidad, criterios de aceptación y plan de revisión de calidad. Explica asuntos pendientes y siguientes pasos propuestos. Tu paquete debe permitir que otro profesional comprenda el diseño sin adivinar tus intenciones.

**Práctica / Practice:** Submit the handoff package, review checklist, and change log. / Entrega el paquete, lista de revisión y registro de cambios.

## POLO · Evaluación / Assessment
Cinco criterios de 0–3: alcance y especificaciones; interacciones y criterios de aceptación; datos y accesibilidad; colaboración y revisión de calidad; documentación y control de cambios. Máximo 15. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva oportunidad. / Five criteria scored 0–3: scope and specifications; interactions and acceptance criteria; data and accessibility; collaboration and quality review; documentation and change control. Proposed threshold 12/15 with no zero scores, feedback and another attempt.

Estado: diez guiones breves escritos. No se han realizado pruebas con estudiantes ni generado videos. Los subtítulos se sincronizarán con el audio definitivo.