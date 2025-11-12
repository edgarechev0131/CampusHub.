const Usuario = require('../models/Usuario'); // Importamos el modelo

// --- C: CREATE (Crear Usuario) ---
exports.crearUsuario = async (req, res) => {
    try {
        const nuevoUsuario = new Usuario(req.body);
        await nuevoUsuario.save();
        res.status(201).json(nuevoUsuario); // 201 = Creado
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Error: El correo electrónico ya está registrado.' });
        }
        res.status(400).json({ message: error.message });
    }
};

// --- R: READ (Obtener Usuarios) - Con Filtros y Proyecciones ---
exports.obtenerUsuarios = async (req, res) => {
    try {
        const filtros = { ...req.query };
        let proyeccion = 'nombre email rol'; // Proyección por defecto
        if (req.query.select) {
            proyeccion = req.query.select.split(',').join(' ');
            delete filtros.select; 
        }
        const usuarios = await Usuario.find(filtros).select(proyeccion);
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- R: READ (Obtener un Usuario por ID) ---
exports.obtenerUsuarioPorId = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id);
        if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- U: UPDATE (Actualizar Usuario) ---
exports.actualizarUsuario = async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
         if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(usuario);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// --- D: DELETE (Eliminar Usuario) ---
exports.eliminarUsuario = async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(req.params.id);
         if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};