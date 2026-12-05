# IVONNE · Módulo 20 — Métricas de soporte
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

| Ticket | Primera respuesta (min) | Resolución (h) | Cumplió objetivo | Reabierto |
|---|---:|---:|---|---|
| S-01 | 12 | 3 | Sí | No |
| S-02 | 18 | 5 | Sí | No |
| S-03 | 25 | 9 | Sí | Sí |
| S-04 | 30 | 7 | No | No |
| S-05 | 15 | 4 | Sí | No |
| S-06 | 45 | 12 | No | Sí |
| S-07 | 20 | 6 | Sí | No |
| S-08 | 35 | 10 | Sí | No |
| S-09 | 10 | 2 | Sí | No |
| S-10 | 40 | 8 | No | No |

**Nota:** valores sintéticos de práctica; no representan resultados de una empresa.

## 3. Indicadores a calcular

1. Volumen: número de tickets del conjunto.
2. Promedio de primera respuesta: suma de minutos / número de tickets.
3. Mediana de primera respuesta.
4. Promedio de resolución: suma de horas / número de tickets.
5. Cumplimiento: tickets que cumplieron / tickets elegibles × 100.
6. Tasa de reapertura: tickets reabiertos / tickets cerrados elegibles × 100, si la definición del ejercicio considera todos elegibles.

El estudiante debe indicar las unidades y el denominador. Si el conjunto no contiene una definición suficiente para un indicador, debe marcarlo como no calculable en lugar de inventar datos.

## 4. Práctica

Crear una hoja de cálculo con columnas, fórmulas visibles, total de casos, promedio, mediana, porcentaje y una nota interpretativa.

**Entregable:** archivo de cálculo y un resumen de 150–200 palabras que incluya:
- periodo y tamaño de muestra;
- definiciones utilizadas;
- resultados;
- dos limitaciones;
- una mejora propuesta que no culpe personas.

## 5. Autoevaluación

1. ¿El promedio y la mediana son iguales siempre? **No.**
2. ¿Se comparan métricas sin definiciones equivalentes? **No.**
3. ¿Un porcentaje de 100% con dos casos prueba estabilidad? **No.**
4. ¿Se incluyen nombres de clientes en el informe público? **No.**
5. ¿Una reapertura demuestra automáticamente mal desempeño? **No.**
6. ¿Qué debe acompañar a un indicador? **Periodo, definición, muestra, unidades y contexto.**

## 6. Accesibilidad, privacidad y referencias

- Describir tablas y resultados en texto; encabezados claros.
- No depender solo de color.
- Usar datos sintéticos y acceso restringido.
- Microsoft Excel help: https://support.microsoft.com/es-es/excel
- Google Sheets Help: https://support.google.com/docs/?hl=es
- NIST privacy resources: https://www.nist.gov/privacy-framework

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

| Ticket | First response (min) | Resolution (h) | Met target | Reopened |
|---|---:|---:|---|---|
| S-01 | 12 | 3 | Yes | No |
| S-02 | 18 | 5 | Yes | No |
| S-03 | 25 | 9 | Yes | Yes |
| S-04 | 30 | 7 | No | No |
| S-05 | 15 | 4 | Yes | No |
| S-06 | 45 | 12 | No | Yes |
| S-07 | 20 | 6 | Yes | No |
| S-08 | 35 | 10 | Yes | No |
| S-09 | 10 | 2 | Yes | No |
| S-10 | 40 | 8 | No | No |

**Note:** synthetic practice values; they do not represent a company's results.

## 3. Metrics to calculate

1. Volume: number of tickets in the dataset.
2. Average first response: total minutes / number of tickets.
3. Median first response.
4. Average resolution: total hours / number of tickets.
5. Compliance: tickets meeting target / eligible tickets × 100.
6. Reopen rate: reopened tickets / eligible closed tickets × 100, if the exercise definition treats all cases as eligible.

Learners must state units and denominators. If the dataset does not provide enough information for a metric, mark it as not calculable rather than inventing data.

## 4. Practice

Create a spreadsheet with columns, visible formulas, case count, average, median, percentage, and an interpretation note.

**Deliverable:** spreadsheet and a 150–200 word summary including:
- period and sample size;
- definitions used;
- results;
- two limitations;
- one improvement that does not blame individuals.

## 5. Knowledge check

1. Are average and median always equal? **No.**
2. Should metrics with different definitions be compared? **No.**
3. Does 100% across two cases prove stability? **No.**
4. Should customer names appear in a public report? **No.**
5. Does a reopening automatically prove poor performance? **No.**
6. What should accompany a metric? **Period, definition, sample, units, and context.**

## 6. Accessibility, privacy, and references

- Describe tables and results in text; use clear headers.
- Do not rely on color alone.
- Use synthetic data and restricted access.
- Microsoft Excel help: https://support.microsoft.com/en-us/excel
- Google Sheets Help: https://support.google.com/docs/?hl=en
- NIST privacy resources: https://www.nist.gov/privacy-framework

## 7. Production control
- [x] ES/EN-US script, dataset, control calculations, and rubric.
- [ ] Verify formulas in a test spreadsheet.
- [ ] Language and instructor review.
- [ ] Recording, captions, and quality review.

**Status:** complete bilingual written script; not approved for recording and no video recorded.


---

## 10. Plataformas para practicar y herramientas profesionales · Métricas y mejora del soporte

Los recursos gratuitos permiten aprender y practicar; las ediciones comerciales pueden ofrecer soporte, administración, automatización y capacidades empresariales. Funciones, precios, límites y licencias cambian; comprueba siempre la información oficial. La compra de una herramienta no es requisito para completar el módulo.

**Práctica gratuita:** LibreOffice Calc: https://www.libreoffice.org/ · Google Sheets: https://www.google.com/sheets/about/ · Grafana OSS: https://grafana.com/oss/grafana/ · Zabbix (monitoreo de código abierto): https://www.zabbix.com/

**Opciones profesionales de pago:** Microsoft Power BI (planes/licencias): https://www.microsoft.com/power-platform/products/power-bi/pricing · Tableau: https://www.tableau.com/pricing

**Actividad:** calcular métricas con datos ficticios: volumen, primera respuesta, resolución, reaperturas y satisfacción. Definir fórmula, periodo, fuente y limitaciones; no presentar promedios sin contexto.

**Regla profesional:** utiliza escenarios y datos ficticios. Respeta licencias, autorización y políticas de seguridad; no publiques información interna, datos personales ni credenciales.


---

## 11. Practice platforms and professional tools · Support metrics and improvement

Free resources allow learners to practice; commercial editions may add support, administration, automation, and enterprise capabilities. Features, prices, limits, and license terms change. Check official information before recommending or purchasing. Buying a tool is not required to complete this module.

**Free practice:** LibreOffice Calc: https://www.libreoffice.org/ · Google Sheets: https://www.google.com/sheets/about/ · Grafana OSS: https://grafana.com/oss/grafana/ · Zabbix (open-source monitoring): https://www.zabbix.com/

**Paid professional options:** Microsoft Power BI (plans and licensing): https://www.microsoft.com/power-platform/products/power-bi/pricing · Tableau: https://www.tableau.com/pricing

**Practice:** calculate metrics using fictional data: volume, first response, resolution, reopen rate, and satisfaction. Define the formula, period, source, and limitations; never present averages without context.

**Professional rule:** use fictional scenarios and data. Respect licenses, authorization, and security policies. Never publish internal information, personal data, or credentials.
