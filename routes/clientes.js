const express = require('express');
const router = express.Router();

// Datos simulados
let clientes = [
    { id: 1, nombre: "Paula", email: "paula@example.com" },
    { id: 2, nombre: "Juan", email: "juan@example.com" }
];

// GET: obtener todos los clientes
router.get('/', (req, res) => {
    res.json(clientes);
});

// POST: agregar nuevo cliente
router.post('/', (req, res) => {
    const nuevo = req.body;
    nuevo.id = clientes.length + 1;
    clientes.push(nuevo);
    res.status(201).json(nuevo);
});

module.exports = router;
