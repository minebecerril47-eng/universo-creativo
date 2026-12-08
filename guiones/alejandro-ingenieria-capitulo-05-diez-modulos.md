# ALEJANDRO · Capítulo 05 · Automatización profesional y flujos de trabajo
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Intermedio · EN-US/ES. Ampliación original; conserva los 21 módulos complementarios. Datos ficticios, laboratorios locales, sin creación de sitios web.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Tipografía sans serif moderna; monoespaciada solo para código. Etiquetas, cifras, unidades y alternativas textuales; subtítulos y transcripciones. No depender solo de color. Comprobar contraste y navegación.

## 01 · Selección de procesos / Process selection
**EN:** Choose repetitive, rule-based tasks with measurable outcomes. A fictional delivery team can validate incoming records before preparing a daily report. Identify the manual baseline, data requirements and exceptions before automating.

**ES:** Elige tareas repetitivas basadas en reglas y con resultados medibles. Un equipo ficticio de entregas puede validar registros antes de preparar un informe diario. Identifica proceso manual, requisitos de datos y excepciones antes de automatizar.

**Práctica / Practice:** Mapa de tres procesos y criterios de selección / Map three processes and selection criteria

**Lámina / Slide:** Matriz de impacto y esfuerzo turquesa y cobre

## 02 · Entradas y salidas / Inputs and outputs
**EN:** Specify the file format, required fields, output location and failure behavior. For a local batch job, read fictional records from an input folder and write a separate report. Never overwrite original data unless a deliberate, authorized operation requires it.

**ES:** Especifica formato, campos obligatorios, destino y comportamiento ante fallos. Para un proceso local por lotes, lee registros ficticios de una carpeta y escribe informe separado. Nunca sobrescribas originales salvo operación deliberada y autorizada.

**Práctica / Practice:** Contrato de entrada y salida con ejemplos / Input-output contract with examples

**Lámina / Slide:** Dos tarjetas de datos conectadas

## 03 · Automatización por lotes / Batch automation
**EN:** Process a collection of files using a documented order and consistent validation. Handle each file independently when appropriate, and record rejected inputs. A failed file must not be reported as successful. Use a disposable workspace and test empty directories.

**ES:** Procesa una colección de archivos con orden documentado y validación coherente. Trata cada archivo independientemente cuando corresponda y registra entradas rechazadas. Un archivo fallido no debe informarse como exitoso. Usa espacio desechable y prueba carpetas vacías.

**Práctica / Practice:** Diseña lote de cinco archivos y excepciones / Design five-file batch and exceptions

**Lámina / Slide:** Flujo de cinco archivos con estados escritos

## 04 · Configuración / Configuration
**EN:** Separate adjustable settings from business logic. Store a fictional report destination, threshold and allowed file extension in a configuration file. Validate settings at startup. Keep secrets outside source code and never include real credentials in practice materials.

**ES:** Separa configuraciones ajustables de la lógica. Guarda destino ficticio de informes, umbral y extensión permitida en archivo de configuración. Valida ajustes al iniciar. Mantén secretos fuera del código y nunca incluyas credenciales reales en materiales.

**Práctica / Practice:** Diseña configuración sin secretos y tres pruebas / Design secret-free configuration and three tests

**Lámina / Slide:** Tarjetas de parámetros con tipos y valores

## 05 · Registro de eventos / Logging
**EN:** Record useful events with timestamps, severity and a correlation identifier when appropriate. Avoid storing full customer records, tokens or passwords. In a fictional batch, distinguish files processed, rejected and skipped. A log helps investigate behavior but is not proof that all outputs are correct.

**ES:** Registra eventos útiles con fechas, gravedad e identificador de correlación cuando corresponda. Evita guardar registros completos, tokens o contraseñas. En un lote ficticio, distingue archivos procesados, rechazados y omitidos. Un registro ayuda a investigar, pero no demuestra que todas las salidas sean correctas.

**Práctica / Practice:** Define cinco mensajes y reglas de privacidad / Define five messages and privacy rules

**Lámina / Slide:** Consola con niveles info, warning y error

## 06 · Idempotencia / Idempotency
**EN:** An idempotent operation can be repeated without additional intended effects after the first successful application. For example, a report can be regenerated from the same immutable input using a stable output identifier. Test duplicate events and distinguish safe retries from operations that create repeated side effects.

**ES:** Una operación idempotente puede repetirse sin efectos previstos adicionales tras la primera aplicación exitosa. Por ejemplo, regenera informe desde la misma entrada inmutable con identificador estable. Prueba eventos duplicados y distingue reintentos seguros de operaciones con efectos repetidos.

**Práctica / Practice:** Diseña prueba de ejecución duplicada / Design duplicate-run test

**Lámina / Slide:** Dos ejecuciones y un resultado lógico

## 07 · Programación de tareas / Scheduling
**EN:** Define when a task should run, its time zone, overlap behavior and recovery after a missed execution. Use a local practice scheduler only after inspecting its effects. A schedule is not evidence of successful execution; inspect logs and results.

**ES:** Define cuándo ejecutar una tarea, zona horaria, comportamiento ante solapamiento y recuperación tras ejecución omitida. Usa programador local de práctica solo después de inspeccionar efectos. Un horario no demuestra ejecución exitosa; inspecciona registros y resultados.

**Práctica / Practice:** Calendario y cinco casos de ejecución / Schedule and five execution cases

**Lámina / Slide:** Cronograma ámbar con eventos etiquetados

## 08 · Medición de eficiencia / Efficiency measurement
**EN:** Compare equivalent manual and automated tasks. In a simulated example, twenty records take forty minutes manually and twelve minutes with automation including review. The difference is twenty-eight minutes, or seventy percent of baseline time. Measure actual quality and maintenance effort before generalizing.

**ES:** Compara tareas manuales y automatizadas equivalentes. En ejemplo simulado, veinte registros requieren cuarenta minutos manualmente y doce con automatización incluida revisión. Diferencia: veintiocho minutos, setenta por ciento del tiempo inicial. Mide calidad real y mantenimiento antes de generalizar.

**Práctica / Practice:** Reproduce cálculo y diseña prueba comparativa / Reproduce calculation and design comparison test

**Lámina / Slide:** Barras 40 y 12 minutos; ahorro 28, dato simulado

## 09 · IA para revisión de flujos / AI workflow review
**EN:** Ask AI to identify possible failure cases in a workflow specification. Review suggestions against requirements and test them using fictional inputs. Keep human approval for payments, deletion and other consequential actions. Do not expose confidential files to an unapproved service.

**ES:** Solicita a IA posibles fallos en especificación de flujo. Revisa sugerencias según requisitos y pruébalas con entradas ficticias. Conserva aprobación humana para pagos, eliminación y otras acciones relevantes. No expongas archivos confidenciales a servicios no autorizados.

**Práctica / Practice:** Audita cinco sugerencias de IA / Audit five AI suggestions

**Lámina / Slide:** Panel de aprobación y evidencias

## 10 · Proyecto de automatización / Automation project
**EN:** Implement a local batch-reporting exercise with configuration validation, logs, duplicate handling and tests. Include a manual fallback, bilingual documentation and measured or explicitly simulated timing. Report actual execution separately from planned behavior.

**ES:** Implementa ejercicio local de informes por lotes con validación de configuración, registros, duplicados y pruebas. Incluye alternativa manual, documentación bilingüe y tiempos medidos o explícitamente simulados. Informa ejecución real separada de comportamiento previsto.

**Práctica / Practice:** Entrega código, pruebas y documentación / Submit code, tests and documentation

**Lámina / Slide:** Panel de proyecto y evaluación de POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: especificación y fundamentos / specification and foundations; implementación o diseño / implementation or design; pruebas y evidencia / testing and evidence; seguridad y límites / safety and limitations; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros; retroalimentación y nueva entrega.

Estado: guiones breves escritos; pendientes revisión académica, verificación documental específica, ejecución de laboratorios, láminas definitivas, integración pública y videos.