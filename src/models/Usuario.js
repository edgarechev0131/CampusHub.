const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const usuarioSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // Asegura que no haya emails duplicados
        trim: true,
        lowercase: true
    },
    rol: {
        type: String,
        required: true,
        enum: ['estudiante', 'docente'] // Solo permite estos dos valores
    },

    // --- AÑADIR ESTE CAMPO ---
cursos_inscritos: [{
    type: Schema.Types.ObjectId,
    ref: 'Curso'
}]
// --- FIN CAMPO AÑADIDO ---

}, { timestamps: true }); // timestamps añade createdAt y updatedAt

module.exports = mongoose.model('Usuario', usuarioSchema);

