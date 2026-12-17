# Estado: Aceptado (Fecha: 2026-12-11)

# contexto: Esta aplicación tiene varios dominios (identidad, mundo 2D, analítica/ML, minutas IA, reuniones), pero es desarrollada inicialmente por una persona, con presupuesto 0$

 # Decisión: Construir un monolito modular en FastAPI dentro de apps/api/. Cada módulo (identity, zones, scheduling, analytics, ml) tiene su propia carpeta aislada y reglas de importación estrictas, en lugar de separar todo en microservicios independientes.

# Consecuencias: consigo un despliegue gratuito y sencillo, sin complejidad de red entre servicios y fácil depuración. Compromiso asumido: requiere disciplina estructural para no mezclar módulos y poder extraer alguno a microservicio en el futuro si hiciera falta.
