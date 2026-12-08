# ALEJANDRO · Capítulo 08 · Contenedores, integración continua y monitoreo
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Intermedio · EN-US/ES. Ampliación original; conserva 21 módulos complementarios. Datos ficticios y laboratorios locales.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Etiquetas, unidades, alternativas textuales, subtítulos y transcripciones. Sin azul claro de fondo ni verde limón. Verificar contraste y navegación.

## 01 · Contenedores / Containers
**EN:** A container packages an application with its runtime dependencies while sharing the host kernel under the usual container model. Distinguish containers from virtual machines and avoid treating a container as a perfect security boundary. Use only approved local practice environments.

**ES:** Un contenedor empaqueta aplicación y dependencias de ejecución compartiendo el núcleo del anfitrión en el modelo habitual. Distingue contenedores de máquinas virtuales y evita tratarlos como frontera de seguridad perfecta. Usa entornos locales autorizados.

**Práctica / Practice:** Compara entorno local y contenedor / Compare local environment and container

**Lámina / Slide:** Capas de aplicación y entorno

## 02 · Imágenes de contenedor / Container images
**EN:** A container image describes packaged filesystem layers and execution metadata. Select trusted base images, document versions and review dependencies. Do not embed tokens or private records in image layers. A tag may change; record immutable references when available.

**ES:** Una imagen de contenedor describe capas de archivos y metadatos de ejecución. Selecciona bases confiables, documenta versiones y revisa dependencias. No incorpores tokens ni registros privados en capas. Una etiqueta puede cambiar; registra referencias inmutables cuando existan.

**Práctica / Practice:** Diseña especificación de imagen para validador / Design validator image specification

**Lámina / Slide:** Capas lavanda, cobre y turquesa

## 03 · Configuración de ejecución / Runtime configuration
**EN:** Define the command, resource limits, environment settings and required file mounts. Use read-only access to source practice data and a separate output directory. Avoid privileged execution unless justified and authorized. Verify actual runtime behavior.

**ES:** Define comando, límites de recursos, configuración y montajes requeridos. Usa acceso de solo lectura a datos originales y directorio separado de salida. Evita ejecución privilegiada salvo justificación autorizada. Verifica comportamiento real.

**Práctica / Practice:** Especifica configuración y límites / Specify configuration and limits

**Lámina / Slide:** Panel de recursos y permisos

## 04 · Reproducibilidad / Reproducibility
**EN:** Document the environment, dependencies, build procedure and expected outputs. Compare two runs on identical fictional inputs. Record differences rather than assuming packaging guarantees reproducibility. Keep build instructions separate from secrets and machine-specific paths.

**ES:** Documenta entorno, dependencias, construcción y salidas esperadas. Compara dos ejecuciones con entradas ficticias idénticas. Registra diferencias en lugar de asumir reproducibilidad garantizada. Separa instrucciones de construcción de secretos y rutas específicas.

**Práctica / Practice:** Diseña dos ejecuciones comparables / Design two comparable runs

**Lámina / Slide:** Dos columnas de resultados y versiones

## 05 · Integración continua / Continuous integration
**EN:** Continuous integration checks proposed code changes using repeatable automated steps. A practice pipeline can validate formatting, run unit tests and produce a report. A passing pipeline means its configured checks passed, not that the application is free of defects.

**ES:** Integración continua comprueba cambios mediante pasos automatizados repetibles. Una canalización de práctica puede validar formato, ejecutar pruebas y producir informe. Una canalización aprobada significa que sus comprobaciones configuradas pasaron, no ausencia de defectos.

**Práctica / Practice:** Diseña pipeline de cuatro etapas / Design four-stage pipeline

**Lámina / Slide:** Flujo de etapas con estados escritos

## 06 · Artefactos / Build artifacts
**EN:** A build artifact is an output produced by a defined process, such as a package or test report. Label it with version and source revision. Verify contents before distribution and exclude confidential inputs. Retain useful evidence of successful and failed builds.

**ES:** Un artefacto es salida producida por proceso definido, como paquete o informe de pruebas. Identifica versión y revisión original. Verifica contenido antes de distribuir y excluye entradas confidenciales. Conserva evidencia útil de construcciones exitosas y fallidas.

**Práctica / Practice:** Diseña inventario de tres artefactos / Design three-artifact inventory

**Lámina / Slide:** Tarjetas de versión y procedencia

## 07 · Monitoreo local / Local monitoring
**EN:** Monitor task completion, duration and error counts using clear definitions. A simulated batch with eighteen successful and two failed jobs has a ninety percent success rate across twenty jobs. This does not establish availability or future reliability.

**ES:** Monitorea finalización, duración y recuento de errores con definiciones claras. Un lote simulado con dieciocho tareas exitosas y dos fallidas tiene noventa por ciento de éxito entre veinte. No establece disponibilidad ni fiabilidad futura.

**Práctica / Practice:** Calcula indicadores y límites / Calculate metrics and limitations

**Lámina / Slide:** Anillo 90% y 10% con denominador

## 08 · Alertas y diagnóstico / Alerts and diagnosis
**EN:** Define when a failure warrants an alert, who reviews it and what evidence is needed. Avoid alerts that expose secrets or repeat endlessly. Simulate a missing input file, inspect its error record and document a safe recovery procedure.

**ES:** Define cuándo un fallo amerita alerta, quién revisa y qué evidencia necesita. Evita alertas que expongan secretos o se repitan indefinidamente. Simula archivo faltante, inspecciona error y documenta recuperación segura.

**Práctica / Practice:** Diseña tres alertas y respuestas / Design three alerts and responses

**Lámina / Slide:** Panel coral, ámbar y esmeralda

## 09 · Entrega técnica / Technical handover
**EN:** Provide setup instructions, known limitations, verification steps and rollback or cleanup guidance. Make documentation accessible through descriptive headings, text alternatives and captions. Verify relevant commands using official documentation for the chosen version.

**ES:** Proporciona instalación, limitaciones, comprobaciones y guía de reversión o limpieza. Haz documentación accesible mediante encabezados descriptivos, alternativas textuales y subtítulos. Verifica órdenes pertinentes con documentación oficial de versión elegida.

**Práctica / Practice:** Prepara guía de entrega bilingüe / Prepare bilingual handover guide

**Lámina / Slide:** Lista de entrega y evidencias

## 10 · Proyecto intermedio / Intermediate capstone
**EN:** Package or specify a reproducible local validator with tests, a continuous-integration plan, monitoring metrics and a read-only AI reporting component. Use fictional inputs, document actual runs and mark unexecuted steps clearly. Do not deploy a public website or require paid infrastructure.

**ES:** Empaqueta o especifica validador local reproducible con pruebas, plan de integración continua, indicadores y componente IA de informes de solo lectura. Usa entradas ficticias, documenta ejecuciones reales y marca pasos no ejecutados. No publiques sitios web ni exijas infraestructura de pago.

**Práctica / Practice:** Entrega proyecto, pruebas y autoevaluación / Submit project, tests and self-assessment

**Lámina / Slide:** Panel integrador y evaluación POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: arquitectura y fundamentos / architecture and foundations; diseño y configuración / design and configuration; pruebas y evidencias / tests and evidence; seguridad y límites / safety and limitations; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Pendientes: verificación documental específica, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.