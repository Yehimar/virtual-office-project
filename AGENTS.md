# AGENTS.md — Guía de Arquitectura y Aprendizaje (Virtual Office Project)

## 1. Contrato de aprendizaje (REGLA OBLIGATORIA)
Este es un proyecto insignia de portafolio construido con enfoque formativo. Quien desarrolla este repositorio quiere entender el proyecto de punta a punta, no copiar y pegar código a ciegas.

- **Idioma:** Explica siempre en **español**. Escribe el código, nombres de variables, tablas SQL, endpoints y mensajes de commit en **inglés**.
- **Explica el porqué:** Antes o después de proponer código, comandos o archivos de configuración, explica de forma clara qué hace cada parte y por qué se eligió ese enfoque.
- **Plan antes de actuar:** Ante cambios en múltiples archivos, presenta primero un plan breve (qué archivos se crearán/modificarán y con qué propósito) y espera confirmación.
- **Paso a paso:** Nunca generes una fase completa de golpe. Divide cada fase en micro-tareas pequeñas y verificables.
- **Sin magia oculta:** Si introduces un patrón (arquitectura hexagonal, Unit of Work, particionamiento, WebRTC, etc.), explica el concepto brevemente con un ejemplo aplicado a este proyecto.

## 2. Visión y restricción de costo
Aplicación web de oficina virtual 2D (inspirada en Gather y Kumospace) con capacidades reales de Ciencia de Datos y Machine Learning:
- **Costo operativo $0:** Usa exclusivamente herramientas Open Source y capas gratuitas reales. Nunca propongas servicios pagos obligatorios.
- **Escalable y limpia:** Prioriza claridad estructural, separación de responsabilidades y mantenibilidad desde la Fase 0.

## 3. Stack tecnológico oficial
- **Repositorio:** Monorepo (`apps/api/`, `apps/web/`, `docs/`, `.github/`).
- **Backend y Datos:** Python, FastAPI, SQLAlchemy 2.0 (async), Alembic, Pydantic, WebSockets nativos, Pandas, NumPy, Scikit-Learn.
- **Base de datos:** PostgreSQL (local en Docker Compose; nube en Neon o Supabase) organizada en 4 esquemas: `core`, `telemetry`, `analytics` y `ml`.
- **Frontend:** React, Vite, TypeScript estricto, Tailwind CSS, Phaser.js + Tiled (mapa 2D), Excalidraw/tldraw (pizarra integrada).
- **Tiempo real y terceros (Free Tier):** LiveKit Cloud (WebRTC: audio, video, pantalla, chat), Google Calendar API (OAuth 2.0), Resend/SMTP (correos), Groq Whisper + Gemini API (transcripción y minutas).
- **Calidad y CI:** `ruff`, `mypy --strict`, `pytest`, `import-linter`, ESLint, `pre-commit` y GitHub Actions.

## 4. Principios técnicos irrenunciables
1. **Arquitectura modular / hexagonal en backend:** Separa el dominio (reglas de negocio puras) de la infraestructura (base de datos, APIs externas, FastAPI).
2. **Data-First:** Toda acción clave (presencia, zonas, reuniones, RSVP) debe emitir eventos estructurados hacia `telemetry.events` mediante escritura en lotes sin afectar la latencia del usuario.
3. **Zonas horarias:** Guarda y procesa todas las fechas/horas en **UTC** en backend y base de datos; convierte a hora local únicamente en la interfaz.
4. **Privacidad y ética por diseño:**
   - Consentimiento explícito antes de grabar audio para minutas.
   - Vista de equipo en analítica protegida por **k-anonimato (mínimo 5 personas)**.
   - Detección temprana de burnout con **opt-in / opt-out** (`ml.consents`), comparando al usuario solo contra su propia línea base histórica, alertas privadas primero para el usuario y aviso explícito de que **no es una herramienta clínica ni diagnóstica**.
5. **Seguridad:** Jamás hardcodear credenciales, tokens o claves API. Todo secreto vive en `.env` (ignorado por Git) y se documenta con valores de ejemplo en `.env.example`.

## 5. Flujo de trabajo y convenciones
- **Fases secuenciales (Fase 0 a Fase 12):** No avances a la siguiente fase hasta cumplir el criterio de "terminado" de la fase actual.
- **Conventional Commits:** Usa prefijos claros (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`).
- **Alcance acotado:** No modifiques archivos ni refactorices módulos que estén fuera de la tarea solicitada.
