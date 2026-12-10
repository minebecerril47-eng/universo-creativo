# IVONNE · Módulo 12 — Base de conocimientos

![Lámina técnica bilingüe / Bilingual technical illustration · 12](disenos/modulo-12.svg)

## Guion audiovisual bilingüe completo · Español / English (US)

**Nivel:** Intermedio · **Duración estimada:** 35 minutos más práctica.  
**Objetivo observable:** convertir una solución verificada en un artículo de conocimiento claro, seguro, accesible, fácil de buscar y reproducible por otra persona.  
**Prerrequisitos:** M08 registro de tickets y M11 resolución de incidencias.  
**Entregable:** un artículo de conocimiento creado a partir de un caso ficticio resuelto, con título, alcance, requisitos, pasos, resultados esperados, advertencias, escalamiento, fecha de revisión y control de versión.  
**Regla:** nunca documentar una solución no verificada como si funcionara. No incluir secretos, datos personales, información de clientes ni detalles internos sensibles.  
**Estado:** guion bilingüe completo; pendiente de revisión final y aprobación antes de grabar. Video no grabado.

---

# PARTE I · ESPAÑOL

## 1. Preparación docente

Usar un caso sintético cuya solución haya sido verificada dentro de un entorno de demostración. La clase no debe mostrar bases de conocimiento internas de empresas ni artículos privados. El ejemplo se crea desde cero para el curso.

**Estructura de un artículo útil:**
1. Título que describa el problema y no una solución vaga.
2. Propósito y alcance: a quién aplica y a quién no.
3. Síntomas o condiciones necesarias.
4. Requisitos y permisos previos.
5. Advertencias y límites.
6. Procedimiento numerado y reproducible.
7. Resultado esperado y comprobación.
8. Qué hacer si no funciona.
9. Ruta de escalamiento.
10. Fecha, versión, autor por rol y próxima revisión.

## 2. Guion hablado de IVONNE

### Escena 1 · Bienvenida: convertir experiencia en conocimiento compartido (00:00–02:30)

**En pantalla:** “Módulo 12 · Base de conocimientos”. Subtítulo: “Una solución clara puede ayudar a todo el equipo”.

**IVONNE dice:**

“¡Hola! Soy IVONNE. En los módulos anteriores aprendimos a registrar y resolver incidencias. Ahora vamos a convertir una solución verificada en un artículo que otra persona pueda consultar y repetir.

Una base de conocimientos reúne instrucciones, respuestas y procedimientos que ayudan a resolver tareas de manera consistente.

No se trata de copiar cualquier conversación ni de guardar todos los tickets. Se trata de seleccionar información útil, comprobarla, quitar datos sensibles y explicarla con claridad.

Un buen artículo ahorra tiempo, reduce confusiones y permite que el equipo comparta lo que aprende.”

### Escena 2 · Qué debe contener un artículo (02:30–06:30)

**En pantalla:** estructura de diez elementos.

**IVONNE dice:**

“Un artículo profesional empieza con un título específico. ‘Problemas de computadora’ es demasiado amplio. ‘Cómo comprobar el acceso a un documento compartido de práctica’ explica mejor qué encontrará la persona.

Después indicamos el propósito y el alcance. Debemos aclarar qué situación cubre y qué casos quedan fuera.

Incluimos los requisitos, los permisos necesarios y las advertencias. Luego escribimos pasos numerados, uno por acción, con el resultado esperado.

Al final explicamos cómo comprobar que funcionó, qué hacer si no funciona y cuándo escalar.

También registramos versión y fecha de revisión. La documentación puede quedarse desactualizada cuando cambian las aplicaciones o las políticas.”

### Escena 3 · Escribir para quien no conoce el problema (06:30–10:00)

**En pantalla:** comparación “frase confusa / frase clara”.

**IVONNE dice:**

“Escribe pensando en una persona que no estuvo presente cuando ocurrió el incidente.

Evita frases como ‘haz lo de siempre’, ‘reinicia todo’ o ‘revisa la configuración’. No son instrucciones reproducibles.

En su lugar, indica qué pantalla o sección debe localizar la persona, qué dato no sensible debe comprobar y qué resultado debería observar.

No asumas que todo el mundo conoce abreviaturas. La primera vez que utilices un término, explícalo.

Usa frases cortas, verbos concretos y una secuencia lógica. Si una acción requiere permisos administrativos, indícalo claramente y no la presentes como una tarea que cualquier usuario puede realizar.”

### Escena 4 · Seguridad, privacidad y alcance (10:00–14:00)

**En pantalla:** “mínimo necesario”, “sin secretos”, “solo entorno autorizado”.

**IVONNE dice:**

“Antes de publicar un artículo, revisamos la privacidad.

Eliminamos nombres, correos, números de teléfono, capturas de cuentas reales, identificadores internos y cualquier dato que permita reconocer a una persona o empresa.

Nunca incluimos contraseñas, códigos de autenticación, tokens, claves API ni enlaces privados.

También revisamos el alcance. Una instrucción que funciona en una cuenta personal puede no funcionar en una cuenta administrada por una organización.

Si no sabemos si un procedimiento es válido para todas las versiones, lo decimos. Si el artículo requiere una autorización, indicamos qué rol debe aprobar la acción.

La documentación debe ayudar sin ampliar permisos ni revelar información.”

### Escena 5 · Demostración: convertir un ticket en artículo (14:00–21:00)

**En pantalla:** ticket ficticio HZ-601, sin datos personales.

**Ticket resuelto de práctica:**
- Problema: una persona no localizaba un archivo de práctica.
- Comprobación: confirmó la cuenta de demostración y la carpeta correcta.
- Resultado: el archivo estaba en una carpeta compartida de práctica.
- Límite: el artículo no enseña a cambiar permisos ni a recuperar archivos eliminados.

**IVONNE dice:**

“Vamos a convertir este caso en un artículo.

Primero identificamos qué parte de la solución puede servir a otras personas. En este ejemplo, la secuencia para confirmar la cuenta y la ubicación del archivo es reutilizable.

No copiamos el ticket completo. Quitamos el nombre de la persona y el identificador del caso. Tampoco publicamos la ruta privada de una empresa.

Ahora redactamos el título: ‘Cómo comprobar la cuenta y la ubicación de un archivo compartido’.

En el alcance explicamos que el artículo aplica a un entorno de práctica y a archivos que la persona está autorizada a consultar.

En los requisitos indicamos que la persona debe conocer el nombre del archivo y tener acceso legítimo a la cuenta correspondiente.

Después escribimos los pasos:
Uno: confirma que estás en la cuenta de práctica correcta.
Dos: abre el servicio de almacenamiento autorizado.
Tres: localiza la carpeta indicada en el ejercicio.
Cuatro: busca el nombre exacto del archivo.
Cinco: comprueba si aparece como archivo compartido.
Seis: intenta abrirlo solo si tu cuenta tiene autorización.

El resultado esperado es localizar el archivo y abrirlo con la cuenta autorizada.

Si no aparece, no cambies permisos ni intentes acceder con otra cuenta. Registra el resultado y contacta al propietario o administrador autorizado.

Por último, añadimos fecha, versión y responsable por rol. Antes de publicar, otra persona debe seguir el artículo para comprobar que los pasos son claros.”

### Escena 6 · Búsqueda y mantenimiento (21:00–25:00)

**En pantalla:** ejemplo de categorías, etiquetas y fecha de revisión.

**IVONNE dice:**

“Un artículo útil también debe poder encontrarse.

Utiliza palabras que una persona realmente buscaría. Puedes organizar los artículos por servicio, tipo de tarea o audiencia. Evita crear etiquetas duplicadas con el mismo significado.

La base debe tener un responsable de revisión. Cuando cambia una interfaz, un permiso o una política, el artículo debe comprobarse.

Si ya no es válido, se actualiza, se marca como obsoleto o se retira según las reglas del equipo. No dejamos instrucciones antiguas circulando sin advertencia.

La fecha de revisión no garantiza que el artículo sea correcto, pero ayuda a identificar cuándo debe comprobarse de nuevo.”

### Escena 7 · Accesibilidad y calidad editorial (25:00–29:00)

**En pantalla:** títulos jerárquicos, enlaces descriptivos, pasos numerados, texto alternativo.

**IVONNE dice:**

“Una base de conocimientos debe ser accesible.

Usa títulos jerárquicos, enlaces con nombres descriptivos y tablas solo cuando aporten claridad. No escribas ‘haz clic en el botón verde’; indica el nombre del botón y la acción.

Las imágenes deben tener una descripción útil cuando transmiten información. No dependas únicamente de capturas. Cada paso importante debe estar explicado también en texto.

Incluye subtítulos y transcripciones en los materiales audiovisuales que acompañan al artículo.

Escribe con respeto y ofrece alternativas de comunicación para personas invidentes o con discapacidad auditiva, según sus preferencias y las posibilidades del servicio.”

### Escena 8 · Actividad y cierre (29:00–32:00)

**En pantalla:** plantilla del artículo y lista de revisión.

**IVONNE dice:**

“Tu actividad consiste en transformar un ticket ficticio resuelto en un artículo de conocimiento.

Otra persona debe poder seguir tus instrucciones sin preguntarte qué quisiste decir. Si no puede, revisa el artículo.

Recuerda: solo documentamos soluciones verificadas, protegemos los datos y mantenemos la información actualizada.

¡Nos vemos en el siguiente módulo!”

## 3. Práctica del estudiante

### Caso ficticio

Una persona no encuentra el archivo “Guía de bienvenida de práctica”. La cuenta de práctica es Estudiante Demo y la carpeta autorizada es `Equipo-Horizonte/Documentación/Inicio/`. El archivo ficticio es `Guia-bienvenida-practica.pdf`. Después de comprobar la cuenta y la carpeta autorizadas, localiza el archivo en esa ubicación compartida. No fue necesario modificar permisos.

### Actividad

Redacta un artículo con:
1. Título específico.
2. Propósito y alcance.
3. A quién aplica y a quién no.
4. Requisitos previos.
5. Advertencias de seguridad y privacidad.
6. Pasos numerados.
7. Resultado esperado.
8. Qué hacer si el archivo no aparece.
9. Ruta de escalamiento.
10. Fecha, versión y responsable por rol.

**Prueba de reproducibilidad:** entrega el artículo a una persona compañera. Esa persona debe seguirlo usando solo el escenario ficticio y señalar cualquier paso ambiguo.

### Plantilla de artículo

| Sección | Contenido |
|---|---|
| Título | |
| ID del artículo | |
| Propósito | |
| Alcance / exclusiones | |
| Audiencia | |
| Requisitos | |
| Advertencias | |
| Procedimiento | |
| Resultado esperado | |
| Si no funciona | |
| Escalamiento | |
| Referencias oficiales | |
| Versión / fecha | |
| Responsable por rol | |
| Próxima revisión | |

**Entregable:** artículo de conocimiento y lista de observaciones de la prueba entre compañeros.

## 4. Comprobación de conocimientos

**1. ¿Qué debe convertirse en artículo?**  
A) Cualquier ticket, sin revisar. B) Una solución verificada y reutilizable. C) Una conversación privada completa.  
**Correcta: B.** La información debe ser útil, comprobada y depurada.

**Repasa:** módulo 12, escena 5 · Demostración: convertir un ticket en artículo.

**2. ¿Qué título es mejor?**  
A) “Problemas”. B) “Ayuda”. C) “Cómo comprobar la cuenta y la ubicación de un archivo compartido”.  
**Correcta: C.** Es específico y facilita la búsqueda.

**Repasa:** módulo 12, escena 2 · Qué debe contener un artículo.

**3. ¿Qué información debe eliminarse?**  
A) Pasos genéricos. B) Contraseñas y datos personales. C) El resultado esperado.  
**Correcta: B.** Los secretos y datos identificables no deben publicarse.

**Repasa:** módulo 12, escena 4 · Seguridad, privacidad y alcance.

**4. ¿Qué se hace cuando una instrucción cambia?**  
A) Se deja sin modificar. B) Se revisa, actualiza o retira según el procedimiento. C) Se oculta la fecha.  
**Correcta: B.**

**Repasa:** módulo 12, escena 6 · Búsqueda y mantenimiento.

**5. ¿Cómo se mejora la accesibilidad?**  
A) Instrucciones basadas solo en colores. B) Capturas sin explicación. C) Títulos estructurados, enlaces descriptivos y pasos en texto.  
**Correcta: C.**

**Repasa:** módulo 12, escena 7 · Accesibilidad y calidad editorial.

**6. ¿Cómo se comprueba que un artículo es reproducible?**  
A) El autor lo lee una vez. B) Otra persona sigue los pasos y registra dudas. C) Se publica sin probar.  
**Correcta: B.**

**Repasa:** módulo 12, escena 5 · Demostración: convertir un ticket en artículo.

## 5. Accesibilidad, privacidad y control

- Entregar la plantilla de artículo en formato compatible con lectores de pantalla, con encabezados estructurados, tablas con encabezados y orden de lectura claro.
- Comprobar navegación por teclado y foco visible.
- Usar títulos descriptivos, enlaces cuyo propósito se entienda fuera de contexto y texto alternativo para imágenes informativas.
- Explicar cada captura en texto y no depender solo de imágenes, iconos o colores.
- Para personas invidentes, describir verbalmente diagramas y pasos visuales; para personas con discapacidad auditiva, incluir subtítulos sincronizados y transcripción completa.
- No copiar tickets completos ni conversaciones privadas.
- No incluir datos personales, secretos, identificadores internos o enlaces privados.
- Mantener instrucciones de administrador separadas de las instrucciones para usuarios.
- Acompañar videos con subtítulos y transcripciones.
- Establecer responsable, versión y revisión.
- Retirar o marcar documentación obsoleta según el procedimiento.

## 6. Referencias oficiales

- MkDocs — escribir y organizar documentación: https://www.mkdocs.org/user-guide/writing-your-docs/
- Docusaurus — documentación oficial y versionado: https://docusaurus.io/docs
- GitHub Pages — guía de inicio: https://docs.github.com/en/pages/quickstart
- GitHub Pages — límites y usos no permitidos: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Atlassian — plan gratuito y límites de Confluence: https://support.atlassian.com/confluence-cloud/docs/learn-about-confluence-cloud-plans/
- Atlassian — precios y funciones actuales de Confluence: https://www.atlassian.com/es/software/confluence/pricing
- Atlassian — cargos por uso, asignaciones y controles de consumo: https://support.atlassian.com/subscriptions-and-billing/docs/usage-charges-and-billing
- Atlassian — Confluence Standard y permisos de páginas: https://www.atlassian.com/es/software/confluence/standard
- Document360 — preguntas frecuentes y modelo de precios personalizados: https://document360.com/es/precios/
- W3C WAI — estructura de páginas y encabezados: https://www.w3.org/WAI/tutorials/page-structure/headings/

**Aviso de publicación:** GitHub Pages es gratuito con repositorios públicos en GitHub Free. El sitio publicado es público y GitHub Pages no está permitido como alojamiento gratuito para comercio electrónico, transacciones o un servicio SaaS. No publicar información confidencial, contraseñas, datos de estudiantes ni contenido de pago. Para una academia con pagos, cuentas privadas o funciones comerciales, utilizar un servicio de alojamiento que autorice expresamente ese uso.

## 7. Lista de control previa a grabación

- [ ] La solución de origen fue verificada.
- [ ] El artículo no contiene datos personales ni secretos.
- [ ] El alcance y las exclusiones son explícitos.
- [ ] Los pasos son reproducibles.
- [ ] El resultado esperado y el escalamiento están claros.
- [ ] Otra persona probó el artículo.
- [ ] Se incluyeron accesibilidad, versión y responsable.
- [ ] Referencias oficiales comprobadas.
- [ ] Subtítulos y transcripción preparados.
- [ ] La grabación no se declara terminada antes de existir.

---

# PART II · ENGLISH (US)

## 1. Instructor preparation

Use a synthetic case whose solution has been verified in a demonstration environment. Do not show internal company knowledge bases or private articles. Create the example from scratch for this course.

**A useful knowledge article includes:**
1. A title that describes the problem, not a vague solution.
2. Purpose and scope: who it applies to and who it does not apply to.
3. Symptoms or required conditions.
4. Prerequisites and permissions.
5. Warnings and limitations.
6. Numbered, reproducible steps.
7. Expected result and verification.
8. What to do if it does not work.
9. Escalation path.
10. Date, version, role-based owner, and next review.

## 2. IVONNE's spoken script

### Scene 1 · Welcome: turn experience into shared knowledge (00:00–02:30)

**On screen:** “Module 12 · Knowledge Base”. Subtitle: “A clear solution can help the whole team”.

**IVONNE says:**

“Hello! I'm IVONNE. In previous modules, we learned how to record and resolve incidents. Now we'll turn a verified solution into an article that someone else can consult and follow.

A knowledge base brings together instructions, answers, and procedures that help people complete tasks consistently.

This does not mean copying every conversation or saving every ticket. It means selecting useful information, checking it, removing sensitive data, and explaining it clearly.

A good article saves time, reduces confusion, and allows the team to share what it learns.”

### Scene 2 · What an article should contain (02:30–06:30)

**On screen:** ten-part structure.

**IVONNE says:**

“A professional article starts with a specific title. ‘Computer problems’ is too broad. ‘How to check access to a shared practice document’ tells readers what they will find.

Next, state the purpose and scope. Explain which situation it covers and which cases are outside its scope.

Include prerequisites, required permissions, and warnings. Then write numbered steps, one action at a time, with the expected result.

At the end, explain how to verify success, what to do if it does not work, and when to escalate.

Also record the version and review date. Documentation can become outdated when applications or policies change.”

### Scene 3 · Write for someone who was not there (06:30–10:00)

**On screen:** “unclear sentence / clear sentence” comparison.

**IVONNE says:**

“Write for someone who was not present when the incident happened.

Avoid phrases such as ‘do the usual thing’, ‘restart everything’, or ‘check the settings’. These are not reproducible instructions.

Instead, identify which screen or section the person should locate, which non-sensitive detail to check, and what result they should expect.

Do not assume everyone knows abbreviations. Explain a term the first time you use it.

Use short sentences, concrete verbs, and a logical sequence. If an action requires administrator permissions, say so clearly and do not present it as something every user can do.”

### Scene 4 · Security, privacy, and scope (10:00–14:00)

**On screen:** “minimum necessary”, “no secrets”, “authorized environment only”.

**IVONNE says:**

“Before publishing an article, review privacy.

Remove names, email addresses, phone numbers, screenshots of real accounts, internal identifiers, and anything that could identify a person or company.

Never include passwords, authentication codes, tokens, API keys, or private links.

Also review the scope. An instruction that works for a personal account may not work for an organization-managed account.

If we do not know whether a procedure applies to every version, say so. If the article requires authorization, identify which role must approve the action.

Documentation should help without expanding permissions or exposing information.”

### Scene 5 · Demonstration: turn a ticket into an article (14:00–21:00)

**On screen:** fictional ticket HZ-601, no personal data.

**Resolved practice ticket:**
- Issue: one person could not locate a practice file.
- Check: they confirmed the demo account and correct folder.
- Result: the file was in a shared practice folder.
- Limitation: the article does not teach permission changes or recovery of deleted files.

**IVONNE says:**

“Let's turn this case into an article.

First, identify which part of the solution can help other people. In this example, the steps for confirming the account and file location can be reused.

We do not copy the entire ticket. We remove the person's name and the case identifier. We also do not publish a company's private path.

Now write the title: ‘How to check the account and location of a shared file’.

In the scope, explain that the article applies to a practice environment and to files the person is authorized to view.

In the prerequisites, state that the person must know the file name and have legitimate access to the relevant account.

Then write the steps:
One: confirm that you are using the correct practice account.
Two: open the authorized storage service.
Three: locate the folder specified in the exercise.
Four: search for the exact file name.
Five: check whether it appears as a shared file.
Six: try to open it only if your account is authorized.

The expected result is to locate the file and open it using the authorized account.

If it does not appear, do not change permissions or try to access it through another account. Record the result and contact the authorized owner or administrator.

Finally, add the date, version, and role-based owner. Before publishing, another person should follow the article to confirm that the steps are clear.”

### Scene 6 · Search and maintenance (21:00–25:00)

**On screen:** example categories, tags, and review date.

**IVONNE says:**

“A useful article must also be easy to find.

Use words that people are likely to search for. You can organize articles by service, task type, or audience. Avoid duplicate tags with the same meaning.

The knowledge base needs a review owner. When an interface, permission, or policy changes, the article must be checked.

If it is no longer valid, update it, mark it as obsolete, or remove it according to team rules. Do not leave outdated instructions circulating without a warning.

A review date does not guarantee that an article is correct, but it helps identify when it should be checked again.”

### Scene 7 · Accessibility and editorial quality (25:00–29:00)

**On screen:** heading hierarchy, descriptive links, numbered steps, alt text.

**IVONNE says:**

“A knowledge base should be accessible.

Use structured headings, descriptive link text, and tables only when they improve clarity. Do not write ‘click the green button’; state the button's name and the action.

Images should have useful descriptions when they convey information. Do not rely on screenshots alone. Every important step must also be explained in text.

Include captions and transcripts for audiovisual materials that accompany the article.

Write respectfully and offer communication alternatives for blind people or people with hearing disabilities, based on their preferences and the service's capabilities.”

### Scene 8 · Activity and wrap-up (29:00–32:00)

**On screen:** article template and review checklist.

**IVONNE says:**

“Your activity is to turn a resolved fictional ticket into a knowledge article.

Another person should be able to follow your instructions without asking what you meant. If they cannot, revise the article.

Remember: document only verified solutions, protect information, and keep content current.

See you in the next module!”

## 3. Learner practice

### Fictional case

A person cannot find the file “Practice Welcome Guide”. The practice account is Student Demo and the authorized folder is `Horizon-Team/Documentation/Start/`. The fictional file is `Practice-Welcome-Guide.pdf`. After confirming the account and authorized folder, they locate the file in that shared location. No permission change was required.

### Activity

Write an article with:
1. Specific title.
2. Purpose and scope.
3. Who it applies to and who it does not.
4. Prerequisites.
5. Security and privacy warnings.
6. Numbered steps.
7. Expected result.
8. What to do if the file is missing.
9. Escalation path.
10. Date, version, and role-based owner.

**Reproducibility test:** give the article to a peer. They must follow it using only the fictional scenario and identify any unclear step.

### Article template

| Section | Content |
|---|---|
| Title | |
| Article ID | |
| Purpose | |
| Scope / exclusions | |
| Audience | |
| Prerequisites | |
| Warnings | |
| Procedure | |
| Expected result | |
| If it does not work | |
| Escalation | |
| Official references | |
| Version / date | |
| Role-based owner | |
| Next review | |

**Deliverable:** one knowledge article and a list of observations from the peer test.

## 4. Knowledge check

**1. What should become a knowledge article?**  
A) Any ticket, without review. B) A verified and reusable solution. C) An entire private conversation.  
**Correct: B.** Information must be useful, verified, and cleaned.

**Review:** module 12, scene 5 · Demonstration: turn a ticket into an article.

**2. Which title is best?**  
A) “Problems”. B) “Help”. C) “How to check the account and location of a shared file”.  
**Correct: C.** It is specific and easier to find.

**Review:** module 12, scene 2 · What an article should contain.

**3. Which information must be removed?**  
A) Generic steps. B) Passwords and personal data. C) Expected results.  
**Correct: B.** Secrets and identifying data must not be published.

**Review:** module 12, scene 4 · Security, privacy, and scope.

**4. What should happen when an instruction changes?**  
A) Leave it unchanged. B) Review, update, or retire it according to procedure. C) Hide the date.  
**Correct: B.**

**Review:** module 12, scene 6 · Search and maintenance.

**5. How can accessibility be improved?**  
A) Instructions based only on colors. B) Screenshots without explanations. C) Structured headings, descriptive links, and text steps.  
**Correct: C.**

**Review:** module 12, scene 7 · Accessibility and editorial quality.

**6. How do you verify that an article is reproducible?**  
A) The author reads it once. B) Another person follows the steps and records questions. C) Publish without testing.  
**Correct: B.**

**Review:** module 12, scene 5 · Demonstration: turn a ticket into an article.

## 5. Accessibility, privacy, and control

- Provide the article template in a screen-reader-friendly format, with structured headings, properly identified table headers, and a clear reading order.
- Check keyboard navigation and visible focus.
- Use descriptive titles, links whose purpose is clear out of context, and text alternatives for informative images.
- Explain every screenshot in text; do not rely on images, icons, or color alone.
- Verbally describe diagrams and visual steps for blind people; provide synchronized captions and a complete transcript for people with hearing disabilities.
- Do not copy entire tickets or private conversations.
- Do not include personal data, secrets, internal identifiers, or private links.
- Keep administrator instructions separate from end-user instructions.
- Provide captions and transcripts with videos.
- Set an owner, version, and review date.
- Retire or flag obsolete documentation according to procedure.

## 6. Official references

- MkDocs — writing and organizing documentation: https://www.mkdocs.org/user-guide/writing-your-docs/
- Docusaurus — official documentation and versioning: https://docusaurus.io/docs
- GitHub Pages — quickstart: https://docs.github.com/en/pages/quickstart
- GitHub Pages — limits and prohibited uses: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Atlassian — Confluence Free plan and limitations: https://support.atlassian.com/confluence-cloud/docs/learn-about-confluence-cloud-plans/
- Atlassian — current Confluence pricing and features: https://www.atlassian.com/en/software/confluence/pricing
- Atlassian — usage charges, allowances, and usage controls: https://support.atlassian.com/subscriptions-and-billing/docs/usage-charges-and-billing
- Atlassian — Confluence Standard and page permissions: https://www.atlassian.com/software/confluence/standard
- Document360 — FAQs and custom pricing model: https://document360.com/faqs/
- W3C WAI — page structure and headings: https://www.w3.org/WAI/tutorials/page-structure/headings/

**Publishing notice:** GitHub Pages is free with public repositories on GitHub Free. Published sites are public, and GitHub Pages is not allowed as free hosting for e-commerce, transactions, or a SaaS service. Do not publish confidential information, passwords, learner data, or paid content. For an academy with payments, private accounts, or commercial features, use a hosting service that expressly permits that use.

## 7. Pre-recording checklist

- [ ] The source solution was verified.
- [ ] The article contains no personal data or secrets.
- [ ] Scope and exclusions are explicit.
- [ ] Steps are reproducible.
- [ ] Expected result and escalation are clear.
- [ ] Another person tested the article.
- [ ] Accessibility, version, and owner are included.
- [ ] Official references checked.
- [ ] Captions and transcript prepared.
- [ ] Recording is not marked complete before it exists.

---

## Control de producción / Production status

- [x] Guion hablado completo en español.
- [x] Complete spoken script in English (US).
- [x] Demostración, práctica, plantilla y evaluación.
- [x] Clave interna de POLO separada.
- [x] Seguridad, privacidad, accesibilidad y mantenimiento.
- [ ] Revisión de enlaces y vigencia.
- [ ] Revisión lingüística final.
- [ ] Aprobación académica.
- [ ] Grabación ES y EN-US.
- [ ] Subtítulos y transcripciones revisadas.
- [ ] Control de calidad audiovisual.

**Estado:** guion bilingüe completo; no aprobado para grabación y video no grabado.


---

## 8. Plataformas para practicar y herramientas profesionales · Base de conocimientos y documentación

Distingue herramientas gratuitas de aprendizaje de planes comerciales. Las funciones, límites, precios y disponibilidad regional pueden cambiar; revisa siempre la información oficial vigente. No se necesita comprar una herramienta para realizar el ejercicio básico.

**Práctica gratuita y herramientas de código abierto (condiciones consultadas el 5 de diciembre de 2026):**
- MkDocs y Docusaurus: generadores de documentación de código abierto sin costo de licencia; requieren instalación, conocimientos técnicos y un servicio de publicación/hosting.
- GitHub Pages: alojamiento gratuito para sitios estáticos en repositorios públicos con GitHub Free. El contenido publicado es público; no es alojamiento para comercio electrónico, transacciones ni SaaS.
- LibreOffice Writer: redactar y revisar artículos sin subir información a servicios externos.
Enlaces: https://www.mkdocs.org/ · https://docusaurus.io/ · https://pages.github.com/ · https://www.libreoffice.org/

**Opciones profesionales de pago (condiciones consultadas el 5 de diciembre de 2026):**
- Confluence Free: USD 0 para hasta 10 usuarios y 2 GB de archivos. No permite permisos personalizados de espacios o páginas; quienes pueden iniciar sesión pueden ver, añadir y editar el contenido. Incluye 50 pasos de automatización por suscripción/mes. No utilizarlo para documentación sensible.
- Confluence Standard: para equipos que superan 10 usuarios; la tarifa visible comienza en USD 5.78 por usuario/mes, pero el importe final depende de número de usuarios y modalidad mensual/anual. Incluye 250 GB, permisos avanzados por espacio/página, soporte regional 9/5 y 100 pasos de automatización por usuario/mes. La página actual también incluye Rovo Search, Chat y Agents, con 25 créditos Rovo por usuario/mes. Prueba de 7 días en modalidad mensual; en suscripción anual, el periodo de evaluación puede ser de 30 días.
- Confluence Premium: tarifa visible desde USD 11.16 por usuario/mes, sujeta a tamaño y facturación; incluye almacenamiento ilimitado, soporte 24/7 para incidencias críticas, SLA de disponibilidad 99.9%, controles de administración avanzados y 70 créditos Rovo por usuario/mes.
- Document360: precio personalizado según cuentas de equipo, espacios de trabajo, idiomas, privacidad, seguridad y uso de IA; ofrece prueba de 14 días, no un plan gratuito permanente.
**Aviso de Atlassian:** la facturación por uso comenzó el 3 de diciembre de 2026. Algunas capacidades medidas, como pasos de automatización y créditos Rovo, pueden generar cargos al superar la asignación incluida cuando el pago por uso está habilitado. La administración debe revisar consumo y previsión; no se necesitan estas funciones para el ejercicio.
Los precios y límites pueden cambiar. Para practicar la clase basta con el artículo ficticio en un documento local; no se necesita contratar ni publicar una base de conocimiento.

**Actividad:** redactar un artículo de solución con propósito, requisitos, pasos, advertencias, fecha de revisión y fuentes. No publicar secretos ni procedimientos internos confidenciales.

**Privacidad y licencias:** trabaja con información ficticia y no publiques documentos internos, datos personales o material protegido sin permiso. El pago de una plataforma no concede automáticamente derechos de autor ni permisos sobre el contenido de terceros.


---

## 9. Practice platforms and professional tools · Knowledge base and documentation

Free resources are suitable for learning and practice; commercial plans may add administration, support, automation, or enterprise capabilities. Features, limits, prices, and regional availability can change. Check current official information. You do not need to buy a tool to complete the basic exercise.

**Free practice and open-source tools (terms checked December 5, 2026):**
- MkDocs and Docusaurus: open-source documentation generators with no license fee; installation, technical skills, and a publishing/hosting service are required.
- GitHub Pages: free static-site hosting for public repositories on GitHub Free. Published content is public; it is not hosting for e-commerce, transactions, or SaaS.
- LibreOffice Writer: draft and review articles without uploading information to external services.
Links: https://www.mkdocs.org/ · https://docusaurus.io/ · https://pages.github.com/ · https://www.libreoffice.org/

**Paid professional options (terms checked December 5, 2026):**
- Confluence Free: USD 0 for up to 10 users and 2 GB of file storage. Custom space/page permissions are unavailable; users who can sign in can view, add, and edit content. Includes 50 automation steps per subscription/month. Do not use it for sensitive documentation.
- Confluence Standard: for teams over 10 users; the displayed starting rate is USD 5.78 per user/month, but the final amount depends on user count and monthly/annual billing. Includes 250 GB, advanced space/page permissions, 9/5 regional support, and 100 automation steps per user/month. The current page also includes Rovo Search, Chat, and Agents, with 25 Rovo credits per user/month. A 7-day trial is available for monthly billing; annual subscriptions may have a 30-day evaluation period.
- Confluence Premium: displayed starting rate USD 11.16 per user/month, subject to team size and billing; includes unlimited storage, 24/7 critical-issue support, a 99.9% uptime SLA, advanced admin controls, and 70 Rovo credits per user/month.
- Document360: custom pricing based on team accounts, workspaces, languages, privacy, security, and AI usage; it offers a 14-day trial, not a permanent free plan.
**Atlassian notice:** usage-based billing began December 3, 2026. Some metered capabilities, such as automation steps and Rovo credits, may incur charges when the included allowance is exceeded and pay-as-you-go is enabled. Administrators should review consumption and forecasts; these features are not required for the exercise.
Prices and limits may change. A local document containing the fictional article is enough for this lesson; no paid subscription or public knowledge base is required.

**Practice:** write a solution article with purpose, requirements, numbered steps, warnings, review date, and sources. Do not publish secrets or confidential internal procedures.

**Privacy and licensing:** use fictional information. Do not publish internal documents, personal data, or protected material without permission. Paying for a platform does not automatically grant copyright or permission to use third-party content.
