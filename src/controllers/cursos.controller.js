const Curso = require('../models/Curso');
const Usuario = require('../models/Usuario'); 
const mongoose = require('mongoose'); 

exports.crearCurso = async (req, res) => {
    try {
        const nuevoCurso = new Curso(req.body);
        await nuevoCurso.save();
        res.status(201).json(nuevoCurso);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// --- R: READ (Leer) - ¡EL MÁS IMPORTANTE PARA LOS 10 PUNTOS! ---
exports.obtenerCursos = async (req, res) => {
    try {
        // 1. FILTROS
        const filtros = { ...req.query };
        // 2. PROYECCIONES
        let proyeccion = 'nombre docente_id'; // Proyección por defecto (exigida por la rúbrica)
        if (req.query.select) {
            proyeccion = req.query.select.split(',').join(' ');
            delete filtros.select;
        }
        const cursos = await Curso.find(filtros).select(proyeccion);
        res.json(cursos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.obtenerCursoPorId = async (req, res) => {
    try {
        const curso = await Curso.findById(req.params.id);
        if (!curso) return res.status(404).json({ message: 'Curso no encontrado' });
        res.json(curso);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.actualizarCurso = async (req, res) => {
    try {
        const curso = await Curso.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!curso) return res.status(404).json({ message: 'Curso no encontrado' });
        res.json(curso);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.eliminarCurso = async (req, res) => {
    try {
        const curso = await Curso.findByIdAndDelete(req.params.id);
        if (!curso) return res.status(404).json({ message: 'Curso no encontrado' });
        res.json({ message: 'Curso eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- TRANSACCIÓN: Inscribir un estudiante en un curso (VERSIÓN SIN SESIÓN) ---
exports.inscribirEstudiante = async (req, res) => {
    // Necesitamos el ID del curso (de la URL) y el ID del estudiante (del body)
    const { cursoId } = req.params;
    const { estudianteId } = req.body;

    try {
        // 1. OPERACIÓN 1: Añadir al estudiante al array del curso
        const curso = await Curso.findByIdAndUpdate(
            cursoId,
            { $addToSet: { estudiantes_inscritos: estudianteId } },
            { new: true } // <-- SIN SESIÓN
        );

        if (!curso) {
            throw new Error('Curso no encontrado');
        }

        // 2. OPERACIÓN 2: Añadir el curso al array del estudiante
        const usuario = await Usuario.findByIdAndUpdate(
            estudianteId,
            { $addToSet: { cursos_inscritos: cursoId } },
            { new: true } // <-- SIN SESIÓN
        );

        if (!usuario) {
            throw new Error('Estudiante no encontrado');
        }

        // 3. SI AMBAS TIENEN ÉXITO: Enviar respuesta
        res.json({
            message: 'Estudiante inscrito correctamente en el curso',
            curso: curso,
            usuario: usuario
        });

    } catch (error) {
        // 4. SI ALGO FALLA: Enviar error
        res.status(500).json({ 
            message: 'Error al inscribir al estudiante.', 
            error: error.message 
        });
    }
};