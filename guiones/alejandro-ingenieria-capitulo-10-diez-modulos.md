# ALEJANDRO · Capítulo 10 · Cloud, infraestructura como código y entrega continua
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Avanzado · EN-US/ES. Ampliación original; conserva 21 módulos complementarios. Datos ficticios y laboratorios locales o simulados. Sin creación de sitios web.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Etiquetas, unidades, alternativas textuales, subtítulos y transcripciones. Tipografía moderna; monoespaciada solo para código. Verificar contraste y navegación.

## 01 · Fundamentos cloud / Cloud fundamentals
**EN:** Cloud services provide computing resources under provider-defined terms. Compare local execution and hosted resources according to workload, privacy, latency and cost. Verify current provider terms before deployment. A cloud account is not necessary for this design exercise.

**ES:** Servicios cloud proporcionan recursos informáticos según condiciones del proveedor. Compara ejecución local y alojada según carga, privacidad, latencia y costo. Verifica condiciones vigentes antes de desplegar. El ejercicio de diseño no requiere cuenta cloud.

**Práctica / Practice:** Compara dos escenarios de infraestructura / Compare two infrastructure scenarios

**Lámina / Slide:** Tarjetas local y nube con restricciones

## 02 · Identidad y responsabilidades / Identity and responsibilities
**EN:** Define who administers infrastructure, deploys applications and reads outputs. Apply least privilege and separate environments. Cloud responsibility depends on service type and provider terms, so verify the specific responsibility model.

**ES:** Define quién administra infraestructura, despliega aplicaciones y lee resultados. Aplica privilegio mínimo y separa entornos. Responsabilidad cloud depende del servicio y proveedor, por lo que verifica su modelo específico.

**Práctica / Practice:** Matriz de cuatro roles / Four-role matrix

**Lámina / Slide:** Tabla de permisos con etiquetas

## 03 · Infraestructura como código / Infrastructure as code
**EN:** Describe desired resources in versioned configuration rather than relying solely on undocumented manual changes. Review proposed changes before applying them. Practice using a fictional resource specification or local simulator without creating billable resources.

**ES:** Describe recursos deseados mediante configuración versionada en lugar de cambios manuales sin documentación. Revisa cambios propuestos antes de aplicarlos. Practica con especificación ficticia o simulador local sin crear recursos facturables.

**Práctica / Practice:** Diseña especificación de tres recursos / Design three-resource specification

**Lámina / Slide:** Diagrama declarativo y plan de cambios

## 04 · Entornos separados / Environment separation
**EN:** Separate development, testing and production configurations, data and credentials. Use fictional inputs in development. Promote verified artifacts rather than copying production secrets into a practice environment. Document access boundaries.

**ES:** Separa configuraciones, datos y credenciales de desarrollo, pruebas y producción. Usa entradas ficticias en desarrollo. Promueve artefactos verificados sin copiar secretos de producción al entorno de práctica. Documenta fronteras de acceso.

**Práctica / Practice:** Diseña tres entornos y sus límites / Design three environments and boundaries

**Lámina / Slide:** Tres columnas lavanda, turquesa y dorado

## 05 · Entrega continua / Continuous delivery
**EN:** A delivery pipeline prepares verified changes for release. Include build, tests, artifact verification and authorization gates. Distinguish continuous delivery from automatic production deployment. Use a simulated release plan to avoid unauthorized changes.

**ES:** Una canalización de entrega prepara cambios verificados para publicación. Incluye construcción, pruebas, verificación de artefactos y autorizaciones. Distingue entrega continua de despliegue automático en producción. Usa plan simulado para evitar cambios no autorizados.

**Práctica / Practice:** Diseña pipeline de cinco etapas / Design five-stage pipeline

**Lámina / Slide:** Flujo con puerta de aprobación ámbar

## 06 · Versionado de entregas / Release versioning
**EN:** Link each release to its source revision, dependencies and test results. A release identifier helps trace changes but does not establish quality by itself. Preserve release notes and known limitations, and verify that the delivered artifact matches the intended revision.

**ES:** Vincula cada entrega con revisión original, dependencias y resultados de pruebas. Un identificador facilita trazabilidad, pero no demuestra calidad por sí mismo. Conserva notas y limitaciones, y verifica coincidencia del artefacto con revisión prevista.

**Práctica / Practice:** Prepara notas de dos versiones / Prepare two release notes

**Lámina / Slide:** Línea temporal con identificadores

## 07 · Reversión / Rollback
**EN:** Plan how to restore a known working version if acceptance checks fail. Data changes may require special recovery procedures; reverting application code alone may not restore data compatibility. Test the rollback with fictional resources.

**ES:** Planifica restauración de versión conocida si fallan comprobaciones. Cambios de datos pueden requerir recuperación especial; revertir código por sí solo quizá no restaure compatibilidad. Prueba reversión con recursos ficticios.

**Práctica / Practice:** Diseña plan y tres casos de reversión / Design rollback plan and three cases

**Lámina / Slide:** Diagrama versión nueva y anterior

## 08 · Costos de infraestructura / Infrastructure costs
**EN:** Estimate usage from explicit assumptions. In a fictional example, 40 compute hours at 2 MXN per hour cost 80 MXN before storage, traffic, tax and other charges. These are invented teaching rates, not real provider prices. Set budgets and verify official tariffs before actual use.

**ES:** Estima consumo mediante supuestos explícitos. En ejemplo ficticio, 40 horas de cómputo a 2 MXN por hora cuestan 80 MXN antes de almacenamiento, tráfico, impuestos y otros cargos. Son tarifas didácticas inventadas, no precios reales. Define presupuestos y verifica tarifas oficiales antes de uso real.

**Práctica / Practice:** Calcula tres escenarios ficticios / Calculate three fictional scenarios

**Lámina / Slide:** Barras de costo con unidades MXN

## 09 · Control de cambios / Change control
**EN:** Review a proposed infrastructure change for resource impact, permissions, cost and recovery implications. Record approvals and expected outcomes. Never treat an AI-generated configuration as automatically authorized or safe to apply.

**ES:** Revisa cambios de infraestructura según impacto, permisos, costo y recuperación. Registra aprobaciones y resultados esperados. Nunca consideres configuración generada por IA automáticamente autorizada o segura de aplicar.

**Práctica / Practice:** Audita cinco cambios propuestos / Audit five proposed changes

**Lámina / Slide:** Panel de aprobado, pendiente y rechazado

## 10 · Proyecto DevOps / DevOps project
**EN:** Prepare a bilingual delivery dossier with fictional infrastructure definitions, environment separation, pipeline stages, release verification, cost assumptions and rollback plan. Use local or simulated exercises. Distinguish executed tests from proposed controls and avoid creating billable resources.

**ES:** Prepara dossier bilingüe de entrega con infraestructura ficticia, separación de entornos, canalización, verificación, supuestos de costos y reversión. Usa ejercicios locales o simulados. Distingue pruebas ejecutadas de controles propuestos y evita crear recursos facturables.

**Práctica / Practice:** Entrega dossier y evidencias / Submit dossier and evidence

**Lámina / Slide:** Panel DevOps y evaluación POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: arquitectura y requisitos / architecture and requirements; diseño y decisiones / design and decisions; pruebas y evidencia / tests and evidence; riesgos y recuperación / risks and recovery; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Pendientes: verificación documental específica, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.