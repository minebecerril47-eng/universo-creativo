# SARA · Módulo 15 / Module 15

![Lámina editorial bilingüe / Bilingual editorial illustration · 15](disenos/modulo-15.svg)

## Documentación técnica profesional / Professional technical documentation
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Nivel avanzado / Advanced level

# Español

## Objetivos
Al finalizar podrás distinguir tutoriales, procedimientos, referencias y explicaciones; definir audiencia y requisitos; escribir instrucciones verificables; diseñar documentos accesibles; probarlos con usuarios y mantener versiones.

## 1. Fundamentos
La documentación técnica permite realizar una tarea o comprender un sistema sin depender de la memoria de quien lo desarrolló. Un tutorial enseña mediante un ejemplo guiado; un procedimiento resuelve una tarea concreta; una referencia permite consultar parámetros, y una explicación aclara el funcionamiento. Selecciona el formato según la necesidad real del lector.

| Necesidad | Documento | Resultado |
|---|---|---|
| Aprender desde cero | Tutorial | Completar un ejemplo guiado |
| Resolver una tarea | Procedimiento | Obtener un resultado comprobable |
| Consultar opciones | Referencia | Encontrar un dato específico |
| Comprender decisiones | Explicación | Entender contexto y límites |

## 2. Diseño de un procedimiento
Comienza con título orientado a la acción, alcance, requisitos, tiempo estimado solo si existe evidencia y advertencias antes de cualquier acción irreversible. Escribe cada paso con un verbo, una ubicación y un resultado esperado. Incluye rutas alternativas y recuperación. No publiques secretos, credenciales ni datos personales.

### Ejemplo original: Biblioteca Aurora (organización ficticia)
Objetivo: exportar un inventario de demostración en formato CSV. Requisitos: acceso autorizado a la aplicación ficticia, datos de prueba y carpeta de destino.
1. Abre Inventario y selecciona la vista de demostración.
2. Elige Exportar > CSV.
3. Guarda el archivo como inventario-demo.csv en la carpeta de prácticas.
4. Abre una copia en un editor de hojas de cálculo. Comprueba que existan los encabezados Código, Título y Cantidad y que coincidan los registros con la vista.
5. Si faltan registros, revisa los filtros activos y repite la exportación. No sustituyas el archivo original antes de comprobar la copia.

Las opciones son simuladas: no representan una aplicación comercial existente.

## 3. Diseño visual del proceso
```mermaid
flowchart TD
 A[Definir audiencia] --> B[Redactar procedimiento]
 B --> C[Probar con datos ficticios]
 C --> D{Resultado correcto?}
 D -->|No| E[Corregir instrucciones]
 E --> C
 D -->|Sí| F[Publicar versión aprobada]
```
Alternativa textual: identificar audiencia, redactar, probar, corregir y repetir hasta confirmar el resultado; solo entonces publicar.

## 4. Taller editorial
Transforma la instrucción «Saca el reporte y revisa que esté bien» en un procedimiento reproducible. Especifica origen, permisos, filtros, formato, destino, comprobación y recuperación. Usa únicamente datos ficticios.

### Plantilla de entrega
| Campo | Completar |
|---|---|
| Título y audiencia | Acción y lector |
| Versión y fecha | Identificador y fecha real |
| Requisitos | Acceso, archivos y entorno |
| Procedimiento | Pasos numerados y resultados |
| Solución de problemas | Síntoma, causa posible y acción segura |
| Validación | Evidencia de prueba y limitaciones |

## 5. Accesibilidad y mantenimiento
Usa encabezados jerárquicos, nombres de enlaces descriptivos, texto alternativo y tablas con encabezados. No uses capturas como única instrucción. Registra versión, cambio, autor responsable y fecha; conserva las versiones necesarias según la política aplicable. Revisa los pasos cuando cambie la interfaz. No afirmes que una prueba fue exitosa si no ocurrió.

## 6. Proyecto profesional
Entrega un manual bilingüe de 2–4 páginas para una tarea digital de bajo riesgo, con un diagrama, un caso de error, un registro de cambios y una prueba con una persona que consienta participar o una autoevaluación identificada como tal. Incluye el resultado esperado y el real, sin inventar evidencia. Para portafolio, elimina datos de clientes y materiales sin permiso.

## 7. Evaluación
**1. ¿Qué documento ayuda a consultar parámetros?**

- A) Referencia.
- B) Tutorial.
- C) Explicación.

**Correcta: A.** Referencia.

**Repasa:** módulo 15, apartado 1. Fundamentos.

**2. ¿Dónde va una advertencia de pérdida de datos?**

- A) Después de perder los datos.
- B) Antes de la acción peligrosa.
- C) Solo en el índice.

**Correcta: B.** Antes de la acción peligrosa.

**Repasa:** módulo 15, apartado 2. Diseño de un procedimiento.

**3. ¿Qué hacer si una captura es imprescindible?**

- A) Publicarla sin descripción.
- B) Mostrar datos personales para dar contexto.
- C) Añadir explicación textual equivalente y ocultar datos sensibles.

**Correcta: C.** Añadir explicación textual equivalente y ocultar datos sensibles.

**Repasa:** módulo 15, apartado 5. Accesibilidad y mantenimiento.

**4. ¿Una autoevaluación equivale a una prueba con usuario independiente?**

- A) No; debe identificarse.
- B) Sí, siempre.
- C) Sí, si quien redacta también revisa.

**Correcta: A.** No; debe identificarse.

**Repasa:** módulo 15, apartado 6. Proyecto profesional.

**5. ¿Qué activa una revisión documental?**

- A) Solo un cambio de logotipo.
- B) Un cambio del producto, errores detectados o necesidades nuevas.
- C) Únicamente el fin de año.

**Correcta: B.** Un cambio del producto, errores detectados o necesidades nuevas.

**Repasa:** módulo 15, apartado 5. Accesibilidad y mantenimiento.


Rúbrica: audiencia y alcance 15; claridad y secuencia 25; exactitud y validación 25; accesibilidad 15; versiones 10; presentación bilingüe 10. Total 100. POLO: identifica una fortaleza, dos mejoras concretas y solicita una nueva prueba de los pasos corregidos.

## 8. Guion original de Sara
«Bienvenidos. Hoy vamos a convertir una explicación informal en una guía profesional. Imagina que alguien llega a tu equipo mañana y necesita completar una tarea sin preguntarte nada. ¿Qué información le falta? Primero definimos quién lee y qué debe conseguir. Después escribimos requisitos, acciones y resultados. Observa el ejemplo de Biblioteca Aurora: no basta con exportar un archivo; también debemos comprobar su contenido. Ahora mira el diagrama: si la prueba falla, regresamos a corregir. El diseño no es decoración: facilita encontrar la información correcta. En tu proyecto crearás un procedimiento bilingüe, un caso de error y un registro de cambios. Con los criterios de Polo, revisa tus decisiones. Recuerda: una instrucción es profesional cuando otra persona puede seguirla y comprobar su resultado».

**Demostración para la actividad**

Abro el archivo CSV en la carpeta de destino. ¿Veo los encabezados esperados y el mismo número de registros que en el inventario de prueba? Si solo veo el título, anoto el filtro utilizado y vuelvo a exportar la selección correcta.

---

# American English

## Learning objectives
Distinguish tutorials, procedures, references, and explanations; define audiences and prerequisites; write verifiable instructions; design accessible documents; test them and maintain versions.

## 1. Fundamentals
Technical documentation helps readers complete a task or understand a system without depending on its developer's memory. A tutorial teaches through a guided example; a procedure solves a specific task; a reference provides lookup information; an explanation clarifies how something works.

| Need | Document | Outcome |
|---|---|---|
| Learn from scratch | Tutorial | Complete a guided example |
| Perform a task | Procedure | Obtain a verifiable result |
| Look up options | Reference | Find a specific fact |
| Understand decisions | Explanation | Understand context and limitations |

## 2. Designing a procedure
Start with an action-oriented title, scope, prerequisites, a time estimate only when supported by evidence, and warnings before irreversible actions. Each step should include an action, location, and expected result. Include alternatives and recovery instructions. Never publish secrets, credentials, or personal data.

### Original example: Aurora Library (fictional organization)
Goal: export a demonstration inventory as CSV. Prerequisites: authorized access to the fictional application, sample data, and a destination folder.
1. Open Inventory and select the demo view.
2. Choose Export > CSV.
3. Save the file as inventory-demo.csv in the practice folder.
4. Open a copy in a spreadsheet editor. Confirm that Code, Title, and Quantity headers are present and the records match the view.
5. If records are missing, check active filters and repeat the export. Do not replace the original file before verifying the copy.

These simulated options do not describe an existing commercial application.

## 3. Visual workflow
```mermaid
flowchart TD
 A[Define audience] --> B[Draft procedure]
 B --> C[Test with fictional data]
 C --> D{Correct result?}
 D -->|No| E[Revise instructions]
 E --> C
 D -->|Yes| F[Publish approved version]
```
Text alternative: identify the audience, draft, test, revise, and repeat until the result is confirmed; only then publish.

## 4. Editorial workshop
Turn “Get the report and make sure it looks right” into a reproducible procedure. Specify source, permissions, filters, format, destination, verification, and recovery. Use fictional data only.

| Field | Complete |
|---|---|
| Title and audience | Action and reader |
| Version and date | Identifier and actual date |
| Prerequisites | Access, files, environment |
| Procedure | Numbered steps and outcomes |
| Troubleshooting | Symptom, possible cause, safe action |
| Validation | Test evidence and limitations |

## 5. Accessibility and maintenance
Use hierarchical headings, descriptive links, alternative text, and table headers. Do not rely on screenshots alone. Record the version, change, responsible author, and date; retain versions according to applicable policy. Review instructions when interfaces change. Never claim a successful test that did not occur.

## 6. Professional project
Deliver a bilingual two-to-four-page manual for a low-risk digital task, with a diagram, an error case, a change log, and either a consenting participant's test or a clearly labeled self-test. Include expected and actual results without fabricating evidence. Remove client data and unlicensed materials from portfolio samples.

## 7. Assessment
**1. Which document supports parameter lookup?**

- A) Reference.
- B) Tutorial.
- C) Explanation.

**Correct: A.** Reference.

**Review:** module 15, section 1. Fundamentals.

**2. Where should a data-loss warning appear?**

- A) After data has been lost.
- B) Before the risky action.
- C) Only in the table of contents.

**Correct: B.** Before the risky action.

**Review:** module 15, section 2. Designing a procedure.

**3. What if a screenshot is essential?**

- A) Publish it without a description.
- B) Show personal data for context.
- C) Add equivalent text and hide sensitive information.

**Correct: C.** Add equivalent text and hide sensitive information.

**Review:** module 15, section 5. Accessibility and maintenance.

**4. Is self-testing equivalent to independent user testing?**

- A) No; label it accurately.
- B) Yes, always.
- C) Yes, if the author also reviews it.

**Correct: A.** No; label it accurately.

**Review:** module 15, section 6. Professional project.

**5. What triggers a documentation review?**

- A) Only a logo change.
- B) Product changes, detected errors, or new needs.
- C) Only the end of the year.

**Correct: B.** Product changes, detected errors, or new needs.

**Review:** module 15, section 5. Accessibility and maintenance.


Rubric: audience and scope 15; clarity and sequence 25; accuracy and validation 25; accessibility 15; versioning 10; bilingual presentation 10. Total 100. POLO: identify one strength and two actionable improvements; request a retest of corrected steps.

## 8. Original teaching script — Sara
“Welcome. Today we will turn an informal explanation into a professional guide. Imagine someone joins your team tomorrow and must complete a task without asking you anything. What information is missing? First, define who will read and what they need to achieve. Next, write prerequisites, actions, and expected outcomes. Look at our Aurora Library example: exporting a file is not enough; we also need to verify its contents. Our diagram shows that a failed test means we return to revision. Design is not decoration: it helps readers find the right information. Your project will include a bilingual procedure, an error case, and a change log. Use Polo’s criteria to review your decisions. Remember: an instruction is professional when someone else can follow it and verify the result.”

**Activity demonstration**

I open the CSV in the destination folder. Do the headers match, and is the record count the same as in the test inventory? If I see only a heading, I record the filter and export the correct selection again.

## Recursos / Resources
- Google Technical Writing: https://developers.google.com/tech-writing
- Write the Docs: https://www.writethedocs.org/guide/index.html
- W3C WAI: https://www.w3.org/WAI/

Material original; recursos externos para consulta, no reproducción. / Original material; external resources for reference, not reproduction. No official certification or employment guarantee. Video production and classroom integration remain pending.
