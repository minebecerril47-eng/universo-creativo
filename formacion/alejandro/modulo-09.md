# ALEJANDRO · Módulo 09 / Module 09
## Archivos y datos estructurados / Files and structured data
MINERVA B. ESCORZA · UNIVERSO CREATIVO — Intermedio / Intermediate

![Entrada / Input;Validar / Validate;Leer o guardar / Read or save;Comprobar / Verify](disenos/modulo-09.svg)

# Español
## Fundamentos
CSV representa tablas de texto; JSON representa estructuras como objetos y listas. Usa codificación explícita, valida campos y conserva originales. No evalúes texto de entrada como código. Maneja archivos ausentes y formatos inválidos sin borrar datos.

## Caso original
El inventario ficticio contiene dos registros de cantidades 3 y 5. Un archivo JSON conserva la estructura; una lectura posterior debe recuperar un total de 8. Usa una carpeta nueva para no sobrescribir trabajos.

## Laboratorio guiado
Usa un archivo nuevo; el modo x evita sobrescritura. Resultado esperado: 8. Crea una segunda copia de práctica con un campo ausente y diseña una validación que lo señale antes de sumar. Explica la diferencia entre dato inválido y dato faltante.

```
import json
from pathlib import Path

records = [{'item': 'A', 'qty': 3}, {'item': 'B', 'qty': 5}]
path = Path('practice-inventory.json')
with path.open('x', encoding='utf-8') as file:
    json.dump(records, file, ensure_ascii=False, indent=2)
with path.open(encoding='utf-8') as file:
    loaded = json.load(file)
print(sum(row['qty'] for row in loaded))
```

## Registro de pruebas
| Campo | Evidencia que debe registrar el estudiante |
|---|---|
| Entorno | Sistema, versión, archivos de práctica |
| Entrada | Caso normal, límite, error |
| Resultado | Esperado y observado, por separado |
| Revisión | Correcciones, pruebas pendientes y limitaciones |

## Autoevaluación
**1. ¿Qué total debe recuperar la lectura JSON de cantidades 3 y 5?**

- A) 15.
- B) 2.
- C) 8.

**Correcta: C.** 8.

**Repasa:** módulo 09, apartado Caso original.

**2. ¿El JSON válido garantiza registros correctos?**

- A) No; también se debe validar su estructura y significado.
- B) Sí, siempre.
- C) Sí, sin comprobación adicional.

**Correcta: A.** No; también se debe validar su estructura y significado.

**Repasa:** módulo 09, apartado Fundamentos / Laboratorio guiado.


Rúbrica POLO: fundamentos 25; procedimiento y pruebas 35; evidencia 25; seguridad y claridad 15. Total 100. No calificar como exitoso un laboratorio no ejecutado.

## Guion original de Alejandro
[Mostrar lámina. Abrir entorno local. Mostrar código y pausar antes de ejecutar.] «Bienvenidos. Hoy estudiaremos archivos y datos estructurados. CSV representa tablas de texto; JSON representa estructuras como objetos y listas. Usa codificación explícita, valida campos y conserva originales. No evalúes texto de entrada como código. Maneja archivos ausentes y formatos inválidos sin borrar datos. Considera este caso: El inventario ficticio contiene dos registros de cantidades 3 y 5. Un archivo JSON conserva la estructura; una lectura posterior debe recuperar un total de 8. Usa una carpeta nueva para no sobrescribir trabajos. Ahora realiza el laboratorio: Usa un archivo nuevo; el modo x evita sobrescritura. Resultado esperado: 8. Crea una segunda copia de práctica con un campo ausente y diseña una validación que lo señale antes de sumar. Explica la diferencia entre dato inválido y dato faltante. Compara lo esperado con lo observado. Si aparece un error, documenta su mensaje y contexto sin compartir secretos. Con los criterios de Polo, revisa tus evidencias. No es necesario contratar servicios de pago para esta práctica».


## Ampliación didáctica · Validación de esquemas
Antes de calcular sobre JSON, comprueba que el objeto superior sea una lista, que cada elemento sea un diccionario y que qty sea un entero no negativo. Un booleano es subtipo de entero en Python, por lo que type(qty) is int permite excluirlo. Conserva los registros rechazados en un informe separado.

**Laboratorio complementario:** Diseña cinco registros de práctica: cantidad 3, cantidad 0, cantidad -1, campo ausente y cantidad True. Espera dos válidos y tres rechazados. Suma solo los válidos: 3. Documenta las razones de rechazo sin modificar el archivo original.

**Autoevaluación con respuesta:** ¿Un JSON sintácticamente correcto asegura cantidades válidas? No.

### Guion complementario de Alejandro
[Mostrar la lámina, abrir una copia local de práctica y presentar la tabla de predicciones.] «Profundicemos en validación de esquemas. Antes de calcular sobre JSON, comprueba que el objeto superior sea una lista, que cada elemento sea un diccionario y que qty sea un entero no negativo. Un booleano es subtipo de entero en Python, por lo que type(qty) is int permite excluirlo. Conserva los registros rechazados en un informe separado. Ahora realiza el laboratorio: Diseña cinco registros de práctica: cantidad 3, cantidad 0, cantidad -1, campo ausente y cantidad True. Espera dos válidos y tres rechazados. Suma solo los válidos: 3. Documenta las razones de rechazo sin modificar el archivo original. Compara la predicción y la observación. Si falta una herramienta, documenta el ejercicio como pendiente. POLO revisará el método y las evidencias, no una afirmación de éxito sin pruebas».

# American English
## Foundations
CSV represents text tables; JSON represents structures such as objects and lists. Specify encoding, validate fields, and preserve originals. Do not evaluate input text as code. Handle missing files and invalid formats without deleting data.

## Original case
A fictional inventory contains two records with quantities 3 and 5. A JSON file preserves the structure; reading it back should recover a total of 8. Use a new directory to avoid overwriting work.

## Guided lab
Use a new file; mode x prevents overwriting. Expected result: 8. Create a second practice copy with a missing field and design validation that flags it before summing. Explain the difference between invalid and missing data.

```
import json
from pathlib import Path

records = [{'item': 'A', 'qty': 3}, {'item': 'B', 'qty': 5}]
path = Path('practice-inventory.json')
with path.open('x', encoding='utf-8') as file:
    json.dump(records, file, ensure_ascii=False, indent=2)
with path.open(encoding='utf-8') as file:
    loaded = json.load(file)
print(sum(row['qty'] for row in loaded))
```

## Test record
| Field | Evidence the learner should record |
|---|---|
| Environment | System, version, practice files |
| Input | Normal, boundary, error case |
| Outcome | Expected and observed, separately |
| Review | Corrections, pending tests and limitations |

## Self-assessment
**1. What total should reading JSON quantities 3 and 5 recover?**

- A) 15.
- B) 2.
- C) 8.

**Correct: C.** 8.

**Review:** module 09, section Original case.

**2. Does valid JSON guarantee correct records?**

- A) No; structure and meaning also need validation.
- B) Yes, always.
- C) Yes, without further verification.

**Correct: A.** No; structure and meaning also need validation.

**Review:** module 09, section Foundations / Guided lab.


POLO rubric: foundations 25; procedure and tests 35; evidence 25; safety and clarity 15. Total 100. Do not mark an unexecuted lab as successful.

## Original Alejandro teaching script
[Show diagram. Open local environment. Show code and pause before running.] “Welcome. Today we will study files and structured data. CSV represents text tables; JSON represents structures such as objects and lists. Specify encoding, validate fields, and preserve originals. Do not evaluate input text as code. Handle missing files and invalid formats without deleting data. Consider this case: A fictional inventory contains two records with quantities 3 and 5. A JSON file preserves the structure; reading it back should recover a total of 8. Use a new directory to avoid overwriting work. Now complete the lab: Use a new file; mode x prevents overwriting. Expected result: 8. Create a second practice copy with a missing field and design validation that flags it before summing. Explain the difference between invalid and missing data. Compare expected and observed outcomes. If an error occurs, record its message and context without sharing secrets. Use Polo’s criteria to review your evidence. Paid services are not required for this exercise.”


## Extended lesson · Schema validation
Before calculating from JSON, check that the top-level object is a list, each element is a dictionary, and qty is a nonnegative integer. A Boolean is an integer subtype in Python, so type(qty) is int excludes it. Keep rejected records in a separate report.

**Additional lab:** Design five practice records: quantity 3, quantity 0, quantity -1, missing field, and quantity True. Expect two valid and three rejected. Sum only valid records: 3. Document rejection reasons without modifying the original file.

**Self-assessment with answer:** Does syntactically valid JSON ensure valid quantities? No.

### Additional Alejandro teaching script
[Show the illustration, open a local practice copy, and present the prediction table.] “Let's explore schema validation. Before calculating from JSON, check that the top-level object is a list, each element is a dictionary, and qty is a nonnegative integer. A Boolean is an integer subtype in Python, so type(qty) is int excludes it. Keep rejected records in a separate report. Now complete the lab: Design five practice records: quantity 3, quantity 0, quantity -1, missing field, and quantity True. Expect two valid and three rejected. Sum only valid records: 3. Document rejection reasons without modifying the original file. Compare predictions and observations. If a tool is unavailable, record the exercise as pending. POLO will review the method and evidence, not an unsupported success claim.”

Material original. Ejecución de ejemplos, revisión integral y producción audiovisual pendientes. / Original initial material. Example execution, comprehensive review, and video production pending.
