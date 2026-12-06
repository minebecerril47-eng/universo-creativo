# Registro de pruebas locales · Alejandro
MINERVA B. ESCORZA · UNIVERSO CREATIVO

Fecha: 5 de diciembre de 2026 (México). Entorno: Python 3.13.5, GCC 14.2.0.
Se ejecutaron reproducciones funcionalmente equivalentes de los ejemplos, usando datos ficticios y directorios temporales. No se ejecutó infraestructura externa. Este registro sustituye el anterior y confirma las ejecuciones realizadas en esta revisión.

| Módulo | Resultado observado |
|---|---|
| M06 | Total 8; dos cantidades positivas |
| M08 | 20.0; dos excepciones ValueError con Quantity must be positive |
| M09 | Total 8 después de escribir y leer JSON |
| M10 | Cinco pruebas unittest correctas, incluidas dos complementarias |
| M11 | ready: 2; pending: 1; revisión de fila 4 |
| M15 | (200, Notebook), (404, Not found), (400, Invalid key) |
| M16 | Add report; Remove none; Change catalog |
| M17 | Hold release; investigate |
| M18 | Media 200 ms; tasa 5xx 0.2 |
| M19 | DEMO_TOKEN configured; DEMO_MODE missing; valores ficticios |
| M20 | True: huellas del original y restaurado coincidentes |
| M21 | Cuatro pruebas unittest correctas |

Total: 12 módulos con ejemplos reproducidos, nueve pruebas unittest correctas. No implica cobertura completa. Pendientes: M01–M05, M07, M12–M14, laboratorios adicionales no ejecutados, revisión académica, motores de videojuegos y comprobación pública.

## American English
Functionally equivalent reproductions were executed using Python 3.13.5, fictional data, and temporary directories. Twelve modules have reproduced examples; nine unittest cases passed. The table above records observed outputs. No external infrastructure was deployed. This does not establish comprehensive test coverage or academic approval. Remaining modules, additional labs, game engines, academic review, and public deployment checks remain pending.

## Actualización comprobada · 5 de diciembre de 2026
En una ejecución local real de Python 3.13.5 se reprodujeron los doce ejemplos anteriores y se agregó M14: servidor loopback en puerto efímero, respuesta 200 OK en /health y 404 Not found en /missing. Nueve pruebas unittest superadas. Se confirma la reproducción funcional, no ejecución de todos los laboratorios originales. El servidor fue detenido al terminar. / Actual local reproduction confirmed the twelve earlier examples and M14; nine unit tests passed. The loopback server was stopped. Full lab validation remains pending.
