const express = require('express');
const router = express.Router();

// 1. Importar la lógica del controlador que acabamos de crear
const {
    getPromedioPorCurso,
    getRankingEstudiantes,
    getEntregasPorSemana
} = require('../controllers/dashboard.controller');

// 2. Definir las rutas (solo son de tipo GET)
// Cuando alguien visite /api/dashboard/promedio-cursos...
router.get('/promedio-cursos', getPromedioPorCurso);

// Cuando alguien visite /api/dashboard/ranking-estudiantes...
router.get('/ranking-estudiantes', getRankingEstudiantes);

// Cuando alguien visite /api/dashboard/entregas-semana...
router.get('/entregas-semana', getEntregasPorSemana);

module.exports = router;