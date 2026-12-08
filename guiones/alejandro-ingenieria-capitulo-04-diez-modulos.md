# ALEJANDRO · Capítulo 04 · Datos estructurados, funciones y pruebas
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Principiante · EN-US/ES. Ampliación original; conserva los 21 módulos complementarios. Laboratorios locales en editor e intérprete independiente, sin creación de sitios web. Datos ficticios.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Etiquetas, unidades, cifras y alternativas textuales; subtítulos y transcripciones. Tipografía monoespaciada únicamente en código. Comprobar contraste y navegación.

## 01 · Archivos de texto / Text files
**EN:** Welcome to Minerva B. Escorza's Creative Universe. Use a dedicated practice directory and read fictional input files without changing their originals. Python's context manager can close a file when the block ends. Specify UTF-8 encoding and document how missing files are handled.

**ES:** Bienvenidos a Minerva B. Escorza Universo Creativo. Utiliza un directorio de práctica y lee archivos ficticios sin cambiar originales. El gestor de contexto de Python puede cerrar un archivo al terminar el bloque. Especifica codificación UTF-8 y documenta cómo tratar archivos faltantes.

**Práctica / Practice:** Lee un archivo ficticio y comprueba caracteres acentuados / Read a fictional file and check accented characters

**Lámina / Slide:** Tarjetas de entrada, lectura y salida

## 02 · Datos CSV / CSV data
**EN:** CSV represents tabular records using delimiters and quoting conventions. Use a CSV parser rather than splitting every line on commas, because quoted fields can contain commas. Validate column names, field counts and types before computing totals.

**ES:** CSV representa registros tabulares mediante delimitadores y convenciones de comillas. Utiliza un analizador CSV en lugar de dividir cada línea por comas, porque los campos entrecomillados pueden contener comas. Valida nombres de columnas, cantidades de campos y tipos antes de calcular totales.

**Práctica / Practice:** Crea cinco registros incluyendo un campo con coma / Create five records including a field containing a comma

**Lámina / Slide:** Tabla de registros con encabezados dorados

## 03 · Datos JSON / JSON data
**EN:** JSON represents structured data with objects, arrays and primitive values. Parse a fictional JSON document, verify required fields and distinguish null from missing fields. Parsing successfully does not establish that the information meets your business rules.

**ES:** JSON representa datos estructurados mediante objetos, arreglos y valores primitivos. Analiza un documento JSON ficticio, verifica campos requeridos y distingue null de campos ausentes. Un análisis exitoso no demuestra que la información cumpla reglas empresariales.

**Práctica / Practice:** Diseña tres ejemplos válidos y dos inválidos / Design three valid and two invalid examples

**Lámina / Slide:** Árbol de datos lavanda y turquesa

## 04 · Validación de datos / Data validation
**EN:** Separate syntax checks from business-rule checks. In the fictional delivery exercise, a quantity of minus two may be syntactically numeric but violate a nonnegative quantity requirement. Report the reason for each rejected record without inventing a replacement value.

**ES:** Separa comprobaciones de sintaxis de reglas de negocio. En el ejercicio ficticio, una cantidad de menos dos puede ser numérica pero incumplir el requisito de cantidad no negativa. Informa motivo de cada registro rechazado sin inventar reemplazos.

**Práctica / Practice:** Define seis reglas y casos límite / Define six rules and boundary cases

**Lámina / Slide:** Matriz de validación esmeralda, coral y ámbar

## 05 · Funciones y módulos / Functions and modules
**EN:** Separate parsing, validation and reporting into focused functions. Group related functions in modules, define interfaces and avoid unnecessary global state. Test each component with small fictional examples before combining them.

**ES:** Separa análisis, validación e informes en funciones específicas. Agrupa funciones relacionadas en módulos, define interfaces y evita estado global innecesario. Prueba cada componente con ejemplos ficticios pequeños antes de combinarlos.

**Práctica / Practice:** Diseña tres módulos y sus interfaces / Design three modules and their interfaces

**Lámina / Slide:** Diagrama de componentes con conectores turquesa

## 06 · Entornos virtuales / Virtual environments
**EN:** A Python virtual environment helps isolate project packages from other projects. Document the interpreter and dependencies, use an isolated practice environment and review packages before installation. Do not assume isolation alone makes arbitrary code safe.

**ES:** Un entorno virtual Python ayuda a aislar paquetes de un proyecto de otros proyectos. Documenta intérprete y dependencias, utiliza un entorno aislado de práctica y revisa paquetes antes de instalarlos. No supongas que el aislamiento por sí solo hace seguro cualquier código.

**Práctica / Practice:** Documenta un entorno local y sus dependencias / Document a local environment and dependencies

**Lámina / Slide:** Capas de intérprete, entorno y proyecto

## 07 · Pruebas unitarias / Unit tests
**EN:** A unit test checks a defined behavior with an expected result. Python's standard unittest module can test a validator without paid services. Test valid, missing and invalid quantities, and record actual execution results. Avoid changing tests merely to hide a failing implementation.

**ES:** Una prueba unitaria comprueba un comportamiento definido con resultado esperado. El módulo estándar unittest de Python permite probar un validador sin servicios de pago. Prueba cantidades válidas, ausentes e inválidas y registra ejecución real. Evita modificar pruebas solo para ocultar fallos.

**Práctica / Practice:** Escribe seis pruebas con resultados esperados / Write six tests with expected results

**Lámina / Slide:** Panel de pruebas con estados textuales

## 08 · Informe automatizado / Automated reporting
**EN:** Suppose twelve fictional delivery records include nine valid and three invalid entries. A report should display total, valid, invalid and the validation rules used. Confirm that nine plus three equals twelve under mutually exclusive classification. Do not label the simulated output as an executed result.

**ES:** Supón doce registros ficticios de entrega, nueve válidos y tres inválidos. Un informe debe mostrar total, válidos, inválidos y reglas utilizadas. Confirma que nueve más tres son doce bajo clasificación mutuamente excluyente. No etiquetes salida simulada como resultado ejecutado.

**Práctica / Practice:** Diseña informe CSV y resumen textual / Design a CSV report and text summary

**Lámina / Slide:** Barras 12, 9 y 3 con etiquetas y unidades

## 09 · IA y pruebas de código / AI and code testing
**EN:** Ask an AI assistant to suggest edge cases for your validator without exposing confidential files. Review suggestions against requirements and add justified tests. Record which changes are human-approved and which tests were actually executed. Do not confuse confident model explanations with verification.

**ES:** Solicita a un asistente de IA casos límite para tu validador sin exponer archivos confidenciales. Revisa sugerencias respecto a requisitos y añade pruebas justificadas. Registra cambios aprobados por humanos y pruebas realmente ejecutadas. No confundas explicaciones convincentes con verificación.

**Práctica / Practice:** Revisa cinco sugerencias y documenta decisiones / Review five suggestions and document decisions

**Lámina / Slide:** Panel de revisión humana y evidencia

## 10 · Proyecto principiante / Beginner capstone
**EN:** Build a local Python record validator that reads a fictional CSV or JSON file, validates fields, reports errors and writes a separate summary. Include tests, version information, bilingual accessible documentation and a log of actual execution. Do not require website development, paid tools or real customer data.

**ES:** Construye un validador local Python que lea CSV o JSON ficticio, valide campos, informe errores y escriba un resumen separado. Incluye pruebas, versiones, documentación bilingüe accesible y registro de ejecución real. No requiere desarrollo web, herramientas de pago ni datos reales de clientes.

**Práctica / Practice:** Entrega código, datos ficticios y registro de pruebas / Submit code, fictional data and test log

**Lámina / Slide:** Panel integrador y evaluación de POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: archivos y formatos / files and formats; validación y funciones / validation and functions; entornos y pruebas / environments and tests; informe y trazabilidad / reporting and traceability; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros; retroalimentación y nueva entrega.

Estado: diez guiones breves escritos; completa la ruta escrita principiante. Pendientes: selección definitiva de herramientas, verificación documental, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.