# IVONNE · Módulo 03 — Cuentas, contraseñas seguras y autenticación multifactor

![Lámina técnica bilingüe / Bilingual technical illustration · 03](disenos/modulo-03.svg)

## 1. Ficha académica

**Título de la clase:** Protege tus cuentas: contraseñas, autenticación y señales de engaño.

**Objetivo observable:** al terminar, el estudiante podrá explicar cómo proteger una cuenta, reconocer prácticas inseguras de autenticación, identificar señales de phishing en ejemplos ficticios y describir un proceso seguro de respuesta ante una sospecha de compromiso.

**Resultado entregable:** checklist de protección de cuenta y análisis justificado de cinco mensajes ficticios.

**Conocimientos previos:** ninguno; se recomienda haber completado los módulos 1 y 2.

**Materiales:** esta guía, los ejemplos ficticios de mensajes y una hoja de trabajo. No se requiere crear cuentas, compartir contraseñas ni instalar un gestor.

**Regla crítica:** jamás solicitar, escribir, enviar o almacenar contraseñas reales, códigos de un solo uso, códigos de recuperación, tokens, cookies de sesión o respuestas a preguntas de seguridad. La clase nunca pedirá al estudiante revelar secretos de autenticación.

## 2. Guion hablado de IVONNE

### Escena 1 · Bienvenida (00:00–01:30)

**En pantalla:** portada “Módulo 03 · Protege tus cuentas”. Subtítulo: “Tu contraseña es privada. Tu seguridad es un hábito”.

**IVONNE dice:**

“¡Hola! Soy IVONNE. Hoy vamos a hablar de algo que protege nuestro trabajo, nuestros archivos y nuestra identidad digital: las cuentas y la autenticación.

Una cuenta puede dar acceso a correo, documentos, herramientas de trabajo o información de una organización. Si alguien consigue entrar sin autorización, el problema puede afectar mucho más que una contraseña.

En esta clase aprenderemos hábitos seguros, veremos cómo funciona la autenticación multifactor y analizaremos mensajes sospechosos. Trabajaremos con ejemplos inventados. Nunca me compartas tu contraseña ni un código de acceso, ni siquiera para hacer un ejercicio. No necesito conocer tus secretos para ayudarte a aprender.”

### Escena 2 · Cuenta, identidad y autenticación (01:30–04:00)

**En pantalla:** esquema: cuenta → prueba de identidad → autorización → recurso. Diferenciar autenticación y autorización.

**IVONNE dice:**

“Primero, aclaremos tres conceptos.

Una cuenta representa una identidad dentro de un servicio. Puede estar asociada a una persona, a un equipo o a una función de trabajo.

La autenticación es el proceso de comprobar que quien intenta entrar controla uno o varios factores de acceso.

La autorización determina qué puede hacer esa cuenta una vez que ha iniciado sesión. Por ejemplo, una persona puede tener permiso para leer un documento, mientras otra puede editarlo.

Autenticarse no significa tener permiso para todo. Y tener una cuenta no significa que debamos compartirla con otras personas. En una organización, cada integrante debe utilizar su propia identidad autorizada, de acuerdo con las reglas del servicio.”

### Escena 3 · Qué hace fuerte a una contraseña (04:00–07:00)

**En pantalla:** comparar una contraseña débil ficticia con una frase de contraseña inventada, ambas rotuladas como ejemplos que no deben reutilizarse.

**IVONNE dice:**

“Una contraseña segura debe ser difícil de adivinar y no debe reutilizarse entre servicios.

Evita palabras obvias, datos personales, nombres de familiares, fechas conocidas y patrones como ‘123456’. También evita cambiar una sola letra de la misma contraseña para usarla en varios sitios.

Una frase de contraseña larga y única puede ser más fácil de gestionar que una combinación corta y predecible. Lo importante es seguir las recomendaciones actuales del servicio y de la organización. NIST SP 800-63B-4 establece para los verificadores que una contraseña de un solo factor tenga al menos 15 caracteres; si se usa únicamente como parte de MFA, el sistema puede permitir un mínimo de 8. NIST también desaconseja reglas arbitrarias de mezcla de símbolos y cambios periódicos obligatorios, salvo evidencia de compromiso. Es una guía técnica para sistemas que la adoptan; la política aprobada de cada organización debe consultarse.

No voy a pedirte que escribas aquí una contraseña real. Si quieres practicar, utiliza una cadena inventada que nunca hayas usado ni vayas a utilizar en una cuenta.”

### Escena 4 · Gestores de contraseñas (07:00–09:00)

**En pantalla:** ilustración de una caja fuerte digital. No mostrar contraseñas reales ni una bóveda abierta.

**IVONNE dice:**

“Un gestor de contraseñas puede ayudar a generar y guardar claves únicas. En lugar de reutilizar la misma contraseña, podemos utilizar una diferente para cada servicio y dejar que una herramienta confiable nos ayude a administrarlas.

Pero un gestor también necesita protección. Debemos elegir un producto confiable, descargarlo desde su fuente oficial, mantenerlo actualizado y proteger su cuenta principal con autenticación robusta.

En un entorno laboral, no instales ni contrates una herramienta por tu cuenta si la organización ya tiene una solución aprobada. Consulta primero las políticas internas.

Y recuerda: nunca compartas la contraseña principal, los códigos de recuperación ni el acceso a tu bóveda.”

### Escena 5 · Autenticación multifactor (09:00–12:30)

**En pantalla:** esquema de factores: algo que sabes, algo que tienes, algo que eres. Mostrar notificación ficticia de aprobación sin código real.

**IVONNE dice:**

“La autenticación multifactor, conocida como MFA, añade una comprobación adicional al inicio de sesión.

Puede combinar algo que sabes, como una contraseña; algo que tienes, como un dispositivo o una llave de seguridad; o algo que eres, como un rasgo biométrico admitido por el sistema.

No todos los métodos ofrecen la misma resistencia frente a ataques. MFA debe combinar factores de categorías distintas: una contraseña y un PIN son dos datos que sabes, no dos factores independientes.

Cuando estén disponibles y autorizadas, las llaves de seguridad y las llaves de acceso (passkeys) basadas en estándares como FIDO/WebAuthn pueden ofrecer resistencia al phishing. No todos los servicios o dispositivos las admiten; comprueba la documentación oficial antes de recomendarlas.

Una contraseña más un código de un solo uso o una notificación puede añadir protección, pero no equivale a una autenticación resistente al phishing. Si recibes una solicitud de aprobación que tú no iniciaste, no la aceptes. Puede ser un intento de acceso de otra persona. Recházala y sigue el procedimiento de seguridad de tu servicio u organización.”

### Escena 6 · Códigos y recuperación: secretos que no se comparten (12:30–14:30)

**En pantalla:** tarjeta “No compartas códigos”. Mostrar ejemplo ficticio censurado, sin dígitos utilizables.

**IVONNE dice:**

“Los códigos temporales y los códigos de recuperación son secretos de acceso. Una persona que te pide uno por teléfono, mensaje o correo podría estar intentando entrar en tu cuenta.

No compartas códigos de un solo uso con alguien que te contacte, aunque diga ser de soporte técnico, de un banco o de una empresa conocida.

Si necesitas recuperar una cuenta, entra tú mismo desde la aplicación o la dirección oficial que ya conoces. No utilices enlaces inesperados de mensajes. Si es una cuenta laboral, informa al equipo responsable mediante el canal autorizado.

El personal de soporte legítimo no necesita que le dictes tu contraseña ni un código de autenticación para demostrar que puede ayudarte.”

### Escena 7 · Reconocer phishing (14:30–18:00)

**En pantalla:** tres mensajes ficticios con dominios reservados de ejemplo y direcciones no funcionales. Resaltar señales con texto, no solo color.

**IVONNE dice:**

“Phishing es un engaño que intenta que entregues información, abras un archivo o realices una acción que beneficie a quien te ataca.

Hay señales que nos invitan a detenernos: urgencia exagerada, amenazas de cerrar una cuenta, errores o inconsistencias, enlaces inesperados, archivos que no esperabas o solicitudes de contraseñas y códigos.

Pero cuidado: un mensaje bien escrito también puede ser fraudulento. Y un mensaje con errores no demuestra por sí solo que sea malicioso. Debemos comprobar el contexto y utilizar un canal independiente y confiable.

No abras el enlace para averiguar si es verdadero. Si necesitas comprobar una notificación, entra directamente al sitio o aplicación oficial escribiendo la dirección conocida o utilizando un marcador confiable.”

**Ejemplo ficticio 1 en pantalla:**

“Tu cuenta se cerrará en 10 minutos. Confirma tu contraseña en este enlace para evitar el bloqueo.”

**IVONNE dice:**

“Este mensaje utiliza presión de tiempo y pide una contraseña. Son señales claras para detenernos y verificar por un canal independiente.”

**Ejemplo ficticio 2 en pantalla:**

“Hola, te compartimos el documento de la reunión que esperabas. Abre el archivo adjunto.”

**IVONNE dice:**

“Este mensaje no incluye una amenaza, pero eso no lo convierte en seguro. Si no esperabas el archivo, confirma con la persona remitente mediante un canal conocido antes de abrirlo.”

**Ejemplo ficticio 3 en pantalla:**

“Se registró un inicio de sesión que no reconoces. Entra desde la aplicación oficial para revisar la actividad.”

**IVONNE dice:**

“Una alerta puede ser legítima o falsa. No usamos el enlace del mensaje para decidir. Abrimos directamente la aplicación oficial y revisamos la actividad de seguridad.”

### Escena 8 · Qué hacer ante una sospecha (18:00–20:30)

**En pantalla:** secuencia “Detente → No compartas → Verifica → Reporta → Sigue el proceso”.

**IVONNE dice:**

“Si sospechas que un mensaje es fraudulento, no respondas, no descargues archivos y no compartas información.

Si estás en un entorno laboral, repórtalo mediante el canal aprobado de seguridad o soporte. Conserva los datos necesarios para el análisis siguiendo la política de la organización, pero no reenvíes contenido peligroso a otras personas.

Si crees que tu cuenta ya fue comprometida, utiliza el proceso oficial de recuperación desde un dispositivo confiable. Informa al responsable de seguridad si se trata de una cuenta laboral. Sigue las instrucciones oficiales para cambiar credenciales, cerrar sesiones activas, revisar métodos de recuperación y comprobar actividad.

No intentes ocultar el incidente ni borrar evidencias. Tampoco realices cambios técnicos fuera de tu autorización. Tu tarea inicial es protegerte, informar y documentar con prudencia.”

### Escena 9 · Actividad guiada y cierre (20:30–23:00)

**En pantalla:** tabla de clasificación con cinco ejemplos que se entregan en la actividad.

**IVONNE dice:**

“Ahora vas a analizar cinco mensajes ficticios. Para cada uno, indica si parece legítimo, sospechoso o si no hay información suficiente para decidir. Después explica qué señales observaste y cuál sería tu siguiente paso seguro.

No se trata de adivinar. Se trata de justificar y de saber cuándo verificar.

Hoy aprendimos a proteger nuestras cuentas, no reutilizar contraseñas, tratar los códigos como secretos, utilizar autenticación multifactor y reconocer intentos de engaño.

En el siguiente módulo veremos configuraciones de dispositivos y aprenderemos a distinguir una consulta segura de un cambio que necesita autorización.

¡Gracias por trabajar con cuidado! Nos vemos en la próxima clase.”

---

## 3. Demostración: lista de producción

1. Utilizar capturas ficticias o un entorno de demostración sin cuentas personales.
2. No mostrar ni introducir contraseñas reales, códigos, códigos QR de autenticación, llaves privadas, códigos de recuperación ni tokens.
3. No activar ni modificar MFA en una cuenta real durante la grabación.
4. Mostrar una notificación ficticia de aprobación inesperada y explicar que debe rechazarse.
5. Crear ejemplos de phishing con dominios reservados para documentación, sin enlaces funcionales ni archivos ejecutables.
6. Mostrar cómo acceder a la página oficial escribiendo una dirección conocida, sin abrir enlaces sospechosos.
7. Si se menciona una herramienta de gestión de contraseñas, no recomendar una marca sin revisar sus condiciones y aprobación organizacional.
8. Añadir subtítulos y transcripción; verbalizar las señales que aparecen en pantalla.
9. No representar la biometría como una garantía absoluta ni prometer que MFA evita todos los ataques.
10. Revisar la grabación cuadro por cuadro para comprobar que no aparezcan secretos, notificaciones privadas o datos identificativos.

**Alternativa sin demostración real:** utilizar diagramas y mensajes ficticios. La clase puede completarse sin iniciar sesión ni crear cuentas.

## 4. Práctica del estudiante

### Parte A · Checklist de protección de cuenta

Marca cada hábito que comprendes y puedes aplicar en un entorno autorizado:

- [ ] Utilizo contraseñas únicas para servicios distintos.
- [ ] No comparto contraseñas ni códigos temporales.
- [ ] No reutilizo códigos de recuperación ni los dejo expuestos.
- [ ] Activo MFA cuando el servicio y la política lo permiten.
- [ ] Rechazo solicitudes de aprobación que no inicié.
- [ ] Accedo a servicios desde direcciones o aplicaciones oficiales.
- [ ] Verifico solicitudes inesperadas por un canal independiente.
- [ ] Reporto mensajes sospechosos mediante el procedimiento aprobado.
- [ ] No instalo gestores o aplicaciones sin revisar la política del equipo.

### Parte B · Clasificación de mensajes ficticios

**Mensaje 1:** “Tu cuenta será bloqueada en diez minutos. Envía tu contraseña para conservar el acceso.”

**Mensaje 2:** “El equipo de proyecto comparte el acta que solicitaste ayer. Si no reconoces el archivo, confirma con la persona remitente por el canal habitual antes de abrirlo.”

**Mensaje 3:** “Se detectó un inicio de sesión nuevo. Revisa la actividad entrando directamente a la aplicación oficial.”

**Mensaje 4:** “Soy del área de soporte. Dime el código que acaba de llegar a tu teléfono para validar tu identidad.”

**Mensaje 5:** “Actualizamos el calendario del equipo. Consulta la aplicación de trabajo habitual; no se requiere contraseña por correo.”

Para cada mensaje, completa:

| Campo | Respuesta |
|---|---|
| Clasificación | Legítimo / Sospechoso / Información insuficiente |
| Señal observada | |
| ¿Qué no debes hacer? | |
| Acción segura | |
| ¿A quién reportarías si corresponde? | |

**Importante:** los ejemplos son ejercicios didácticos, no mensajes reales. En situaciones reales, verifica por un canal independiente.

**Evidencia entregable:** checklist completado y tabla de análisis de los cinco mensajes.

**Nombre sugerido:** `M03-checklist-y-analisis-de-mensajes.pdf`.

No incluir contraseñas, códigos, correos reales, capturas de autenticación ni datos de cuentas personales.

## 5. Autoevaluación del estudiante

**Pregunta 1.** ¿Debes reutilizar la misma contraseña en varios servicios?
- A) Sí, para recordarla mejor.
- B) No; cada servicio debe tener una contraseña única.
- C) Sí, si todas las cuentas usan nombres distintos.

**Respuesta correcta:** B. Reutilizar una contraseña permite que la exposición de un servicio ponga en riesgo otros.

**Repasa:** módulo 03, escena 3 · Qué hace fuerte a una contraseña.

**Pregunta 2.** ¿Qué haces si recibes una solicitud MFA que no iniciaste?
- A) La apruebas para que desaparezca.
- B) La rechazas y sigues el procedimiento de seguridad.
- C) Pedimos que alguien más la apruebe.

**Respuesta correcta:** B. Una aprobación inesperada puede ser señal de intento de acceso.

**Repasa:** módulo 03, escena 5 · Autenticación multifactor.

**Pregunta 3.** Una persona que dice ser soporte te pide un código temporal. ¿Qué haces?
- A) Se lo compartes.
- B) No lo compartes y verificas por un canal oficial.
- C) Lo escribes en un documento compartido.

**Respuesta correcta:** B. Los códigos son secretos de autenticación.

**Repasa:** módulo 03, escena 6 · Códigos y recuperación: secretos que no se comparten.

**Pregunta 4.** ¿Un mensaje bien escrito siempre es legítimo?
- A) Sí.
- B) No; también puede ser un intento de phishing.
- C) Sí, si incluye un logotipo conocido.

**Respuesta correcta:** B. La ortografía no demuestra la autenticidad.

**Repasa:** módulo 03, escena 7 · Reconocer phishing.

**Pregunta 5.** ¿Cómo verificas una alerta inesperada?
- A) Abres el enlace del mensaje.
- B) Entras directamente a la aplicación o dirección oficial conocida.
- C) Confías en la alerta si tiene un diseño profesional.

**Respuesta correcta:** B. Se evita depender del enlace recibido.

**Repasa:** módulo 03, escena 7 · Reconocer phishing.

**Pregunta 6.** Si crees que una cuenta laboral fue comprometida, ¿qué haces?
- A) Lo ocultas y borras los mensajes.
- B) Informas por el canal autorizado y sigues el proceso oficial de respuesta.
- C) Esperas sin comunicarlo hasta tener certeza absoluta.

**Respuesta correcta:** B. La notificación oportuna permite contener y revisar el incidente.

**Repasa:** módulo 03, escena 8 · Qué hacer ante una sospecha.

## 6. Accesibilidad y control de calidad audiovisual

- Incluir subtítulos sincronizados y transcripción completa.
- Describir verbalmente las señales de riesgo, no depender solo de recuadros o colores.
- Presentar los mensajes con tipografía legible y suficiente tiempo para leerlos.
- Proporcionar una versión textual de cada ejemplo y de las preguntas.
- Evitar sonidos de alarma como única indicación de peligro.
- Mantener lenguaje claro y no culpabilizar a quien haya recibido un mensaje engañoso.
- Entregar la tabla de mensajes en un formato compatible con lectores de pantalla, con encabezados estructurados y orden de lectura claro.
- Describir verbalmente los indicadores de riesgo para personas invidentes; no depender solo de recuadros, iconos o colores.
- Para personas con discapacidad auditiva, ofrecer subtítulos sincronizados y transcripción completa; no usar alarmas sonoras como única señal.
- Comprobar navegación por teclado, foco visible y legibilidad de los ejemplos.
- No mostrar códigos reales, QR de MFA, notificaciones privadas ni pantallas de recuperación.

## 7. Referencias oficiales para preparar la clase

Consultar la documentación vigente y adaptar el contenido a las políticas de la organización:

- INCIBE — información en español sobre cómo reconocer y actuar ante el phishing: https://www.incibe.es/aprendeciberseguridad/phishing
- CISA — Secure Our World: https://www.cisa.gov/secure-our-world
- NIST — SP 800-63B-4, autenticación y gestión de autenticadores (recurso en inglés): https://csrc.nist.gov/pubs/sp/800/63/b/4/final
- NIST — preguntas frecuentes oficiales sobre los cambios de SP 800-63B-4: https://pages.nist.gov/800-63-4-Implementation-Resources/faqs/
- Ayuda de Cuenta de Google — cómo hacer que tu cuenta sea más segura: https://support.google.com/accounts/answer/46526?hl=es-mx
- Microsoft Support — seguridad de la cuenta Microsoft (recurso en inglés): https://support.microsoft.com/en-us/accounts-billing/manage/how-to-help-keep-your-microsoft-account-secure
- Microsoft — planes y precios de Entra ID (USD): https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing
- Bitwarden — precios personales y empresariales (USD): https://bitwarden.com/es-la/pricing/business/

Estas referencias sirven para preparar la clase. La academia debe comprobar que cada recomendación se mantiene vigente antes de grabar o publicar. No se requiere contratar una herramienta para completar la actividad.

## 8. Lista final de aprobación antes de grabar

- [ ] El guion coincide con el objetivo del nivel principiante.
- [ ] Ninguna escena solicita contraseñas, códigos ni secretos reales.
- [ ] Los mensajes de ejemplo son ficticios y no contienen enlaces peligrosos funcionales.
- [ ] Se explica la diferencia entre autenticación y autorización.
- [ ] Se explica MFA sin prometer protección absoluta.
- [ ] La respuesta ante sospecha incluye verificación y reporte por canales oficiales.
- [ ] La actividad y la clave de POLO coinciden.
- [ ] La rúbrica interna está separada de la versión del estudiante.
- [ ] Subtítulos, transcripción y alternativas accesibles están preparados.
- [ ] Los enlaces oficiales abren y corresponden al tema.
- [ ] El video no se anuncia como grabado hasta que exista una grabación revisada.

---

**Estado del módulo:** guion completo en primera versión. Pendiente de revisión pedagógica, comprobación de referencias oficiales y aprobación de POLO antes de grabar o publicar.


---

# M03 · ENGLISH (US)

# IVONNE · Module 03 — Accounts, Strong Passwords, and Multifactor Authentication
## 1. Course information

**Lesson title:** Protect your accounts: passwords, authentication, and warning signs.

**Observable objective:** By the end of the lesson, the learner will be able to explain how to protect an account, recognize unsafe authentication practices, identify phishing indicators in fictional examples, and describe a safe response process when an account may be compromised.

**Deliverable:** an account-protection checklist and a reasoned analysis of five fictional messages.

**Prerequisites:** none; completion of Modules 01 and 02 is recommended.

**Materials:** this guide, the fictional message examples, and a worksheet. No account creation, password sharing, or password-manager installation is required.

**Critical rule:** never request, write, send, or store real passwords, one-time codes, recovery codes, tokens, session cookies, or security-question answers. This lesson will never ask learners to reveal authentication secrets.

## 2. IVONNE's spoken script

### Scene 1 · Welcome (00:00–01:30)

**On screen:** cover: “Module 03 · Protect Your Accounts”. Subtitle: “Your password is private. Security is a habit.”

**IVONNE says:**

“Hello! I'm IVONNE. Today we'll talk about something that protects our work, our files, and our digital identity: accounts and authentication.

An account may provide access to email, documents, work tools, or an organization's information. If someone gains unauthorized access, the problem can affect much more than a single password.

In this lesson, we'll learn safe habits, see how multifactor authentication works, and review suspicious messages. We'll use made-up examples. Never share your password or an access code with me, even for an exercise. I don't need to know your secrets to help you learn.”

### Scene 2 · Accounts, identity, and authentication (01:30–04:00)

**On screen:** diagram: account → identity check → authorization → resource. Distinguish authentication from authorization.

**IVONNE says:**

“First, let's clarify three concepts.

An account represents an identity within a service. It may be associated with a person, a team, or a work role.

Authentication is the process of checking that the person trying to sign in controls one or more authentication factors.

Authorization determines what that account is allowed to do after signing in. For example, one person may be allowed to read a document while another may edit it.

Being authenticated does not mean you have permission to do everything. And having an account does not mean you should share it with other people. In an organization, each team member should use their own authorized identity, according to the service's rules.”

### Scene 3 · What makes a password strong? (04:00–07:00)

**On screen:** compare a fictional weak password with an invented passphrase. Label both as examples that must never be reused.

**IVONNE says:**

“A strong password should be difficult to guess and should not be reused across services.

Avoid obvious words, personal details, family names, well-known dates, and patterns such as ‘123456’. Also avoid changing just one character in the same password to use it on several websites.

A long, unique passphrase may be easier to manage than a short, predictable combination. The important thing is to follow the current recommendations of the service and your organization. NIST SP 800-63B-4 requires verifiers to set a minimum of 15 characters for single-factor passwords; if a password is used only as part of MFA, the system may allow a minimum of 8. NIST also discourages arbitrary character-composition rules and mandatory periodic changes unless there is evidence of compromise. This is technical guidance for systems that adopt it; always check the organization's approved policy.

I will not ask you to type a real password here. If you want to practice, use an invented string that you have never used and will never use for an account.”

### Scene 4 · Password managers (07:00–09:00)

**On screen:** illustration of a digital vault. Do not show real passwords or an unlocked vault.

**IVONNE says:**

“A password manager can help generate and store unique passwords. Instead of reusing the same password, we can use a different one for each service and let a trusted tool help us manage them.

But a password manager also needs protection. Choose a trustworthy product, download it from its official source, keep it updated, and protect its main account with strong authentication.

In a workplace, do not install or purchase a tool on your own if the organization already has an approved solution. Check internal policies first.

And remember: never share your master password, recovery codes, or access to your vault.”

### Scene 5 · Multifactor authentication (09:00–12:30)

**On screen:** factors diagram: something you know, something you have, something you are. Show a fictional approval notification without a real code.

**IVONNE says:**

“Multifactor authentication, often called MFA, adds another verification step to the sign-in process.

It can combine something you know, such as a password; something you have, such as a device or security key; or something you are, such as a biometric characteristic supported by the system.

Not all methods offer the same resistance to attacks. MFA must combine factors from different categories: a password and a PIN are both things you know, not two independent factors.

When available and authorized, security keys and passkeys based on standards such as FIDO/WebAuthn can provide phishing resistance. Not every service or device supports them; check official documentation before recommending them.

A password plus a one-time code or push notification can add protection, but it is not the same as phishing-resistant authentication. If you receive an approval request that you did not initiate, do not approve it. It may be an attempt by someone else to access your account. Deny the request and follow your service's or organization's security procedure.”

### Scene 6 · Codes and recovery: secrets that must not be shared (12:30–14:30)

**On screen:** card: “Never share codes”. Show a fictional redacted example with no usable digits.

**IVONNE says:**

“Temporary codes and recovery codes are access secrets. Someone asking you for one by phone, text, or email may be trying to get into your account.

Do not share one-time codes with someone who contacts you, even if they claim to be from technical support, a bank, or a well-known company.

If you need to recover an account, go directly to the app or official address you already know. Do not use unexpected links in messages. If it is a work account, notify the responsible team through the authorized channel.

Legitimate support staff do not need you to tell them your password or authentication code to prove they can help you.”

### Scene 7 · Recognizing phishing (14:30–18:00)

**On screen:** three fictional messages using reserved example domains and nonfunctional addresses. Highlight warning signs with text, not color alone.

**IVONNE says:**

“Phishing is a scam designed to trick you into giving away information, opening a file, or taking an action that benefits an attacker.

Warning signs include exaggerated urgency, threats to close an account, errors or inconsistencies, unexpected links, files you were not expecting, or requests for passwords and codes.

But be careful: a well-written message can still be fraudulent. And a message with mistakes is not automatically malicious. We must check the context and use an independent, trusted channel.

Do not open a link to find out whether it is real. If you need to check a notification, go directly to the official website or app by typing the known address or using a trusted bookmark.”

**Fictional example 1 on screen:**

“Your account will be closed in 10 minutes. Confirm your password at this link to prevent the lockout.”

**IVONNE says:**

“This message creates time pressure and asks for a password. Those are clear reasons to stop and verify through an independent channel.”

**Fictional example 2 on screen:**

“Hello, we're sharing the meeting document you were expecting. Open the attached file.”

**IVONNE says:**

“This message does not include a threat, but that does not make it safe. If you were not expecting the file, confirm with the sender through a known channel before opening it.”

**Fictional example 3 on screen:**

“A sign-in was recorded that you do not recognize. Open the official app directly to review the activity.”

**IVONNE says:**

“An alert can be genuine or fake. We do not use the message link to decide. We open the official app directly and review the security activity.”

### Scene 8 · What to do when you suspect a problem (18:00–20:30)

**On screen:** sequence: “Stop → Do not share → Verify → Report → Follow the process”.

**IVONNE says:**

“If you suspect a message is fraudulent, do not reply, download files, or share information.

In a workplace, report it through the approved security or support channel. Preserve the information needed for analysis according to the organization's policy, but do not forward dangerous content to other people.

If you believe your account has already been compromised, use the official recovery process from a trusted device. Notify the security contact if it is a work account. Follow official instructions to change credentials, end active sessions, review recovery methods, and check account activity.

Do not try to hide the incident or delete evidence. Do not make technical changes beyond your authorization. Your first responsibility is to protect yourself, report the issue, and document it carefully.”

### Scene 9 · Guided activity and closing (20:30–23:00)

**On screen:** classification table with the five examples included in the activity.

**IVONNE says:**

“Now you'll analyze five fictional messages. For each one, decide whether it appears legitimate, suspicious, or whether there is not enough information to decide. Then explain the warning signs you noticed and your next safe step.

This is not a guessing game. It is about explaining your reasoning and knowing when to verify.

Today we learned to protect our accounts, avoid password reuse, treat codes as secrets, use multifactor authentication, and recognize attempts to deceive us.

In the next module, we'll look at device settings and learn to distinguish a safe information check from a change that requires authorization.

Thank you for working carefully. See you in the next lesson!”

---

## 3. Demonstration and production checklist

1. Use fictional screenshots or a demonstration environment with no personal accounts.
2. Never display or enter real passwords, codes, authentication QR codes, private keys, recovery codes, or tokens.
3. Do not enable or change MFA on a real account during recording.
4. Show a fictional unexpected approval notification and explain that it must be denied.
5. Create phishing examples using reserved documentation domains, with no working links or executable files.
6. Demonstrate how to reach an official page by typing a known address, without opening suspicious links.
7. If a password-management tool is mentioned, do not endorse a brand without reviewing its terms and organizational approval.
8. Add captions and a transcript; describe the warning signs shown on screen.
9. Do not present biometrics as an absolute guarantee or promise that MFA prevents every attack.
10. Review the recording frame by frame to ensure that no secrets, private notifications, or identifying information appear.

**Alternative without a live demonstration:** use diagrams and fictional messages. The lesson can be completed without signing in or creating accounts.

## 4. Student practice

### Part A · Account-protection checklist

Check each habit you understand and can apply in an authorized environment:

- [ ] I use unique passwords for different services.
- [ ] I do not share passwords or temporary codes.
- [ ] I do not reuse recovery codes or leave them exposed.
- [ ] I enable MFA when the service and policy allow it.
- [ ] I deny approval requests that I did not initiate.
- [ ] I access services through official apps or known addresses.
- [ ] I verify unexpected requests through an independent channel.
- [ ] I report suspicious messages through the approved procedure.
- [ ] I do not install password managers or other apps without checking the organization's policy.

### Part B · Classify fictional messages

**Message 1:** “Your account will be locked in ten minutes. Send your password to keep access.”

**Message 2:** “The project team is sharing the meeting notes you requested yesterday. If you do not recognize the file, confirm with the sender through your usual channel before opening it.”

**Message 3:** “A new sign-in was detected. Review the activity by going directly to the official app.”

**Message 4:** “I'm from the support team. Tell me the code that just arrived on your phone so I can verify your identity.”

**Message 5:** “We updated the team calendar. Check your usual work app; you do not need to send a password by email.”

For each message, complete:

| Field | Answer |
|---|---|
| Classification | Legitimate / Suspicious / Not enough information |
| Warning sign observed | |
| What should you not do? | |
| Safe action | |
| Who would you report it to, if needed? | |

**Important:** these are educational examples, not real messages. In real situations, verify through an independent channel.

**Deliverable:** completed checklist and analysis table for all five messages.

**Suggested filename:** `M03-account-protection-and-message-analysis.pdf`.

Do not include passwords, codes, real email addresses, authentication screenshots, or personal account details.

## 5. Student knowledge check

**Question 1.** Should you reuse the same password across several services?
- A) Yes, because it is easier to remember.
- B) No; each service should have a unique password.
- C) Yes, if all accounts have different usernames.

**Correct answer: B.** Reusing a password can allow a breach at one service to put other accounts at risk.

**Review:** module 03, scene 3 · What makes a password strong?.

**Question 2.** What should you do if you receive an MFA request that you did not initiate?
- A) Approve it so the notification goes away.
- B) Deny it and follow the security procedure.
- C) Ask someone else to approve it.

**Correct answer: B.** An unexpected approval request may indicate an attempted sign-in.

**Review:** module 03, scene 5 · Multifactor authentication.

**Question 3.** Someone claiming to be support asks for a temporary code. What should you do?
- A) Share it.
- B) Do not share it; verify through an official channel.
- C) Write it in a shared document.

**Correct answer: B.** Codes are authentication secrets.

**Review:** module 03, scene 6 · Codes and recovery: secrets that must not be shared.

**Question 4.** Is a well-written message always legitimate?
- A) Yes.
- B) No; it may still be a phishing attempt.
- C) Yes, if it includes a familiar logo.

**Correct answer: B.** Good spelling does not prove authenticity.

**Review:** module 03, scene 7 · Recognizing phishing.

**Question 5.** How should you verify an unexpected alert?
- A) Open the link in the message.
- B) Go directly to the known official app or website.
- C) Trust the alert if it looks professional.

**Correct answer: B.** This avoids relying on a link in the received message.

**Review:** module 03, scene 7 · Recognizing phishing.

**Question 6.** What should you do if you believe a work account has been compromised?
- A) Hide it and delete the messages.
- B) Report it through the authorized channel and follow the official response process.
- C) Wait without reporting until you are completely certain.

**Correct answer: B.** Prompt reporting helps the organization contain and investigate the incident.

**Review:** module 03, scene 8 · What to do when you suspect a problem.

## 6. Accessibility and audiovisual quality control

- Include synchronized captions and a complete transcript.
- Describe warning signs aloud; do not rely only on boxes or colors.
- Display messages in readable type and leave enough time to read them.
- Provide a text version of each example and question.
- Do not use alarm sounds as the only warning.
- Use clear language and do not blame people who receive deceptive messages.
- Provide the message table in a screen-reader-friendly format, with structured headings and a clear reading order.
- Verbally describe warning signs for blind people; do not rely only on boxes, icons, or color.
- Provide synchronized captions and a full transcript for people with hearing disabilities; never use an audio alert as the only warning.
- Check keyboard navigation, visible focus, and readability of the examples.
- Do not show real codes, MFA QR codes, private notifications, or account-recovery screens.

## 7. Official references for lesson preparation

Check current documentation and adapt the lesson to the organization's policies:

- CISA — Secure Our World: https://www.cisa.gov/secure-our-world
- CISA — Implementing Phishing-Resistant MFA: https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf
- NIST — SP 800-63B-4, Authentication and Authenticator Management: https://csrc.nist.gov/pubs/sp/800/63/b/4/final
- NIST — official FAQs about SP 800-63B-4 changes: https://pages.nist.gov/800-63-4-Implementation-Resources/faqs/
- Google Account Help — Make your account more secure: https://support.google.com/accounts/answer/46526?hl=en
- Microsoft Support — How to help keep your Microsoft account secure: https://support.microsoft.com/en-us/accounts-billing/manage/how-to-help-keep-your-microsoft-account-secure
- Microsoft — Entra ID plans and pricing (USD): https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing
- Bitwarden — personal and business pricing (USD): https://bitwarden.com/pricing/business/

These references support lesson preparation. The academy must check that each recommendation is current before recording or publishing. No paid tool is required to complete the activity.

## 8. Final approval checklist before recording

- [ ] The script matches the beginner-level objective.
- [ ] No scene requests real passwords, codes, or secrets.
- [ ] Example messages are fictional and contain no dangerous working links.
- [ ] The difference between authentication and authorization is explained.
- [ ] MFA is explained without promising absolute protection.
- [ ] The response to a suspected attack includes verification and reporting through official channels.
- [ ] The activity and POLO answer key match.
- [ ] The internal rubric is separate from the student version.
- [ ] Captions, transcript, and accessible alternatives are ready.
- [ ] Official links open and match the topic.
- [ ] The video is not described as recorded until an actual recording has been reviewed.

---

**Module status:** complete first-draft script in English (US). Pending pedagogical review, verification of official references, and POLO approval before recording or publication.


---

## 9. Plataformas para practicar y herramientas profesionales · Cuentas, contraseñas y autenticación multifactor

**Práctica gratuita y opciones sin costo (condiciones consultadas el 5 de diciembre de 2026):**
- Microsoft Authenticator y Google Authenticator: aplicaciones gratuitas para generar o aprobar métodos MFA compatibles.
- Bitwarden Free: gestor personal de contraseñas sin costo, con límites distintos de los planes empresariales; no lo uses para secretos de una organización sin autorización.
- Microsoft Entra ID Free: incluye MFA, SSO básico y administración de usuarios/grupos; no incluye todas las funciones avanzadas de acceso condicional y gobierno.
- CISA Secure Our World: recursos educativos gratuitos.
Enlaces: https://www.microsoft.com/security/mobile-authenticator-app · https://support.google.com/accounts/answer/1066447 · https://bitwarden.com/pricing/ · https://www.microsoft.com/es-mx/security/business/identity-access/microsoft-entra-id · https://www.cisa.gov/secure-our-world

**Opciones profesionales de pago (precios publicados consultados el 5 de diciembre de 2026):**
- Bitwarden Teams: USD 4 por usuario/mes; Enterprise: USD 6 por usuario/mes, con facturación anual.
- Microsoft Entra ID P1: USD 7 por usuario/mes anual; P2: USD 10 por usuario/mes anual. P2 añade protección basada en riesgo y funciones de administración de identidades privilegiadas.
Los precios publicados en USD pueden variar por país, impuestos y contrato. La práctica no requiere comprar un gestor ni crear una cuenta empresarial.

**Actividad:** activar MFA solo en una cuenta propia de prueba. Guardar códigos de recuperación de forma segura; nunca entregarlos ni incluirlos en ejercicios.

**Regla profesional:** no introducir datos de clientes, credenciales ni capturas privadas en cuentas personales o servicios externos sin autorización. Un plan de pago no sustituye las políticas de privacidad, seguridad y licenciamiento.

## 10. Practice platforms and professional tools · Accounts, passwords, and multifactor authentication

**Free practice and no-cost options (terms checked December 5, 2026):**
- Microsoft Authenticator and Google Authenticator: free apps for generating or approving supported MFA methods.
- Bitwarden Free: no-cost personal password manager, with limits that differ from business plans; do not use it for organizational secrets without authorization.
- Microsoft Entra ID Free: includes MFA, basic SSO, and user/group management; it does not include all advanced Conditional Access and governance features.
- CISA Secure Our World: free educational resources.
Links: https://www.microsoft.com/security/mobile-authenticator-app · https://support.google.com/accounts/answer/1066447 · https://bitwarden.com/pricing/ · https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id · https://www.cisa.gov/secure-our-world

**Paid professional options (published prices checked December 5, 2026):**
- Bitwarden Teams: USD 4 per user/month; Enterprise: USD 6 per user/month, billed annually.
- Microsoft Entra ID P1: USD 7 per user/month billed annually; P2: USD 10 per user/month billed annually. P2 adds risk-based protection and privileged identity management features.
Published USD prices may vary by country, taxes, and contract. The practice does not require purchasing a manager or creating an enterprise account.

**Practice:** enable MFA only on your own test account. Store recovery codes securely; never share them or include them in assignments.

**Professional rule:** use fictional data and authorized devices. Never put customer data, credentials, private screenshots, or organizational information into personal accounts or external services without approval. A paid plan does not replace privacy, security, or licensing policies.

