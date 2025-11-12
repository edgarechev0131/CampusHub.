const express = require('express');
const router = express.Router();
const {
    crearCurso,
    obtenerCursos,
    obtenerCursoPorId,
    actualizarCurso,
    eliminarCurso,
    inscribirEstudiante
} = require('../controllers/cursos.controller');

router.route('/')
    .post(crearCurso)
    .get(obtenerCursos);

router.route('/:id')
    .get(obtenerCursoPorId)
    .put(actualizarCurso)
    .delete(eliminarCurso);

// --- RUTA PARA LA TRANSACCIÓN ---
// Será POST /api/cursos/:cursoId/inscribir
router.route('/:cursoId/inscribir')
    .post(inscribirEstudiante);

module.exports = router;