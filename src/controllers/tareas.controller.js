const Tarea = require('../models/Tarea');

exports.crearTarea = async (req, res) => {
    try {
        const nuevaTarea = new Tarea(req.body);
        await nuevaTarea.save();
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.obtenerTareas = async (req, res) => {
    try {
        // El filtro más común será por curso: ?curso_id=...
        const filtros = { ...req.query };
        let proyeccion = 'titulo curso_id retroalimentacion'; // Proyección por defecto
        if (req.query.select) {
            proyeccion = req.query.select.split(',').join(' ');
            delete filtros.select; 
        }
        const tareas = await Tarea.find(filtros).select(proyeccion);
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.obtenerTareaPorId = async (req, res) => {
    try {
        const tarea = await Tarea.findById(req.params.id);
        if (!tarea) return res.status(404).json({ message: 'Tarea no encontrada' });
        res.json(tarea);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.actualizarTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
         if (!tarea) return res.status(404).json({ message: 'Tarea no encontrada' });
        res.json(tarea);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.eliminarTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndDelete(req.params.id);
         if (!tarea) return res.status(404).json({ message: 'Tarea no encontrada' });
        res.json({ message: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};