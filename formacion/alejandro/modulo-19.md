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
¿Borrar una clave del último commit elimina todas sus copias? No; si fue real, debe tratarse como expuesta.

Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos seguridad y gestión de secretos. Aplica mínimo privilegio, separación de entornos, validación de entradas y revisión de dependencias. Los secretos no deben aparecer en repositorios, imágenes ni registros. Las variables de entorno pueden servir para configuración, pero no son por sí mismas un almacén seguro de secretos. Veamos nuestro caso: Una aplicación de prueba requiere una credencial ficticia. En vez de mostrar su valor, comprueba únicamente si se encuentra configurada. Si una credencial real se expone, sigue el procedimiento de revocación, rotación y revisión de impacto. Ahora realiza el laboratorio: Ejecuta con el diccionario ficticio. Confirma que solo aparezcan estados, no valores. Añade una clave ausente y revisa el resultado. Diseña una lista de control de permisos y manejo de incidentes para un repositorio propio de práctica. No uses credenciales reales ni examines sistemas ajenos. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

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
Does deleting a key from the latest commit erase all copies? No; if real, treat it as exposed.

POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study security and secrets management. Apply least privilege, environment separation, input validation, and dependency review. Secrets must not appear in repositories, images, or logs. Environment variables may supply configuration but are not themselves a secure secret store. Consider our case: A practice application requires a fictional credential. Instead of displaying its value, check only whether it is configured. If a real credential is exposed, follow revocation, rotation, and impact review procedures. Now complete the lab: Run using the fictional dictionary. Confirm only statuses appear, not values. Add a missing key and review the result. Design a permissions and incident-handling checklist for your own practice repository. Do not use real credentials or inspect third-party systems. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
