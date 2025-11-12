const express = require('express');
const router = express.Router();
const {
    crearUsuario,
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario
} = require('../controllers/usuarios.controller');

router.route('/')
    .post(crearUsuario)
    .get(obtenerUsuarios);

router.route('/:id')
    .get(obtenerUsuarioPorId)
    .put(actualizarUsuario)
    .delete(eliminarUsuario);

module.exports = router;