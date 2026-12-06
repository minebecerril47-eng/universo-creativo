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
¿Un plan revisado equivale a un despliegue exitoso? No, todavía requiere ejecución y verificación.

Rúbrica POLO: Fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos infraestructura como código. La infraestructura como código describe recursos y configuración mediante archivos versionables. Un plan permite revisar cambios antes de aplicarlos. El estado, los permisos y la deriva de configuración requieren controles. Una declaración no garantiza que los recursos sean gratuitos o seguros. Veamos nuestro caso: Simula una configuración deseada de dos servicios locales. Compara sus nombres con un inventario actual para detectar altas y bajas propuestas. No apliques cambios a recursos reales. Ahora realiza el laboratorio: Ejecuta la comparación local. Espera alta report, ninguna baja y cambio catalog. Añade un puerto duplicado y diseña una comprobación previa que lo detecte. Explica qué necesita revisión humana antes de aplicar un plan. No es Terraform ni aprovisiona recursos. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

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
Does a reviewed plan equal a successful deployment? No, execution and verification remain necessary.

POLO rubric: Foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study infrastructure as code. Infrastructure as code describes resources and configuration through versionable files. A plan allows changes to be reviewed before application. State, permissions, and configuration drift need controls. A declaration does not guarantee free or secure resources. Consider our case: Simulate a desired configuration of two local services. Compare names against current inventory to detect proposed additions and removals. Do not apply changes to real resources. Now complete the lab: Run the local comparison. Expect addition report, no removals, and change catalog. Add a duplicate port and design a preflight check that detects it. Explain what needs human review before applying a plan. This is not Terraform and provisions nothing. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
