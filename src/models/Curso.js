const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const cursoSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    // Referencia a un documento en la colección 'Usuario'
    docente_id: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario' 
    },
    // Array de referencias a 'Usuario'
    estudiantes_inscritos: [{
        type: Schema.Types.ObjectId,
        ref: 'Usuario'
    }]
}, { timestamps: true });

module.exports = mongoose.model('Curso', cursoSchema);