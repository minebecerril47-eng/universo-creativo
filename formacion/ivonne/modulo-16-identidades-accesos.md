# IVONNE · Módulo 16 — Identidades y accesos

![Lámina técnica bilingüe / Bilingual technical illustration · 16](disenos/modulo-16.svg)

## Guion audiovisual bilingüe completo · Español / English (US)

**Nivel:** Avanzado · **Duración:** 36 minutos. **Objetivo:** comprender el ciclo de vida de identidades, altas/cambios/bajas, mínimo privilegio, segregación de funciones, aprobaciones y revisiones de acceso.  
**Entregable:** matriz de roles ficticia, flujo de solicitud y aprobación, y análisis de tres casos.  
**Límites:** no crear, cambiar, desactivar ni probar accesos reales; no solicitar contraseñas, códigos, tokens ni datos personales. La práctica utiliza identidades sintéticas.  
**Estado:** guion bilingüe completo; video no grabado.

---

# PARTE I · ESPAÑOL

## 1. Guion hablado de IVONNE

### Escena 1 · Bienvenida (00:00–02:30)
**En pantalla:** “Módulo 16 · Identidades y accesos”. “Acceso correcto, por el tiempo necesario y con aprobación”.

**IVONNE dice:**
“¡Hola! Soy IVONNE. En este módulo veremos cómo se administran las identidades y los accesos dentro de una organización.

Una identidad representa a una persona o entidad autorizada para utilizar un servicio. El acceso determina qué recursos puede consultar o modificar.

Un proceso seguro no consiste en conceder permisos rápidamente. Consiste en confirmar la necesidad, obtener la aprobación correcta, conceder solo lo necesario y revisar el acceso durante su ciclo de vida.”

### Escena 2 · Alta, cambio y baja (02:30–07:00)
**En pantalla:** ingreso → cambio de función → salida.

**IVONNE dice:**
“El ciclo de vida suele incluir tres procesos.

Alta: se solicita una identidad para una persona o función autorizada. Deben confirmarse la relación laboral o el motivo válido, el responsable y los recursos necesarios.

Cambio: cuando cambian las funciones, se revisan los permisos anteriores y se conceden únicamente los nuevos que estén aprobados. No acumulamos accesos que ya no se necesitan.

Baja: cuando termina la relación o la necesidad de acceso, la función autorizada sigue el procedimiento para retirar permisos, sesiones o credenciales según corresponda.

El soporte no decide por su cuenta quién debe tener acceso. Ejecuta únicamente solicitudes aprobadas y registra la evidencia.”

### Escena 3 · Mínimo privilegio y segregación (07:00–12:00)
**En pantalla:** usuario lector, editor limitado, administrador.

**IVONNE dice:**
“El principio de mínimo privilegio significa conceder solo los permisos necesarios para una tarea y durante el tiempo necesario.

La segregación de funciones evita que una sola persona controle todas las etapas de una operación sensible. Por ejemplo, solicitar, aprobar y ejecutar un cambio pueden ser responsabilidades separadas.

No usamos una cuenta compartida para facilitar el trabajo. Cada identidad debe ser individual y trazable, según las reglas de la organización.

Los permisos elevados requieren controles adicionales, aprobación y revisión.”

### Escena 4 · Solicitud y aprobación (12:00–17:00)
**En pantalla:** solicitud → validación → aprobación → ejecución autorizada → registro.

**IVONNE dice:**
“Una solicitud de acceso debe explicar quién necesita el recurso, qué tarea realizará, qué nivel de permiso necesita y por cuánto tiempo.

La persona que aprueba debe tener autoridad para hacerlo. El solicitante no debe aprobar su propia solicitud cuando la política exige separación.

Si falta información, la solicitud queda pendiente. No completamos datos por intuición ni aceptamos instrucciones informales que contradigan el proceso.

En el ejercicio identificaremos roles ficticios, no personas reales.”

### Escena 5 · Demostración de matriz de roles (17:00–23:00)
**En pantalla:** empresa ficticia Horizonte:
- Analista: lectura de reportes.
- Coordinación: lectura y aprobación de solicitudes.
- Administrador: gestión técnica autorizada.
- Auditor: lectura de registros de revisión.

**IVONNE dice:**
“Esta matriz muestra permisos ilustrativos. No es una plantilla universal.

El analista puede consultar los reportes que necesita, pero no administrar usuarios. La coordinación revisa solicitudes y aprueba cuando su función lo permite. El administrador ejecuta cambios aprobados. El auditor consulta registros sin modificar las configuraciones.

Si una persona necesita un permiso fuera de su rol, se justifica y se solicita una aprobación específica. No ampliamos todo el perfil por comodidad.”

### Escena 6 · Revisión y acceso temporal (23:00–27:00)
**En pantalla:** fecha de expiración y revisión de acceso.

**IVONNE dice:**
“Los accesos deben revisarse. Una autorización temporal debe tener una fecha o condición de expiración definida por el proceso.

En una revisión, comparamos los permisos existentes con la función actual. Si un acceso ya no es necesario, se solicita su retiro por el procedimiento autorizado.

No desactivamos cuentas ni revocamos permisos reales por decisión propia. Documentamos la diferencia y la enviamos al responsable.”

### Escena 7 · Casos de práctica (27:00–32:00)
**En pantalla:** tres solicitudes ficticias.

**IVONNE dice:**
“Caso A: una persona nueva necesita consultar reportes. Falta la aprobación del responsable. La solicitud queda pendiente.

Caso B: una persona cambia de función. Debemos revisar los permisos anteriores y solicitar solo los nuevos. No acumulamos ambos perfiles automáticamente.

Caso C: una persona externa necesita acceso temporal. La solicitud debe indicar patrocinador interno, alcance, duración, aprobación y mecanismo de expiración. Si falta uno de los controles, no se ejecuta.

En todos los casos, el acceso se concede únicamente por el proceso autorizado.”

### Escena 8 · Actividad y cierre (32:00–34:00)
**IVONNE dice:**
“Tu práctica es diseñar una matriz de roles ficticia y analizar tres solicitudes. Debes identificar quién solicita, quién aprueba, quién ejecuta y cómo se revisa el acceso.

Recuerda: identidad individual, mínimo privilegio, aprobación y trazabilidad. ¡Hasta el siguiente módulo!”

## 2. Práctica del estudiante

Empresa ficticia: Horizonte. Diseña una matriz de acceso para estos cuatro roles y seis recursos:

**Roles**
- Analista: consulta y prepara informes de su equipo.
- Coordinación: coordina proyectos y revisa entregables.
- Administrador de identidad: administra cuentas y grupos; no debe acceder por defecto a datos de negocio.
- Auditor: consulta evidencia autorizada; no modifica cuentas ni registros.

**Recursos**
1. Informes de negocio.
2. Carpeta de proyecto.
3. Directorio básico de empleados.
4. Grupos y roles de identidad.
5. Consola de administración de dispositivos.
6. Registros de auditoría.

Usa niveles: Sin acceso, Lectura, Edición, Solicitud de aprobación y Administración. Justifica cada permiso y evita que una persona apruebe su propio acceso privilegiado.

**Casos**
A. Alta de una persona como Analista: asignar solo acceso a informes y carpeta del proyecto necesarios; no conceder consola administrativa.
B. Cambio de Analista a Coordinación: retirar permisos que ya no correspondan, revisar conflictos y después conceder únicamente el nuevo alcance aprobado.
C. Proveedor externo: necesita lectura de una sola carpeta de pruebas durante 72 horas. Requiere patrocinador interno, aprobación, alcance exacto, fecha de expiración, registro y retirada al terminar. No necesita directorio de empleados ni consola administrativa.

**Entregable:** matriz de cuatro roles por seis recursos, flujo de aprobación, tres decisiones justificadas y lista de revisión periódica. No se crean cuentas ni se cambian permisos reales.

## 3. Plantilla

| ID sintético | Rol | Recurso | Permiso mínimo | Solicitante por rol | Aprobador por rol | Duración | Revisión |
|---|---|---|---|---|---|---|---|

## 4. Autoevaluación

**1. ¿Quién decide la necesidad de negocio?**
A) Cualquier solicitante sin aprobación.  
B) El responsable autorizado.  
C) El soporte por intuición.

**Correcta: B.** El responsable autorizado.

**Repasa:** módulo 16, escena 7 · Casos de práctica.

**2. ¿Qué significa mínimo privilegio?**
A) Todos los permisos disponibles.  
B) Permisos elevados permanentes.  
C) Solo el acceso necesario.

**Correcta: C.** Solo el acceso necesario.

**Repasa:** módulo 16, escena 3 · Mínimo privilegio y segregación.

**3. ¿Una persona debe aprobar su propia solicitud?**
A) No, cuando la política exige separación.  
B) Sí, siempre.  
C) Sí, si tiene prisa.

**Correcta: A.** No, cuando la política exige separación.

**Repasa:** módulo 16, escena 4 · Solicitud y aprobación.

**4. ¿Se acumulan permisos tras un cambio de función?**
A) Sí, se conservan todos automáticamente.  
B) No; se revisan y ajustan.  
C) Sí, se copian los permisos de todo el equipo.

**Correcta: B.** No; se revisan y ajustan.

**Repasa:** módulo 16, escena 2 · Alta, cambio y baja.

**5. ¿Qué requiere un acceso temporal?**
A) Solo un nombre de usuario.  
B) Acceso permanente sin revisión.  
C) Alcance, aprobación, duración y expiración/revisión.

**Correcta: C.** Alcance, aprobación, duración y expiración/revisión.

**Repasa:** módulo 16, escena 7 · Casos de práctica.

**6. ¿Se ejecuta una solicitud incompleta?**
A) No; queda pendiente.  
B) Sí, se inventan los datos.  
C) Sí, se omite la aprobación.

**Correcta: A.** No; queda pendiente.

**Repasa:** módulo 16, escena 4 · Solicitud y aprobación.
## 5. Accesibilidad, privacidad y referencias

- Entregar la matriz en formato compatible con lectores de pantalla, con encabezados estructurados, filas y columnas identificadas y orden de lectura claro.
- Comprobar navegación por teclado y foco visible.
- Expresar cada nivel con texto; no depender solo del color, iconos o posición.
- Describir verbalmente los permisos y las diferencias entre roles para personas invidentes.
- Para personas con discapacidad auditiva, incluir subtítulos sincronizados y transcripción completa.
- Usar roles, recursos y nombres ficticios.
- No incluir contraseñas, códigos MFA, tokens, correos reales ni datos personales.
- No crear cuentas, cambiar permisos ni probar acceso en sistemas reales.
- Separar solicitud, aprobación, implementación y revisión; nadie debe aprobar su propio acceso privilegiado.
- El acceso temporal debe tener patrocinador, alcance, fecha de expiración y retirada documentada.

**Referencias oficiales**
- NIST SP 800-53 Rev. 5 — Account Management (AC-2) y Least Privilege (AC-6): https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- Microsoft Entra — referencia de roles integrados y permisos: https://learn.microsoft.com/es-es/entra/identity/role-based-access-control/permissions-reference
- Microsoft Entra — licencias y comparación de funciones: https://learn.microsoft.com/es-es/entra/fundamentals/licensing
- Microsoft Entra — planes y precios: https://www.microsoft.com/es-mx/security/business/microsoft-entra-pricing
- Google Workspace — roles de administrador: https://support.google.com/a/answer/2405986?hl=es-419
- Keycloak — documentación oficial: https://www.keycloak.org/documentation
- Authentik — documentación oficial: https://docs.goauthentik.io/
- Okta — planes y precios: https://www.okta.com/pricing/

## 6. Control de producción
- [x] Guion ES/EN-US, matriz, práctica y rúbrica.
- [ ] Verificación técnica y de referencias.
- [ ] Aprobación docente.
- [ ] Grabación, subtítulos y control de calidad.

---

# PART II · ENGLISH (US)

## 1. IVONNE's spoken script

### Scene 1 · Welcome (00:00–02:30)
**On screen:** “Module 16 · Identity and Access”. “The right access, for the necessary time, with approval”.

**IVONNE says:**
“Hello! I'm IVONNE. In this module, we'll explore how identities and access are managed within an organization.

An identity represents a person or entity authorized to use a service. Access determines which resources that identity can view or change.

A secure process is not about granting permissions quickly. It is about confirming the need, obtaining the correct approval, granting only what is necessary, and reviewing access throughout its lifecycle.”

### Scene 2 · Joiner, mover, and leaver processes (02:30–07:00)
**On screen:** joining → role change → departure.

**IVONNE says:**
“The lifecycle commonly includes three processes.

Joiner: an identity is requested for an authorized person or role. The valid relationship or business reason, owner, and required resources must be confirmed.

Mover: when responsibilities change, review existing permissions and grant only newly approved access. Do not accumulate permissions that are no longer needed.

Leaver: when the relationship or need for access ends, the authorized role follows the process to remove permissions, sessions, or credentials as applicable.

Support does not independently decide who should have access. It performs only approved requests and records the evidence.”

### Scene 3 · Least privilege and separation of duties (07:00–12:00)
**On screen:** viewer, limited editor, administrator.

**IVONNE says:**
“The principle of least privilege means granting only the permissions needed for a task and only for as long as needed.

Separation of duties prevents one person from controlling every stage of a sensitive operation. For example, requesting, approving, and carrying out a change may be separate responsibilities.

Do not use a shared account for convenience. Each identity should be individual and traceable, according to organizational rules.

Elevated permissions require additional controls, approval, and review.”

### Scene 4 · Request and approval (12:00–17:00)
**On screen:** request → validation → approval → authorized execution → record.

**IVONNE says:**
“An access request should explain who needs the resource, what task they will perform, which permission level is needed, and for how long.

The approver must have authority to approve it. The requester should not approve their own request when policy requires separation.

If information is missing, the request remains pending. Do not fill in details based on assumptions or accept informal instructions that conflict with the process.

In this exercise, we will identify fictional roles, not real people.”

### Scene 5 · Role matrix demonstration (17:00–23:00)
**On screen:** fictional Horizonte company:
- Analyst: read reports.
- Coordinator: review and approve requests.
- Administrator: authorized technical management.
- Auditor: read review logs.

**IVONNE says:**
“This matrix shows illustrative permissions. It is not a universal template.

The analyst can view required reports but cannot manage users. The coordinator reviews requests and approves them when their role allows it. The administrator performs approved changes. The auditor reads review records without changing settings.

If someone needs permission outside their role, justify it and request specific approval. Do not expand the entire profile for convenience.”

### Scene 6 · Reviews and temporary access (23:00–27:00)
**On screen:** expiration date and access review.

**IVONNE says:**
“Access must be reviewed. Temporary authorization should have an expiration date or condition defined by the process.

During a review, compare existing permissions with the person's current role. If access is no longer needed, request removal through the authorized procedure.

Do not disable real accounts or revoke permissions on your own. Document the discrepancy and send it to the responsible owner.”

### Scene 7 · Practice cases (27:00–32:00)
**On screen:** three fictional requests.

**IVONNE says:**
“Case A: a new person needs to view reports. The owner's approval is missing. The request remains pending.

Case B: a person changes roles. Review previous permissions and request only the new ones. Do not automatically combine both profiles.

Case C: an external person needs temporary access. The request must identify an internal sponsor, scope, duration, approval, and expiration mechanism. If a control is missing, do not proceed.

In every case, access is granted only through the authorized process.”

### Scene 8 · Activity and wrap-up (32:00–34:00)
**IVONNE says:**
“Your practice is to design a fictional role matrix and analyze three requests. Identify who requests, who approves, who performs the change, and how access is reviewed.

Remember: individual identity, least privilege, approval, and traceability. See you in the next module!”

## 2. Learner practice

Fictional company: Horizon. Design an access matrix for these four roles and six resources:

**Roles**
- Analyst: views and prepares reports for their team.
- Coordinator: coordinates projects and reviews deliverables.
- Identity Administrator: manages accounts and groups; should not have business-data access by default.
- Auditor: reviews authorized evidence; does not modify accounts or records.

**Resources**
1. Business reports.
2. Project folder.
3. Basic employee directory.
4. Identity groups and roles.
5. Device administration console.
6. Audit logs.

Use levels: No access, Read, Edit, Approval request, and Administration. Justify each permission and prevent a person from approving their own privileged access.

**Cases**
A. Onboard a new Analyst: grant only the reports and project-folder access needed; do not grant the admin console.
B. Move an Analyst to Coordinator: remove permissions that no longer apply, review conflicts, then grant only the newly approved scope.
C. External vendor: needs read-only access to one test folder for 72 hours. Require an internal sponsor, approval, exact scope, expiration date, logging, and removal at the end. No employee directory or admin-console access is needed.

**Deliverable:** four-role by six-resource matrix, approval workflow, three justified decisions, and periodic review checklist. Do not create accounts or change real permissions.

## 3. Template

| Synthetic ID | Role | Resource | Minimum permission | Requester role | Approver role | Duration | Review |
|---|---|---|---|---|---|---|---|

## 4. Knowledge check

**1. Who determines the business need?**
A) Any requester without approval.  
B) The authorized owner.  
C) The support agent by intuition.

**Correct: B.** The authorized owner.

**Review:** module 16, scene 7 · Practice cases.

**2. What does least privilege mean?**
A) All available permissions.  
B) Permanent elevated permissions.  
C) Only the access needed.

**Correct: C.** Only the access needed.

**Review:** module 16, scene 3 · Least privilege and separation of duties.

**3. Should a person approve their own request?**
A) No, when policy requires separation.  
B) Yes, always.  
C) Yes, if in a hurry.

**Correct: A.** No, when policy requires separation.

**Review:** module 16, scene 4 · Request and approval.

**4. Are permissions simply accumulated after a role change?**
A) Yes, keep all automatically.  
B) No; review and adjust them.  
C) Yes, copy the whole team's permissions.

**Correct: B.** No; review and adjust them.

**Review:** module 16, scene 2 · Joiner, mover, and leaver processes.

**5. What does temporary access require?**
A) Only a username.  
B) Permanent access without review.  
C) Scope, approval, duration, and expiration/review.

**Correct: C.** Scope, approval, duration, and expiration/review.

**Review:** module 16, scene 7 · Practice cases.

**6. Should an incomplete request be executed?**
A) No; it remains pending.  
B) Yes, invent missing details.  
C) Yes, skip approval.

**Correct: A.** No; it remains pending.

**Review:** module 16, scene 4 · Request and approval.
## 5. Accessibility, privacy, and references

- Provide the matrix in a screen-reader-friendly format, with structured headings, identified rows and columns, and a clear reading order.
- Check keyboard navigation and visible focus.
- Express each level in text; do not rely only on color, icons, or position.
- Verbally describe permissions and role differences for blind people.
- Provide synchronized captions and a complete transcript for people with hearing disabilities.
- Use fictional roles, resources, and names.
- Do not include passwords, MFA codes, tokens, real email addresses, or personal data.
- Do not create accounts, change permissions, or test access in real systems.
- Separate request, approval, implementation, and review; no one should approve their own privileged access.
- Temporary access must have a sponsor, scope, expiration date, and documented removal.

**Official references**
- NIST SP 800-53 Rev. 5 — Account Management (AC-2) and Least Privilege (AC-6): https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- Microsoft Entra — built-in roles and permissions reference: https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference
- Microsoft Entra — licensing and feature comparison: https://learn.microsoft.com/en-us/entra/fundamentals/licensing
- Microsoft Entra — plans and pricing: https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing
- Google Workspace — administrator roles: https://support.google.com/a/answer/2405986?hl=en
- Keycloak — official documentation: https://www.keycloak.org/documentation
- Authentik — official documentation: https://docs.goauthentik.io/
- Okta — plans and pricing: https://www.okta.com/pricing/

## 6. Production control
- [x] ES/EN-US script, matrix, practice, and rubric.
- [ ] Technical and reference verification.
- [ ] Instructor approval.
- [ ] Recording, captions, and quality review.

**Status:** complete bilingual written script; not approved for recording and no video recorded.


---

## 7. Plataformas para practicar y herramientas profesionales · Identidades, accesos y privilegios

Los recursos gratuitos permiten practicar; los productos comerciales pueden añadir soporte, administración, automatización o funciones empresariales. Revisa siempre las condiciones y licencias vigentes; no se requiere una compra para completar el ejercicio.

**Práctica gratuita y de código abierto (condiciones consultadas el 5 de diciembre de 2026):**
- Microsoft Entra ID Free: edición básica incluida con determinadas suscripciones Microsoft (por ejemplo, Azure o Microsoft 365); permite administrar usuarios/grupos y ofrece SSO, MFA básico e informes. No incluye todas las funciones avanzadas de acceso condicional y gobierno.
- Keycloak: código abierto y gratuito autohospedado; requiere servidor, configuración, actualizaciones, monitoreo y personal técnico.
- Authentik Community: edición comunitaria de código abierto autohospedada; requiere infraestructura, mantenimiento y revisión de seguridad.
Enlaces: https://www.microsoft.com/es-mx/security/business/identity-access/microsoft-entra-id · https://www.keycloak.org/ · https://goauthentik.io/

**Opciones profesionales de pago (precios publicados consultados el 5 de diciembre de 2026):**
- Microsoft Entra ID P1: USD 7 por usuario/mes con facturación anual; incluye acceso condicional, MFA y administración de identidades. Puede estar incluido en algunos paquetes Microsoft 365; comprobar antes de comprarlo por separado.
- Microsoft Entra ID P2: USD 10 por usuario/mes anual; añade protección basada en riesgo y funciones de Privileged Identity Management y revisiones de acceso. Puede estar incluido en algunos paquetes empresariales; comprobar la licencia existente.
- Okta Workforce Identity Starter: desde USD 6 por usuario/mes; Essentials: desde USD 17; todas las suites se facturan anualmente y existe un mínimo contractual anual de USD 1,500. Professional y Enterprise requieren cotización.
Los importes son precios publicados en USD y pueden variar por región, impuestos, contrato o paquete. No se necesita comprar una plataforma ni crear cuentas reales para completar la matriz.

**Actividad:** diseñar matriz ficticia de roles y mínimo privilegio. Nunca probar cambios de acceso en cuentas reales o sistemas ajenos.

**Regla profesional:** usa datos ficticios y equipos autorizados. No compartas credenciales, claves de recuperación, inventarios reales ni datos personales. El costo de una herramienta no garantiza por sí solo seguridad o cumplimiento.


---

## 8. Practice platforms and professional tools · Identity, access, and privileges

Free resources support practice; commercial products may add support, administration, automation, or enterprise features. Always check current terms and licenses. No purchase is required for the module activity.

**Free practice and open-source options (terms checked December 5, 2026):**
- Microsoft Entra ID Free: basic edition included with certain Microsoft subscriptions (such as Azure or Microsoft 365); it supports user/group management, SSO, basic MFA, and reports. It does not include all advanced Conditional Access and governance capabilities.
- Keycloak: free, open-source, self-hosted software; requires a server, configuration, updates, monitoring, and technical staff.
- Authentik Community: self-hosted open-source community edition; requires infrastructure, maintenance, and security review.
Links: https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id · https://www.keycloak.org/ · https://goauthentik.io/

**Paid professional options (published prices checked December 5, 2026):**
- Microsoft Entra ID P1: USD 7 per user/month billed annually; includes Conditional Access, MFA, and identity administration. It may be included in some Microsoft 365 bundles; check existing entitlements before buying separately.
- Microsoft Entra ID P2: USD 10 per user/month billed annually; adds risk-based protection and Privileged Identity Management and access-review features. It may be included in some enterprise bundles; check existing licensing.
- Okta Workforce Identity Starter: starting at USD 6 per user/month; Essentials: starting at USD 17; all suites are billed annually and require a USD 1,500 annual contract minimum. Professional and Enterprise require a quote.
Published USD prices may vary by region, taxes, contract, or bundle. You do not need to purchase a platform or create real accounts to complete the matrix.

**Practice:** design a fictional role matrix using least privilege. Never test access changes on real accounts or systems you do not own or administer.

**Professional rule:** use fictional data and authorized equipment. Do not share credentials, recovery keys, real inventories, or personal information. A tool's price alone does not guarantee security or compliance.
