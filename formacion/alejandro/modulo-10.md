# ALEJANDRO · Módulo 10 / Module 10
## Pruebas y entornos virtuales / Tests and virtual environments
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Preparar entorno / Prepare environment;Definir casos / Define cases;Ejecutar / Run;Revisar evidencia / Review evidence](disenos/modulo-10.svg)

# Español
## Fundamentos
Un entorno virtual separa dependencias de proyectos. Las pruebas automatizadas comparan comportamiento observado con resultados esperados; no demuestran ausencia total de errores. Incluye casos normales, límites y entradas inválidas. Documenta versión de Python y dependencias.

## Caso original
Una función de inventario devuelve la cantidad restante. Debe admitir retiros válidos y rechazar cantidades negativas o superiores a la existencia. Una prueba de éxito no cubre los límites.

## Laboratorio guiado
Guarda el código como test_stock.py. Crea un entorno nuevo con python -m venv .venv. Ejecuta con el intérprete del entorno: .venv/bin/python -m unittest test_stock en POSIX o .venv\Scripts\python.exe -m unittest test_stock en Windows. Se esperan tres pruebas exitosas. Añade una prueba de retiro negativo.

```
import unittest

def remaining(stock, used):
    if stock < 0 or used < 0 or used > stock:
        raise ValueError('Invalid stock movement')
    return stock - used

class StockTests(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(remaining(8, 3), 5)
    def test_boundary(self):
        self.assertEqual(remaining(8, 8), 0)
    def test_invalid(self):
        with self.assertRaises(ValueError):
            remaining(8, 9)

if __name__ == '__main__':
    unittest.main()
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
**1. ¿Qué entradas debe rechazar la función de inventario?**

- A) Retiros negativos o superiores a la existencia.
- B) Todos los retiros válidos.
- C) Únicamente el número cero.

**Correcta: A.** Retiros negativos o superiores a la existencia.

**Repasa:** módulo 10, apartado Caso original.

**2. ¿Tres pruebas exitosas prueban que no hay errores?**

- A) Sí, siempre.
- B) No; solo verifican los casos cubiertos.
- C) Sí, sin comprobación adicional.

**Correcta: B.** No; solo verifican los casos cubiertos.

**Repasa:** módulo 10, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos pruebas y entornos virtuales. Un entorno virtual separa dependencias de proyectos. Las pruebas automatizadas comparan comportamiento observado con resultados esperados; no demuestran ausencia total de errores. Incluye casos normales, límites y entradas inválidas. Documenta versión de Python y dependencias. Considera este caso: Una función de inventario devuelve la cantidad restante. Debe admitir retiros válidos y rechazar cantidades negativas o superiores a la existencia. Una prueba de éxito no cubre los límites. Ahora realiza el laboratorio: Guarda el código como test_stock.py. Crea un entorno nuevo con python -m venv .venv. Ejecuta con el intérprete del entorno: .venv/bin/python -m unittest test_stock en POSIX o .venv\Scripts\python.exe -m unittest test_stock en Windows. Se esperan tres pruebas exitosas. Añade una prueba de retiro negativo. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Cobertura de casos
Organiza pruebas en preparación, acción y comprobación. Incluye límites, entradas inválidas y regresiones. Una prueba que falla por una expectativa incorrecta no demuestra por sí sola un defecto del programa. Evita depender del orden de ejecución.

**Laboratorio complementario:** Amplía StockTests con remaining(0,0) que debe devolver 0 y remaining(8,-1) que debe lanzar ValueError. Ejecuta las cinco pruebas y registra los resultados. Cambia una expectativa en una copia para estudiar un fallo deliberado y después restaura la copia.

**Autoevaluación con respuesta:** ¿Cinco pruebas exitosas equivalen a cobertura completa? No, son cinco casos definidos.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en cobertura de casos. Organiza pruebas en preparación, acción y comprobación. Incluye límites, entradas inválidas y regresiones. Una prueba que falla por una expectativa incorrecta no demuestra por sí sola un defecto del programa. Evita depender del orden de ejecución. Ahora realiza el laboratorio: Amplía StockTests con remaining(0,0) que debe devolver 0 y remaining(8,-1) que debe lanzar ValueError. Ejecuta las cinco pruebas y registra los resultados. Cambia una expectativa en una copia para estudiar un fallo deliberado y después restaura la copia. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

# American English
## Foundations
A virtual environment separates project dependencies. Automated tests compare observed behavior with expected outcomes; they do not prove an absence of all errors. Include normal, boundary, and invalid cases. Document Python version and dependencies.

## Original case
An inventory function returns remaining stock. It must accept valid withdrawals and reject negative amounts or amounts greater than stock. One success test does not cover boundaries.

## Guided lab
Save as test_stock.py. Create a new environment using python -m venv .venv. Run with the environment interpreter: .venv/bin/python -m unittest test_stock on POSIX or .venv\Scripts\python.exe -m unittest test_stock on Windows. Three passing tests are expected. Add a negative-withdrawal test.

```
import unittest

def remaining(stock, used):
    if stock < 0 or used < 0 or used > stock:
        raise ValueError('Invalid stock movement')
    return stock - used

class StockTests(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(remaining(8, 3), 5)
    def test_boundary(self):
        self.assertEqual(remaining(8, 8), 0)
    def test_invalid(self):
        with self.assertRaises(ValueError):
            remaining(8, 9)

if __name__ == '__main__':
    unittest.main()
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
**1. Which inputs should the inventory function reject?**

- A) Negative withdrawals or withdrawals exceeding stock.
- B) All valid withdrawals.
- C) Only zero.

**Correct: A.** Negative withdrawals or withdrawals exceeding stock.

**Review:** module 10, section Original case.

**2. Do three passing tests prove there are no bugs?**

- A) Yes, always.
- B) No; they verify only covered cases.
- C) Yes, without further verification.

**Correct: B.** No; they verify only covered cases.

**Review:** module 10, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study tests and virtual environments. A virtual environment separates project dependencies. Automated tests compare observed behavior with expected outcomes; they do not prove an absence of all errors. Include normal, boundary, and invalid cases. Document Python version and dependencies. Consider this case: An inventory function returns remaining stock. It must accept valid withdrawals and reject negative amounts or amounts greater than stock. One success test does not cover boundaries. Now complete the lab: Save as test_stock.py. Create a new environment using python -m venv .venv. Run with the environment interpreter: .venv/bin/python -m unittest test_stock on POSIX or .venv\Scripts\python.exe -m unittest test_stock on Windows. Three passing tests are expected. Add a negative-withdrawal test. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Test case coverage
Organize tests into arrange, act, and assert. Include boundaries, invalid inputs, and regressions. A test failing because of an incorrect expectation does not by itself establish a program defect. Avoid dependence on execution order.

**Additional lab:** Extend StockTests with remaining(0,0), which should return 0, and remaining(8,-1), which should raise ValueError. Run all five tests and record outcomes. Change an expectation in a copy to study a deliberate failure, then restore the copy.

**Self-assessment with answer:** Do five passing tests equal full coverage? No, they represent five defined cases.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore test case coverage. Organize tests into arrange, act, and assert. Include boundaries, invalid inputs, and regressions. A test failing because of an incorrect expectation does not by itself establish a program defect. Avoid dependence on execution order. Now complete the lab: Extend StockTests with remaining(0,0), which should return 0, and remaining(8,-1), which should raise ValueError. Run all five tests and record outcomes. Change an expectation in a copy to study a deliberate failure, then restore the copy. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
