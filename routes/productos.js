const express = require('express');
const router = express.Router();

// Datos simulados
let productos = [
    { id: 1, nombre: "Teclado", precio: 100 },
    { id: 2, nombre: "Mouse", precio: 50 }
];

// GET: obtener todos los productos
router.get('/', (req, res) => {
    res.json(productos);
});

// POST: agregar nuevo producto
router.post('/', (req, res) => {
    const nuevo = req.body;
    nuevo.id = productos.length + 1;
    productos.push(nuevo);
    res.status(201).json(nuevo);
});

// PUT: actualizar producto
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);

    if (index >= 0) {
        productos[index] = { id, ...req.body };
        res.json(productos[index]);
    } else {
        res.status(404).json({ mensaje: "Producto no encontrado" });
    }
});

// DELETE: eliminar producto
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    productos = productos.filter(p => p.id !== id);
    res.json({ mensaje: "Producto eliminado" });
});

module.exports = router;
