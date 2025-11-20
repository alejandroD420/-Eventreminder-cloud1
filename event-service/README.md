# 📅 EventReminder Cloud - Events Service

Microservicio encargado de la gestión de eventos (exámenes, entregas, reuniones, etc.)  
Implementa monitoreo, optimización y CI/CD como parte de la práctica.

---

## ⚙️ 1. Monitoreo con Prometheus y Grafana

**Herramientas:**  
- Prometheus (métricas del microservicio)  
- Grafana (visualización de métricas)

**Ejecución:**
```bash
docker compose up -d
```

**Accesos:**
- http://localhost:3000/health → Estado del servicio  
- http://localhost:9090 → Prometheus  
- http://localhost:3001 → Grafana (admin / admin)

**Consulta recomendada en Grafana:**
```
rate(http_request_duration_seconds_count[1m])
```

---

## ⚡ 2. Optimización

- Se implementó **compresión HTTP** con `compression()` para reducir el tamaño de las respuestas.
- Se puede escalar el servicio manualmente:
```bash
docker compose up -d --scale app=2
```

---

## 🔁 3. CI/CD con GitHub Actions

Archivo de pipeline: `.github/workflows/ci.yml`

Automatiza:
1. Instalación de dependencias  
2. Ejecución de pruebas básicas  
3. Construcción de la imagen Docker  

---

## 📊 Diagrama General

```
Events Service → Prometheus → Grafana → GitHub Actions (CI/CD)
```

---

## 👥 Autores

**CloudReminders Team**  
- Victor Emilio Ordoñez Carvajal  
- Nelsy Daniela Perlaza Cuero