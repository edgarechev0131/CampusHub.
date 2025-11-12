PRUEBA KPI 1: "PROMEDIO DE CALIFICACIÓN POR CURSO"

const Tarea = require('../models/Tarea');
const Curso = require('../models/Curso');
const mongoose = require('mongoose');

// --- KPI 1: Promedio de Calificación por Curso ---
// Objetivo: Calcular la nota media de todas las tareas en cada curso.
exports.getPromedioPorCurso = async (req, res) => {
    try {
        const pipeline = [
            // 1. Agrupar todas las 'Tareas' por su 'curso_id'
            {
                $group: {
                    _id: "$curso_id", // Agrupar por el ID del curso
                    // Calcular el promedio del campo anidado 'calificacion'
                    promedioCalificacion: { $avg: "$retroalimentacion.calificacion" } 
                }
            },
            // 2. (Opcional pero recomendado) Buscar el nombre del curso
            {
                $lookup: {
                    from: "cursos", // La colección 'cursos'
                    localField: "_id", // El campo de esta colección (Tareas)
                    foreignField: "_id", // El campo de la colección 'cursos'
                    as: "cursoInfo" // El resultado se guarda en un array 'cursoInfo'
                }
            },
            // 3. Descomprimir el array 'cursoInfo' (sabemos que solo hay 1)
            {
                $unwind: "$cursoInfo"
            },
            // 4. Proyectar un resultado limpio
            {
                $project: {
                    _id: 0, // No mostrar el ID del curso
                    nombreCurso: "$cursoInfo.nombre",
                    promedioCalificacion: 1 // Mostrar el promedio
                }
            }
        ];

        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- KPI 2: Ranking de Participación de Estudiantes (Top 5) ---
// Objetivo: Mostrar los 5 estudiantes con más tareas entregadas.
exports.getRankingEstudiantes = async (req, res) => {
    try {
        const pipeline = [
            // 1. (Opcional) Filtrar solo tareas que tengan un estudiante
            {
                $match: { estudiante_id: { $exists: true } }
            },
            // 2. Agrupar por 'estudiante_id' y contar
            {
                $group: {
                    _id: "$estudiante_id",
                    totalEntregas: { $sum: 1 } // Contar 1 por cada documento
                }
            },
            // 3. Ordenar de mayor a menor
            {
                $sort: { totalEntregas: -1 } // -1 = Descendente
            },
            // 4. Limitar a los 5 primeros (el plan pedía un ranking)
            {
                $limit: 5
            },
            // 5. Buscar el nombre del estudiante
            {
                $lookup: {
                    from: "usuarios",
                    localField: "_id",
                    foreignField: "_id",
                    as: "estudianteInfo"
                }
            },
            // 6. Descomprimir y proyectar
            { $unwind: "$estudianteInfo" },
            {
                $project: {
                    _id: 0,
                    nombreEstudiante: "$estudianteInfo.nombre",
                    emailEstudiante: "$estudianteInfo.email",
                    totalEntregas: 1
                }
            }
        ];
        
        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- KPI 3: Entregas por Semana ---
// Objetivo: Contar cuántas tareas se crearon por semana.
exports.getEntregasPorSemana = async (req, res) => {
    try {
        const pipeline = [
            // 1. Proyectar nuevos campos para 'año' y 'semana'
            {
                $project: {
                    // Usamos 'createdAt' que Mongoose añade por 'timestamps: true'
                    año: { $year: "$createdAt" }, 
                    semana: { $week: "$createdAt" } 
                }
            },
            // 2. Agrupar por esa combinación de año y semana
            {
                $group: {
                    _id: { año: "$año", semana: "$semana" },
                    totalEntregas: { $sum: 1 }
                }
            },
            // 3. Ordenar cronológicamente
            {
                $sort: {
                    "_id.año": 1, // 1 = Ascendente
                    "_id.semana": 1
                }
            }
        ];

        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });

RESULTADO QUE SE OBTUVO EN POSTMAN
[
    {
        "promedioCalificacion": 83.33333333333333,
        "nombreCurso": "Bases de Datos Avanzadas"
    },
    {
        "promedioCalificacion": 90,
        "nombreCurso": "Programación Web"
    }
]

PRUEBA KPI 2: "RANKING DE PARTICIPACIÓN DE ESTUDIANTES"

const Tarea = require('../models/Tarea');
const Curso = require('../models/Curso');
const mongoose = require('mongoose');

// --- KPI 1: Promedio de Calificación por Curso ---
// Objetivo: Calcular la nota media de todas las tareas en cada curso.
exports.getPromedioPorCurso = async (req, res) => {
    try {
        const pipeline = [
            // 1. Agrupar todas las 'Tareas' por su 'curso_id'
            {
                $group: {
                    _id: "$curso_id", // Agrupar por el ID del curso
                    // Calcular el promedio del campo anidado 'calificacion'
                    promedioCalificacion: { $avg: "$retroalimentacion.calificacion" } 
                }
            },
            // 2. (Opcional pero recomendado) Buscar el nombre del curso
            {
                $lookup: {
                    from: "cursos", // La colección 'cursos'
                    localField: "_id", // El campo de esta colección (Tareas)
                    foreignField: "_id", // El campo de la colección 'cursos'
                    as: "cursoInfo" // El resultado se guarda en un array 'cursoInfo'
                }
            },
            // 3. Descomprimir el array 'cursoInfo' (sabemos que solo hay 1)
            {
                $unwind: "$cursoInfo"
            },
            // 4. Proyectar un resultado limpio
            {
                $project: {
                    _id: 0, // No mostrar el ID del curso
                    nombreCurso: "$cursoInfo.nombre",
                    promedioCalificacion: 1 // Mostrar el promedio
                }
            }
        ];

        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- KPI 2: Ranking de Participación de Estudiantes (Top 5) ---
// Objetivo: Mostrar los 5 estudiantes con más tareas entregadas.
exports.getRankingEstudiantes = async (req, res) => {
    try {
        const pipeline = [
            // 1. (Opcional) Filtrar solo tareas que tengan un estudiante
            {
                $match: { estudiante_id: { $exists: true } }
            },
            // 2. Agrupar por 'estudiante_id' y contar
            {
                $group: {
                    _id: "$estudiante_id",
                    totalEntregas: { $sum: 1 } // Contar 1 por cada documento
                }
            },
            // 3. Ordenar de mayor a menor
            {
                $sort: { totalEntregas: -1 } // -1 = Descendente
            },
            // 4. Limitar a los 5 primeros (el plan pedía un ranking)
            {
                $limit: 5
            },
            // 5. Buscar el nombre del estudiante
            {
                $lookup: {
                    from: "usuarios",
                    localField: "_id",
                    foreignField: "_id",
                    as: "estudianteInfo"
                }
            },
            // 6. Descomprimir y proyectar
            { $unwind: "$estudianteInfo" },
            {
                $project: {
                    _id: 0,
                    nombreEstudiante: "$estudianteInfo.nombre",
                    emailEstudiante: "$estudianteInfo.email",
                    totalEntregas: 1
                }
            }
        ];
        
        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- KPI 3: Entregas por Semana ---
// Objetivo: Contar cuántas tareas se crearon por semana.
exports.getEntregasPorSemana = async (req, res) => {
    try {
        const pipeline = [
            // 1. Proyectar nuevos campos para 'año' y 'semana'
            {
                $project: {
                    // Usamos 'createdAt' que Mongoose añade por 'timestamps: true'
                    año: { $year: "$createdAt" }, 
                    semana: { $week: "$createdAt" } 
                }
            },
            // 2. Agrupar por esa combinación de año y semana
            {
                $group: {
                    _id: { año: "$año", semana: "$semana" },
                    totalEntregas: { $sum: 1 }
                }
            },
            // 3. Ordenar cronológicamente
            {
                $sort: {
                    "_id.año": 1, // 1 = Ascendente
                    "_id.semana": 1
                }
            }
        ];

        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });

RESULTADO QUE SE OBTUVO EN POSTMAN

[
    {
        "totalEntregas": 3,
        "nombreEstudiante": "Ana García",
        "emailEstudiante": "ana.garcia@mail.com"
    },
    {
        "totalEntregas": 2,
        "nombreEstudiante": "Luis Pérez",
        "emailEstudiante": "luis.perez@mail.com"
    },
    {
        "totalEntregas": 1,
        "nombreEstudiante": "Sofía López",
        "emailEstudiante": "sofia.lopez@mail.com"
    }

PRUEBA KPI 3: "ENTREGAS POR SEMANA"

const Tarea = require('../models/Tarea');
const Curso = require('../models/Curso');
const mongoose = require('mongoose');

// --- KPI 1: Promedio de Calificación por Curso ---
// Objetivo: Calcular la nota media de todas las tareas en cada curso.
exports.getPromedioPorCurso = async (req, res) => {
    try {
        const pipeline = [
            // 1. Agrupar todas las 'Tareas' por su 'curso_id'
            {
                $group: {
                    _id: "$curso_id", // Agrupar por el ID del curso
                    // Calcular el promedio del campo anidado 'calificacion'
                    promedioCalificacion: { $avg: "$retroalimentacion.calificacion" } 
                }
            },
            // 2. (Opcional pero recomendado) Buscar el nombre del curso
            {
                $lookup: {
                    from: "cursos", // La colección 'cursos'
                    localField: "_id", // El campo de esta colección (Tareas)
                    foreignField: "_id", // El campo de la colección 'cursos'
                    as: "cursoInfo" // El resultado se guarda en un array 'cursoInfo'
                }
            },
            // 3. Descomprimir el array 'cursoInfo' (sabemos que solo hay 1)
            {
                $unwind: "$cursoInfo"
            },
            // 4. Proyectar un resultado limpio
            {
                $project: {
                    _id: 0, // No mostrar el ID del curso
                    nombreCurso: "$cursoInfo.nombre",
                    promedioCalificacion: 1 // Mostrar el promedio
                }
            }
        ];

        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- KPI 2: Ranking de Participación de Estudiantes (Top 5) ---
// Objetivo: Mostrar los 5 estudiantes con más tareas entregadas.
exports.getRankingEstudiantes = async (req, res) => {
    try {
        const pipeline = [
            // 1. (Opcional) Filtrar solo tareas que tengan un estudiante
            {
                $match: { estudiante_id: { $exists: true } }
            },
            // 2. Agrupar por 'estudiante_id' y contar
            {
                $group: {
                    _id: "$estudiante_id",
                    totalEntregas: { $sum: 1 } // Contar 1 por cada documento
                }
            },
            // 3. Ordenar de mayor a menor
            {
                $sort: { totalEntregas: -1 } // -1 = Descendente
            },
            // 4. Limitar a los 5 primeros (el plan pedía un ranking)
            {
                $limit: 5
            },
            // 5. Buscar el nombre del estudiante
            {
                $lookup: {
                    from: "usuarios",
                    localField: "_id",
                    foreignField: "_id",
                    as: "estudianteInfo"
                }
            },
            // 6. Descomprimir y proyectar
            { $unwind: "$estudianteInfo" },
            {
                $project: {
                    _id: 0,
                    nombreEstudiante: "$estudianteInfo.nombre",
                    emailEstudiante: "$estudianteInfo.email",
                    totalEntregas: 1
                }
            }
        ];
        
        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- KPI 3: Entregas por Semana ---
// Objetivo: Contar cuántas tareas se crearon por semana.
exports.getEntregasPorSemana = async (req, res) => {
    try {
        const pipeline = [
            // 1. Proyectar nuevos campos para 'año' y 'semana'
            {
                $project: {
                    // Usamos 'createdAt' que Mongoose añade por 'timestamps: true'
                    año: { $year: "$createdAt" }, 
                    semana: { $week: "$createdAt" } 
                }
            },
            // 2. Agrupar por esa combinación de año y semana
            {
                $group: {
                    _id: { año: "$año", semana: "$semana" },
                    totalEntregas: { $sum: 1 }
                }
            },
            // 3. Ordenar cronológicamente
            {
                $sort: {
                    "_id.año": 1, // 1 = Ascendente
                    "_id.semana": 1
                }
            }
        ];

        const resultado = await Tarea.aggregate(pipeline);
        res.json(resultado);

    } catch (error) {
        res.status(500).json({ message: error.message });

RESULTADO QUE SE OBTUVO EN POSTMAN

[
    {
        "_id": {
            "año": 2025,
            "semana": 45
        },
        "totalEntregas": 6
    }
]



        

