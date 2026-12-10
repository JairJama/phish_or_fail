# Prompts por fase

## Inicio — solo lectura
Lee AGENTS.md, README.md, PLAN.md y PROGRESS.md. Resume el propósito, restricciones, MVP, estado real del repositorio y la primera fase. No modifiques archivos ni ejecutes despliegues todavía.

## 1 — Inicialización
Ejecuta únicamente la fase 00–10. Inicializa Vue 3, Vite y TypeScript con Tailwind y Lucide. Añade una pantalla mínima, `.gitignore` y `.env.example`. Verifica el build y la pantalla en móvil y escritorio. Crea y conecta el proyecto de Vercel con `main`. Publica únicamente tras revisar el diff y recibir aprobación del push.

## 2 — Catálogo en Supabase Database
Ejecuta únicamente 10–20. Prepara SQL de esquema, permisos, RLS y semillas conforme a `AGENTS.md`. Configura el cliente de Supabase para leer con clave publicable. Indícame qué SQL aplicar. Verifica que la lectura pública funciona y que las escrituras del cliente se rechazan.

## 3 — Interfaz
Ejecuta únicamente 20–30. Implementa inicio y centro de control responsive y accesible. Sigue la estética de videojuego definida en `DESIGN_REFERENCES.md` y permite entrar directamente desde el inicio.

## 4 — Motor
Ejecuta únicamente 30–50. Implementa motor tipado, chat ficticio, tres decisiones, saldo/integridad/puntuación, explicación, avance y resultados. Evita doble respuesta. Prueba los tres tipos de decisión y límites.

## 5 — Misiones
Ejecuta únicamente 50–60. Completa las cinco misiones del catálogo. Usa los datos de Supabase, sin enlaces reales ni marcas bancarias. Verifica recorrido completo y feedback.

## 6 — Historial local
Ejecuta únicamente 60–70. Guarda partidas terminadas en `localStorage` con ID estable. Verifica que el historial reaparece tras recargar y que un reintento no duplica una partida. Si falla el guardado, conserva el resultado y ofrece reintentar.

## 7 — Pruebas
Ejecuta únicamente 70–80. Prueba las cinco misiones, los tres tipos de decisión, el build, los errores, móvil, teclado, recarga, permisos del catálogo e historial local. Corrige fallos críticos dentro del alcance.

## 8 — Cierre
Ejecuta únicamente 80–90. Congela nuevas funcionalidades, verifica producción y prepara instrucciones para demo de 2 minutos. No declares pruebas que no ejecutaste.

## Cierre común de cada fase
Actualiza `PROGRESS.md` con resultados reales, archivos, bloqueos, acciones manuales y siguiente fase. Ejecuta `npm run build`. Presenta los diffs y separa los commits por funcionalidad. Solicita revisión y aprobación de cada commit y push.

## Recuperar una sesión
Lee AGENTS.md, README.md, PLAN.md, PROGRESS.md y PROMPTS.md. Inspecciona git status, últimos commits y archivos existentes. Contrasta el progreso registrado con el código. Dime el siguiente paso concreto; no repitas tareas completas ni sobrescribas cambios. Continúa solo la fase que yo confirme.
