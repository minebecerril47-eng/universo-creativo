# ALEJANDRO · Módulo 16 / Module 16
## Infraestructura como código / Infrastructure as code
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Declarar / Declare;Comparar / Compare;Revisar plan / Review plan;Verificar / Verify](disenos/modulo-16.svg)

# Español
## Fundamentos
La infraestructura como código describe recursos y configuración mediante archivos versionables. Un plan permite revisar cambios antes de aplicarlos. El estado, los permisos y la deriva de configuración requieren controles. Una declaración no garantiza que los recursos sean gratuitos o seguros.

## Caso original
Simula una configuración deseada de dos servicios locales. Compara sus nombres con un inventario actual para detectar altas y bajas propuestas. No apliques cambios a recursos reales.

## Laboratorio guiado
Ejecuta la comparación local. Espera alta report, ninguna baja y cambio catalog. Añade un puerto duplicado y diseña una comprobación previa que lo detecte. Explica qué necesita revisión humana antes de aplicar un plan. No es Terraform ni aprovisiona recursos.

```python
current = {'catalog': {'port': 8000}}
desired = {'catalog': {'port': 8001}, 'report': {'port': 8002}}
print('Add:', sorted(desired.keys() - current.keys()))
print('Remove:', sorted(current.keys() - desired.keys()))
print('Change:', sorted(k for k in current.keys() & desired.keys()
                        if current[k] != desired[k]))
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
**1. ¿Qué alta propuesta espera la comparación local?**

- A) Eliminar todos los servicios.
- B) El servicio report.
- C) Crear recursos reales en la nube.

**Correcta: B.** El servicio report.

**Repasa:** módulo 16, apartado Caso original / Laboratorio guiado.

**2. ¿Un plan revisado equivale a un despliegue exitoso?**

- A) Sí, siempre.
- B) Sí, sin comprobación adicional.
- C) No, todavía requiere ejecución y verificación.

**Correcta: C.** No, todavía requiere ejecución y verificación.

**Repasa:** módulo 16, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos infraestructura como código. La infraestructura como código describe recursos y configuración mediante archivos versionables. Un plan permite revisar cambios antes de aplicarlos. El estado, los permisos y la deriva de configuración requieren controles. Una declaración no garantiza que los recursos sean gratuitos o seguros. Veamos nuestro caso: Simula una configuración deseada de dos servicios locales. Compara sus nombres con un inventario actual para detectar altas y bajas propuestas. No apliques cambios a recursos reales. Ahora realiza el laboratorio: Ejecuta la comparación local. Espera alta report, ninguna baja y cambio catalog. Añade un puerto duplicado y diseña una comprobación previa que lo detecte. Explica qué necesita revisión humana antes de aplicar un plan. No es Terraform ni aprovisiona recursos. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. Con los criterios de Polo, revisa tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».


## Ampliación didáctica · Plan declarativo y validaciones
Una configuración declarativa expresa un estado deseado. Compara el estado actual con el deseado y revisa diferencias antes de actuar. Valida nombres, tipos, puertos y dependencias; protege cualquier archivo de estado que contenga datos sensibles.

**Laboratorio complementario:** En una copia del ejemplo local, define dos servicios con puerto 8000. Diseña una validación de puertos únicos mediante una lista y un conjunto. Espera rechazo por duplicación. Agrega una configuración válida con puertos 8000 y 8001 y espera aceptación. No aprovisiones infraestructura.

**Autoevaluación con respuesta:** ¿Una configuración válida garantiza que los puertos estén libres? No; una comprobación del entorno sigue siendo necesaria.

### Guion complementario de Alejandro
[Mostrar la lámina y la matriz de resultados. Pausar para realizar la práctica.] «Profundicemos en plan declarativo y validaciones. Una configuración declarativa expresa un estado deseado. Compara el estado actual con el deseado y revisa diferencias antes de actuar. Valida nombres, tipos, puertos y dependencias; protege cualquier archivo de estado que contenga datos sensibles. Realiza el laboratorio: En una copia del ejemplo local, define dos servicios con puerto 8000. Diseña una validación de puertos únicos mediante una lista y un conjunto. Espera rechazo por duplicación. Agrega una configuración válida con puertos 8000 y 8001 y espera aceptación. No aprovisiones infraestructura. Compara resultados esperados y observados. Explica las limitaciones y qué evidencia falta. POLO revisará la trazabilidad de tu trabajo. No afirmes haber ejecutado pruebas que siguen pendientes».

# American English
## Foundations
Infrastructure as code describes resources and configuration through versionable files. A plan allows changes to be reviewed before application. State, permissions, and configuration drift need controls. A declaration does not guarantee free or secure resources.

## Original case
Simulate a desired configuration of two local services. Compare names against current inventory to detect proposed additions and removals. Do not apply changes to real resources.

## Guided lab
Run the local comparison. Expect addition report, no removals, and change catalog. Add a duplicate port and design a preflight check that detects it. Explain what needs human review before applying a plan. This is not Terraform and provisions nothing.

```python
current = {'catalog': {'port': 8000}}
desired = {'catalog': {'port': 8001}, 'report': {'port': 8002}}
print('Add:', sorted(desired.keys() - current.keys()))
print('Remove:', sorted(current.keys() - desired.keys()))
print('Change:', sorted(k for k in current.keys() & desired.keys()
                        if current[k] != desired[k]))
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
**1. Which addition is expected in the local comparison?**

- A) Delete all services.
- B) The report service.
- C) Create real cloud resources.

**Correct: B.** The report service.

**Review:** module 16, section Original case / Guided lab.

**2. Does a reviewed plan equal a successful deployment?**

- A) Yes, always.
- B) Yes, without further verification.
- C) No, execution and verification remain necessary.

**Correct: C.** No, execution and verification remain necessary.

**Review:** module 16, section Foundations / Guided lab.


POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study infrastructure as code. Infrastructure as code describes resources and configuration through versionable files. A plan allows changes to be reviewed before application. State, permissions, and configuration drift need controls. A declaration does not guarantee free or secure resources. Consider our case: Simulate a desired configuration of two local services. Compare names against current inventory to detect proposed additions and removals. Do not apply changes to real resources. Now complete the lab: Run the local comparison. Expect addition report, no removals, and change catalog. Add a duplicate port and design a preflight check that detects it. Explain what needs human review before applying a plan. This is not Terraform and provisions nothing. Compare expected and observed outcomes. Explain what you would change and how you would verify it. Use Polo’s criteria to review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”


## Extended lesson · Declarative planning and validation
Declarative configuration expresses a desired state. Compare current and desired states and review differences before acting. Validate names, types, ports, and dependencies; protect any state file containing sensitive information.

**Additional lab:** In a local copy of the example, define two services with port 8000. Design a unique-port validation using a list and a set. Expect rejection for duplication. Add a valid configuration with ports 8000 and 8001 and expect acceptance. Do not provision infrastructure.

**Self-assessment with answer:** Does a valid configuration guarantee ports are available? No; an environment check is still necessary.

### Additional Alejandro teaching script
[Show the illustration and results matrix. Pause for practice.] “Let's explore declarative planning and validation. Declarative configuration expresses a desired state. Compare current and desired states and review differences before acting. Validate names, types, ports, and dependencies; protect any state file containing sensitive information. Complete the lab: In a local copy of the example, define two services with port 8000. Design a unique-port validation using a list and a set. Expect rejection for duplication. Add a valid configuration with ports 8000 and 8001 and expect acceptance. Do not provision infrastructure. Compare expected and observed outcomes. Explain limitations and missing evidence. POLO will review the traceability of your work. Do not claim to have run pending tests.”

Material original; ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; technical execution, comprehensive review, and video production pending.
