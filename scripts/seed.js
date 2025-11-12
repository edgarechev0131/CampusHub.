// scripts/seed.js
const mongoose = require('mongoose');
// Carga las variables desde .env en la raíz del proyecto (/app)
require('dotenv').config(); 

// Importa los modelos desde la carpeta src
const Usuario = require('../src/models/Usuario');
const Curso = require('../src/models/Curso');
const Tarea = require('../src/models/Tarea');

// --- DATOS DE PRUEBA ---
const estudiantes = [
    { nombre: "Ana García", email: "ana.garcia@mail.com", rol: "estudiante" },
    { nombre: "Luis Pérez", email: "luis.perez@mail.com", rol: "estudiante" },
    { nombre: "Sofía López", email: "sofia.lopez@mail.com", rol: "estudiante" }
];

const docentes = [
    { nombre: "Prof. Alberto Martínez", email: "alberto.m@mail.com", rol: "docente" }
];

const cursos = [
    { nombre: "Bases de Datos Avanzadas" },
    { nombre: "Programación Web" }
];
// --- FIN DATOS DE PRUEBA ---

const connectDB = async () => {
    // process.env.MONGODB_URI es cargado desde .env
    const dbUri = process.env.MONGODB_URI;
    if (!dbUri) {
        console.error('Error: MONGODB_URI no está definida. Asegúrate de tener un archivo .env en la raíz.');
        process.exit(1);
    }
    
    try {
        // Nos conectamos a la BD dentro de Docker
        await mongoose.connect(dbUri);
        console.log('MongoDB (Docker) Conectado para Seeding...');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};

const seedDatabase = async () => {
    try {
        // 1. Limpiar la base de datos
        console.log('Limpiando base de datos...');
        await Usuario.deleteMany();
        await Curso.deleteMany();
        await Tarea.deleteMany();
        console.log('Base de datos limpia.');

        // 2. Crear Usuarios (Estudiantes y Docentes)
        console.log('Creando usuarios...');
        const [docente1] = await Usuario.create(docentes);
        const [estudiante1, estudiante2, estudiante3] = await Usuario.create(estudiantes);
        console.log(`${docentes.length} docentes y ${estudiantes.length} estudiantes creados.`);

        // 3. Crear Cursos (asignando el docente)
        console.log('Creando cursos...');
        const [curso1, curso2] = await Curso.create([
            { ...cursos[0], docente_id: docente1._id },
            { ...cursos[1], docente_id: docente1._id }
        ]);
        console.log(`${cursos.length} cursos creados.`);

        // 4. Crear Tareas (cumpliendo los requisitos)
        console.log('Creando tareas...');
        const tareas = [
            // Tareas para Curso 1 (Bases de Datos)
            { 
                titulo: "Investigación NoSQL", 
                curso_id: curso1._id, 
                estudiante_id: estudiante1._id, // Ana
                retroalimentacion: { calificacion: 85, comentarios: "Buen análisis.", docente_id: docente1._id }
            },
            { 
                titulo: "Modelo de Datos", 
                curso_id: curso1._id, 
                estudiante_id: estudiante2._id, // Luis
                retroalimentacion: { calificacion: 95, comentarios: "Excelente diagrama.", docente_id: docente1._id }
            },
            { 
                titulo: "Agregaciones", 
                curso_id: curso1._id, 
                estudiante_id: estudiante1._id, // Ana (2da entrega)
                retroalimentacion: { calificacion: 70, comentarios: "Faltó $lookup.", docente_id: docente1._id }
            },
            // Tareas para Curso 2 (Programación Web)
            { 
                titulo: "Proyecto Final HTML", 
                curso_id: curso2._id, 
                estudiante_id: estudiante3._id, // Sofía
                retroalimentacion: { calificacion: 100, comentarios: "Perfecto.", docente_id: docente1._id }
            },
            { 
                titulo: "API REST", 
                curso_id: curso2._id, 
                estudiante_id: estudiante2._id, // Luis (2da entrega)
                retroalimentacion: { calificacion: 80, comentarios: "Faltó manejo de errores.", docente_id: docente1._id }
            },
            { 
                titulo: "CSS Avanzado", 
                curso_id: curso2._id, 
                estudiante_id: estudiante1._id, // Ana (3ra entrega)
                retroalimentacion: { calificacion: 90, comentarios: "Buen diseño responsive.", docente_id: docente1._id }
            }
        ];
        
        await Tarea.create(tareas);
        console.log(`${tareas.length} tareas creadas.`);

        console.log('✅ Base de datos poblada exitosamente.');
    } catch (err) {
        console.error('Error poblando la base de datos:', err.message);
    } finally {
        // 5. Desconectar
        await mongoose.disconnect();
        console.log('MongoDB Desconectado.');
        process.exit(0); // Termina el script
    }
};

// Ejecutar la función principal
(async () => {
    await connectDB();
    await seedDatabase();
})();