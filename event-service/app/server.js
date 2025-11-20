import express from "express";
import client from "prom-client";
import compression from "compression";

const app = express();
app.use(express.json());
app.use(compression());

const port = 3000;

// Registro de métricas
const register = new client.Registry();
client.collectDefaultMetrics({ register });

// Métrica personalizada: duración de solicitudes HTTP
const httpRequestDuration = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "Duración de las solicitudes HTTP",
  labelNames: ["route", "method", "status_code"],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2]
});
register.registerMetric(httpRequestDuration);

// Ejemplo: simulación CRUD de eventos
let eventos = [
  { id: 1, titulo: "Examen de Física", fecha: "2025-11-10", hora: "09:00" },
  { id: 2, titulo: "Entrega Proyecto", fecha: "2025-11-15", hora: "23:59" }
];

// Obtener todos los eventos
app.get("/events", async (req, res) => {
  const end = httpRequestDuration.startTimer();
  await new Promise(r => setTimeout(r, Math.random() * 300));
  end();
  res.status(200).json(eventos);
});

// Crear un evento
app.post("/events", (req, res) => {
  const nuevo = { id: eventos.length + 1, ...req.body };
  eventos.push(nuevo);
  res.status(201).json({ message: "Evento creado", evento: nuevo });
});

// Endpoints de salud y métricas
app.get("/health", (req, res) => res.status(200).send("OK"));
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(port, () => console.log(`✅ Events Service corriendo en puerto ${port}`));