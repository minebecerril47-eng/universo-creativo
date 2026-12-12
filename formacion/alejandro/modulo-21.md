# ALEJANDRO · Módulo 21 / Module 21
## Proyecto integrador de ingeniería / Engineering capstone
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Avanzado / Advanced

![Diseñar / Design;Construir / Build;Probar / Test;Documentar / Document](disenos/modulo-21.svg)

# Español
## Fundamentos
Integra un servicio local de inventario con interfaz documentada, validación, pruebas automatizadas, configuración separada, observabilidad y recuperación. Usa datos ficticios y ningún servicio de pago. Distingue componentes implementados, simulados y pendientes.

## Caso original
El proyecto Biblioteca Nube recibe una clave de inventario y devuelve cantidad o error. La demostración mínima utiliza funciones locales; el servidor HTTP, contenedor y pipeline son extensiones que requieren pruebas separadas.

## Laboratorio guiado
Guarda como test_inventory.py. Ejecuta python -m unittest test_inventory. Espera cuatro pruebas exitosas, sin atribuir ejecución no realizada. Entrega repositorio local con README bilingüe, diagrama, código, pruebas, registro de versiones, plan de CI/CD, controles de seguridad, métricas y procedimiento de recuperación. Opcional: adapta el servidor del módulo 14 a loopback y contenedor del módulo 12; documenta cada prueba por separado. Presenta cinco minutos a POLO.

```python
import unittest

def inventory_lookup(stock, key):
    if not isinstance(key, str) or not key:
        return 400, None
    if key not in stock:
        return 404, None
    return 200, stock[key]

class InventoryTests(unittest.TestCase):
    def test_found(self):
        self.assertEqual(inventory_lookup({'A': 3}, 'A'), (200, 3))
    def test_missing(self):
        self.assertEqual(inventory_lookup({}, 'A'), (404, None))
    def test_invalid(self):
        self.assertEqual(inventory_lookup({}, ''), (400, None))
    def test_zero(self):
        self.assertEqual(inventory_lookup({'A': 0}, 'A'), (200, 0))

if __name__ == '__main__':
    unittest.main()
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
**1. ¿Qué requiere prueba separada en Biblioteca Nube?**

- A) Servidor HTTP, contenedor y pipeline.
- B) Nada, las funciones locales prueban todas las extensiones.
- C) Solo el nombre del proyecto.

**Correcta: A.** Servidor HTTP, contenedor y pipeline.

**Repasa:** módulo 21, apartado Caso original / Laboratorio guiado.

**2. ¿Un diseño de pipeline es evidencia de ejecución?**

- A) Sí, siempre.
- B) No; requiere resultados de una ejecución real.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No; requiere resultados de una ejecución real.

**Repasa:** módulo 21, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: Arquitectura 20; código y pruebas 30; operación y recuperación 20; seguridad 15; documentación bilingüe y evidencia 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos proyecto integrador de ingeniería. Integra un servicio local de inventario con interfaz documentada, validación, pruebas automatizadas, configuración separada, observabilidad y recuperación. Usa datos ficticios y ningún servicio de pago. Distingue componentes implementados, simulados y pendientes. Veamos nuestro caso: El proyecto Biblioteca Nube recibe una clave de inventario y devuelve cantidad o error. La demostración mínima utiliza funciones locales; el servidor HTTP, contenedor y pipeline son extensiones que requieren pruebas separadas. Ahora realiza el laboratorio: Guarda como test_inventory.py. Ejecuta python -m unittest test_inventory. Espera cuatro pruebas exitosas, sin atribuir ejecución no realizada. Entrega repositorio local con README bilingüe, diagrama, código, pruebas, registro de versiones, plan de CI/CD, controles de seguridad, métricas y procedimiento de recuperación. Opcional: adapta el servidor del módulo 14 a loopback y contenedor del módulo 12; documenta cada prueba por separado. Presenta cinco minutos a POLO. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. Con los criterios de Polo, revisa tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».


## Ampliación didáctica · Defensa técnica y matriz de trazabilidad
Relaciona cada requisito con implementación, prueba, evidencia y estado. Distingue ejecutado, simulado, pendiente y no aplicable. El portafolio debe explicar decisiones y riesgos, incluir instrucciones reproducibles y excluir secretos. Una demostración local no prueba disponibilidad en producción.

**Laboratorio complementario:** Ejecuta InventoryTests y añade casos con None y una clave que contenga espacios según el contrato actual. Espera 400 para None y 404 para una clave de espacios no registrada. Entrega una matriz de seis requisitos, diagrama, README bilingüe, plan de recuperación y registro de pruebas. Presenta a POLO qué partes funcionan realmente y cuáles siguen pendientes.

**Autoevaluación con respuesta:** ¿Una presentación atractiva sustituye pruebas reproducibles? No.

### Guion complementario de Alejandro
[Mostrar la lámina y la matriz de resultados. Pausar para realizar la práctica.] «Profundicemos en defensa técnica y matriz de trazabilidad. Relaciona cada requisito con implementación, prueba, evidencia y estado. Distingue ejecutado, simulado, pendiente y no aplicable. El portafolio debe explicar decisiones y riesgos, incluir instrucciones reproducibles y excluir secretos. Una demostración local no prueba disponibilidad en producción. Realiza el laboratorio: Ejecuta InventoryTests y añade casos con None y una clave que contenga espacios según el contrato actual. Espera 400 para None y 404 para una clave de espacios no registrada. Entrega una matriz de seis requisitos, diagrama, README bilingüe, plan de recuperación y registro de pruebas. Presenta a POLO qué partes funcionan realmente y cuáles siguen pendientes. Compara resultados esperados y observados. Explica las limitaciones y qué evidencia falta. POLO revisará la trazabilidad de tu trabajo. No afirmes haber ejecutado pruebas que siguen pendientes».

# American English
## Foundations
Integrate a local inventory service with documented interface, validation, automated tests, separate configuration, observability, and recovery. Use fictional data and no paid services. Distinguish implemented, simulated, and pending components.

## Original case
The Cloud Library project receives an inventory key and returns quantity or an error. The minimum demonstration uses local functions; HTTP server, container, and pipeline are extensions needing separate tests.

## Guided lab
Save as test_inventory.py. Run python -m unittest test_inventory. Expect four passing tests, without claiming unperformed execution. Submit a local repository with bilingual README, architecture, code, tests, release log, CI/CD plan, security controls, metrics, and recovery procedure. Optional: adapt module 14's server to loopback and module 12's container; document each test separately. Present for five minutes to POLO.

```python
import unittest

def inventory_lookup(stock, key):
    if not isinstance(key, str) or not key:
        return 400, None
    if key not in stock:
        return 404, None
    return 200, stock[key]

class InventoryTests(unittest.TestCase):
    def test_found(self):
        self.assertEqual(inventory_lookup({'A': 3}, 'A'), (200, 3))
    def test_missing(self):
        self.assertEqual(inventory_lookup({}, 'A'), (404, None))
    def test_invalid(self):
        self.assertEqual(inventory_lookup({}, ''), (400, None))
    def test_zero(self):
        self.assertEqual(inventory_lookup({'A': 0}, 'A'), (200, 0))

if __name__ == '__main__':
    unittest.main()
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
**1. What requires separate testing in Biblioteca Nube?**

- A) The HTTP server, container, and pipeline.
- B) Nothing; local functions test every extension.
- C) Only the project name.

**Correct: A.** The HTTP server, container, and pipeline.

**Review:** module 21, section Original case / Guided lab.

**2. Is a pipeline design evidence of execution?**

- A) Yes, always.
- B) No; actual run results are required.
- C) Yes, without further verification.

**Correct: B.** No; actual run results are required.

**Review:** module 21, section Foundations / Guided lab.


POLO rubric: Architecture 20; code and tests 30; operations and recovery 20; security 15; bilingual documentation and evidence 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study engineering capstone. Integrate a local inventory service with documented interface, validation, automated tests, separate configuration, observability, and recovery. Use fictional data and no paid services. Distinguish implemented, simulated, and pending components. Consider our case: The Cloud Library project receives an inventory key and returns quantity or an error. The minimum demonstration uses local functions; HTTP server, container, and pipeline are extensions needing separate tests. Now complete the lab: Save as test_inventory.py. Run python -m unittest test_inventory. Expect four passing tests, without claiming unperformed execution. Submit a local repository with bilingual README, architecture, code, tests, release log, CI/CD plan, security controls, metrics, and recovery procedure. Optional: adapt module 14's server to loopback and module 12's container; document each test separately. Present for five minutes to POLO. Compare expected and observed outcomes. Explain what you would change and how you would verify it. Use Polo’s criteria to review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”


## Extended lesson · Technical defense and traceability matrix
Map every requirement to implementation, test, evidence, and status. Distinguish executed, simulated, pending, and not applicable. The portfolio should explain decisions and risks, include reproducible instructions, and exclude secrets. A local demo does not establish production availability.

**Additional lab:** Run InventoryTests and add cases using None and a whitespace-only key under the current contract. Expect 400 for None and 404 for an unregistered whitespace-only key. Submit a six-requirement matrix, diagram, bilingual README, recovery plan, and test record. Present to POLO which parts actually work and which remain pending.

**Self-assessment with answer:** Does an attractive presentation replace reproducible tests? No.

### Additional Alejandro teaching script
[Show the illustration and results matrix. Pause for practice.] “Let's explore technical defense and traceability matrix. Map every requirement to implementation, test, evidence, and status. Distinguish executed, simulated, pending, and not applicable. The portfolio should explain decisions and risks, include reproducible instructions, and exclude secrets. A local demo does not establish production availability. Complete the lab: Run InventoryTests and add cases using None and a whitespace-only key under the current contract. Expect 400 for None and 404 for an unregistered whitespace-only key. Submit a six-requirement matrix, diagram, bilingual README, recovery plan, and test record. Present to POLO which parts actually work and which remain pending. Compare expected and observed outcomes. Explain limitations and missing evidence. POLO will review the traceability of your work. Do not claim to have run pending tests.”

Material original; ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; technical execution, comprehensive review, and video production pending.
