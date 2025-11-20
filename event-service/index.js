const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Ruta simple para pruebas
app.get('/', (req, res) => {
  res.send('Microservicio de eventos funcionando ??');
});

// Ruta que usará Artillery
app.post('/events', (req, res) => {
  console.log('Evento recibido:', req.body);
  res.status(201).json({ message: 'Evento creado', data: req.body });
});

// Puerto del microservicio
const PORT = 3000;

app.listen(PORT, () => {
  console.log("Servidor Event-Service corriendo en http://localhost:" + PORT);
});
