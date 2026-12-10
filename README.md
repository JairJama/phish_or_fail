# Phish or Fail — Detecta. Decide. Sobrevive.

## Contexto y propósito
La idea nace de investigar problemas de Ecuador que el software pueda mitigar y escoger una propuesta que pueda desarrollarse en 90 minutos con Supabase Database y Codex. Las estafas digitales y la ingeniería social pueden afectar a personas de cualquier edad. El proyecto busca practicar decisiones seguras antes de afrontar situaciones reales. No detecta fraudes reales ni ofrece garantías de protección.

En vez de un cuestionario binario, el jugador explora un centro de control y conversaciones ficticias (chat, SMS, correo), elige acciones y observa consecuencias sobre dinero ficticio e integridad digital. Cada decisión explica la señal de alerta y la conducta recomendada. Los escenarios están adaptados a Ecuador, sin marcas reales ni enlaces funcionales.

## Objetivo y evaluación
Facilitar el aprendizaje práctico y medible de hábitos de seguridad: verificar identidades por canales conocidos, desconfiar de pagos anticipados, proteger credenciales y comprobar fuentes. Evaluar el prototipo mediante finalización de partidas, decisiones correctas y pruebas de usabilidad. Un estudio antes/después sería necesario para demostrar aprendizaje y no solo desempeño en el juego. No afirmar que se ha reducido la incidencia de fraudes.

## Alcance acordado
El juego abre directamente en la pantalla inicial. El jugador pasa al centro de control, recorre cinco misiones (familiar desconocido, alerta bancaria, oferta laboral, premio y QR) y consulta sus resultados e historial en el mismo navegador. Cada misión ofrece tres opciones. La partida empieza con $1000 ficticios, integridad 100 y cero puntos, con un máximo de 500. Las reglas completas están en `AGENTS.md`.

## Stack
Vue 3, Vite, TypeScript, Tailwind CSS y Lucide Vue. Supabase Database guarda el catálogo de misiones. GitHub y Vercel gestionan el despliegue y Codex asiste con el desarrollo. Consultar `PLAN.md`, `PROGRESS.md` y `PROMPTS.md`.

## Ejecutar localmente

Con Node.js 22.12 o superior, ejecutar `npm ci` y `npm run dev`. Usar `npm run build` para comprobar TypeScript y compilar a `dist`, y `npm run preview` para abrir esa compilación. La pantalla inicial de la fase 1 funciona sin variables de Supabase.

## Catálogo en Supabase

Ejecutar `supabase/schema.sql` y luego `supabase/seed.sql` en el SQL Editor del proyecto. Configurar `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env` o `.env.local`. Con `npm run test:catalog` se comprueba contra ese proyecto que las cinco misiones se leen sin sesión y que las operaciones de escritura se rechazan.

## Fuentes de apoyo y validación
- Ministerio de Telecomunicaciones de Ecuador: https://www.telecomunicaciones.gob.ec/ (alertas y orientación sobre fraude digital; verificar publicación específica antes de citar cifras).
- Fiscalía General del Estado: https://www.fiscalia.gob.ec/ (estadísticas delictivas; comprobar alcance, fecha y definición antes de citar).
- Supabase: https://supabase.com/docs
- Vercel: https://vercel.com/docs
- Codex: https://developers.openai.com/codex/guides/agents-md

El documento maestro Word contiene la justificación ampliada y el plan de trabajo. La dirección visual está en `DESIGN_REFERENCES.md`.
