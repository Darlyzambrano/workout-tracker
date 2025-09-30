const express = require("express"); // Import express
const { port } = require("./config/env"); // Importa el puerto desde config/env.js

const app = express(); // Crea una instancia de express

// Inicialización del servidor y primera ruta
app.get("/", (req, res) => {
  res.send("Hola mi server en Express");
});

// Inicio del servidor
app.listen(port, () => {
  console.log('Servidor corriendo en http://localhost:${port}');
});
