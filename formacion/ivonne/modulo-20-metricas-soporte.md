# IVONNE · Módulo 20 — Métricas de soporte

![Lámina técnica bilingüe / Bilingual technical illustration · 20](disenos/modulo-20.svg)

## Guion audiovisual bilingüe completo · Español / English (US)

**Nivel:** Avanzado · **Duración:** 36 minutos. **Objetivo:** calcular e interpretar indicadores básicos de soporte con datos sintéticos, identificar denominadores y periodos, explicar limitaciones y evitar conclusiones engañosas.  
**Entregable:** hoja de cálculo con fórmulas visibles, cinco indicadores, interpretación escrita y advertencias sobre calidad de datos.  
**Límites:** todos los datos son ficticios. No evaluar personas ni equipos reales con este ejercicio. No utilizar métricas aisladas para tomar decisiones laborales.  
**Estado:** guion bilingüe completo; video no grabado.

---

# PARTE I · ESPAÑOL

## 1. Guion de IVONNE

### Escena 1 · Bienvenida (00:00–02:30)
**En pantalla:** “Módulo 20 · Métricas de soporte”.

**IVONNE dice:**
“¡Hola! Soy IVONNE. En este módulo aprenderemos a calcular indicadores de soporte y a interpretarlos con cuidado.

Una métrica puede ayudar a comprender el funcionamiento de un servicio, pero un número aislado no cuenta toda la historia. Necesitamos conocer el periodo, la cantidad de casos, la definición del indicador y la calidad de los datos.

Trabajaremos con una tabla pequeña y completamente ficticia.”

### Escena 2 · Volumen y periodo (02:30–06:00)
**En pantalla:** tickets recibidos por semana.

**IVONNE dice:**
“El volumen de tickets cuenta cuántas solicitudes se recibieron o procesaron durante un periodo definido.

Debemos aclarar si contamos tickets nuevos, tickets cerrados, tickets reabiertos o todos los movimientos. No mezcles conceptos.

Compara periodos equivalentes y revisa si hubo cambios en el horario, en el servicio o en la forma de registrar.”

### Escena 3 · Primera respuesta y resolución (06:00–11:00)
**En pantalla:** dos cronómetros claramente distintos.

**IVONNE dice:**
“El tiempo de primera respuesta mide el intervalo entre la recepción y la primera respuesta válida, según la definición de la organización.

El tiempo de resolución mide el intervalo hasta que el caso cumple los criterios de resolución.

Pueden calcularse como promedio o mediana. El promedio puede verse afectado por casos extremos. La mediana muestra el valor central y puede describir mejor una distribución desigual.

Siempre explica qué estás midiendo y qué pausas o calendarios aplican.”

### Escena 4 · Cumplimiento y reaperturas (11:00–16:00)
**En pantalla:** fórmula de cumplimiento y tickets reabiertos.

**IVONNE dice:**
“El cumplimiento de un objetivo compara los casos que cumplieron la regla con el total de casos elegibles.

La fórmula del ejercicio es: casos elegibles que cumplieron el objetivo, divididos entre el total de casos elegibles, multiplicado por cien.

Las reaperturas pueden indicar que una solución no se confirmó, que el problema volvió o que el criterio de cierre no fue suficiente. No significan automáticamente que alguien trabajó mal.

Hay que revisar contexto y calidad del registro.”

### Escena 5 · Datos sintéticos y cálculo (16:00–23:00)
**En pantalla:** tabla de diez tickets ficticios.

**IVONNE dice:**
“Vamos a trabajar con diez tickets ficticios. Cada registro contiene fecha, prioridad, minutos hasta primera respuesta, horas hasta resolución y estado de cumplimiento.

Primero comprobamos que las unidades sean consistentes. Después calculamos el volumen total, el promedio y la mediana de primera respuesta, el promedio de resolución y el porcentaje de cumplimiento.

Para las reaperturas, contamos los casos marcados como reabiertos y explicamos el denominador.

No presentamos un indicador sin indicar el periodo y la cantidad de tickets. Tampoco comparamos equipos si las definiciones no son equivalentes.”

### Escena 6 · Interpretar sin engañar (23:00–28:00)
**En pantalla:** “dato → contexto → límite → conclusión prudente”.

**IVONNE dice:**
“Una métrica necesita contexto.

Si el tiempo medio sube, puede deberse a mayor complejidad, cambios de cobertura, falta de información o un conjunto pequeño de casos. No podemos atribuir una causa sin investigar.

Si el cumplimiento es del cien por ciento en dos tickets, el resultado no representa necesariamente un desempeño estable. La muestra es pequeña.

No utilizamos métricas para vigilar o castigar personas. Las usamos para identificar oportunidades de mejora del servicio, con definiciones transparentes y datos apropiados.”

### Escena 7 · Calidad y privacidad (28:00–31:00)
**En pantalla:** datos mínimos, anonimización, acceso restringido.

**IVONNE dice:**
“Los informes deben utilizar datos agregados y limitar la información personal.

No publiques nombres, correos, mensajes privados ni detalles de clientes. Protege la hoja de cálculo y concede acceso solo a quienes lo necesitan.

Comprueba fórmulas, filtros, duplicados, celdas vacías y periodo antes de compartir el informe.”

### Escena 8 · Actividad y cierre (31:00–34:00)
**IVONNE dice:**
“Tu actividad es calcular cinco indicadores, escribir una interpretación y explicar dos limitaciones de los datos.

Recuerda: una métrica sin definición ni contexto puede confundir. ¡Hasta el último módulo!”

## 2. Dataset sintético

Periodo ficticio: 1–30 de noviembre de 2026. Los diez tickets están cerrados y son elegibles para la tasa de reapertura. Las horas/minutos son tiempos transcurridos registrados en el ejercicio, no horas laborales.

| Ticket | Primera respuesta (min) | Resolución (h) | Cumplió objetivo | Reabierto | Cerrado elegible |
|---|---:|---:|---|---|---|
| S-01 | 12 | 3 | Sí | No | Sí |
| S-02 | 18 | 5 | Sí | No | Sí |
| S-03 | 25 | 9 | Sí | Sí | Sí |
| S-04 | 30 | 7 | No | No | Sí |
| S-05 | 15 | 4 | Sí | No | Sí |
| S-06 | 45 | 12 | No | Sí | Sí |
| S-07 | 20 | 6 | Sí | No | Sí |
| S-08 | 35 | 10 | Sí | No | Sí |
| S-09 | 10 | 2 | Sí | No | Sí |
| S-10 | 40 | 8 | No | No | Sí |

**Nota:** valores sintéticos; no representan resultados de una empresa. El conjunto no contiene encuestas de satisfacción, por lo que esa métrica no es calculable.

## 3. Indicadores a calcular

1. Volumen: 10 tickets.
2. Promedio de primera respuesta: suma de minutos / 10.
3. Mediana de primera respuesta: promedio de los dos valores centrales cuando hay un número par de casos.
4. Promedio de resolución: suma de horas / 10.
5. Cumplimiento: tickets que cumplieron objetivo / 10 × 100.
6. Tasa de reapertura: tickets reabiertos / tickets cerrados elegibles × 100.

**Fórmulas orientativas** (si A es ticket, B primera respuesta, C resolución, D cumplimiento, E reapertura y F cerrado elegible):
- Volumen: `=CONTARA(A2:A11)`
- Promedio de primera respuesta: `=PROMEDIO(B2:B11)`
- Mediana de primera respuesta: `=MEDIANA(B2:B11)`
- Promedio de resolución: `=PROMEDIO(C2:C11)`
- Cumplimiento: `=CONTAR.SI(D2:D11;"Sí")/CONTARA(D2:D11)`
- Reapertura: `=CONTAR.SI(E2:E11;"Sí")/CONTAR.SI(F2:F11;"Sí")`

Los nombres de funciones y separadores pueden variar según el idioma y la configuración regional de la hoja de cálculo. Verifica las fórmulas en la aplicación utilizada.

## 4. Práctica

Crear una hoja con columnas, fórmulas visibles, volumen, promedio, mediana, porcentajes y una nota interpretativa.

**Resultados de control para contrastar el cálculo:** promedio de primera respuesta 25 minutos; mediana 22.5 minutos; promedio de resolución 6.6 horas; cumplimiento 70%; reapertura 20%.

**Entregable:** archivo de cálculo y resumen de 150–200 palabras que incluya:
- periodo y tamaño de muestra;
- definiciones, unidades y denominadores;
- resultados;
- dos limitaciones;
- una mejora propuesta que no culpe personas.

No calcular satisfacción porque no hay respuestas de encuesta. No comparar indicadores de periodos o definiciones diferentes.

## 5. Autoevaluación

**1. ¿El promedio y la mediana son iguales siempre?**
A) Sí, por definición.  
B) Sí, en toda distribución desigual.  
C) No.

**Correcta: C.** No.

**Repasa:** módulo 20, escena 3 · Primera respuesta y resolución.

**2. ¿Se comparan métricas sin definiciones equivalentes?**
A) No.  
B) Sí, sin importar las unidades.  
C) Sí, si los títulos son parecidos.

**Correcta: A.** No.

**Repasa:** módulo 20, escena 5 · Datos sintéticos y cálculo.

**3. ¿Un porcentaje de 100% con dos casos prueba estabilidad?**
A) Sí, es una muestra definitiva.  
B) No.  
C) Sí, elimina la necesidad de revisar el contexto.

**Correcta: B.** No.

**Repasa:** módulo 20, escena 6 · Interpretar sin engañar.

**4. ¿Se incluyen nombres de clientes en el informe público?**
A) Sí, para identificar a cada cliente.  
B) Sí, si están en la hoja de origen.  
C) No.

**Correcta: C.** No.

**Repasa:** módulo 20, escena 7 · Calidad y privacidad.

**5. ¿Una reapertura demuestra automáticamente mal desempeño?**
A) No.  
B) Sí, sin revisar el caso.  
C) Sí, independientemente del motivo.

**Correcta: A.** No.

**Repasa:** módulo 20, escena 4 · Cumplimiento y reaperturas.

**6. ¿Qué debe acompañar a un indicador?**
A) Solo el porcentaje final.  
B) Periodo, definición, muestra, unidades y contexto.  
C) Solo el nombre del equipo.

**Correcta: B.** Periodo, definición, muestra, unidades y contexto.

**Repasa:** módulo 20, escena 5 · Datos sintéticos y cálculo.
## 6. Accesibilidad, privacidad y referencias

- Entregar tablas y hojas en formato compatible con lectores de pantalla, con encabezados estructurados, nombres de columnas claros y orden de lectura lógico.
- Comprobar navegación por teclado y foco visible.
- Acompañar gráficos con título, etiquetas, valores y un resumen textual; no depender solo del color.
- Explicar las unidades, el periodo y el denominador junto a cada indicador.
- Para personas invidentes, ofrecer tablas de datos y descripciones textuales; para personas con discapacidad auditiva, incluir subtítulos sincronizados y transcripción completa.
- Usar únicamente datos sintéticos y acceso restringido.
- No publicar nombres, correos, notas privadas ni datos de clientes.

**Referencias oficiales**
- Microsoft Excel — ayuda y funciones: https://support.microsoft.com/es-es/excel
- Google Sheets — lista de funciones: https://support.google.com/docs/table/25273?hl=es-419
- LibreOffice Calc — funciones de hoja de cálculo: https://help.libreoffice.org/latest/es/text/scalc/01/04060100.html
- NIST — Privacy Framework: https://www.nist.gov/privacy-framework
- W3C WAI — tablas accesibles: https://www.w3.org/WAI/tutorials/tables/

## 7. Control de producción
- [x] Guion ES/EN-US, dataset, cálculos de control y rúbrica.
- [ ] Verificar fórmulas en hoja de cálculo de prueba.
- [ ] Revisión lingüística y docente.
- [ ] Grabación, subtítulos y control de calidad.

---

# PART II · ENGLISH (US)

## 1. IVONNE's spoken script

### Scene 1 · Welcome (00:00–02:30)
**On screen:** “Module 20 · Support Metrics”.

**IVONNE says:**
“Hello! I'm IVONNE. In this module, we'll learn how to calculate support metrics and interpret them carefully.

A metric can help us understand how a service is operating, but one number does not tell the whole story. We need the period, case count, metric definition, and data quality.

We'll work with a small, entirely fictional dataset.”

### Scene 2 · Volume and time period (02:30–06:00)
**On screen:** tickets received per week.

**IVONNE says:**
“Ticket volume counts how many requests were received or processed during a defined period.

Clarify whether you are counting new tickets, closed tickets, reopened tickets, or all ticket activity. Do not mix these concepts.

Compare equivalent periods and check whether coverage, service scope, or recording practices changed.”

### Scene 3 · First response and resolution (06:00–11:00)
**On screen:** two clearly separate clocks.

**IVONNE says:**
“First-response time measures the interval between receipt and the first valid response, as defined by the organization.

Resolution time measures the interval until the case meets the resolution criteria.

They may be calculated as an average or median. The average can be affected by extreme cases. The median shows the middle value and may better describe an uneven distribution.

Always explain what you are measuring and which pauses or calendars apply.”

### Scene 4 · Compliance and reopenings (11:00–16:00)
**On screen:** compliance formula and reopened tickets.

**IVONNE says:**
“Target compliance compares the cases that met the rule with the total number of eligible cases.

The exercise formula is: eligible cases that met the target, divided by all eligible cases, multiplied by one hundred.

Reopenings may indicate that a solution was not confirmed, the issue returned, or the closure criteria were insufficient. They do not automatically mean someone performed poorly.

Review the context and record quality.”

### Scene 5 · Synthetic data and calculation (16:00–23:00)
**On screen:** table of ten fictional tickets.

**IVONNE says:**
“We'll work with ten fictional tickets. Each record includes date, priority, minutes to first response, hours to resolution, and compliance status.

First, check that units are consistent. Then calculate total volume, average and median first response, average resolution time, and the compliance percentage.

For reopenings, count the records marked reopened and explain the denominator.

Do not present a metric without stating the period and ticket count. Do not compare teams if the definitions are not equivalent.”

### Scene 6 · Interpret without misleading (23:00–28:00)
**On screen:** “data → context → limitation → careful conclusion”.

**IVONNE says:**
“A metric needs context.

If average time increases, it may be due to greater complexity, coverage changes, missing information, or a small set of cases. We cannot assign a cause without investigation.

If compliance is one hundred percent across two tickets, that result does not necessarily represent stable performance. The sample is small.

Do not use metrics to monitor or punish individuals. Use them to identify service improvements with transparent definitions and appropriate data.”

### Scene 7 · Quality and privacy (28:00–31:00)
**On screen:** minimum data, anonymization, restricted access.

**IVONNE says:**
“Reports should use aggregated data and limit personal information.

Do not publish names, email addresses, private messages, or customer details. Protect the spreadsheet and grant access only to people who need it.

Check formulas, filters, duplicates, blank cells, and reporting period before sharing.”

### Scene 8 · Activity and wrap-up (31:00–34:00)
**IVONNE says:**
“Your activity is to calculate five metrics, write an interpretation, and explain two data limitations.

Remember: a metric without a definition or context can be misleading. See you in the final module!”

## 2. Synthetic dataset

Fictional period: November 1–30, 2026. All ten tickets are closed and eligible for the reopen-rate calculation. Minutes/hours are elapsed times recorded for this exercise, not business hours.

| Ticket | First response (min) | Resolution (h) | Met target | Reopened | Closed eligible |
|---|---:|---:|---|---|---|
| S-01 | 12 | 3 | Yes | No | Yes |
| S-02 | 18 | 5 | Yes | No | Yes |
| S-03 | 25 | 9 | Yes | Yes | Yes |
| S-04 | 30 | 7 | No | No | Yes |
| S-05 | 15 | 4 | Yes | No | Yes |
| S-06 | 45 | 12 | No | Yes | Yes |
| S-07 | 20 | 6 | Yes | No | Yes |
| S-08 | 35 | 10 | Yes | No | Yes |
| S-09 | 10 | 2 | Yes | No | Yes |
| S-10 | 40 | 8 | No | No | Yes |

**Note:** synthetic values; they do not represent a company's results. The dataset contains no satisfaction survey responses, so that metric cannot be calculated.

## 3. Metrics to calculate

1. Volume: 10 tickets.
2. Average first response: total minutes / 10.
3. Median first response: average of the two middle values when the sample has an even number of cases.
4. Average resolution: total hours / 10.
5. Compliance: tickets that met the target / 10 × 100.
6. Reopen rate: reopened tickets / eligible closed tickets × 100.

**Example formulas** (if A is ticket, B first response, C resolution, D target met, E reopened, and F closed eligible):
- Volume: `=COUNTA(A2:A11)`
- Average first response: `=AVERAGE(B2:B11)`
- Median first response: `=MEDIAN(B2:B11)`
- Average resolution: `=AVERAGE(C2:C11)`
- Compliance: `=COUNTIF(D2:D11,"Yes")/COUNTA(D2:D11)`
- Reopen rate: `=COUNTIF(E2:E11,"Yes")/COUNTIF(F2:F11,"Yes")`

Function names and separators may vary by spreadsheet language and locale. Verify formulas in the application you use.

## 4. Practice

Create a spreadsheet with visible formulas, volume, average, median, percentages, and an interpretation note.

**Control results for checking calculations:** average first response 25 minutes; median 22.5 minutes; average resolution 6.6 hours; compliance 70%; reopen rate 20%.

**Deliverable:** spreadsheet and a 150–200 word summary including:
- period and sample size;
- definitions, units, and denominators;
- results;
- two limitations;
- one improvement that does not blame individuals.

Do not calculate satisfaction because no survey responses are provided. Do not compare metrics from different periods or definitions.

## 5. Knowledge check

**1. Are average and median always equal?**
A) Yes, by definition.  
B) Yes, in every uneven distribution.  
C) No.

**Correct: C.** No.

**Review:** module 20, scene 3 · First response and resolution.

**2. Should metrics with different definitions be compared?**
A) No.  
B) Yes, regardless of units.  
C) Yes, if titles are similar.

**Correct: A.** No.

**Review:** module 20, scene 5 · Synthetic data and calculation.

**3. Does 100% across two cases prove stability?**
A) Yes, it is a conclusive sample.  
B) No.  
C) Yes, it removes the need to review context.

**Correct: B.** No.

**Review:** module 20, scene 6 · Interpret without misleading.

**4. Should customer names appear in a public report?**
A) Yes, to identify every customer.  
B) Yes, if they are in the source sheet.  
C) No.

**Correct: C.** No.

**Review:** module 20, scene 7 · Quality and privacy.

**5. Does a reopening automatically prove poor performance?**
A) No.  
B) Yes, without reviewing the case.  
C) Yes, regardless of the reason.

**Correct: A.** No.

**Review:** module 20, scene 4 · Compliance and reopenings.

**6. What should accompany a metric?**
A) Only the final percentage.  
B) Period, definition, sample, units, and context.  
C) Only the team name.

**Correct: B.** Period, definition, sample, units, and context.

**Review:** module 20, scene 5 · Synthetic data and calculation.
## 6. Accessibility, privacy, and references

- Provide tables and spreadsheets in a screen-reader-friendly format, with structured headings, clear column names, and a logical reading order.
- Check keyboard navigation and visible focus.
- Give charts a title, labels, values, and a text summary; do not rely on color alone.
- Show units, period, and denominator alongside every metric.
- Provide data tables and text descriptions for blind people; provide synchronized captions and a complete transcript for people with hearing disabilities.
- Use synthetic data and restricted access only.
- Do not publish names, email addresses, private notes, or customer data.

**Official references**
- Microsoft Excel — help and functions: https://support.microsoft.com/en-us/excel
- Google Sheets — function list: https://support.google.com/docs/table/25273?hl=en
- LibreOffice Calc — spreadsheet functions: https://help.libreoffice.org/latest/en-US/text/scalc/01/04060100.html
- NIST — Privacy Framework: https://www.nist.gov/privacy-framework
- W3C WAI — accessible tables: https://www.w3.org/WAI/tutorials/tables/

## 7. Production control
- [x] ES/EN-US script, dataset, control calculations, and rubric.
- [ ] Verify formulas in a test spreadsheet.
- [ ] Language and instructor review.
- [ ] Recording, captions, and quality review.

**Status:** complete bilingual written script; not approved for recording and no video recorded.


---

## 8. Plataformas para practicar y herramientas profesionales · Métricas y mejora del soporte

Los recursos gratuitos permiten aprender y practicar; las ediciones comerciales pueden ofrecer soporte, administración, automatización y capacidades empresariales. Funciones, precios, límites y licencias cambian; comprueba siempre la información oficial. La compra de una herramienta no es requisito para completar el módulo.

**Práctica gratuita y ediciones sin costo (condiciones consultadas el 5 de diciembre de 2026):**
- LibreOffice Calc: hoja de cálculo de código abierto y gratuita: https://www.libreoffice.org/
- Power BI Desktop: descarga gratuita para crear informes locales; compartir contenido con otras personas requiere licencia o capacidad compatible: https://www.microsoft.com/en-us/power-platform/products/power-bi/desktop
- Tableau Public: herramienta gratuita, pero los libros publicados son públicos; usar solo datos sintéticos: https://public.tableau.com/
- Google Sheets con cuenta personal: uso gratuito para tablas y fórmulas básicas: https://www.google.com/sheets/about/
- Grafana OSS: visualización de código abierto autohospedada; requiere infraestructura y mantenimiento: https://grafana.com/oss/grafana/
- Grafana Cloud Free: USD 0, sin tarjeta, con límites de uso y 14 días de retención para métricas, registros y trazas; la oferta actual incluye acceso a Grafana AI Assistant sujeto a los límites del plan: https://grafana.com/pricing/
- Zabbix: monitoreo de código abierto autohospedado: https://www.zabbix.com/

**Opciones profesionales de pago (precios publicados consultados el 5 de diciembre de 2026):**
- Grafana Cloud Pro: desde USD 19/mes más consumo; Enterprise desde USD 25,000/año de compromiso mínimo.
- Power BI Pro: USD 14 por usuario/mes con facturación anual; Premium Per User: USD 24 por usuario/mes anual.
- Tableau Cloud Standard: Creator USD 75, Explorer USD 42 y Viewer USD 15 por usuario/mes, con facturación anual. Enterprise: Creator USD 115, Explorer USD 70 y Viewer USD 35 por usuario/mes anual.
Los precios pueden cambiar por región, impuestos, consumo y contrato. No se necesita contratar una herramienta para completar el ejercicio.

**Actividad:** calcular volumen, primera respuesta, resolución, cumplimiento y reaperturas con datos ficticios. La satisfacción no se calcula con este dataset; solo se incorpora si existen respuestas de encuesta válidas. Definir fórmula, periodo, fuente y limitaciones; no presentar promedios sin contexto.

**Regla profesional:** utiliza escenarios y datos ficticios. Respeta licencias, autorización y políticas de seguridad; no publiques información interna, datos personales ni credenciales.


---

## 9. Practice platforms and professional tools · Support metrics and improvement

Free resources allow learners to practice; commercial editions may add support, administration, automation, and enterprise capabilities. Features, prices, limits, and license terms change. Check official information before recommending or purchasing. Buying a tool is not required to complete this module.

**Free practice and no-cost editions (terms checked December 5, 2026):**
- LibreOffice Calc: free, open-source spreadsheet: https://www.libreoffice.org/
- Power BI Desktop: free download for local report creation; sharing content with others requires a compatible license or capacity: https://www.microsoft.com/en-us/power-platform/products/power-bi/desktop
- Tableau Public: free tool, but published workbooks are public; use synthetic data only: https://public.tableau.com/
- Google Sheets with a personal account: free use for basic tables and formulas: https://www.google.com/sheets/about/
- Grafana OSS: open-source, self-hosted visualization; infrastructure and maintenance are required: https://grafana.com/oss/grafana/
- Grafana Cloud Free: USD 0, no credit card, with usage limits and 14-day retention for metrics, logs, and traces; the current offer includes access to Grafana AI Assistant subject to plan limits: https://grafana.com/pricing/
- Zabbix: open-source, self-hosted monitoring: https://www.zabbix.com/

**Paid professional options (published prices checked December 5, 2026):**
- Grafana Cloud Pro: from USD 19/month plus usage; Enterprise starts at a USD 25,000/year minimum commitment.
- Power BI Pro: USD 14 per user/month billed annually; Premium Per User: USD 24 per user/month billed annually.
- Tableau Cloud Standard: Creator USD 75, Explorer USD 42, and Viewer USD 15 per user/month, billed annually. Enterprise: Creator USD 115, Explorer USD 70, and Viewer USD 35 per user/month, billed annually.
Prices may change by region, taxes, usage, and contract. You do not need to purchase a tool to complete the exercise.

**Practice:** calculate volume, first response, resolution, target compliance, and reopen rate using fictional data. Satisfaction cannot be calculated from this dataset; include it only when valid survey responses exist. Define the formula, period, source, and limitations; never present averages without context.

**Professional rule:** use fictional scenarios and data. Respect licenses, authorization, and security policies. Never publish internal information, personal data, or credentials.
