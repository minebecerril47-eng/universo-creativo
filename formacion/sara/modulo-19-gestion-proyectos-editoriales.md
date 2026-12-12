# SARA · Módulo 19 / Module 19

![Lámina editorial bilingüe / Bilingual editorial illustration · 19](disenos/modulo-19.svg)

## Gestión de proyectos editoriales y control de versiones / Editorial project management and version control
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

# Español

## 1. Objetivos
Definir alcance y entregables; planificar dependencias y recursos; coordinar revisiones; controlar versiones; gestionar cambios; entregar documentación profesional con evidencia de aprobación.

## 2. Del encargo al plan
Un proyecto editorial transforma una necesidad de comunicación en entregables definidos. Antes de comenzar, acuerda público, propósito, idiomas, formatos, extensión, fechas, responsables, criterios de aceptación, derechos, presupuesto y número de revisiones. Distingue requisito obligatorio de preferencia. Un cambio de alcance puede afectar costo y calendario: registra y acuerda sus consecuencias antes de comprometerlo.

### Caso original: Editorial Jardín (ficticia)
Un cliente solicita una guía bilingüe de incorporación para voluntarios. El alcance incluye ocho páginas por idioma, una plantilla accesible, dos rondas de revisión y archivos finales editables y PDF. No incluye traducción certificada, impresión ni grabación de videos. Todas las cifras del caso son simuladas.

| Entregable | Responsable | Criterio de aceptación |
|---|---|---|
| Brief | Coordinación | Público, propósito y alcance aprobados |
| Borrador ES | Redacción | Instrucciones comprobables |
| Versión EN | Traducción | Equivalencia de hechos y condiciones |
| Diseño | Edición visual | Legibilidad y estructura accesible |
| Paquete final | Coordinación | Versiones y permisos comprobados |

## 3. Tablero visual de trabajo
| Pendiente | En curso | En revisión | Aprobado |
|---|---|---|---|
| Glosario bilingüe | Borrador ES | Brief | Ninguno |
| Maquetación | — | — | — |

Este tablero representa una fotografía ficticia del proyecto. No marques tareas como aprobadas sin evidencia. Limita el trabajo simultáneo según la capacidad real del equipo.

```mermaid
flowchart TD
 A[Alcance acordado] --> B[Plan y responsables]
 B --> C[Redacción y traducción]
 C --> D[Revisión editorial]
 D --> E{Cumple criterios?}
 E -->|No| C
 E -->|Sí| F[Validación y aprobación]
 F --> G[Entrega y archivo]
```
Alternativa textual: acordar alcance, planificar, redactar, traducir, revisar y corregir hasta cumplir criterios; validar, aprobar, entregar y archivar.

## 4. Calendario y dependencias
Plan ficticio en días laborables consecutivos: brief días 1–2, borrador ES días 3–5, traducción días 6–7, revisión días 8–9, ajustes y aprobación días 10–11, entrega día 12. Si el borrador se retrasa dos días y no hay holgura ni trabajo paralelo viable, la entrega se desplaza al día 14. Esto es una hipótesis, no una predicción garantizada. Consulta al equipo antes de modificar fechas.

## 5. Versiones y colaboración
Usa identificadores coherentes: guia-voluntarios-es-v01.md, guia-voluntarios-en-v01.md. Registra autor responsable, fecha, estado, cambios y versión de origen. Conserva un documento maestro por idioma; no distribuyas copias contradictorias como finales.

| Versión | Cambio ficticio | Estado |
|---|---|---|
| v01 | Primer borrador | En revisión |
| v02 | Corrección de instrucciones | En revisión |
| v03 | Ajustes de accesibilidad | Pendiente de aprobación |

En Git, un commit registra cambios; una rama permite trabajar de forma separada; una solicitud de integración facilita revisar diferencias antes de incorporar cambios. Un commit no acredita aprobación editorial ni despliegue público. Para principiantes, una carpeta compartida con historial y permisos adecuados puede ser suficiente. Nunca guardes contraseñas, datos personales o materiales confidenciales en repositorios públicos.

## 6. Gestión de cambios
Si el cliente solicita cuatro páginas adicionales, registra solicitud, motivo, impacto en ambas versiones, horas estimadas y decisión autorizada. Ejemplo ficticio: ocho horas adicionales a 15 USD/h representan 120 USD antes de impuestos u otros gastos. No es una tarifa de mercado recomendada. Si no se aprueba, conserva el alcance anterior y comunica alternativas.

## 7. Taller y proyecto
Diseña un proyecto editorial bilingüe para un manual ficticio de cuatro páginas por idioma. Entrega brief, tablero con seis tareas, calendario con dependencias, matriz de responsables, historial de tres versiones y formulario de cambio. Simula un retraso y explica cómo afecta las fechas. Redacta un correo de entrega que identifique los archivos, versión, restricciones y estado de aprobación. Incluye una revisión de accesibilidad y derechos. No inventes clientes, aprobaciones ni pruebas.

## 8. Evaluación
**1. ¿Un commit equivale a una aprobación?**

- A) Sí, automáticamente.
- B) No.
- C) Sí, si el mensaje dice final.

**Correcta: B.** No.

**Repasa:** módulo 19, apartado 5. Versiones y colaboración.

**2. ¿Qué se registra al cambiar alcance?**

- A) Solo el nombre del archivo.
- B) Solo el costo, sin decisión.
- C) Solicitud, impacto y decisión.

**Correcta: C.** Solicitud, impacto y decisión.

**Repasa:** módulo 19, apartado 6. Gestión de cambios.

**3. ¿Cuánto cuestan ocho horas a 15 USD/h?**

- A) 120 USD antes de otros gastos.
- B) 80 USD.
- C) 150 USD.

**Correcta: A.** 120 USD antes de otros gastos.

**Repasa:** módulo 19, apartado 6. Gestión de cambios.

**4. ¿Se puede llamar final a un borrador no aprobado?**

- A) Sí, si ya tiene nombre de archivo.
- B) No.
- C) Sí, si se subió a un repositorio.

**Correcta: B.** No.

**Repasa:** módulo 19, apartado 5. Versiones y colaboración.

**5. ¿Dónde se guardan documentos confidenciales?**

- A) En un repositorio público.
- B) En un enlace abierto sin permisos.
- C) En sistemas privados autorizados con permisos adecuados.

**Correcta: C.** En sistemas privados autorizados con permisos adecuados.

**Repasa:** módulo 19, apartado 5. Versiones y colaboración.


Rúbrica: alcance 20; planificación y dependencias 20; tablero y responsabilidades 15; versiones y trazabilidad 20; gestión de cambios 15; presentación bilingüe y accesibilidad 10. Total 100.
POLO verifica coherencia entre calendario, tablero y versiones; comprueba cálculos; identifica una fortaleza y dos mejoras; solicita evidencia de aprobación antes de marcar el proyecto terminado.

## 9. Guion original de Sara
«Bienvenidos. Hoy aprenderemos a organizar un proyecto editorial para que nadie dependa de mensajes dispersos. Comenzamos con el alcance: qué entregamos, en qué idiomas y bajo qué condiciones. Mira nuestro tablero de Editorial Jardín. Una tarea en revisión todavía no está aprobada. Ahora identifica las dependencias: si la traducción necesita un borrador estable, un retraso puede afectar el resto del calendario. No ocultes ese impacto; comunícalo. Después veremos las versiones. Cada cambio necesita un registro que permita entender qué se modificó y por qué. Un archivo guardado no equivale a una publicación. En el taller prepararás tu propio proyecto bilingüe, con un cambio de alcance y un correo de entrega. Con los criterios de Polo, revisa la coherencia de tus decisiones. La calidad profesional también significa que el equipo puede saber qué falta, quién responde y cuál es la versión correcta».

**Demostración para la actividad**

El encargo incluye ocho páginas por idioma. Si alguien pide dos páginas más en cada versión, ¿qué cambia? Son cuatro páginas adicionales entre ambas versiones. Registra la solicitud, estima su efecto en el plazo y espera la aprobación antes de incorporarlas.

---

# American English

## 1. Learning objectives
Define scope and deliverables; plan dependencies and resources; coordinate reviews; control versions; manage changes; deliver professional documentation with approval evidence.

## 2. From assignment to plan
An editorial project turns a communication need into defined deliverables. Agree on audience, purpose, languages, formats, length, dates, owners, acceptance criteria, rights, budget, and review rounds. Separate mandatory requirements from preferences. A scope change can affect cost and schedule; record and agree on consequences before committing.

### Original case: Garden Publishing (fictional)
A client requests a bilingual volunteer onboarding guide. Scope includes eight pages per language, an accessible template, two review rounds, editable final files, and PDF. Certified translation, printing, and video recording are excluded. All figures are simulated.

| Deliverable | Owner | Acceptance criterion |
|---|---|---|
| Brief | Coordination | Approved audience, purpose, scope |
| Spanish draft | Writing | Verifiable instructions |
| English version | Translation | Equivalent facts and conditions |
| Design | Visual editing | Readable, accessible structure |
| Final package | Coordination | Verified versions and permissions |

## 3. Visual workflow board
| To do | In progress | In review | Approved |
|---|---|---|---|
| Bilingual glossary | Spanish draft | Brief | None |
| Layout | — | — | — |

This board represents a fictional project snapshot. Never mark tasks approved without evidence. Limit concurrent work according to actual team capacity.

```mermaid
flowchart TD
 A[Agreed scope] --> B[Plan and owners]
 B --> C[Writing and translation]
 C --> D[Editorial review]
 D --> E{Meets criteria?}
 E -->|No| C
 E -->|Yes| F[Validation and approval]
 F --> G[Delivery and archive]
```
Text alternative: agree on scope, plan, write, translate, review and revise until criteria are met; validate, approve, deliver, and archive.

## 4. Schedule and dependencies
Fictional plan in consecutive business days: brief days 1–2, Spanish draft days 3–5, translation days 6–7, review days 8–9, revisions and approval days 10–11, delivery day 12. If drafting slips two days and no slack or feasible parallel work exists, delivery moves to day 14. This is an assumption, not a guaranteed prediction. Consult the team before changing dates.

## 5. Versions and collaboration
Use consistent identifiers: volunteer-guide-es-v01.md, volunteer-guide-en-v01.md. Record author, date, status, changes, and source version. Maintain one master document per language; do not distribute conflicting copies as final.

| Version | Fictional change | Status |
|---|---|---|
| v01 | First draft | In review |
| v02 | Corrected instructions | In review |
| v03 | Accessibility revisions | Awaiting approval |

In Git, a commit records changes; a branch supports separate work; a pull request facilitates reviewing differences before integration. A commit does not establish editorial approval or public deployment. Beginners may use a shared folder with history and appropriate permissions. Never store passwords, personal information, or confidential material in public repositories.

## 6. Change management
If a client requests four additional pages, log the request, reason, impact on both languages, estimated hours, and authorized decision. Fictional example: eight additional hours at USD 15/hour cost USD 120 before taxes or other expenses. This is not a recommended market rate. If not approved, retain prior scope and communicate alternatives.

## 7. Workshop and project
Design a bilingual editorial project for a fictional four-page-per-language manual. Submit a brief, six-task board, dependency schedule, responsibility matrix, three-version history, and change request form. Simulate a delay and explain its schedule impact. Write a delivery email identifying files, versions, restrictions, and approval status. Include accessibility and rights reviews. Do not fabricate clients, approvals, or tests.

## 8. Assessment
**1. Does a commit equal approval?**

- A) Yes, automatically.
- B) No.
- C) Yes, if the message says final.

**Correct: B.** No.

**Review:** module 19, section 5. Versions and collaboration.

**2. What should a scope change log contain?**

- A) Only the file name.
- B) Only the cost, without a decision.
- C) Request, impact, and decision.

**Correct: C.** Request, impact, and decision.

**Review:** module 19, section 6. Change management.

**3. What do eight hours at USD 15/hour cost?**

- A) USD 120 before other expenses.
- B) USD 80.
- C) USD 150.

**Correct: A.** USD 120 before other expenses.

**Review:** module 19, section 6. Change management.

**4. Can an unapproved draft be called final?**

- A) Yes, if it already has a filename.
- B) No.
- C) Yes, if it was uploaded to a repository.

**Correct: B.** No.

**Review:** module 19, section 5. Versions and collaboration.

**5. Where should confidential documents be stored?**

- A) In a public repository.
- B) In an open link without permissions.
- C) Authorized private systems with appropriate permissions.

**Correct: C.** Authorized private systems with appropriate permissions.

**Review:** module 19, section 5. Versions and collaboration.


Rubric: scope 20; planning and dependencies 20; board and responsibilities 15; versions and traceability 20; change management 15; bilingual presentation and accessibility 10. Total 100.
POLO checks consistency across schedule, board, and versions; verifies calculations; identifies one strength and two improvements; requests approval evidence before marking completion.

## 9. Original teaching script — Sara
“Welcome. Today we will organize an editorial project so nobody depends on scattered messages. Start with scope: what we deliver, in which languages, and under what conditions. Look at our Garden Publishing board. A task in review is not yet approved. Next, identify dependencies: if translation needs a stable draft, a delay may affect the remaining schedule. Do not hide that impact; communicate it. Then we will examine versions. Every change needs a record explaining what changed and why. A saved file does not equal publication. In your workshop, prepare your own bilingual project, including a scope change and delivery email. Use Polo’s criteria to review the consistency of your decisions. Professional quality also means the team knows what remains, who is responsible, and which version is correct.”

**Activity demonstration**

The brief covers eight pages per language. If someone requests two more pages in each version, what changes? That adds four pages across both versions. Log the request, estimate the schedule impact, and wait for approval before including them.

## Recursos / Resources
- GitHub documentation: https://docs.github.com/
- W3C Web Accessibility Initiative: https://www.w3.org/WAI/
Material original, ejemplos ficticios. / Original material, fictional examples. External links have not been rechecked in this session. No certification or employment guarantee. Public classroom visual integration and video production remain pending.
