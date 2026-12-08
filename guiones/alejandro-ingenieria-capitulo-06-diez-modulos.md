# ALEJANDRO · Capítulo 06 · Modelos de lenguaje, prompts y evaluación
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Intermedio · EN-US/ES. Ampliación original; conserva los 21 módulos complementarios. Datos ficticios, laboratorios locales, sin creación de sitios web.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Tipografía sans serif moderna; monoespaciada solo para código. Etiquetas, cifras, unidades y alternativas textuales; subtítulos y transcripciones. No depender solo de color. Comprobar contraste y navegación.

## 01 · Modelos de lenguaje / Language models
**EN:** A language model generates text based on its inputs and learned patterns. It can produce useful suggestions and plausible errors. In our fictional logistics case, ask it to draft a summary from supplied records, not to invent missing delivery facts.

**ES:** Un modelo de lenguaje genera texto a partir de entradas y patrones aprendidos. Puede producir sugerencias útiles y errores plausibles. En nuestro caso logístico ficticio, solicita resumen de registros proporcionados, no invención de datos faltantes.

**Práctica / Practice:** Compara tres tareas aptas y tres que exigen comprobación / Compare three suitable tasks and three requiring verification

**Lámina / Slide:** Tarjetas de capacidades y límites

## 02 · Especificación de prompts / Prompt specifications
**EN:** Define the task, permitted inputs, constraints, expected output and uncertainty behavior. For a delivery summary, require counts from the provided table and explicit reporting of missing information. A precise prompt improves communication but does not guarantee accuracy.

**ES:** Define tarea, entradas permitidas, restricciones, salida esperada y comportamiento ante incertidumbre. Para resumen de entregas exige recuentos de tabla proporcionada e informe explícito de datos faltantes. Un prompt preciso mejora comunicación, pero no garantiza exactitud.

**Práctica / Practice:** Redacta dos prompts y criterios de aceptación / Draft two prompts and acceptance criteria

**Lámina / Slide:** Cinco bloques de prompt multicolores

## 03 · Contexto y ejemplos / Context and examples
**EN:** Supply only relevant information and clearly label fictional examples. Demonstrate the desired output with a small representative case. Avoid leaking credentials or personal data into prompts. Distinguish instructions from records that the model should analyze.

**ES:** Proporciona solo información pertinente e identifica ejemplos ficticios. Demuestra salida deseada con caso representativo pequeño. Evita revelar credenciales o datos personales. Distingue instrucciones de registros que debe analizar el modelo.

**Práctica / Practice:** Diseña ejemplo positivo y caso límite / Design positive example and edge case

**Lámina / Slide:** Panel de instrucciones, datos y salida

## 04 · Salidas estructuradas / Structured outputs
**EN:** Request a defined JSON structure for a fictional report, including total, valid, invalid and warnings. Parse the returned text and validate required fields, types and arithmetic. A syntactically valid object may still contain incorrect facts.

**ES:** Solicita estructura JSON definida para informe ficticio, con total, válidos, inválidos y advertencias. Analiza texto devuelto y valida campos, tipos y aritmética. Un objeto sintácticamente válido puede contener hechos incorrectos.

**Práctica / Practice:** Diseña esquema y cuatro salidas de prueba / Design schema and four test outputs

**Lámina / Slide:** Árbol JSON con reglas de validación

## 05 · Alucinaciones y comprobación / Hallucinations and verification
**EN:** Compare factual claims in generated summaries with the original fictional records. Require evidence references where possible and flag unsupported statements. Model confidence is not a substitute for source verification. Use deterministic calculations for totals instead of trusting generated arithmetic.

**ES:** Compara afirmaciones de resúmenes generados con registros ficticios originales. Exige referencias a evidencia cuando sea posible y marca afirmaciones sin respaldo. Confianza del modelo no sustituye verificación. Usa cálculos deterministas para totales en vez de confiar en aritmética generada.

**Práctica / Practice:** Audita ocho afirmaciones de ejemplo / Audit eight example claims

**Lámina / Slide:** Tabla respaldado, contradicho, sin evidencia

## 06 · Instrucciones no confiables / Untrusted instructions
**EN:** External documents can contain text that attempts to redirect an AI system. Treat record content as data, not authority to change the task. Keep tool permissions narrow and validate proposed actions independently. Test harmless fictional examples that request unrelated actions.

**ES:** Documentos externos pueden contener texto que intenta redirigir un sistema de IA. Trata contenido como datos, no autoridad para cambiar tarea. Mantén permisos limitados y valida acciones propuestas independientemente. Prueba ejemplos ficticios inocuos que solicitan acciones ajenas.

**Práctica / Practice:** Diseña tres casos de aislamiento de instrucciones / Design three instruction-isolation cases

**Lámina / Slide:** Diagrama de fronteras de confianza

## 07 · Conjunto de evaluación / Evaluation dataset
**EN:** Create a small test set covering normal records, missing fields, contradictory statements and empty input. Keep expected answers separate from model outputs. A test set should reflect the intended task and avoid using real confidential customer records.

**ES:** Crea conjunto pequeño de pruebas con registros normales, campos ausentes, contradicciones y entrada vacía. Mantén respuestas esperadas separadas de salidas del modelo. Las pruebas deben reflejar la tarea prevista y evitar registros confidenciales reales.

**Práctica / Practice:** Prepara diez casos con respuesta esperada / Prepare ten cases with expected answers

**Lámina / Slide:** Cuadrícula de diez pruebas numeradas

## 08 · Métricas de calidad / Quality metrics
**EN:** In a simulated evaluation, eight of ten outputs meet all predefined acceptance criteria. The pass rate is eighty percent for that dataset only. Report the denominator, failure categories and test conditions. Do not claim general model accuracy from a small classroom sample.

**ES:** En evaluación simulada, ocho de diez salidas cumplen todos los criterios predefinidos. La tasa de aprobación es ochenta por ciento solo en ese conjunto. Informa denominador, categorías de fallo y condiciones. No afirmes exactitud general del modelo desde muestra pequeña.

**Práctica / Practice:** Calcula tasa y clasifica dos fallos / Calculate pass rate and classify two failures

**Lámina / Slide:** Anillo esmeralda 80% y coral 20%, n=10

## 09 · Costos y límites / Costs and limits
**EN:** Compare potential model usage costs, latency, privacy and resource needs. Actual pricing and capabilities depend on the selected provider and version; verify official sources before purchasing. Practice with recorded fictional responses when no approved model is available.

**ES:** Compara costos potenciales, latencia, privacidad y recursos. Precios y capacidades reales dependen del proveedor y versión; verifica fuentes oficiales antes de comprar. Practica con respuestas ficticias registradas si no existe modelo autorizado.

**Práctica / Practice:** Matriz de comparación sin inventar precios / Comparison matrix without invented prices

**Lámina / Slide:** Tarjetas de costo, velocidad y privacidad

## 10 · Proyecto de evaluación LLM / LLM evaluation project
**EN:** Build a bilingual evaluation dossier for an AI-assisted delivery report. Include prompt specification, fictional inputs, output schema, deterministic checks, test cases and error analysis. Execute only approved tools and clearly label simulated responses. No paid subscription is necessary for the recorded-response alternative.

**ES:** Construye dossier bilingüe de evaluación de informe de entregas asistido por IA. Incluye prompt, entradas ficticias, esquema, comprobaciones deterministas, pruebas y análisis de errores. Ejecuta solo herramientas autorizadas e identifica respuestas simuladas. La alternativa con respuestas registradas no exige suscripción.

**Práctica / Practice:** Entrega evaluación y registro de pruebas / Submit evaluation and test log

**Lámina / Slide:** Panel técnico y evaluación de POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: especificación y fundamentos / specification and foundations; implementación o diseño / implementation or design; pruebas y evidencia / testing and evidence; seguridad y límites / safety and limitations; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros; retroalimentación y nueva entrega.

Estado: guiones breves escritos; pendientes revisión académica, verificación documental específica, ejecución de laboratorios, láminas definitivas, integración pública y videos.