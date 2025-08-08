const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para procesar JSON
app.use(express.json());

// Importar rutas
const productosRoutes = require('./routes/productos');
const clientesRoutes = require('./routes/clientes');

// Usar rutas
app.use('/productos', productosRoutes);
app.use('/clientes', clientesRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
const productosRoutes = require('./routes/productos');
app.use('/productos', productosRoutes);
const express = require('express');
const router = express.Router();

// ... tus rutas aquí ...

module.exports = router;