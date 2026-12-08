# ALEJANDRO · Capítulo 01 · Lógica computacional y programación asistida por IA
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Principiante · EN-US/ES. Ampliación original de la ruta de ingeniería, cloud y DevOps; conserva los 21 módulos complementarios. Caso logístico ficticio. Sin enseñanza de creación de páginas web.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Código con tipografía monoespaciada solo en fragmentos técnicos; resto sans serif moderna. Etiquetas, unidades, alternativas textuales, subtítulos y transcripciones. Comprobar contraste y navegación.

## 01 · Pensamiento computacional / Computational thinking
**EN:** Welcome to Minerva B. Escorza's Creative Universe. A computational task begins with a precise problem. Consider a fictional logistics team that must identify incomplete delivery records. Define inputs, expected outputs and constraints before selecting a language. A program should solve a documented problem rather than automate an assumption.

**ES:** Bienvenidos a Minerva B. Escorza Universo Creativo. Una tarea computacional comienza con un problema preciso. Considera un equipo logístico ficticio que debe identificar registros de entrega incompletos. Define entradas, salidas esperadas y restricciones antes de elegir un lenguaje. Un programa debe resolver un problema documentado, no automatizar una suposición.

**Práctica / Practice:** Define inputs and outputs for three tasks / Define entradas y salidas de tres tareas

**Lámina / Slide:** Diagrama turquesa de entrada, proceso y salida

## 02 · Descomposición / Decomposition
**EN:** Break the delivery-record task into loading records, validating required fields, classifying errors and reporting findings. Define each component independently. If validation fails, preserve the original record and report the error rather than silently inventing information.

**ES:** Divide la tarea de registros de entrega en carga, validación de campos requeridos, clasificación de errores e informe de hallazgos. Define cada componente independientemente. Si falla la validación, conserva el registro original e informa el error en lugar de inventar información.

**Práctica / Practice:** Write four component specifications / Redacta cuatro especificaciones de componentes

**Lámina / Slide:** Cuatro tarjetas conectadas con colores distintos

## 03 · Algoritmos / Algorithms
**EN:** An algorithm describes a finite sequence of steps for a defined problem. To count complete records, initialize a counter, inspect each record, increment only when required fields are present, and return the count. Define how empty input and invalid records are handled.

**ES:** Un algoritmo describe una secuencia finita de pasos para un problema definido. Para contar registros completos, inicia un contador, inspecciona cada registro, incrementa únicamente cuando los campos requeridos estén presentes y devuelve el recuento. Define cómo tratar entradas vacías y registros inválidos.

**Práctica / Practice:** Write pseudocode and trace three records / Escribe pseudocódigo y rastrea tres registros

**Lámina / Slide:** Diagrama de decisiones dorado y coral

## 04 · Investigación técnica / Technical research
**EN:** Consult original documentation for the language and tools you use. Record the version and relevant behavior. A forum answer or AI suggestion may be useful for discovery but must be checked against documentation and reproducible tests. Do not copy code without understanding its license and behavior.

**ES:** Consulta documentación original del lenguaje y herramientas utilizados. Registra versión y comportamiento pertinente. Una respuesta de foro o sugerencia de IA puede ayudar a descubrir soluciones, pero debe comprobarse mediante documentación y pruebas reproducibles. No copies código sin comprender su licencia y comportamiento.

**Práctica / Practice:** Prepare a source register and two verification tests / Prepara un registro de fuentes y dos pruebas

**Lámina / Slide:** Tabla de versiones y evidencias con fechas

## 05 · Datos y tipos / Data and types
**EN:** Represent information using appropriate data types. A delivery identifier such as 0012 is text when leading zeros matter; a quantity is numeric; completion status may be Boolean. Define how missing values differ from zero or false. Use fictional records to practice.

**ES:** Representa información con tipos de datos adecuados. Un identificador de entrega como 0012 es texto cuando importan los ceros iniciales; una cantidad es numérica; el estado de finalización puede ser booleano. Define cómo se distinguen valores faltantes de cero o falso. Utiliza registros ficticios.

**Práctica / Practice:** Create a six-field data dictionary / Crea un diccionario de seis campos

**Lámina / Slide:** Tarjetas de tipos en lavanda, cobre y esmeralda

## 06 · Lógica condicional / Conditional logic
**EN:** Use conditions to select actions according to explicit rules. A record is complete only when all mandatory fields pass validation. Distinguish missing, invalid and valid states. Write examples for boundary cases so the logic can be tested independently.

**ES:** Utiliza condiciones para seleccionar acciones según reglas explícitas. Un registro está completo únicamente cuando todos los campos obligatorios superan la validación. Distingue estados faltantes, inválidos y válidos. Redacta ejemplos de casos límite para probar la lógica independientemente.

**Práctica / Practice:** Design a truth table and five test cases / Diseña una tabla de verdad y cinco pruebas

**Lámina / Slide:** Tabla de decisiones con etiquetas y colores

## 07 · Iteración / Iteration
**EN:** Loops repeat a defined operation over a collection. Inspect each fictional delivery record exactly once when counting completeness. Initialize counters outside the loop and handle an empty collection. Avoid modifying source records unnecessarily during iteration.

**ES:** Los bucles repiten una operación definida sobre una colección. Inspecciona cada registro ficticio de entrega exactamente una vez al contar registros completos. Inicializa contadores fuera del bucle y trata colecciones vacías. Evita modificar innecesariamente registros originales durante la iteración.

**Práctica / Practice:** Trace a loop manually for four records / Rastrea manualmente un bucle de cuatro registros

**Lámina / Slide:** Secuencia numerada con contador visible

## 08 · Programación asistida por IA / AI-assisted coding
**EN:** Ask AI for a small, testable implementation based on your specification. Review the generated code, inspect dependencies and run it only in an appropriate practice environment with fictional data. Compare results against known expected outputs. Never provide credentials or execute unfamiliar commands merely because a model suggests them.

**ES:** Solicita a la IA una implementación pequeña y comprobable basada en tu especificación. Revisa código generado, inspecciona dependencias y ejecútalo únicamente en un entorno de práctica apropiado con datos ficticios. Compara resultados con salidas esperadas conocidas. Nunca proporciones credenciales ni ejecutes órdenes desconocidas solo porque un modelo las sugiere.

**Práctica / Practice:** Draft a prompt and review generated or simulated code / Redacta un prompt y revisa código generado o simulado

**Lámina / Slide:** Panel de especificación, código y pruebas

## 09 · Pruebas iniciales / Initial testing
**EN:** Create tests with known expected results before trusting the implementation. If three fictional records contain two complete entries, the expected count is two. Add empty input and malformed data cases. Record actual execution separately from planned tests; a written test is not evidence that it passed.

**ES:** Crea pruebas con resultados esperados conocidos antes de confiar en la implementación. Si tres registros ficticios contienen dos entradas completas, el recuento esperado es dos. Añade entrada vacía y datos malformados. Registra ejecución real por separado de pruebas previstas; una prueba escrita no demuestra que se superó.

**Práctica / Practice:** Prepare six test cases with expected outputs / Prepara seis casos con salidas esperadas

**Lámina / Slide:** Panel de pruebas con estados escritos y colores

## 10 · Proyecto de lógica / Logic capstone
**EN:** Prepare a bilingual specification for a delivery-record validator. Include the problem, data dictionary, pseudocode, sample inputs, expected outputs, test cases, AI-use record and limitations. Provide accessible documentation and distinguish tested code from proposed code. Explain your reasoning before moving to more complex automation.

**ES:** Prepara una especificación bilingüe de un validador de registros de entrega. Incluye problema, diccionario de datos, pseudocódigo, entradas de ejemplo, salidas esperadas, casos de prueba, registro de uso de IA y limitaciones. Proporciona documentación accesible y distingue código probado de código propuesto. Explica tu razonamiento antes de avanzar a automatizaciones más complejas.

**Práctica / Practice:** Submit specification, tests and self-assessment / Entrega especificación, pruebas y autoevaluación

**Lámina / Slide:** Panel técnico multicolor y evaluación de POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: especificación / specification; lógica y datos / logic and data; documentación / documentation; pruebas y uso responsable de IA / testing and responsible AI use; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Estado: diez guiones breves e instrucciones visuales escritos. Pendientes ejecución de laboratorios, revisión académica, fuentes de práctica, láminas definitivas, integración pública y producción audiovisual.