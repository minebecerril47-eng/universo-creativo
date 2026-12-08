# IVONNE · Capítulo 09 · Sistemas de diseño
Nivel avanzado. Audio EN-US y subtítulos ES. Caso ficticio original: biblioteca digital. Diseño de aplicaciones, sin desarrollo web.

## 01 · System foundations / Fundamentos del sistema
**EN:** Welcome to Minerva B. Escorza's Creative Universe. A design system combines reusable interface elements, shared decisions, and usage guidance. Begin by reviewing our fictional library prototype for repeated patterns. Identify which differences are intentional and which create inconsistency.

**ES:** Bienvenidos a Minerva B. Escorza Universo Creativo. Un sistema de diseño combina elementos reutilizables de interfaz, decisiones compartidas y reglas de uso. Comienza revisando patrones repetidos en nuestro prototipo ficticio de biblioteca. Identifica qué diferencias son intencionales y cuáles generan incoherencia.

**Práctica / Practice:** Inventory repeated elements and propose three consolidation decisions. / Inventaría elementos repetidos y propone tres decisiones de consolidación.

## 02 · Design tokens / Variables de diseño
**EN:** Name recurring design decisions rather than copying values into every screen. A token called text-primary describes a purpose, while a raw color value describes its appearance. Define semantic roles for text, background, borders, spacing, and status. Check contrast for the intended combinations.

**ES:** Nombra decisiones recurrentes en lugar de copiar valores en cada pantalla. Una variable llamada text-primary describe un propósito, mientras que un valor de color describe su apariencia. Define funciones semánticas para texto, fondo, bordes, espaciado y estado. Comprueba el contraste de las combinaciones previstas.

**Práctica / Practice:** Create a table of twelve tokens with values, purposes, and usage restrictions. / Crea una tabla de doce variables con valores, propósitos y restricciones.

## 03 · Typography and spacing / Tipografía y espaciado
**EN:** Define a small set of text roles: heading, body, label, and supporting information. Establish spacing values that express relationships between elements. Test longer labels, bilingual content, and enlarged text. Do not enforce fixed heights that cut off essential content.

**ES:** Define un conjunto pequeño de funciones tipográficas: título, cuerpo, etiqueta e información complementaria. Establece valores de espacio que expresen relaciones entre elementos. Comprueba etiquetas largas, contenido bilingüe y texto ampliado. No impongas alturas fijas que recorten contenido esencial.

**Práctica / Practice:** Document four text roles and a spacing scale with examples. / Documenta cuatro funciones tipográficas y una escala de espaciado con ejemplos.

## 04 · Component anatomy / Anatomía de componentes
**EN:** A reusable component has a purpose, structure, content, and behavior. For a reservation button, document its label, optional icon, size, interaction states, and accessible name. Explain which elements are required and which may vary. Avoid components whose appearance conceals their function.

**ES:** Un componente reutilizable tiene propósito, estructura, contenido y comportamiento. Para un botón de reserva, documenta etiqueta, icono opcional, tamaño, estados y nombre accesible. Explica qué elementos son obligatorios y cuáles pueden variar. Evita componentes cuya apariencia oculte su función.

**Práctica / Practice:** Draw and annotate the anatomy of a button and a book card. / Dibuja y anota la anatomía de un botón y una tarjeta de libro.

## 05 · Variants and states / Variantes y estados
**EN:** Variants express legitimate differences in purpose, such as primary and secondary actions. States describe current interaction conditions, such as focused, pressed, or unavailable. Do not create a separate component for every minor variation. Document transitions and distinguish disabled actions from failed requests.

**ES:** Las variantes expresan diferencias legítimas de propósito, como acciones principales y secundarias. Los estados describen condiciones actuales, como enfoque, pulsación o indisponibilidad. No crees un componente separado por cada variación menor. Documenta transiciones y distingue acciones desactivadas de solicitudes fallidas.

**Práctica / Practice:** Build a variant-and-state matrix for three components. / Construye una matriz de variantes y estados para tres componentes.

## 06 · Patterns and composition / Patrones y composición
**EN:** A pattern describes how components work together to solve a recurring task. A search pattern includes a labeled input, filters, results, and feedback. Document when to use the pattern, its alternate states, and how it supports accessibility. Reuse the pattern without forcing every task into the same layout.

**ES:** Un patrón describe cómo los componentes funcionan juntos para resolver una tarea recurrente. Un patrón de búsqueda incluye entrada etiquetada, filtros, resultados y retroalimentación. Documenta cuándo utilizarlo, sus estados alternativos y cómo facilita la accesibilidad. Reutilízalo sin forzar todas las tareas a la misma distribución.

**Práctica / Practice:** Document search and confirmation patterns with alternate outcomes. / Documenta patrones de búsqueda y confirmación con resultados alternativos.

## 07 · Content guidelines / Normas de contenido
**EN:** Interface language belongs in the design system. Use action labels that describe outcomes, consistent terminology, and helpful error messages. Specify how American English and Spanish labels should preserve meaning rather than translate word by word. Allow room for text expansion.

**ES:** El lenguaje de interfaz forma parte del sistema de diseño. Utiliza etiquetas que describan resultados, terminología coherente y mensajes de error útiles. Especifica cómo las etiquetas en inglés americano y español deben preservar el significado en vez de traducirse palabra por palabra. Deja espacio para ampliación del texto.

**Práctica / Practice:** Create a bilingual glossary and five reusable message patterns. / Crea un glosario bilingüe y cinco patrones reutilizables de mensajes.

## 08 · Component documentation / Documentación de componentes
**EN:** For each component, explain its purpose, anatomy, variants, states, usage examples, accessibility requirements, and known limitations. Include examples of inappropriate usage. A visual library alone is not sufficient documentation. Review the instructions with someone who has not seen the original design.

**ES:** Para cada componente, explica propósito, anatomía, variantes, estados, ejemplos de uso, requisitos de accesibilidad y limitaciones conocidas. Incluye ejemplos de uso incorrecto. Una biblioteca visual por sí sola no es documentación suficiente. Revisa las instrucciones con alguien que no conozca el diseño original.

**Práctica / Practice:** Write complete documentation for two components. / Redacta documentación completa para dos componentes.

## 09 · Governance and versioning / Gobernanza y versiones
**EN:** A design system evolves with evidence. Define how changes are proposed, reviewed, accepted, and communicated. Record the version, reason, affected components, and migration instructions. Avoid silently changing a shared component when the change could disrupt existing screens.

**ES:** Un sistema de diseño evoluciona con evidencia. Define cómo se proponen, revisan, aceptan y comunican cambios. Registra versión, motivo, componentes afectados e instrucciones de migración. Evita cambiar silenciosamente un componente compartido cuando el cambio podría afectar pantallas existentes.

**Práctica / Practice:** Prepare a change proposal and version log. / Prepara una propuesta de cambio y registro de versiones.

## 10 · Design system project / Proyecto de sistema de diseño
**EN:** Create a compact design system for the fictional library. Include tokens, typography, spacing, five reusable components, two composed patterns, bilingual content guidance, accessibility specifications, and a governance process. Apply the system to two prototype screens and explain how the shared rules improve consistency. Identify checks still required in a functioning product.

**ES:** Crea un sistema de diseño compacto para la biblioteca ficticia. Incluye variables, tipografía, espaciado, cinco componentes reutilizables, dos patrones compuestos, normas bilingües de contenido, especificaciones de accesibilidad y un proceso de gobernanza. Aplica el sistema a dos pantallas del prototipo y explica cómo las reglas compartidas mejoran la coherencia. Identifica comprobaciones pendientes en un producto funcional.

**Práctica / Practice:** Submit the library, documentation, two applied screens, and a change log. / Entrega biblioteca, documentación, dos pantallas aplicadas y registro de cambios.

## POLO · Evaluación / Assessment
Cinco criterios de 0–3: fundamentos y variables; componentes y estados; patrones y contenido bilingüe; documentación y accesibilidad; aplicación y gobernanza. Máximo 15, umbral propuesto 12/15 sin ceros, retroalimentación y nueva oportunidad. / Five criteria scored 0–3: foundations and tokens; components and states; patterns and bilingual content; documentation and accessibility; application and governance. Proposed threshold 12/15 with no zero scores, feedback and another attempt.

Estado: diez guiones breves escritos. No se han realizado pruebas con estudiantes ni producido videos. Subtítulos pendientes de sincronización con audio final.