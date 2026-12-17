# Estado: Aceptado (Fecha: 2026-12-11)

# Contexto: El proyecto necesita tanto datos transaccionales (usuarios, salas, reuniones) como series de eventos históricos (telemetry) y tablas analíticas para modelos de Machine Learning, manteniendo costo $0.

# Decisión: Usar una única base de datos PostgreSQL 16 (local en Docker para desarrollo y Neon en la nube para despliegue gratuito) separada lógicamente en 4 esquemas: core, telemetry, analytics y ml.

# Consecuencias: Permite consultas SQL avanzadas (CTEs, funciones de ventana, particionamiento de eventos) y evita mantener dos motores de bases de datos distintos (como Mongo + Postgres). Compromiso asumido: hay que vigilar el tamaño de telemetry en la capa gratuita de Neon mediante particionamiento y políticas de retención.
