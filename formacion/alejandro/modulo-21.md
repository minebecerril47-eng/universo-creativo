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
¿Un diseño de pipeline es evidencia de ejecución? No; requiere resultados de una ejecución real.

Rúbrica POLO: Arquitectura 20; código y pruebas 30; operación y recuperación 20; seguridad 15; documentación bilingüe y evidencia 15. Total 100. Revisar evidencia antes de aprobar; no atribuir ejecución a ejemplos no probados.

## Guion original de Alejandro
[Mostrar lámina y explicar cada componente. Abrir entorno local de práctica. Mostrar código y pausar para predecir la salida.] «Bienvenidos. Hoy aprenderemos proyecto integrador de ingeniería. Integra un servicio local de inventario con interfaz documentada, validación, pruebas automatizadas, configuración separada, observabilidad y recuperación. Usa datos ficticios y ningún servicio de pago. Distingue componentes implementados, simulados y pendientes. Veamos nuestro caso: El proyecto Biblioteca Nube recibe una clave de inventario y devuelve cantidad o error. La demostración mínima utiliza funciones locales; el servidor HTTP, contenedor y pipeline son extensiones que requieren pruebas separadas. Ahora realiza el laboratorio: Guarda como test_inventory.py. Ejecuta python -m unittest test_inventory. Espera cuatro pruebas exitosas, sin atribuir ejecución no realizada. Entrega repositorio local con README bilingüe, diagrama, código, pruebas, registro de versiones, plan de CI/CD, controles de seguridad, métricas y procedimiento de recuperación. Opcional: adapta el servidor del módulo 14 a loopback y contenedor del módulo 12; documenta cada prueba por separado. Presenta cinco minutos a POLO. Compara lo esperado con lo observado. Explica qué modificarías y cómo comprobarías el cambio. POLO revisará tu procedimiento y tu evidencia. No necesitas contratar servicios ni utilizar información real para esta práctica».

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
Is a pipeline design evidence of execution? No; actual run results are required.

POLO rubric: Architecture 20; code and tests 30; operations and recovery 20; security 15; bilingual documentation and evidence 15. Total 100. Review evidence before approval; do not claim execution for untested examples.

## Original Alejandro teaching script
[Show diagram and explain each component. Open local practice environment. Show code and pause to predict output.] “Welcome. Today we will study engineering capstone. Integrate a local inventory service with documented interface, validation, automated tests, separate configuration, observability, and recovery. Use fictional data and no paid services. Distinguish implemented, simulated, and pending components. Consider our case: The Cloud Library project receives an inventory key and returns quantity or an error. The minimum demonstration uses local functions; HTTP server, container, and pipeline are extensions needing separate tests. Now complete the lab: Save as test_inventory.py. Run python -m unittest test_inventory. Expect four passing tests, without claiming unperformed execution. Submit a local repository with bilingual README, architecture, code, tests, release log, CI/CD plan, security controls, metrics, and recovery procedure. Optional: adapt module 14's server to loopback and module 12's container; document each test separately. Present for five minutes to POLO. Compare expected and observed outcomes. Explain what you would change and how you would verify it. POLO will review your procedure and evidence. You do not need to purchase services or use real data for this exercise.”

Material original inicial; ampliación didáctica, ejecución técnica, revisión integral y producción audiovisual pendientes. / Original initial material; expanded instruction, technical execution, comprehensive review, and video production pending.
