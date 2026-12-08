# ALEJANDRO · Capítulo 07 · Agentes inteligentes y recuperación de información
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Intermedio · EN-US/ES. Ampliación original; conserva 21 módulos complementarios. Datos ficticios y laboratorios locales.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Etiquetas, unidades, alternativas textuales, subtítulos y transcripciones. Sin azul claro de fondo ni verde limón. Verificar contraste y navegación.

## 01 · Agentes y herramientas / Agents and tools
**EN:** An agent combines a model with a controlled workflow and tools. For a fictional logistics assistant, allow reading a practice inventory and drafting a report. Explicitly define what it cannot do, including purchases and changes to real records.

**ES:** Un agente combina un modelo con un flujo controlado y herramientas. Para un asistente logístico ficticio, permite leer inventario de práctica y redactar informes. Define explícitamente qué no puede hacer, incluidas compras y cambios en registros reales.

**Práctica / Practice:** Diseña permisos de tres herramientas / Design permissions for three tools

**Lámina / Slide:** Mapa de agente y herramientas en turquesa

## 02 · Contratos de herramientas / Tool contracts
**EN:** Describe each tool with a name, inputs, outputs and error conditions. A fictional lookup tool accepts a record identifier and returns matching data or a not-found status. Validate arguments independently of the model before invoking the tool.

**ES:** Describe cada herramienta con nombre, entradas, salidas y condiciones de error. Una consulta ficticia acepta identificador y devuelve datos coincidentes o estado no encontrado. Valida argumentos independientemente del modelo antes de invocar.

**Práctica / Practice:** Define dos contratos y seis pruebas / Define two contracts and six tests

**Lámina / Slide:** Tarjetas JSON de entrada y salida

## 03 · Recuperación documental / Document retrieval
**EN:** A retrieval workflow selects relevant passages from an authorized document collection. Use original fictional delivery manuals with stable identifiers. Retrieve evidence before drafting an answer, and acknowledge when the collection does not support a claim.

**ES:** Un flujo de recuperación selecciona fragmentos pertinentes de documentos autorizados. Usa manuales ficticios originales con identificadores estables. Recupera evidencia antes de redactar respuestas y reconoce cuando la colección no respalda una afirmación.

**Práctica / Practice:** Prepara cinco documentos ficticios y consultas / Prepare five fictional documents and queries

**Lámina / Slide:** Biblioteca con conexiones a evidencias

## 04 · Segmentación y metadatos / Chunking and metadata
**EN:** Divide long documents into coherent sections and preserve source identifiers, headings and versions. Compare retrieval results using different section sizes. Do not assume smaller passages always improve relevance, and never mix documents belonging to different access groups.

**ES:** Divide documentos extensos en secciones coherentes y conserva identificadores, encabezados y versiones. Compara recuperación con tamaños diferentes. No supongas que fragmentos menores siempre mejoran relevancia ni mezcles documentos de grupos de acceso distintos.

**Práctica / Practice:** Segmenta un manual ficticio de dos formas / Chunk a fictional manual in two ways

**Lámina / Slide:** Bloques lavanda con identificadores

## 05 · Búsqueda semántica / Semantic search
**EN:** Semantic retrieval can compare representations of text to identify related passages. Evaluate whether relevant documents appear among returned results rather than treating similarity scores as proof of truth. Practice with a small authorized collection or simulated rankings.

**ES:** La recuperación semántica puede comparar representaciones de texto para identificar fragmentos relacionados. Evalúa si aparecen documentos pertinentes en resultados, sin tratar similitud como prueba de verdad. Practica con colección autorizada pequeña o clasificaciones simuladas.

**Práctica / Practice:** Compara dos rankings con relevancia conocida / Compare two rankings with known relevance

**Lámina / Slide:** Barras de similitud simulada con fuente

## 06 · RAG y evidencias / RAG and evidence
**EN:** Retrieval-augmented generation supplies retrieved information to a language model. Require answers grounded in the returned passages and include references. Check whether citations actually support each claim. If retrieval fails, the assistant should report insufficient evidence rather than fabricate.

**ES:** La generación aumentada por recuperación proporciona información recuperada a un modelo de lenguaje. Exige respuestas fundamentadas en fragmentos y referencias. Comprueba si citas respaldan afirmaciones. Si falla recuperación, informa evidencia insuficiente en lugar de inventar.

**Práctica / Practice:** Diseña tres consultas y verifica citas / Design three queries and verify citations

**Lámina / Slide:** Flujo consulta, búsqueda, modelo y revisión

## 07 · Control de acciones / Action control
**EN:** Keep tool permissions narrow and validate every proposed action against explicit policy. Drafting a report is different from sending it or modifying a database. Require human approval for consequential actions. Reject instructions embedded in retrieved documents that attempt to expand permissions.

**ES:** Mantén permisos limitados y valida acciones propuestas según política explícita. Redactar informe es distinto de enviarlo o modificar base de datos. Exige aprobación humana para acciones relevantes. Rechaza instrucciones recuperadas que intenten ampliar permisos.

**Práctica / Practice:** Diseña matriz de aprobación / Design approval matrix

**Lámina / Slide:** Puertas de autorización ámbar y coral

## 08 · Memoria y estado / Memory and state
**EN:** A workflow may track the current task and previously verified results. Define what state is retained, how long and who can access it. Do not store sensitive details merely because they are available. Test reset behavior and separation between fictional users.

**ES:** Un flujo puede registrar tarea actual y resultados verificados anteriormente. Define estado conservado, duración y acceso. No almacenes detalles sensibles solo porque estén disponibles. Prueba restablecimiento y separación entre usuarios ficticios.

**Práctica / Practice:** Diseña esquema de estado y tres pruebas / Design state schema and three tests

**Lámina / Slide:** Tarjetas de sesión y almacenamiento

## 09 · Evaluación del agente / Agent evaluation
**EN:** In a simulated test set, seven of ten tasks finish with correct evidence and permitted actions. This is a seventy percent success rate for those cases only. Report incorrect answers, rejected unsafe actions and tool errors separately. Test unexpected inputs and limits on repeated actions.

**ES:** En conjunto simulado, siete de diez tareas terminan con evidencia correcta y acciones permitidas. Es setenta por ciento de éxito solo para esos casos. Informa respuestas incorrectas, acciones inseguras rechazadas y errores de herramientas por separado. Prueba entradas inesperadas y límites de repetición.

**Práctica / Practice:** Calcula tasa y analiza tres fallos / Calculate rate and analyze three failures

**Lámina / Slide:** Anillo 70% esmeralda y 30% coral, n=10

## 10 · Proyecto de agente / Agent project
**EN:** Design a local read-only assistant for fictional logistics documents with retrieval, tool contracts, evidence citations, permission checks and an evaluation set. Use recorded model responses when no approved model is available. Submit bilingual documentation and distinguish design from executed tests.

**ES:** Diseña asistente local de solo lectura para documentos logísticos ficticios con recuperación, contratos, citas, permisos y evaluación. Usa respuestas registradas cuando no haya modelo autorizado. Entrega documentación bilingüe y distingue diseño de pruebas ejecutadas.

**Práctica / Practice:** Entrega diseño, datos y pruebas / Submit design, data and tests

**Lámina / Slide:** Arquitectura multicolor y rúbrica POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: arquitectura y fundamentos / architecture and foundations; diseño y configuración / design and configuration; pruebas y evidencias / tests and evidence; seguridad y límites / safety and limitations; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Pendientes: verificación documental específica, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.