# ALEJANDRO · Capítulo 03 · Python práctico y programación asistida por IA
MINERVA B. ESCORZA · UNIVERSO CREATIVO · Principiante · EN-US/ES. Ampliación original; conserva los 21 módulos complementarios. Laboratorios locales con datos ficticios. Python se practica en editor e intérprete local independiente; no se exige una plataforma de pago ni desarrollo web.

## Dirección visual
Fondo #081426, tarjetas #12243C, blanco #FFFFFF, dorado #D8B66A, coral #FF7885, esmeralda #59D9A2, turquesa #52D6C9, cobre #D99A72, lavanda #B9A5D9, ámbar #F5B84B. Tipografía moderna salvo código monoespaciado; cifras, etiquetas, descripciones textuales, subtítulos y transcripciones. Verificar contraste y navegación al implementar.

## 01 · Primer programa / First program
**EN:** Begin with a small Python program in a local practice environment. Use print to display a fictional delivery count, then compare the output with the expected value. Record the interpreter version. Keep the program independent of websites, paid services and real customer data.

**ES:** Comienza con un pequeño programa Python en un entorno local de práctica. Utiliza print para mostrar un recuento ficticio de entregas y compara la salida con el valor esperado. Registra la versión del intérprete. Mantén el programa independiente de sitios web, servicios de pago y datos reales de clientes.

**Práctica / Practice:** Run print(3) and record the actual output / Ejecuta print(3) y registra la salida real

**Lámina / Slide:** Terminal con salida esperada y observada separadas

## 02 · Variables y expresiones / Variables and expressions
**EN:** Use descriptive names for values. If total_records equals 12 and incomplete_records equals 3, subtraction gives 9 complete records, assuming every record is classified exactly once. Express the assumption in the documentation and verify the calculation with a test.

**ES:** Utiliza nombres descriptivos para valores. Si total_records equivale a 12 e incomplete_records a 3, la resta produce 9 registros completos, suponiendo que cada registro se clasifica exactamente una vez. Expresa el supuesto en documentación y comprueba el cálculo.

**Práctica / Practice:** Write three expressions and verify their results / Escribe tres expresiones y verifica resultados

**Lámina / Slide:** Tres tarjetas: total 12, incompletos 3, completos 9

## 03 · Cadenas y números / Strings and numbers
**EN:** Python distinguishes text from numeric values. Preserve a delivery identifier such as '0012' as text, while a quantity such as 12 can be an integer. Convert input only after checking its intended type. Do not silently convert invalid quantities into zero.

**ES:** Python distingue texto de valores numéricos. Conserva un identificador como '0012' en texto, mientras una cantidad como 12 puede ser un entero. Convierte entradas solo tras comprobar su tipo previsto. No conviertas silenciosamente cantidades inválidas en cero.

**Práctica / Practice:** Create six typed examples and two invalid cases / Crea seis ejemplos tipados y dos casos inválidos

**Lámina / Slide:** Tarjetas de datos lavanda y turquesa

## 04 · Listas y diccionarios / Lists and dictionaries
**EN:** A list stores an ordered collection; a dictionary maps keys to values. Represent a fictional delivery record using fields such as id, quantity and status, and group several records in a list. Define required fields and expected types before processing the collection.

**ES:** Una lista almacena una colección ordenada; un diccionario relaciona claves con valores. Representa un registro ficticio mediante campos como id, quantity y status, y agrupa registros en una lista. Define campos obligatorios y tipos esperados antes de procesar la colección.

**Práctica / Practice:** Create three fictional records in a list / Crea tres registros ficticios en una lista

**Lámina / Slide:** Estructura de colección con campos etiquetados

## 05 · Condiciones / Conditions
**EN:** Use if, elif and else to classify a record under explicit rules. Check whether a required quantity is present and has an acceptable value before classifying it. For the fictional exercise, zero may be a valid quantity if the specification allows it; missing data is a different state.

**ES:** Utiliza if, elif y else para clasificar registros mediante reglas explícitas. Comprueba si la cantidad obligatoria está presente y tiene valor aceptable antes de clasificar. Para el ejercicio ficticio, cero puede ser válido si la especificación lo permite; ausencia de datos es otro estado.

**Práctica / Practice:** Write a classification rule and five tests / Escribe una regla y cinco pruebas

**Lámina / Slide:** Árbol de decisiones dorado, esmeralda y coral

## 06 · Bucles / Loops
**EN:** Use a for loop to inspect each record in a practice list. Count complete records and report invalid ones without modifying the original collection. An empty list should produce an explicitly defined result. Compare the output with a manually calculated example.

**ES:** Usa un bucle for para inspeccionar cada registro de una lista de práctica. Cuenta registros completos e informa inválidos sin modificar la colección original. Una lista vacía debe producir un resultado definido explícitamente. Compara la salida con un ejemplo calculado manualmente.

**Práctica / Practice:** Trace four iterations and test an empty list / Rastrea cuatro iteraciones y prueba lista vacía

**Lámina / Slide:** Secuencia de cuatro pasos y contador visible

## 07 · Funciones / Functions
**EN:** Extract repeated logic into functions with clear inputs and outputs. A function that validates a fictional record should not need to modify unrelated files. Define its return value and document errors. Smaller functions can be tested independently before integration.

**ES:** Extrae lógica repetida en funciones con entradas y salidas claras. Una función que valida un registro ficticio no debería modificar archivos ajenos. Define su valor de retorno y documenta errores. Las funciones pequeñas pueden probarse independientemente antes de integrarlas.

**Práctica / Practice:** Specify and implement a validation function / Especifica e implementa una función de validación

**Lámina / Slide:** Diagrama de función con entrada y retorno

## 08 · Errores y depuración / Errors and debugging
**EN:** Read the error type and traceback to identify where a failure occurred. Reproduce the problem with the smallest safe input, inspect assumptions and make one justified change. Do not suppress every exception just to make a program appear successful.

**ES:** Lee tipo de error y rastreo para identificar dónde ocurrió un fallo. Reproduce con la entrada segura más pequeña, inspecciona supuestos y realiza un cambio justificado. No suprimas todas las excepciones para aparentar éxito.

**Práctica / Practice:** Reproduce and document two harmless errors / Reproduce y documenta dos errores inocuos

**Lámina / Slide:** Tarjetas de diagnóstico con estado y evidencia

## 09 · Copiloto de código / Coding assistant
**EN:** Give the AI assistant a precise specification, fictional examples and expected tests. Request an explanation of generated Python code, review each operation and verify relevant behavior against official documentation. Run only reviewed code in your isolated practice workspace. Record observed results and limitations.

**ES:** Proporciona al asistente de IA una especificación precisa, ejemplos ficticios y pruebas esperadas. Solicita explicación del código Python generado, revisa operaciones y verifica comportamiento pertinente mediante documentación oficial. Ejecuta solo código revisado en tu espacio aislado de práctica. Registra resultados observados y limitaciones.

**Práctica / Practice:** Prepare a prompt, review code and record three test outcomes / Prepara prompt, revisa código y registra tres resultados

**Lámina / Slide:** Panel de prompt, código, pruebas y revisión humana

## 10 · Proyecto Python / Python project
**EN:** Build a local command-line validator for fictional delivery records. Include a data specification, functions, sample records, error cases and tests. Explain what the implementation does and what remains untested. Deliver bilingual accessible documentation and a version history. No web development or paid subscription is required.

**ES:** Construye un validador local de línea de comandos para registros ficticios de entrega. Incluye especificación de datos, funciones, ejemplos, errores y pruebas. Explica qué hace la implementación y qué queda sin probar. Entrega documentación bilingüe accesible e historial de versiones. No requiere desarrollo web ni suscripción de pago.

**Práctica / Practice:** Submit code, test log and bilingual documentation / Entrega código, registro de pruebas y documentación bilingüe

**Lámina / Slide:** Panel técnico de proyecto y evaluación de POLO

## POLO · Evaluación / Assessment
Cinco criterios 0–3: tipos y datos / types and data; control de flujo / control flow; funciones y errores / functions and errors; pruebas y revisión de IA / testing and AI review; accesibilidad y equivalencia bilingüe / accessibility and bilingual equivalence. Umbral propuesto 12/15 sin ceros, retroalimentación y nueva entrega.

Pendientes: selección definitiva del editor, comprobación de documentación específica, ejecución de laboratorios, revisión académica, láminas definitivas, integración pública y videos.