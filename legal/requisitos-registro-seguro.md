# MINERVA B. ESCORZA · UNIVERSO CREATIVO
## Requisitos de seguridad para la apertura / Enrollment security requirements
9 de diciembre de 2026. Diseño propuesto, no servicio activo.

### Estado verificado
El expediente actual guarda prácticas en el navegador, no calificaciones oficiales. La prueba automatizada de borrado selectivo y conservación de preferencias pasó: https://github.com/minebecerril47-eng/universo-creativo/actions/runs/48473969797

### Condiciones obligatorias antes de admitir alumnos
- Conservar el acceso público gratuito sin cuenta; no habilitar formularios que recojan datos hasta aprobar el aviso definitivo.
- Elegir un proveedor de identidad y una base privada después de revisar costos, condiciones, seguridad y tratamiento de datos. No guardar contraseñas, secretos ni expedientes en GitHub.
- Verificar correo, asignar identificador aleatorio, limitar los datos personales al mínimo. El nombre legal se solicita solamente cuando sea necesario para la emisión autorizada de diplomas.
- Aplicar autorización en servidor para cada operación: estudiante solo expediente propio; evaluador solo entregas asignadas; administrador con privilegios mínimos y MFA.
- Usar HTTPS, sesiones revocables y con vencimiento, protección contra abuso y registros técnicos sin datos personales innecesarios. No almacenar secretos de sesión en localStorage.
- Separar autoevaluaciones locales, entregas oficiales, revisión docente y expedición de diplomas. Nunca convertir automáticamente datos modificables del navegador en calificaciones oficiales.
- Definir conservación, respaldo, exportación, rectificación, eliminación y respuesta a incidentes. Revisar obligaciones legales y proveedores antes de producción.
- Mantener PayPal deshabilitado hasta publicar precios, condiciones y procedimiento de cancelación y reembolso; no guardar datos de tarjetas.
- Mantener la muestra de diploma identificada como no válida hasta completar validación, autorización y folio verificable.

### Pruebas de aceptación con datos ficticios
1. El estudiante A no puede leer o modificar expedientes de B, aun cambiando identificadores y peticiones.
2. Las sesiones ausentes, caducadas y revocadas no permiten acceso.
3. Un alumno no puede cambiar su rol ni nota oficial ni emitir un diploma. El evaluador no puede acceder a expedientes no asignados.
4. Exportación, rectificación y eliminación se limitan al interesado autorizado. Verificar respaldo y restauración.
5. Comprobar protección contra abuso, errores sin filtración, secretos fuera del repositorio y pruebas de accesibilidad en español e inglés.
6. Aprobar aviso definitivo y condiciones, revisar costos con la fundadora y documentar evidencia de cada prueba antes de activar el servicio.

### English (US) summary
Public learning remains available without an account. Before enrollment, select a reviewed managed identity provider and private backend; verify email, minimize data, enforce server-side ownership and role checks, protect sessions, and test account isolation, privilege escalation, data export/deletion, recovery and accessibility with synthetic records. Keep browser practice separate from official grades and diplomas. Do not collect real student data or accept payments until the final legal notices, provider review and acceptance tests are approved. This is a proposed design, not a deployed registration system.

### Estado de apertura
BLOQUEADO para inscripción oficial, cobros y emisión de diplomas. No bloquear la práctica pública existente. Falta implementación y revisión legal; ninguna prueba de este documento equivale a certificación de seguridad.
