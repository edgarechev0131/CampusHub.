const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// 1. Definimos el Schema del objeto incrustado (embedded)
const retroalimentacionSchema = new Schema({
    calificacion: {
        type: Number,
        min: 0,
        max: 100
    },
    comentarios: {
        type: String,
        trim: true
    },
    docente_id: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario'
    }
}, { _id: false }); // No necesita su propio _id

// 2. Definimos el Schema principal de Tarea
const tareaSchema = new Schema({
    titulo: {
        type: String,
        required: true,
        trim: true
    },
    curso_id: {
        type: Schema.Types.ObjectId,
        ref: 'Curso',
        required: true
    },
   
    // --- CAMPO AÑADIDO ---
estudiante_id: {
    type: Schema.Types.ObjectId,
    ref: 'Usuario'
},
// --- FIN CAMPO AÑADIDO ---
    // 3. Incrustamos el schema de retroalimentación
    retroalimentacion: retroalimentacionSchema 
}, { timestamps: true });

module.exports = mongoose.model('Tarea', tareaSchema);