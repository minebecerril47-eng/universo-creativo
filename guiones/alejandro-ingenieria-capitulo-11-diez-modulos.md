# ALEJANDRO · Capítulo 11 · Observabilidad, seguridad y recuperación
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Avanzado · EN-US/ES. Ampliación original; conserva los 21 módulos complementarios. Laboratorios locales autorizados, datos ficticios, sin creación de sitios web ni gastos obligatorios.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Combinar series según significado, no depender solo del color. Tipografía sans serif moderna; monoespaciada solo para código. Etiquetas, cifras, unidades, alternativas textuales para personas invidentes, subtítulos y transcripciones para personas con discapacidad auditiva. Comprobar contraste y navegación antes de publicar.

## 01 · Registros, métricas y trazas / Logs, metrics and traces
**EN:** Welcome to Minerva B. Escorza's Creative Universe. Observability combines evidence about system behavior. Logs describe events, metrics summarize measurements, and traces connect operations across components. In our fictional delivery system, associate a report failure with its task identifier and timestamps without recording confidential payloads.

**ES:** Bienvenidos a Minerva B. Escorza Universo Creativo. La observabilidad combina evidencia del comportamiento de sistemas. Los registros describen eventos, las métricas resumen mediciones y las trazas conectan operaciones entre componentes. En nuestro sistema ficticio de entregas, relaciona un fallo de informe con identificador de tarea y fechas sin registrar contenido confidencial.

**Práctica / Practice:** Diseña tres señales para un fallo ficticio / Design three signals for a fictional failure

**Lámina / Slide:** Tres tarjetas conectadas en dorado, lavanda y turquesa

## 02 · Indicadores de servicio / Service indicators
**EN:** Define a service indicator and its denominator before setting a target. In a simulated period, 196 of 200 eligible requests meet the success criteria, giving 98 percent. This is a request-success indicator for that sample, not a measurement of uptime. Record excluded requests and the reasons for exclusion.

**ES:** Define indicador de servicio y denominador antes de fijar meta. En periodo simulado, 196 de 200 solicitudes elegibles cumplen criterios de éxito, dando 98 por ciento. Es indicador de éxito de solicitudes de esa muestra, no medición de tiempo disponible. Registra solicitudes excluidas y sus motivos.

**Práctica / Practice:** Calcula tres indicadores y define denominadores / Calculate three indicators and define denominators

**Lámina / Slide:** Anillo esmeralda 98% y coral 2%, n=200

## 03 · Latencia y distribuciones / Latency and distributions
**EN:** An average can conceal slow requests. Inspect a distribution and define how percentiles are calculated by the selected tool. For fictional durations of 100, 150, 200, 250 and 800 milliseconds, the arithmetic mean is 300 milliseconds and the median is 200 milliseconds. Explain the limited sample rather than generalizing.

**ES:** Un promedio puede ocultar solicitudes lentas. Inspecciona distribución y define cómo calcula percentiles la herramienta elegida. Para duraciones ficticias de 100, 150, 200, 250 y 800 milisegundos, la media aritmética es 300 milisegundos y la mediana 200. Explica muestra limitada sin generalizar.

**Práctica / Practice:** Reproduce cálculos y diseña gráfica de distribución / Reproduce calculations and design distribution chart

**Lámina / Slide:** Puntos de duración con líneas de mediana y media etiquetadas

## 04 · Respuesta a incidentes / Incident response
**EN:** When an authorized practice service fails, identify impact, preserve relevant evidence, assign responsibility and select a safe mitigation. Communicate confirmed facts separately from hypotheses. Do not restart or alter unrelated systems without permission. Review the incident after recovery to identify improvements.

**ES:** Cuando falle servicio autorizado de práctica, identifica impacto, conserva evidencia pertinente, asigna responsabilidad y selecciona mitigación segura. Comunica hechos confirmados por separado de hipótesis. No reinicies ni alteres sistemas ajenos sin permiso. Revisa incidente tras recuperación para identificar mejoras.

**Práctica / Practice:** Redacta cronología y plan de tres acciones / Draft timeline and three-action plan

**Lámina / Slide:** Cronología coral, ámbar y esmeralda

## 05 · Modelo de amenazas / Threat modeling
**EN:** Identify assets, trust boundaries, authorized users and potential failure or misuse scenarios. For the fictional reporting system, examine accidental disclosure, unauthorized record changes and untrusted document instructions. Propose preventive and detective controls, then test them only in authorized practice environments.

**ES:** Identifica activos, fronteras de confianza, usuarios autorizados y escenarios de fallo o uso indebido. Para sistema ficticio de informes, examina divulgación accidental, cambios no autorizados e instrucciones no confiables de documentos. Propón controles preventivos y de detección; pruébalos solo en entornos autorizados.

**Práctica / Practice:** Crea matriz de cinco riesgos y controles / Create five-risk control matrix

**Lámina / Slide:** Matriz de activos y fronteras con alertas etiquetadas

## 06 · Secretos y permisos / Secrets and permissions
**EN:** Keep credentials out of source code, logs, prompts and classroom files. Use an approved secret-management mechanism in actual systems and restrict access according to role. If a real credential is exposed, notify the authorized owner and follow the rotation and incident procedure. Use placeholders in exercises.

**ES:** Mantén credenciales fuera de código, registros, prompts y archivos de clase. Usa mecanismo autorizado de gestión de secretos en sistemas reales y restringe acceso según función. Si se expone credencial real, avisa al propietario autorizado y sigue procedimiento de rotación e incidente. Usa marcadores ficticios.

**Práctica / Practice:** Audita cinco fragmentos ficticios sin secretos reales / Audit five fictional snippets without real secrets

**Lámina / Slide:** Panel de permisos y secretos ficticios

## 07 · Dependencias y actualización / Dependencies and updates
**EN:** Maintain an inventory of software dependencies and versions. Consult official advisories and assess whether an issue affects the actual configuration. Test updates in an isolated environment and preserve a rollback option. Do not claim a system is secure merely because a dependency scan reports no known findings.

**ES:** Mantén inventario de dependencias y versiones. Consulta avisos oficiales y evalúa si un problema afecta configuración real. Prueba actualizaciones en entorno aislado y conserva alternativa de reversión. No afirmes que sistema es seguro solo porque escaneo no informa hallazgos conocidos.

**Práctica / Practice:** Diseña inventario y procedimiento de actualización / Design inventory and update procedure

**Lámina / Slide:** Tabla de componentes, versiones y estado

## 08 · Respaldo y restauración / Backup and restoration
**EN:** Create authorized backups of fictional source records and test restoration into a separate practice directory. Compare restored files with expected contents and record failures. A completed backup does not prove recoverability. Protect access to backups and define retention according to actual requirements.

**ES:** Crea respaldos autorizados de registros ficticios y prueba restauración en directorio de práctica separado. Compara archivos restaurados con contenido esperado y registra fallos. Un respaldo completado no demuestra recuperabilidad. Protege acceso y define conservación según requisitos reales.

**Práctica / Practice:** Diseña prueba de restauración y criterios / Design restoration test and criteria

**Lámina / Slide:** Flujo de copia, restauración y verificación

## 09 · Objetivos de recuperación / Recovery objectives
**EN:** A recovery time objective describes a target for restoring service; a recovery point objective describes a target for acceptable data loss measured in time. Set fictional targets of two hours and fifteen minutes respectively, then explain how a restoration test could evaluate them. Targets are not guarantees.

**ES:** Un objetivo de tiempo de recuperación describe meta para restaurar servicio; un objetivo de punto de recuperación describe meta de pérdida aceptable de datos medida en tiempo. Fija metas ficticias de dos horas y quince minutos respectivamente y explica cómo evaluarlas mediante prueba. Las metas no son garantías.

**Práctica / Practice:** Compara metas con resultados simulados / Compare objectives with simulated results

**Lámina / Slide:** Dos relojes y cronograma con metas explícitas

## 10 · Proyecto de fiabilidad / Reliability project
**EN:** Prepare a bilingual reliability and security dossier for the fictional intelligent reporting system. Include observability signals, indicators, incident workflow, threat model, access controls, dependency inventory and restoration plan. Distinguish proposed controls, simulated evidence and actual executed tests.

**ES:** Prepara dossier bilingüe de fiabilidad y seguridad para sistema inteligente ficticio de informes. Incluye señales de observabilidad, indicadores, flujo de incidentes, amenazas, controles de acceso, inventario de dependencias y restauración. Distingue controles propuestos, evidencia simulada y pruebas realmente ejecutadas.

**Práctica / Practice:** Entrega dossier y pruebas autorizadas / Submit dossier and authorized tests

**Lámina / Slide:** Panel de fiabilidad multicolor y evaluación POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: observabilidad y métricas / observability and metrics; respuesta a incidentes / incident response; seguridad y permisos / security and permissions; respaldo y recuperación / backup and recovery; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Estado: diez guiones breves e instrucciones visuales escritos. Pendientes verificación documental específica, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.