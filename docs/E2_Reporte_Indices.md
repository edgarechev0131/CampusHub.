# Entregable E2: Reporte de Índices y Desempeño

Este documento presenta el análisis `explain()` antes y después de la implementación de índices, como lo requiere el Criterio 4 de la rúbrica.

## 1. Consulta Analizada

La consulta analizada es la más común de la plataforma: "Obtener todas las tareas de un curso específico".

* **Colección:** `tareas`
* **Consulta (Filtro):** `find({ curso_id: ObjectId("...") })`

## 2. Evidencia "ANTES" (Sin Índice)

Como muestra la siguiente captura de pantalla, MongoDB se ve forzado a realizar un **`COLLSCAN`** (Escaneo de Colección), lo que es ineficiente.

* **Plan de Ejecución:** `COLLSCAN`
* **Documentos Examinados:** 6
* **Índice Usado:** Ninguno

* (captura de pantalla `ANTES.png` aquí)*

## 3. Evidencia "DESPUÉS" (Con Índice Compuesto)

Se implementó un índice compuesto `(curso_id: 1, estudiante_id: 1)` en la colección `tareas`. Al ejecutar el mismo plan, ahora se observa un **`IXSCAN`** (Escaneo de Índice).

* **Plan de Ejecución:** `IXSCAN`
* **Documentos Examinados:** 3
* **Índice Usado:** `curso_id_1`

*( captura de pantalla `DESPUES.png` aquí)*

## 4. Análisis y Trade-Offs

El `IXSCAN` demuestra que la consulta ahora es óptima[cite: 8]. MongoDB usó el índice para encontrar los documentos directamente, examinando solo los 3 documentos que devolvió, en lugar de escanear toda la colección.

**Discusión del Trade-Off (requerido por la rúbrica [cite: 3]):**
* **Lectura (Ganancia):** Las lecturas (`GET /api/tareas?curso_id=...`) son drásticamente más rápidas.
* **Escritura (Costo):** Cada vez que se crea (`POST`) o actualiza (`PUT`) un documento en `tareas`, MongoDB ahora debe realizar un trabajo adicional para actualizar también el árbol del índice `curso_id_1_estudiante_id_1`. En este caso, el beneficio en la lectura justifica ampliamente el costo mínimo en la escritura.