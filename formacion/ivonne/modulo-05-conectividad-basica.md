# IVONNE · Módulo 05 — Conectividad básica

![Lámina técnica bilingüe / Bilingual technical illustration · 05](disenos/modulo-05.svg)

## Guion audiovisual bilingüe (ES / EN-US) · práctica · respuestas · evaluación interna de POLO

**Repositorio:** privado `minebecerril47-eng/alma-ai`  
**Ruta:** `interno/ivonne/guiones/M05-conectividad-basica-bilingue.md`  
**Nivel:** Principiante  
**Duración estimada:** 25–30 minutos por idioma, más práctica  
**Estado:** guion escrito para revisión y grabación; el video todavía no está producido.  
**Uso:** material docente interno. La clave de respuestas y la rúbrica de POLO no se muestran al estudiante.

---

# PARTE I · ESPAÑOL

## 1. Ficha académica

**Título:** Conectividad básica: identifica dónde está el problema.  
**Objetivo observable:** al terminar, el estudiante podrá describir los componentes básicos de una conexión, realizar comprobaciones iniciales no invasivas, distinguir síntomas de Wi-Fi, red local, internet y servicio remoto, documentar resultados y escalar sin modificar configuraciones fuera de su autorización.  
**Entregable:** registro de diagnóstico de conectividad de un caso ficticio, con pruebas realizadas, resultados, alcance del impacto y siguiente acción recomendada.  
**Conocimientos previos:** módulos 1 a 4.  
**Materiales:** esta guía, diagrama de red ficticio y hoja de registro. La práctica no exige acceder a redes ajenas, cambiar routers ni compartir direcciones internas.  
**Regla de seguridad:** realiza pruebas únicamente en dispositivos y redes para los que tengas permiso. No escanees redes, no intentes entrar a puntos de acceso ajenos, no cambies contraseñas o ajustes del router y no publiques direcciones IP, nombres de red privados, credenciales ni topologías internas.

## 2. Guion hablado de IVONNE

### Escena 1 · Bienvenida (00:00–01:30)
**En pantalla:** “Módulo 05 · Conectividad básica”. Subtítulo: “Comprueba por etapas. No adivines”.

**IVONNE dice:**

“¡Hola! Soy IVONNE. En esta clase vamos a aprender a reconocer problemas básicos de conectividad y a investigar dónde podría estar la causa.

Cuando una aplicación no abre o una página no carga, no siempre significa que internet esté desconectado. El problema puede estar en el dispositivo, en la conexión Wi-Fi, en la red local, en el proveedor de internet o en el servicio que intentamos utilizar.

Nuestro trabajo no consiste en probar cosas al azar. Vamos a seguir una secuencia ordenada, observar los resultados y registrar lo que sabemos. Trabajaremos con un escenario inventado. Nunca compartas contraseñas de Wi-Fi, claves del router, direcciones internas de una empresa ni capturas con información privada.”

### Escena 2 · Qué significa estar conectado (01:30–04:30)
**En pantalla:** diagrama sencillo: dispositivo → punto de acceso/router → red local → proveedor de internet → servicio web. Cada tramo se ilumina por separado.

**IVONNE dice:**

“Primero, conozcamos el recorrido general. Nuestro dispositivo se conecta a una red, por ejemplo mediante Wi-Fi o un cable de red. Esa conexión puede llegar a un router o punto de acceso. Desde allí, según la configuración, el tráfico puede pasar por una red local y salir a internet mediante un proveedor.

Después, una solicitud llega al servicio que queremos utilizar, como una plataforma de correo o una página web.

Cada parte cumple una función diferente. Estar conectado al Wi-Fi no garantiza que internet funcione. Tener internet tampoco garantiza que una página o aplicación específica esté disponible.

Por eso debemos separar cuatro preguntas: ¿el dispositivo está conectado a la red? ¿Puede comunicarse con otros recursos autorizados de la red local? ¿Tiene salida a internet? ¿El servicio concreto está funcionando?”

### Escena 3 · Wi-Fi, cable y señal (04:30–07:30)
**En pantalla:** ilustración comparativa de Wi-Fi y Ethernet. Indicadores ficticios: conectado, señal débil, cable desconectado.

**IVONNE dice:**

“Una conexión Wi-Fi utiliza ondas de radio. Su calidad puede verse afectada por la distancia, obstáculos, interferencias, saturación y características del punto de acceso.

Una conexión por cable Ethernet puede ofrecer mayor estabilidad en determinados entornos, pero también depende del cable, el puerto, el equipo de red y la configuración.

Cuando alguien informa que la conexión se interrumpe, primero pregunta si ocurre con un solo dispositivo o con varios. Pregunta también si sucede en una ubicación concreta, si comenzó después de un cambio y si afecta a todas las aplicaciones o solamente a una.

No te acerques a cambiar la configuración del router ni a mover cables de infraestructura. En un entorno laboral, sigue el procedimiento y pide apoyo al equipo responsable de redes.”

### Escena 4 · Método inicial de diagnóstico (07:30–11:30)
**En pantalla:** lista numerada: 1. Alcance, 2. Estado de conexión, 3. Comparación, 4. Servicio, 5. Registro.

**IVONNE dice:**

“Vamos a utilizar un método sencillo.

Primero, identifica el alcance. ¿El problema afecta a una persona, a un dispositivo, a una ubicación o a muchas personas?

Segundo, observa el estado de conexión del dispositivo. ¿Indica que está conectado al Wi-Fi? ¿Reconoce el cable? ¿Muestra un aviso de conexión limitada o sin internet?

Tercero, compara con otro recurso autorizado. Por ejemplo, si la política lo permite, comprueba si otro servicio conocido funciona desde el mismo dispositivo. No uses páginas desconocidas ni herramientas no aprobadas.

Cuarto, identifica si el problema se limita a una aplicación o servicio. Si el resto de la conexión funciona, puede tratarse de una incidencia del servicio remoto, de una cuenta o de la propia aplicación.

Quinto, registra la hora aproximada, el mensaje observado, el alcance y las pruebas realizadas. No incluyas contraseñas ni datos privados.

Esta secuencia nos ayuda a evitar conclusiones apresuradas.”

### Escena 5 · Dirección IP, DNS y puerta de enlace: conceptos básicos (11:30–15:30)
**En pantalla:** tres tarjetas: IP = identificación lógica en una red; puerta de enlace = salida hacia otras redes; DNS = traduce nombres de dominio a direcciones.

**IVONNE dice:**

“Ahora vamos a conocer tres conceptos que aparecen con frecuencia en soporte técnico.

Una dirección IP identifica una interfaz dentro de una red mediante un esquema de direccionamiento. Puede ser privada dentro de una red local o pública en internet. No debemos publicar direcciones internas de una organización.

La puerta de enlace predeterminada suele ser el dispositivo que permite enviar tráfico hacia otras redes. Si existe un problema en ese camino, puede haber conexión local sin acceso a internet.

DNS es el sistema que permite resolver nombres de dominio, como el nombre de un sitio, hacia las direcciones que necesitan los equipos para comunicarse.

Si una página no abre, puede haber un problema de conexión, de DNS, del navegador o del propio servicio. No debemos asumir que cambiar DNS resolverá todo. En redes administradas, los servidores DNS pueden formar parte de políticas de seguridad y funcionamiento.

Como principiantes, nuestra tarea es reconocer estos conceptos, registrar síntomas y escalar cuando se requiera un diagnóstico de red más profundo.”

### Escena 6 · Pruebas básicas permitidas y sus límites (15:30–19:00)
**En pantalla:** demostración conceptual de estado de red y prueba de acceso a un sitio aprobado. Rótulo: “Solo en equipos y redes autorizados”.

**IVONNE dice:**

“En algunos entornos, el procedimiento de soporte permite consultar el estado de red del dispositivo o realizar una prueba sencilla hacia un destino aprobado.

Una prueba de conectividad puede ayudar a saber si existe respuesta desde un destino, pero no demuestra por sí sola que toda la red funcione correctamente. Una prueba puede fallar porque el destino bloquea ese tipo de solicitudes, porque existe una regla de seguridad o porque el servicio no responde.

No ejecutes escaneos de puertos, descubrimiento de dispositivos, pruebas de intrusión ni comandos sobre redes que no administras. Tampoco publiques resultados que incluyan direcciones internas, nombres de equipos o detalles de la infraestructura.

Si no tienes autorización o no conoces el procedimiento, limítate a observar el estado visible del dispositivo y registra lo que informa la persona usuaria.”

### Escena 7 · Cuándo el problema puede ser del servicio (19:00–21:00)
**En pantalla:** tres aplicaciones ficticias; dos funcionan y una muestra “Servicio temporalmente no disponible”.

**IVONNE dice:**

“Imagina que una persona puede abrir varias páginas autorizadas, pero no puede acceder a una plataforma de trabajo. Eso es una pista: quizá la conexión general funciona y el problema está en el servicio específico.

Comprueba si existe un aviso oficial de disponibilidad utilizando el canal autorizado por la organización. Pregunta si otras personas reportan lo mismo. Registra el nombre del servicio, la hora y el mensaje, sin incluir información privada.

No pidas a la persona que comparta su contraseña, código de autenticación o sesión. No intentes entrar con su cuenta. Si el problema puede involucrar una cuenta o permisos, sigue el proceso de soporte correspondiente.”

### Escena 8 · Comunicación con la persona usuaria (21:00–23:00)
**En pantalla:** ejemplo de pregunta clara y respetuosa.

**IVONNE dice:**

“Un buen diagnóstico también depende de hacer preguntas claras.

En lugar de decir ‘¿por qué no tienes internet?’, podemos preguntar: ‘¿El problema ocurre en todas las aplicaciones o solo en una?’. También podemos preguntar: ‘¿A otras personas de tu equipo les sucede lo mismo?’ o ‘¿Qué mensaje aparece en pantalla?’.

No culpes a la persona ni utilices tecnicismos innecesarios. Explica qué vas a comprobar y evita pedir datos sensibles.

Si la persona necesita instrucciones accesibles, adapta la comunicación. Puedes describir los pasos en texto, ofrecer indicaciones compatibles con teclado o lector de pantalla y utilizar capturas con datos ocultos. Para personas invidentes o con discapacidad auditiva, proporciona instrucciones accesibles: descripción verbal o textual de los estados de conexión, pasos escritos y alternativas que no dependan exclusivamente de una llamada.”

### Escena 9 · Demostración guiada (23:00–26:00)
**En pantalla:** caso ficticio “HZ-021”. Se muestra el estado de Wi-Fi y una tabla de resultados simulados.

**IVONNE dice:**

“Vamos a revisar el caso HZ-021. La persona indica que no puede abrir el portal de trabajo.

Primero preguntamos el alcance: una sola persona reporta el problema. Después observamos que el dispositivo indica conexión al Wi-Fi. La prueba autorizada de otro sitio de referencia funciona. El portal de trabajo muestra un mensaje de servicio no disponible.

¿Qué podemos concluir? Sabemos que el dispositivo está conectado a la red inalámbrica y que al menos otro destino responde. No podemos asegurar que todos los componentes de la red estén perfectos. Tampoco podemos afirmar que el portal esté caído para todas las personas.

La siguiente acción es consultar el canal oficial de estado del servicio o escalar al equipo responsable con la hora, el mensaje y las pruebas realizadas.

Fíjate en la diferencia: registramos hechos, no inventamos una causa.”

### Escena 10 · Cierre (26:00–27:00)
**En pantalla:** “Alcance · Estado · Comparación · Servicio · Registro”.

**IVONNE dice:**

“Hoy aprendiste a investigar una incidencia de conectividad por etapas. Recuerda: estar conectado al Wi-Fi no siempre significa tener acceso a internet, y una página que no abre no demuestra que toda la red esté fallando.

Completa la práctica con el caso ficticio y explica qué sabes, qué todavía no sabes y cuál sería el siguiente paso seguro.

En la siguiente clase aprenderemos a realizar un diagnóstico inicial más estructurado. ¡Nos vemos!”

## 3. Mapa conceptual de conectividad

| Componente | Qué hace | Pregunta inicial |
|---|---|---|
| Dispositivo | Envía y recibe datos | ¿El dispositivo muestra una conexión activa? |
| Wi-Fi / Ethernet | Conecta el dispositivo a la red | ¿La conexión inalámbrica o el cable aparecen disponibles? |
| Punto de acceso / router | Facilita la conexión y el tránsito según la red | ¿El problema afecta a varios dispositivos? |
| Red local | Permite comunicación dentro del entorno autorizado | ¿Los recursos internos autorizados responden? |
| Proveedor de internet | Proporciona conectividad hacia internet | ¿Hay indicios de una interrupción general? |
| DNS | Resuelve nombres de dominio | ¿El síntoma afecta a nombres de sitios o a otros destinos también? |
| Servicio remoto | Proporciona la aplicación o página | ¿Otros servicios funcionan mientras este falla? |

## 4. Caso práctico del estudiante

**Caso ficticio: Horizonte Data — ticket HZ-021**

Una persona informa: “No puedo abrir el portal de trabajo”.

Datos simulados:
- Un solo usuario reporta el problema.
- El dispositivo muestra conexión a la red Wi-Fi corporativa.
- Un sitio de referencia aprobado abre correctamente.
- El portal de trabajo muestra “Servicio temporalmente no disponible”.
- No hay autorización para modificar el router ni la configuración de red.
- No se dispone de confirmación oficial de una interrupción general.

**Instrucciones:** responde con hechos y evita afirmar causas no comprobadas.

1. ¿Qué sabemos del dispositivo?
2. ¿Qué evidencia sugiere que existe alguna conectividad?
3. ¿Qué todavía no podemos confirmar?
4. ¿Qué comprobación segura sigue?
5. ¿Qué información registrarías en el ticket?
6. ¿Qué datos no deben solicitarse ni incluirse?

**Entregable:** registro de diagnóstico inicial, con alcance, síntomas, pruebas autorizadas, resultados, limitaciones y siguiente paso.

## 5. Plantilla de registro

- Código ficticio del ticket:
- Código ficticio del dispositivo:
- Fecha y hora aproximada:
- Ubicación general (sin revelar datos internos):
- ¿A quién afecta? (una persona / varios / ubicación):
- ¿Wi-Fi o cable indica conexión?:
- ¿Qué mensaje aparece?:
- ¿Qué recurso autorizado se probó?:
- Resultado de la prueba:
- ¿El problema afecta a una aplicación o a varias?:
- Hechos confirmados:
- Hipótesis aún no confirmadas:
- Acciones realizadas y autorizadas:
- Siguiente paso / escalamiento:
- Datos sensibles que se omitieron:

## 6. Comprobación de conocimientos

**1. Un dispositivo aparece conectado al Wi-Fi, pero no puede abrir páginas. ¿Qué significa?**  
A) Que internet funciona necesariamente. B) Que hay conexión inalámbrica, pero aún debe comprobarse el acceso a otros destinos. C) Que el router está dañado.  
**Respuesta:** B. La conexión Wi-Fi y el acceso a internet son conceptos relacionados, pero no idénticos.

**Repasa:** módulo 05, escena 2 · Qué significa estar conectado.

**2. Dos aplicaciones funcionan, pero una plataforma específica no abre. ¿Qué debes investigar?**  
A) Si el problema está limitado a ese servicio. B) Desconectar todos los equipos. C) Cambiar la contraseña del router.  
**Respuesta:** A. Compara el alcance y consulta el canal oficial del servicio.

**Repasa:** módulo 05, escena 7 · Cuándo el problema puede ser del servicio.

**3. ¿Qué describe DNS?**  
A) Un sistema que resuelve nombres de dominio. B) Un cable de red. C) Un antivirus.  
**Respuesta:** A. DNS permite localizar servicios mediante nombres de dominio.

**Repasa:** módulo 05, escena 5 · Dirección IP, DNS y puerta de enlace: conceptos básicos.

**4. Una prueba de conectividad no recibe respuesta. ¿Qué demuestra por sí sola?**  
A) Que toda la red está caída. B) Que el equipo está infectado. C) Que esa prueba no recibió respuesta; se necesita más contexto.  
**Respuesta:** C. Algunos destinos o redes bloquean ciertos tipos de prueba.

**Repasa:** módulo 05, escena 6 · Pruebas básicas permitidas y sus límites.

**5. ¿Qué debes hacer si no tienes autorización para cambiar el router?**  
A) Probar contraseñas comunes. B) No modificarlo y escalar al responsable. C) Restablecerlo a valores de fábrica.  
**Respuesta:** B. Los cambios de infraestructura requieren autorización y procedimiento.

**Repasa:** módulo 05, escena 3 · Wi-Fi, cable y señal.

**6. ¿Qué dato debe excluirse de un ticket compartido?**  
A) Código ficticio de incidencia. B) Resumen del síntoma. C) Contraseña de Wi-Fi o dirección interna sensible.  
**Respuesta:** C. No se deben publicar credenciales ni detalles sensibles de infraestructura.

**Repasa:** módulo 05, escena 6 · Pruebas básicas permitidas y sus límites.

## 7. Notas de producción y accesibilidad

- Grabar una versión en español y otra independiente en inglés estadounidense.
- Incorporar subtítulos revisados y transcripción íntegra en cada idioma.
- Describir verbalmente los diagramas y no depender solo de colores, animaciones o iconos.
- Usar diagramas de alto contraste y texto legible.
- Mostrar únicamente topologías y datos sintéticos; no grabar la red real de una organización.
- No mostrar nombres de redes privadas, direcciones IP internas, credenciales, paneles administrativos ni datos de clientes.
- No ejecutar escaneos ni comandos intrusivos en la demostración.
- Entregar el mapa y la plantilla en formato compatible con lectores de pantalla, con encabezados estructurados, tablas con encabezados y orden de lectura claro.
- Comprobar navegación por teclado y foco visible.
- Describir verbalmente los diagramas, estados de conexión y cambios de pantalla para personas invidentes; no depender solo de iconos o colores.
- Para personas con discapacidad auditiva, ofrecer subtítulos sincronizados y transcripción completa; no depender solo de instrucciones habladas.

---

# PART II · ENGLISH (US)

## 1. Lesson overview

**Title:** Basic Connectivity: Find Where the Problem May Be.  
**Observable objective:** by the end of this lesson, learners will be able to describe basic connection components, perform non-invasive initial checks, distinguish symptoms involving Wi-Fi, a local network, internet access, and a remote service, document results, and escalate issues without making unauthorized changes.  
**Deliverable:** an initial connectivity troubleshooting record for a fictional case, including tests, results, impact scope, and the recommended next step.  
**Prerequisites:** Modules 1 through 4.  
**Materials:** this guide, a fictional network diagram, and a troubleshooting worksheet. The exercise does not require access to someone else's network, router changes, or sharing internal addresses.  
**Safety rule:** perform checks only on devices and networks you are authorized to use. Do not scan networks, attempt to access someone else's access point, change router passwords or settings, or publish private network names, credentials, or internal network diagrams.

## 2. IVONNE's complete spoken script

### Scene 1 · Welcome (00:00–01:30)
**On screen:** “Module 05 · Basic Connectivity”. Subtitle: “Check one step at a time. Don't guess.”

**IVONNE says:**

“Hello! I'm IVONNE. In this lesson, we'll learn how to recognize basic connectivity problems and investigate where the cause might be.

When an application will not open or a webpage will not load, it does not always mean the internet is disconnected. The issue could be with the device, the Wi-Fi connection, the local network, the internet provider, or the service we're trying to use.

Our job is not to try random fixes. We'll follow an organized sequence, observe the results, and record what we know. We'll use a fictional scenario. Never share Wi-Fi passwords, router credentials, a company's internal addresses, or screenshots containing private information.”

### Scene 2 · What does being connected mean? (01:30–04:30)
**On screen:** simple diagram: device → access point/router → local network → internet provider → web service. Highlight each segment separately.

**IVONNE says:**

“First, let's understand the general path. Our device connects to a network, for example through Wi-Fi or an Ethernet cable. That connection may reach a router or access point. Depending on the setup, traffic can then pass through a local network and reach the internet through a provider.

A request then reaches the service we want to use, such as an email platform or a website.

Each part has a different role. Being connected to Wi-Fi does not guarantee that internet access is working. Having internet access does not guarantee that a specific website or application is available.

So we need to separate four questions: Is the device connected to the network? Can it communicate with authorized resources on the local network? Does it have internet access? Is the specific service working?”

### Scene 3 · Wi-Fi, Ethernet, and signal quality (04:30–07:30)
**On screen:** Wi-Fi and Ethernet comparison. Fictional indicators: connected, weak signal, cable disconnected.

**IVONNE says:**

“A Wi-Fi connection uses radio waves. Its quality can be affected by distance, obstacles, interference, congestion, and the capabilities of the access point.

A wired Ethernet connection may be more stable in some environments, but it also depends on the cable, port, network equipment, and configuration.

When someone reports an intermittent connection, first ask whether it happens on one device or several. Also ask whether it happens in a particular location, whether it started after a change, and whether it affects every application or only one.

Do not start changing router settings or moving infrastructure cables. In a workplace, follow the procedure and contact the team responsible for the network.”

### Scene 4 · An initial troubleshooting method (07:30–11:30)
**On screen:** numbered list: 1. Scope, 2. Connection status, 3. Comparison, 4. Service, 5. Record.

**IVONNE says:**

“Let's use a simple method.

First, identify the scope. Is the issue affecting one person, one device, one location, or many people?

Second, check the device's connection status. Does it show that it is connected to Wi-Fi? Does it recognize the cable? Does it display a limited connection or no internet warning?

Third, compare with another authorized resource. For example, if policy allows it, check whether another known service works from the same device. Do not use unfamiliar websites or unapproved tools.

Fourth, determine whether the issue is limited to one application or service. If the rest of the connection works, the issue may involve the remote service, an account, or the application itself.

Fifth, record the approximate time, the message displayed, the scope, and the checks performed. Do not include passwords or private information.

This sequence helps us avoid jumping to conclusions.”

### Scene 5 · IP address, DNS, and default gateway: basic concepts (11:30–15:30)
**On screen:** three cards: IP = logical network address; gateway = route to other networks; DNS = resolves domain names to addresses.

**IVONNE says:**

“Now let's learn three terms that come up often in IT support.

An IP address identifies an interface on a network using an addressing scheme. It may be private within a local network or public on the internet. We must not publish an organization's internal addresses.

The default gateway is usually the device that forwards traffic toward other networks. If there is a problem along that path, a device may have local connectivity without internet access.

DNS is the system that resolves domain names, such as a website's name, into the addresses devices need to communicate.

If a website will not load, the issue could involve connectivity, DNS, the browser, or the service itself. We should not assume that changing DNS will fix everything. On managed networks, DNS servers may be part of security and operational policies.

As beginners, our job is to recognize these concepts, document symptoms, and escalate when deeper network troubleshooting is required.”

### Scene 6 · Basic checks and their limitations (15:30–19:00)
**On screen:** conceptual demonstration of network status and a test to an approved destination. Caption: “Authorized devices and networks only.”

**IVONNE says:**

“In some environments, the support procedure allows us to review the device's network status or perform a simple check to an approved destination.

A connectivity test can help determine whether a destination responds, but it does not prove by itself that the entire network is working correctly. A test may fail because the destination blocks that type of request, a security rule is in place, or the service is not responding.

Do not run port scans, device discovery, penetration tests, or commands against networks you do not administer. Do not publish results that reveal internal addresses, device names, or infrastructure details.

If you are not authorized or do not know the procedure, limit your work to observing the device's visible status and recording what the user reports.”

### Scene 7 · When the issue may be with the service (19:00–21:00)
**On screen:** three fictional applications; two work and one displays “Service temporarily unavailable.”

**IVONNE says:**

“Imagine that a user can open several approved websites but cannot access a work platform. That's a clue: general connectivity may be working, while the specific service has an issue.

Check for an official availability notice using the organization's approved channel. Ask whether other people are reporting the same problem. Record the service name, time, and message without including private information.

Do not ask the user to share a password, authentication code, or session. Do not try to sign in using their account. If the issue may involve an account or permissions, follow the appropriate support process.”

### Scene 8 · Communicating with the user (21:00–23:00)
**On screen:** example of a clear, respectful question.

**IVONNE says:**

“Good troubleshooting also depends on asking clear questions.

Instead of saying, ‘Why don't you have internet?’, we can ask, ‘Is the issue happening in every application or only one?’ We can also ask, ‘Are other people on your team experiencing the same issue?’ or ‘What message appears on the screen?’

Do not blame the user or use unnecessary technical language. Explain what you are going to check and avoid asking for sensitive information.

If the person needs accessible instructions, adapt your communication. You can describe the steps in writing, provide keyboard- or screen-reader-friendly guidance, and use screenshots with private information hidden. For people with hearing disabilities, provide written instructions and do not rely only on a phone call.”

### Scene 9 · Guided demonstration (23:00–26:00)
**On screen:** fictional case “HZ-021”. Show Wi-Fi status and a simulated results table.

**IVONNE says:**

“Let's review case HZ-021. The user says they cannot open the work portal.

First, we ask about the scope: only one person has reported the issue. Next, we see that the device reports a Wi-Fi connection. An approved test to another reference website works. The work portal displays a service-unavailable message.

What can we conclude? We know the device is connected to the wireless network and at least one other destination responds. We cannot guarantee that every part of the network is working perfectly. We also cannot claim that the portal is unavailable to everyone.

The next step is to check the service's official status channel or escalate to the responsible team with the time, message, and checks performed.

Notice the difference: we record facts. We do not make up a cause.”

### Scene 10 · Wrap-up (26:00–27:00)
**On screen:** “Scope · Status · Comparison · Service · Record”.

**IVONNE says:**

“Today, you learned how to investigate a connectivity issue one step at a time. Remember: being connected to Wi-Fi does not always mean you have internet access, and one website failing does not prove that the entire network is down.

Complete the exercise using the fictional case. Explain what you know, what you do not know yet, and what the next safe step should be.

In our next lesson, we'll learn a more structured approach to initial troubleshooting. See you next time!”

## 3. Connectivity concept map

| Component | What it does | Initial question |
|---|---|---|
| Device | Sends and receives data | Does the device show an active connection? |
| Wi-Fi / Ethernet | Connects the device to the network | Is wireless or wired connectivity available? |
| Access point / router | Provides network access and forwards traffic as configured | Are multiple devices affected? |
| Local network | Allows communication within the authorized environment | Do authorized internal resources respond? |
| Internet provider | Provides connectivity to the internet | Is there evidence of a broader outage? |
| DNS | Resolves domain names | Does the symptom affect website names or other destinations too? |
| Remote service | Provides the application or website | Do other services work while this one fails? |

## 4. Learner practice

**Fictional case: Horizonte Data — ticket HZ-021**

A user reports: “I can't open the work portal.”

Simulated information:
- One user reports the issue.
- The device shows a connection to the corporate Wi-Fi network.
- An approved reference website opens successfully.
- The work portal displays “Service temporarily unavailable.”
- There is no authorization to change the router or network configuration.
- There is no official confirmation of a general outage.

**Instructions:** answer using facts. Do not claim causes that have not been verified.

1. What do we know about the device?
2. What evidence suggests that some connectivity is available?
3. What can we not confirm yet?
4. What safe check should happen next?
5. What information would you record in the ticket?
6. What information must never be requested or included?

**Deliverable:** an initial troubleshooting record showing scope, symptoms, authorized checks, results, limitations, and next step.

## 5. Troubleshooting record template

- Fictional ticket ID:
- Fictional device ID:
- Approximate date and time:
- General location (do not reveal internal details):
- Who is affected? (one person / several / location):
- Does Wi-Fi or Ethernet show a connection?:
- What message appears?:
- Which approved resource was tested?:
- Test result:
- Does the issue affect one application or several?:
- Confirmed facts:
- Unconfirmed hypotheses:
- Actions taken and authorized:
- Next step / escalation:
- Sensitive information omitted:

## 6. Knowledge check

**1. A device shows that it is connected to Wi-Fi but cannot open websites. What does this mean?**  
A) Internet access must be working. B) Wireless connectivity is present, but access to other destinations still needs to be checked. C) The router is broken.  
**Answer:** B. Wi-Fi connectivity and internet access are related but not identical.

**Review:** module 05, scene 2 · What does being connected mean?.

**2. Two applications work, but one specific platform will not open. What should you investigate?**  
A) Whether the issue is limited to that service. B) Disconnect every device. C) Change the router password.  
**Answer:** A. Compare the scope and check the service's official status channel.

**Review:** module 05, scene 7 · When the issue may be with the service.

**3. What does DNS do?**  
A) Resolves domain names. B) Acts as a network cable. C) Works as antivirus software.  
**Answer:** A. DNS helps locate services using domain names.

**Review:** module 05, scene 5 · IP address, DNS, and default gateway: basic concepts.

**4. A connectivity test receives no response. What does that prove by itself?**  
A) The entire network is down. B) The device is infected. C) That particular test received no response; more context is needed.  
**Answer:** C. Some destinations or networks block certain types of tests.

**Review:** module 05, scene 6 · Basic checks and their limitations.

**5. You are not authorized to change the router. What should you do?**  
A) Try common passwords. B) Leave it unchanged and escalate to the responsible person. C) Factory-reset it.  
**Answer:** B. Infrastructure changes require authorization and an approved procedure.

**Review:** module 05, scene 3 · Wi-Fi, Ethernet, and signal quality.

**6. What should be excluded from a shared ticket?**  
A) A fictional incident ID. B) A symptom summary. C) A Wi-Fi password or sensitive internal address.  
**Answer:** C. Credentials and sensitive infrastructure details must not be published.

**Review:** module 05, scene 6 · Basic checks and their limitations.

## 7. Production and accessibility notes

- Record one Spanish version and a separate US English version.
- Add reviewed captions and a complete transcript in each language.
- Verbally describe diagrams; do not rely on color, animation, or icons alone.
- Use high-contrast diagrams and readable text.
- Show only synthetic network layouts and data; never record an organization's real network.
- Do not show private network names, internal IP addresses, credentials, admin panels, or customer data.
- Do not run scans or intrusive commands during the demonstration.
- Provide the network map and worksheet in a screen-reader-friendly format, with structured headings, properly identified table headers, and a clear reading order.
- Check keyboard navigation and visible focus.
- Verbally describe diagrams, connection states, and screen changes for blind people; do not rely on icons or color alone.
- Provide synchronized captions and a complete transcript for people with hearing disabilities; do not rely on spoken instructions alone.

---

## 8. Referencias oficiales / Official references

Consultar la documentación vigente antes de grabar. Los pasos pueden cambiar según la versión, el fabricante, la configuración de red y las políticas de la organización.

**Español — fuentes para preparar la clase**
- Microsoft Support — Solucionar problemas de conexión Wi-Fi en Windows: https://support.microsoft.com/es-es/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows
- Apple Support — Si la Mac no se conecta a internet mediante Wi-Fi: https://support.apple.com/en-us/101588 (recurso en inglés)
- Ayuda de Android — Conectarse a redes Wi-Fi en Android: https://support.google.com/android/answer/9075847?hl=es-419
- Wireshark — preguntas frecuentes sobre uso, licencia GPLv2 y descarga gratuita: https://www.wireshark.org/faq
- Cisco Networking Academy — curso gratuito Getting Started with Cisco Packet Tracer; requiere inscripción para descargar y usar el simulador: https://www.netacad.com/courses/getting-started-cisco-packet-tracer/1000

**English (US) — lesson preparation references**
- Microsoft Support — Fix Wi-Fi connection issues in Windows: https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows
- Apple Support — If your Mac isn't connecting to the internet over Wi-Fi: https://support.apple.com/en-us/101588
- Android Help — Connect to Wi-Fi networks on your Android device: https://support.google.com/android/answer/9075847?hl=en
- Wireshark — official FAQ on use, GPLv2 license, and free download: https://www.wireshark.org/faq
- Cisco Networking Academy — free Getting Started with Cisco Packet Tracer course; enrollment is required to download and use the simulator: https://www.netacad.com/courses/getting-started-cisco-packet-tracer/1000

Estas referencias incluyen procedimientos que pueden modificar conexiones o configuraciones. En esta clase de nivel principiante solo se practican comprobaciones no invasivas en dispositivos y redes autorizados. Reiniciar equipos compartidos, olvidar redes, restablecer conexiones, ejecutar comandos, modificar routers o cambiar parámetros requiere comprobar primero la autorización y el impacto.

---

## Estado de producción / Production status

- [x] Guion completo en español.
- [x] Complete US English script.
- [x] Práctica y plantilla en ambos idiomas.
- [x] Respuestas y rúbrica interna de POLO en ambos idiomas.
- [x] Notas de privacidad, seguridad y accesibilidad.
- [ ] Revisión técnica de ejemplos y procedimientos autorizados.
- [ ] Revisión lingüística final por hablante competente.
- [ ] Grabación del video en español.
- [ ] Grabación del video en inglés.
- [ ] Subtítulos y transcripciones revisadas.
- [ ] Prueba de accesibilidad y control de calidad.


---

## 9. Plataformas para practicar y herramientas profesionales · Conectividad y redes básicas

Separamos recursos gratuitos de práctica de soluciones comerciales. Funciones, precios, licencias y disponibilidad regional pueden cambiar; consulta siempre la página oficial antes de recomendar o contratar. No se requiere comprar herramientas para completar la práctica básica.

**Práctica gratuita:** Wireshark (código abierto; captura solo tráfico autorizado): https://www.wireshark.org/ · Cisco Packet Tracer (simulador gratuito mediante el curso de inicio de Cisco Networking Academy; requiere inscripción): https://www.netacad.com/courses/getting-started-cisco-packet-tracer/1000 · Cloudflare Learning Center — DNS: https://www.cloudflare.com/learning/dns/what-is-dns/ · Ubuntu Server Docs: https://documentation.ubuntu.com/server/ · Microsoft Learn (formación gratuita; los sandboxes ya no están disponibles y algunos ejercicios de Azure requieren suscripción; no son necesarios para esta práctica): https://learn.microsoft.com/training/

**Opciones profesionales de pago (por cotización):** Cisco Networking Academy ofrece cursos introductorios gratuitos; algunos programas o certificaciones pueden tener costo: https://www.netacad.com/ · Cisco Meraki (equipos de red y licencias de administración en la nube; precio según modelo, cantidad y plazo, mediante cotización): https://meraki.cisco.com/ · Cisco Networking (equipos, software y soporte empresarial; precio según producto y contrato): https://www.cisco.com/

**Actividad:** resolver el escenario en Cisco Packet Tracer o con el diagrama ficticio. Para Wireshark, descargar únicamente la versión estable desde el sitio oficial y utilizar primero archivos de captura de muestra o un laboratorio aislado. No instalarlo ni capturar tráfico en una red de trabajo sin autorización explícita; las capturas pueden revelar información sensible.

**Regla profesional:** no introducir datos de clientes, credenciales ni capturas privadas en cuentas personales o servicios externos sin autorización. Un plan de pago no sustituye las políticas de privacidad, seguridad y licenciamiento.


---

## 10. Practice platforms and professional tools · Basic connectivity and networking

Free resources support learning and practice; commercial editions may add administration, support, automation, or enterprise controls. Features, prices, limits, and availability can change. Check the official site before recommending or purchasing. No purchase is required for the basic module activity.

**Free practice:** Wireshark (open source; capture only authorized traffic): https://www.wireshark.org/ · Cisco Packet Tracer (free simulator through the Cisco Networking Academy Getting Started course; enrollment required): https://www.netacad.com/courses/getting-started-cisco-packet-tracer/1000 · Cloudflare Learning Center — DNS: https://www.cloudflare.com/learning/dns/what-is-dns/ · Ubuntu Server Docs: https://documentation.ubuntu.com/server/ · Microsoft Learn (free training; Learn sandboxes are no longer available and some Azure exercises require a subscription; they are not required for this practice): https://learn.microsoft.com/training/

**Paid professional options (quote-based):** Cisco Networking Academy offers free introductory courses; some programs or certifications may cost money: https://www.netacad.com/ · Cisco Meraki (network equipment and cloud-management licenses; pricing depends on model, quantity, and term and is provided by quote): https://meraki.cisco.com/ · Cisco Networking (commercial equipment, software, and enterprise support; pricing depends on product and contract): https://www.cisco.com/

**Practice:** complete the scenario in Cisco Packet Tracer or use the fictional network diagram. For Wireshark, download only the stable release from the official site and start with sample capture files or an isolated lab. Do not install it or capture traffic on a work network without explicit authorization; captures may reveal sensitive information.

**Privacy:** use fictional cases only. Do not upload personal information, passwords, customer attachments, or internal organizational data to external services without authorization.
