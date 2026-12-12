# ALEJANDRO · Módulo 19 / Module 19
## Seguridad y gestión de secretos / Security and secrets management
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Identificar / Identify;Restringir / Restrict;Proteger / Protect;Revisar / Review](disenos/modulo-19.svg)

# Español
## Fundamentos
Aplica mínimo privilegio, separación de entornos, validación de entradas y revisión de dependencias. Los secretos no deben aparecer en repositorios, imágenes ni registros. Las variables de entorno pueden servir para configuración, pero no son por sí mismas un almacén seguro de secretos.

## Caso original
Una aplicación de prueba requiere una credencial ficticia. En vez de mostrar su valor, comprueba únicamente si se encuentra configurada. Si una credencial real se expone, sigue el procedimiento de revocación, rotación y revisión de impacto.

## Laboratorio guiado
Ejecuta con el diccionario ficticio. Confirma que solo aparezcan estados, no valores. Añade una clave ausente y revisa el resultado. Diseña una lista de control de permisos y manejo de incidentes para un repositorio propio de práctica. No uses credenciales reales ni examines sistemas ajenos.

```python
def config_status(config):
    required = ('DEMO_TOKEN', 'DEMO_MODE')
    return {name: 'configured' if config.get(name) else 'missing'
            for name in required}

print(config_status({'DEMO_TOKEN': 'fictional-placeholder', 'DEMO_MODE': ''}))
```

## Evidencia
| Campo | Registro |
|---|---|
| Entorno | Versión, sistema y archivo de práctica |
| Diseño | Supuestos, límites y riesgos |
| Pruebas | Entradas, resultado esperado y observado |
| Corrección | Incidencias, cambios y repetición de pruebas |
| Entrega | Procedimiento reproducible y elementos pendientes |

## Autoevaluación
**1. ¿Qué debe mostrar la comprobación de una credencial ficticia?**

- A) Su valor completo.
- B) Solo si está configurada, sin revelar su valor.
- C) El contenido de todas las credenciales.

**Correcta: B.** Solo si está configurada, sin revelar su valor.

**Repasa:** módulo 19, apartado Caso original / Laboratorio guiado.

**2. ¿Borrar una clave del último commit elimina todas sus copias?**

- A) Sí, siempre.
- B) Sí, sin comprobación adicional.
- C) No; si fue real, debe tratarse como expuesta.

**Correcta: C.** No; si fue real, debe tratarse como expuesta.

**Repasa:** módulo 19, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos seguridad y gestión de secretos. Aplica mínimo privilegio, separación de entornos, validación de entradas y revisión de dependencias. Los secretos no deben aparecer en repositorios, imágenes ni registros. Las variables de entorno pueden servir para configuración, pero no son por sí mismas un almacén seguro de secretos. Veamos nuestro caso: Una aplicación de prueba requiere una credencial ficticia. En vez de mostrar su valor, comprueba únicamente si se encuentra configurada. Si una credencial real se expone, sigue el procedimiento de revocación, rotación y revisión de impacto. Ahora realiza el laboratorio: Ejecuta con el diccionario ficticio. Confirma que solo aparezcan estados, no valores. Añade una clave ausente y revisa el resultado. Diseña una lista de control de permisos y manejo de incidentes para un repositorio propio de práctica. No uses credenciales reales ni examines sistemas ajenos. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. Con los criterios de Polo, revisa tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».


## Ampliación didáctica · Revisión de configuración y respuesta a exposición
Clasifica configuración pública, interna y secreta. Para la práctica utiliza valores ficticios. Los indicadores de presencia no validan autenticidad ni vigencia de credenciales. Una exposición real exige revocación o rotación, revisión de accesos y seguimiento conforme a la política autorizada.

**Laboratorio complementario:** Prueba config_status con diccionario vacío, dos valores ficticios presentes y un valor vacío. Comprueba que solo se impriman estados. Diseña una matriz de permisos para lector, editor y administrador ficticios y una lista de respuesta ante exposición accidental. No accedas a credenciales ni repositorios ajenos.

**Autoevaluación con respuesta:** ¿El estado configured prueba que una credencial funciona? No; solo indica presencia según el ejemplo.

### Guion complementario de Alejandro
[Mostrar la lámina y la matriz de resultados. Pausar para realizar la práctica.] «Profundicemos en revisión de configuración y respuesta a exposición. Clasifica configuración pública, interna y secreta. Para la práctica utiliza valores ficticios. Los indicadores de presencia no validan autenticidad ni vigencia de credenciales. Una exposición real exige revocación o rotación, revisión de accesos y seguimiento conforme a la política autorizada. Realiza el laboratorio: Prueba config_status con diccionario vacío, dos valores ficticios presentes y un valor vacío. Comprueba que solo se impriman estados. Diseña una matriz de permisos para lector, editor y administrador ficticios y una lista de respuesta ante exposición accidental. No accedas a credenciales ni repositorios ajenos. Compara resultados esperados y observados. Explica las limitaciones y qué evidencia falta. POLO revisará la trazabilidad de tu trabajo. No afirmes haber ejecutado pruebas que siguen pendientes».

# American English
## Foundations
Apply least privilege, environment separation, input validation, and dependency review. Secrets must not appear in repositories, images, or logs. Environment variables may supply configuration but are not themselves a secure secret store.

## Original case
A practice application requires a fictional credential. Instead of displaying its value, check only whether it is configured. If a real credential is exposed, follow revocation, rotation, and impact review procedures.

## Guided lab
Run using the fictional dictionary. Confirm only statuses appear, not values. Add a missing key and review the result. Design a permissions and incident-handling checklist for your own practice repository. Do not use real credentials or inspect third-party systems.

```python
def config_status(config):
    required = ('DEMO_TOKEN', 'DEMO_MODE')
    return {name: 'configured' if config.get(name) else 'missing'
            for name in required}

print(config_status({'DEMO_TOKEN': 'fictional-placeholder', 'DEMO_MODE': ''}))
```

## Evidence
| Field | Record |
|---|---|
| Environment | Version, system, and practice file |
| Design | Assumptions, limitations, and risks |
| Tests | Inputs, expected and observed results |
| Correction | Issues, changes, and repeated tests |
| Delivery | Reproducible method and pending items |

## Self-assessment
**1. What should a fictional credential check display?**

- A) Its full value.
- B) Only whether it is configured, without revealing its value.
- C) The contents of every credential.

**Correct: B.** Only whether it is configured, without revealing its value.

**Review:** module 19, section Original case / Guided lab.

**2. Does deleting a key from the latest commit erase all copies?**

- A) Yes, always.
- B) Yes, without further verification.
- C) No; if real, treat it as exposed.

**Correct: C.** No; if real, treat it as exposed.

**Review:** module 19, section Foundations / Guided lab.


POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study security and secrets management. Apply least privilege, environment separation, input validation, and dependency review. Secrets must not appear in repositories, images, or logs. Environment variables may supply configuration but are not themselves a secure secret store. Consider our case: A practice application requires a fictional credential. Instead of displaying its value, check only whether it is configured. If a real credential is exposed, follow revocation, rotation, and impact review procedures. Now complete the lab: Run using the fictional dictionary. Confirm only statuses appear, not values. Add a missing key and review the result. Design a permissions and incident-handling checklist for your own practice repository. Do not use real credentials or inspect third-party systems. Compare expected and observed outcomes. Explain what you would change and how you would verify it. Use Polo’s criteria to review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”


## Extended lesson · Configuration review and exposure response
Classify configuration as public, internal, or secret. Use fictional values for practice. Presence indicators do not validate credential authenticity or validity. Actual exposure requires revocation or rotation, access review, and follow-up under authorized policy.

**Additional lab:** Test config_status with an empty dictionary, two fictional values present, and one empty value. Check that only statuses are printed. Design a permissions matrix for fictional reader, editor, and administrator roles and an accidental exposure response checklist. Do not access credentials or third-party repositories.

**Self-assessment with answer:** Does configured prove a credential works? No; it only indicates presence under the example.

### Additional Alejandro teaching script
[Show the illustration and results matrix. Pause for practice.] “Let's explore configuration review and exposure response. Classify configuration as public, internal, or secret. Use fictional values for practice. Presence indicators do not validate credential authenticity or validity. Actual exposure requires revocation or rotation, access review, and follow-up under authorized policy. Complete the lab: Test config_status with an empty dictionary, two fictional values present, and one empty value. Check that only statuses are printed. Design a permissions matrix for fictional reader, editor, and administrator roles and an accidental exposure response checklist. Do not access credentials or third-party repositories. Compare expected and observed outcomes. Explain limitations and missing evidence. POLO will review the traceability of your work. Do not claim to have run pending tests.”

Material original; ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; technical execution, comprehensive review, and video production pending.
