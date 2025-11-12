// Cargar variables de entorno del archivo .env
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');

// --- 1. Definir app y PORT PRIMERO ---
const app = express();
const PORT = process.env.PORT || 3000;

// --- 2. Definir Middlewares ---
app.use(express.json());

// --- 3. CONECTAR RUTAS ---
const cursoRoutes = require('./routes/cursos.routes');
const usuarioRoutes = require('./routes/usuarios.routes');
const tareaRoutes = require('./routes/tareas.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

// Cuando alguien visite /api/usuarios, usa el archivo usuarioRoutes
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/cursos', cursoRoutes); 
app.use('/api/tareas', tareaRoutes);
app.use('/api/dashboard', dashboardRoutes);

// --- 4. Ruta de prueba ---
app.get('/', (req, res) => {
  res.send('¡El servidor CampusHub está funcionando y conectado a la BD en Docker!');
});

// --- 5. Conectar a la BD y LUEGO iniciar el servidor ---
const dbUri = process.env.MONGODB_URI;

mongoose.connect(dbUri)
  .then(() => {
    console.log('✅ Conectado a la base de datos MongoDB (en Docker)');

    // Ahora 'app' y 'PORT' existen y esto funcionará
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error al conectar a MongoDB:', err);
  });