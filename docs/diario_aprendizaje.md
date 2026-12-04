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
