const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/productos', (req, res) => {
    const productos = [
        { id: 1, nombre: "Laptop", precio: 15000 },
        { id: 2, nombre: "Mouse", precio: 300 },
        { id: 3, nombre: "Teclado", precio: 800 },
        { id: 4, nombre: "Monitor", precio: 5000 }
    ];

    res.json(productos);
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});