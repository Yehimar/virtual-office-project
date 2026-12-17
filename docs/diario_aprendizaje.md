# Diario de Aprendizaje — Virtual Office Project

Bitácora técnica personal para registrar avances, conceptos aprendidos, errores resueltos y decisiones tomadas durante las 12 fases del proyecto.

---

## Día 1 — 04/12/2026 (Preparación del entorno y bases del repositorio)

### Qué se logró hoy
- Definición completa de los diagramas de flujo del sistema (arquitectura general, identidad/2D/telemetría, reuniones/IA, agendamiento/ML y analítica/burnout) guardados en `docs/diagramas/`.
- Habilitación de **WSL 2** y **Virtual Machine Platform** en Windows para poder ejecutar contenedores Linux.
- Instalación y verificación de **Docker Desktop** y **Docker Compose**.
- Creación del repositorio en modo **Monorepo** (`virtual-office-project`), configuración inicial de `.gitignore`, rama `main` y conexión remota con GitHub.
- Creación de `AGENTS.md` con las reglas de arquitectura, stack gratuito y contrato de aprendizaje para asistentes de IA.

### Bloqueos resueltos (Troubleshooting)
-Ninguno


### Siguiente paso (Día 2)
- Arrancar **Fase 0**: levantar el contenedor de PostgreSQL con `docker-compose.yml` y crear el esqueleto mínimo de FastAPI con el endpoint `/health`.

## Día 2 — 11/12/2026 (Monorepo, ADRs y PostgreSQL en Docker)

### Qué se logró hoy
- Creé la estructura base del monorepo (`apps/api`, `apps/web`, `docs/adr`, `infra`) y redacté los dos primeros ADRs (monolito modular y PostgreSQL/Neon).
- Configuré las variables de entorno (`.env.example` y `.env`) y el archivo `docker-compose.yml` con `postgres:16-alpine`, volumen persistente y `healthcheck`.
- Levanté el contenedor de PostgreSQL en Docker a partir de mis variables de entorno, comprobé el estado `healthy` y probé consultas SQL desde `psql`.

### Bloqueo resuelto
- **Error:** `no configuration file provided: not found` al ejecutar `docker compose up -d db`.
- **Causa y solución:** Ejecuté el comando desde `C:\Users\Yehi` en lugar de la raíz del proyecto; al moverme a `virtual-office-project`, Docker encontró `docker-compose.yml` y arrancó sin problema.

### Conceptos clave del día
- **ADR:** Registro breve de decisiones técnicas y sus compromisos (*trade-offs*).
- **Imagen vs. Contenedor:** La imagen es el molde inmutable; el contenedor es la instancia corriendo.
- **Volumen y Healthcheck:** El volumen evita perder los datos al apagar/recrear el contenedor; el healthcheck confirma que PostgreSQL ya acepta conexiones (`pg_isready`).
