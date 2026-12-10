# PHISH OR FAIL — instrucciones del proyecto

## Propósito y restricciones
Desarrollar, con un presupuesto de 90 minutos, un simulador educativo de supervivencia digital contextualizado para Ecuador. El jugador toma decisiones ante casos ficticios y recibe consecuencias y explicaciones. Usar Supabase Database para el catálogo de misiones. Codex solo actúa como agente de desarrollo. No agregar detección de fraude real, inicio de sesión, IA en ejecución, APIs externas, backend propio, pagos, enlaces fraudulentos funcionales ni marcas bancarias reales.

## Stack y arquitectura
- Vue 3, Vite, TypeScript, Tailwind CSS, lucide-vue-next, @supabase/supabase-js.
- CSS nativo para animaciones; navegación simple por estado o hash.
- GitHub y Vercel: rama main de producción; ejecutar `npm run build` antes de cada push. No hacer commit/push ni aplicar cambios remotos sin revisión del usuario.
- `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env.local` (ignorado por Git) y Vercel; `.env.example` sin valores reales. Nunca utilizar secret key/service_role en frontend.
- `src/lib/supabase.ts`, `src/game/engine.ts`, `src/types/`, `src/components/`, `src/views/`, `supabase/schema.sql`, `supabase/seed.sql`.

## MVP y criterios
Inicio, centro de control, cinco misiones, resultados e historial en el mismo navegador. Mostrar estados de carga, error y vacío. Confirmar el guardado solo cuando la escritura local tenga éxito. Evitar doble respuesta y doble guardado mediante ID estable por partida. Conservar el resultado en memoria si falla el guardado para permitir reintento.

## Mecánicas
- Inicio: $1000 ficticios, integridad 100, score 0.
- Cada misión: una decisión óptima (+100), otra prudente pero incompleta (+50, sin pérdidas), otra riesgosa (0 y consecuencias). Explicar que bloquear/reportar puede ser una respuesta segura. Los indicadores nunca bajan de 0. Cinco misiones; score 0–500. Rangos: 400–500 Guardián digital; 250–399 Superviviente; 0–249 Aprendiz.
- Misiones: familiar desconocido (verificar por número conocido; transferencia simulada -150/-25); alerta bancaria (abrir app oficial; compartir credenciales ficticias -300/-30); oferta laboral (verificar empresa; pagar inscripción -50/-15); premio (verificar fuente; entregar datos -0/-25); QR (verificar procedencia y canal oficial; pago no verificado -100/-20). Cada opción incluye explicación. No pedir datos reales ni navegar a enlaces externos sospechosos.
- Interfaz tipo centro de control y chat/SMS/correo ficticios; fondo #081116, panel #12232B, acento #3ECF8E, texto #EAF4F0, peligro #F87171. Responsive, controles por teclado, contraste, animaciones reducidas según preferencias.

## Datos y seguridad
- `scenarios` conserva `id` UUID como clave primaria, `position` INT única, `title` y `channel` como texto, y `messages` y `options` como JSONB. Cada opción incluye `label`, `score`, `money_loss`, `integrity_loss` y `feedback`.
- Habilitar RLS y conceder únicamente `SELECT` al rol `anon` para leer el catálogo público. Aplicar esquema y semillas desde el SQL Editor con scripts versionados.
- Calcular resultados en el cliente y guardar partidas terminadas en `localStorage`. Las partidas se consultan en el navegador donde se guardaron. Quedan fuera del MVP los perfiles, la sincronización y el ranking público.

## Plan de implementación
Seguir las ocho fases de `PLAN.md`, desde la inicialización y el primer despliegue hasta la demo. Consultar `DESIGN_REFERENCES.md` antes de las fases de interfaz y motor.

## Forma de trabajar
Implementar solo la fase solicitada. Antes de editar, revisar el repositorio y preservar los cambios del usuario. Mantener funciones simples y tipadas. Ejecutar el build y las pruebas disponibles. Reportar archivos cambiados, resultados, bloqueos, acciones manuales y propuesta de commit por funcionalidad. Probar que un visitante puede leer el catálogo y que sus escrituras se rechazan. Comprobar una decisión óptima, parcial y riesgosa, los cinco niveles y la recuperación del historial tras recargar. Si falla un servicio, mostrar el error y conservar el último incremento estable.

## Continuidad entre sesiones
Antes de cada fase, leer README.md, PLAN.md y PROGRESS.md. Consultar PROMPTS.md para las tareas. Al terminar, actualizar PROGRESS.md con cambios reales, pruebas, acciones manuales, bloqueos y siguiente paso; no marcar como realizado lo no verificado. El usuario aprueba cada commit y push. No iniciar la siguiente fase sin autorización.
