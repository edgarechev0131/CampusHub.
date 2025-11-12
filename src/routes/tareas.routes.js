const express = require('express');
const router = express.Router();
const {
    crearTarea,
    obtenerTareas,
    obtenerTareaPorId,
    actualizarTarea,
    eliminarTarea
} = require('../controllers/tareas.controller');

router.route('/')
    .post(crearTarea)
    .get(obtenerTareas);

router.route('/:id')
    .get(obtenerTareaPorId)
    .put(actualizarTarea)
    .delete(eliminarTarea);

module.exports = router;