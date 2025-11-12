# Entregable E4: Manual Técnico
# Proyecto CampusHub

## 1. Modelo de Datos (Criterio 1)

[cite_start]El proyecto utiliza un modelo híbrido (Embedding y Referencing) con 3 colecciones principales para optimizar las consultas[cite: 36].

### 1.1. Diagrama del Modelo

(Inserta aquí la imagen de tu diagrama de 3 colecciones, la que hicimos en el Paso 1.4. Puedes arrastrarla desde la carpeta `/docs` si la guardaste ahí).

### 1.2. [cite_start]Justificación del Modelo [cite: 3, 8]

| Relación | Decisión y Patrón | Justificación (Alineada con Rúbrica) |
| :--- | :--- | :--- |
| **Estudiantes ↔ Cursos** (N-N) | **Referencing** | Se usa Referencia para evitar la duplicación masiva de datos y documentos que crecerían sin control, siguiendo el patrón "Model Relationships with Document References". |
| **Retroalimentación → Tarea** (1-a-Pocos) | **Embedding** | [cite_start]Se usa Incrustación (Embedding) porque los datos (calificación y comentario) casi siempre se leen junto con la Tarea[cite: 45]. [cite_start]Esto evita "joins" costosos, optimiza la lectura y sigue el "Subset Pattern"[cite: 3, 8]. |
| **Tareas → Curso** (1-N) | **Referencing** | Un curso puede tener cientos de tareas. Incrustarlas resultaría en el anti-patrón "Unbounded Array". La referencia permite que el curso y las tareas escalen de forma independiente. |

---

## 2. Endpoints de la API (CRUD - Criterio 2)

[cite_start]La API sigue un patrón RESTful[cite: 46]. Todos los endpoints tienen el prefijo `/api`.

### Colección: `/usuarios`
| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `POST` | `/usuarios` | Crea un nuevo usuario (docente o estudiante). |
| `GET` | `/usuarios` | Obtiene una lista de todos los usuarios. |
| `GET` | `/usuarios?rol=docente` | [cite_start]**(Filtro)** Obtiene solo usuarios con ese rol[cite: 38]. |
| `GET` | `/usuarios?select=nombre,email` | [cite_start]**(Proyección)** Devuelve solo esos campos[cite: 38]. |
| `GET` | `/usuarios/:id` | Obtiene un usuario por su ID. |
| `PUT` | `/usuarios/:id` | Actualiza un usuario por su ID. |
| `DELETE` | `/usuarios/:id` | Elimina un usuario por su ID. |

### Colección: `/cursos`
| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `POST` | `/cursos` | Crea un nuevo curso. |
| `GET` | `/cursos` | Obtiene una lista de cursos (Proyección: `nombre`, `docente_id`). |
| `GET` | `/cursos/:id` | Obtiene un curso por su ID. |
| `PUT` | `/cursos/:id` | Actualiza un curso por su ID. |
| `DELETE` | `/cursos/:id` | Elimina un curso por su ID. |

### Colección: `/tareas`
| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `POST` | `/tareas` | Crea una nueva tarea. |
| `GET` | `/tareas` | Obtiene una lista de todas las tareas. |
| `GET` | `/tareas?curso_id=...` | [cite_start]**(Filtro)** Obtiene tareas de un curso específico[cite: 38]. |
| `GET` | `/tareas/:id` | Obtiene una tarea por su ID. |
| `PUT` | `/tareas/:id` | Actualiza una tarea (ej. para añadir retroalimentación). |
| `DELETE` | `/tareas/:id` | Elimina una tarea por su ID. |

---

## 3. Pipelines de Agregación (Criterio 3)

[cite_start]Se implementaron 3 endpoints de dashboard para KPIs académicos[cite: 39].

* `GET /api/dashboard/promedio-cursos`
* `GET /api/dashboard/ranking-estudiantes`
* `GET /api/dashboard/entregas-semana`

*(Referencia: Ver el archivo `E2_Agregaciones.md` para los JSON de resultado y el código del pipeline).*

---

## 4. Índices (Criterio 4)

[cite_start]Se implementaron 3 índices para optimizar las consultas[cite: 40]:

1.  **`usuarios`**: Índice `simple` y `unique` en el campo `email`.
2.  **`tareas`**: Índice `compuesto` en `curso_id` (asc) y `estudiante_id` (asc).
3.  **`cursos`**: Índice de `texto` en el campo `nombre`.

[cite_start]*(Referencia: Ver el archivo `E2_Reporte_Indices.md` para el análisis "Antes" (COLLSCAN) y "Después" (IXSCAN))[cite: 8, 40].*

---

## 5. Transacciones (Criterio 5)

[cite_start]Se implementó la lógica de transacción para la inscripción de estudiantes[cite: 42].

* **Ruta:** `POST /api/cursos/:cursoId/inscribir`
* **Acción:** Esta ruta actualiza atómicamente dos colecciones:
    1.  Añade el `estudianteId` al array `estudiantes_inscritos` en `cursos`.
    2.  Añade el `cursoId` al array `cursos_inscritos` en `usuarios`.
* [cite_start]**Nota:** Para que esto funcione, el entorno de Docker se configuró para correr MongoDB como un **Replica Set** (`--replSet rs0`), que es un requisito para las transacciones[cite: 11].

---

## 6. Seguridad y Operaciones (Criterio 7)

* **Seguridad:** La API no usa un usuario administrador. [cite_start]Se conecta con un rol de permisos mínimos (`campushub_app`) que solo tiene permisos `readWrite` sobre la base de datos `CampusHubDB`[cite: 7].
* [cite_start]**Backup/Restore:** La base de datos puede ser respaldada y restaurada usando los comandos estándar de Docker[cite: 68].
    * **Backup:** `docker-compose exec mongo mongodump --uri="mongodb://campushub_app:campushub123@localhost:27017/CampusHubDB?authSource=admin" --archive --gzip > backup.gz`
    * **Restore:** `docker-compose exec -T mongo mongorestore --uri="mongodb://campushub_app:campushub123@localhost:27017/CampusHubDB?authSource=admin" --archive --gzip < backup.gz`