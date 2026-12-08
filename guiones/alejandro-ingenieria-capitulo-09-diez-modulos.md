# ALEJANDRO · Capítulo 09 · Arquitectura de software y sistemas inteligentes
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Avanzado · EN-US/ES. Ampliación original; conserva 21 módulos complementarios. Datos ficticios y laboratorios locales o simulados. Sin creación de sitios web.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Etiquetas, unidades, alternativas textuales, subtítulos y transcripciones. Tipografía moderna; monoespaciada solo para código. Verificar contraste y navegación.

## 01 · Requisitos / Requirements
**EN:** Define measurable functional requirements and operational constraints before designing a system. Our fictional logistics assistant must validate records and cite evidence without modifying originals. Distinguish required capabilities from optional improvements.

**ES:** Define requisitos funcionales medibles y restricciones operativas antes de diseñar un sistema. Nuestro asistente logístico ficticio debe validar registros y citar evidencia sin modificar originales. Distingue capacidades obligatorias de mejoras opcionales.

**Práctica / Practice:** Redacta seis requisitos con aceptación / Draft six requirements with acceptance criteria

**Lámina / Slide:** Tarjetas de requisitos turquesa y dorado

## 02 · Arquitectura modular / Modular architecture
**EN:** Separate ingestion, validation, storage, retrieval and reporting responsibilities. Define contracts between components so each can be tested independently. A modular design may improve maintainability but introduces coordination costs.

**ES:** Separa responsabilidades de ingreso, validación, almacenamiento, recuperación e informes. Define contratos entre componentes para probarlos independientemente. Un diseño modular puede mejorar mantenimiento, pero introduce costos de coordinación.

**Práctica / Practice:** Dibuja cinco componentes y contratos / Draw five components and contracts

**Lámina / Slide:** Arquitectura de cinco bloques multicolores

## 03 · Interfaces de servicios / Service interfaces
**EN:** Define request and response structures, authorization requirements and error categories. A local reporting service may accept a fictional record identifier and return validated information. Test malformed inputs and unavailable dependencies. No website creation is needed.

**ES:** Define estructuras de solicitud y respuesta, requisitos de autorización y categorías de error. Un servicio local de informes puede aceptar identificador ficticio y devolver información validada. Prueba entradas incorrectas y dependencias inaccesibles. No requiere crear sitios web.

**Práctica / Practice:** Especifica dos interfaces y seis pruebas / Specify two interfaces and six tests

**Lámina / Slide:** Diagrama de solicitudes y respuestas

## 04 · Eventos y colas / Events and queues
**EN:** An event records something that happened, while a queue can hold work awaiting processing. Define identifiers, duplicate handling and failure recovery. Do not assume that every messaging system delivers exactly once; verify its actual guarantees.

**ES:** Un evento registra algo ocurrido y una cola puede conservar trabajo pendiente. Define identificadores, gestión de duplicados y recuperación. No supongas que cada sistema de mensajería entrega exactamente una vez; verifica garantías reales.

**Práctica / Practice:** Simula cinco eventos con un duplicado / Simulate five events including a duplicate

**Lámina / Slide:** Cola numerada con duplicado coral

## 05 · Almacenamiento / Storage
**EN:** Choose storage according to data structure, access requirements and recovery needs. A fictional delivery system can use local structured files or a relational database. Define unique identifiers and validation rules before storing records.

**ES:** Elige almacenamiento según estructura, acceso y recuperación. Un sistema ficticio de entregas puede usar archivos locales estructurados o una base relacional. Define identificadores únicos y reglas de validación antes de almacenar registros.

**Práctica / Practice:** Compara dos alternativas y sus restricciones / Compare two alternatives and constraints

**Lámina / Slide:** Matriz de almacenamiento y acceso

## 06 · Integración de modelos / Model integration
**EN:** Isolate model invocation behind a defined interface. Record model identity, configuration and supported output format. Validate generated responses before downstream use. Provide a recorded-response alternative when no approved model is available.

**ES:** Aísla invocación de modelos tras interfaz definida. Registra identidad, configuración y formato admitido. Valida respuestas antes de utilizarlas. Proporciona alternativa con respuestas registradas cuando no exista modelo autorizado.

**Práctica / Practice:** Diseña adaptador y cuatro casos de error / Design adapter and four error cases

**Lámina / Slide:** Bloques de modelo, adaptador y validación

## 07 · Latencia y capacidad / Latency and capacity
**EN:** Measure comparable processing times under documented conditions. A simulated sequence of three nonoverlapping steps takes 120, 300 and 80 milliseconds, totaling 500 milliseconds. Parallel execution requires a different calculation. Do not treat simulated timings as benchmarks.

**ES:** Mide tiempos comparables bajo condiciones documentadas. Una secuencia simulada de tres pasos sin solapamiento tarda 120, 300 y 80 milisegundos, totalizando 500 milisegundos. Ejecución paralela requiere otro cálculo. No presentes tiempos simulados como benchmarks.

**Práctica / Practice:** Calcula tiempos y diseña medición / Calculate timings and design measurement

**Lámina / Slide:** Barra apilada 120+300+80 ms

## 08 · Decisiones de arquitectura / Architecture decisions
**EN:** Document each consequential design decision, alternatives, reasons and tradeoffs. For example, local storage may simplify a practice system but limit multi-user access. Record assumptions and identify conditions that would justify revisiting the decision.

**ES:** Documenta cada decisión importante, alternativas, motivos y compromisos. Por ejemplo, almacenamiento local puede simplificar prácticas pero limitar acceso multiusuario. Registra supuestos y condiciones que justificarían revisar la decisión.

**Práctica / Practice:** Redacta tres registros de decisión / Draft three decision records

**Lámina / Slide:** Tarjetas de alternativas y justificación

## 09 · Degradación segura / Safe degradation
**EN:** When an optional model becomes unavailable, preserve deterministic validation and report that generated summaries are unavailable. Avoid pretending that an unavailable dependency returned a valid result. Test fallback behavior without exposing real data.

**ES:** Cuando un modelo opcional no esté disponible, conserva validación determinista e informa que resúmenes generados no están disponibles. Evita fingir resultados válidos de dependencias inaccesibles. Prueba alternativas sin exponer datos reales.

**Práctica / Practice:** Diseña tres escenarios de degradación / Design three degradation scenarios

**Lámina / Slide:** Diagrama de alternativas con alertas ámbar

## 10 · Proyecto de arquitectura / Architecture project
**EN:** Create a bilingual architecture dossier for a fictional intelligent reporting system. Include requirements, component diagram, interfaces, storage, model integration, performance assumptions, decision records and fallback tests. Label designs and simulated results accurately.

**ES:** Crea dossier bilingüe de arquitectura de sistema inteligente ficticio. Incluye requisitos, componentes, interfaces, almacenamiento, integración de modelos, supuestos de rendimiento, decisiones y pruebas alternativas. Etiqueta diseños y resultados simulados con precisión.

**Práctica / Practice:** Entrega dossier y autoevaluación / Submit dossier and self-assessment

**Lámina / Slide:** Panel arquitectónico y rúbrica POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: arquitectura y requisitos / architecture and requirements; diseño y decisiones / design and decisions; pruebas y evidencia / tests and evidence; riesgos y recuperación / risks and recovery; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Pendientes: verificación documental específica, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.