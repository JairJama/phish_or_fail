# PHISH OR FAIL — instrucciones del proyecto

## Propósito y restricciones
Construir en 90 minutos un simulador educativo de supervivencia digital contextualizado para Ecuador. No es un detector de phishing real. El jugador toma decisiones ante casos ficticios y recibe consecuencias y explicaciones. Usar Supabase Auth y PostgreSQL de forma real; Codex solo como agente de desarrollo. No agregar IA en ejecución, APIs externas, backend propio, pagos, enlaces fraudulentos funcionales ni marcas bancarias reales.

## Stack y arquitectura
- Vue 3, Vite, TypeScript, Tailwind CSS, lucide-vue-next, @supabase/supabase-js.
- CSS nativo para animaciones; navegación simple por estado o hash.
- GitHub y Vercel: rama main de producción; ejecutar `npm run build` antes de cada push. No hacer commit/push ni aplicar cambios remotos sin revisión del usuario.
- `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env.local` (ignorado por Git) y Vercel; `.env.example` sin valores reales. Nunca utilizar secret key/service_role en frontend.
- `src/lib/supabase.ts`, `src/game/engine.ts`, `src/types/`, `src/components/`, `src/views/`, `supabase/schema.sql`, `supabase/seed.sql`.

## MVP y criterios
Inicio, registro/login/logout, centro de control, cinco misiones, resultados e historial privado. Sesión real persistente. Mostrar estados de carga, error y vacío. La aplicación no debe afirmar que guardó una partida si la escritura falla. Evitar doble respuesta y doble guardado mediante ID estable por partida. Conservar resultado en memoria si falla el guardado para permitir reintento. Ranking opcional solo tras completar el flujo obligatorio.

## Mecánicas
- Inicio: $1000 ficticios, integridad 100, score 0.
- Cada misión: una decisión óptima (+100), otra prudente pero incompleta (+50, sin pérdidas), otra riesgosa (0 y consecuencias). Explicar que bloquear/reportar puede ser una respuesta segura. Los indicadores nunca bajan de 0. Cinco misiones; score 0–500. Rangos: 400–500 Guardián digital; 250–399 Superviviente; 0–249 Aprendiz.
- Misiones: familiar desconocido (verificar por número conocido; transferencia simulada -150/-25); alerta bancaria (abrir app oficial; compartir credenciales ficticias -300/-30); oferta laboral (verificar empresa; pagar inscripción -50/-15); premio (verificar fuente; entregar datos -0/-25); QR (verificar procedencia y canal oficial; pago no verificado -100/-20). Cada opción incluye explicación. No pedir datos reales ni navegar a enlaces externos sospechosos.
- Interfaz tipo centro de control y chat/SMS/correo ficticios; fondo #081116, panel #12232B, acento #3ECF8E, texto #EAF4F0, peligro #F87171. Responsive, controles por teclado, contraste, animaciones reducidas según preferencias.

## Datos y seguridad
- profiles: user_id UUID PK/FK auth.users, alias TEXT. RLS: propietario puede leer, insertar y actualizar.
- scenarios: id UUID PK, position INT UNIQUE, title TEXT, channel TEXT, messages JSONB, options JSONB (label, score, money_loss, integrity_loss, feedback). RLS: usuarios autenticados solo leen. Semillas mediante SQL Editor, no desde el cliente.
- game_sessions: id UUID PK, user_id UUID FK auth.users, score INT 0–500, balance INT 0–1000, integrity INT 0–100, decisions JSONB, created_at TIMESTAMPTZ DEFAULT now(). RLS: propietario puede leer e insertar; no acceso a partidas ajenas. Constraints NOT NULL y rangos. Usar auth.uid() = user_id y políticas USING/WITH CHECK según operación. No desactivar RLS.
- El MVP calcula resultados en el cliente; no declarar ranking resistente a trampas. Ranking público solo opcional, mediante RPC de lectura limitada que devuelva alias y mejor puntuación, sin exponer correos o partidas. Validación de puntuación en servidor/RPC antes de usar en competencia real.

## Plan de implementación
1. 00–10: inicializar proyecto, build inicial, repo, Vercel y Supabase; usuario configura cuentas y despliegue.
2. 10–20: migración, datos semilla, Auth y RLS; usuario aplica SQL. Probar cuenta confirmada. Manejar confirmación de correo.
3. 20–30: inicio y estructura visual.
4. 30–50: motor del juego y navegación, indicadores, consecuencias, resultados.
5. 50–60: completar catálogo de cinco misiones.
6. 60–70: persistencia e historial; ranking solo si sobra tiempo.
7. 70–80: probar flujo, permisos, diseño móvil; pulir.
8. 80–90: congelar cambios no críticos, verificar producción y preparar demo.

## Forma de trabajar
Implementar solo la fase solicitada. Antes de editar, revisar estado de repositorio y archivos existentes. No sobreescribir cambios del usuario. Mantener funciones simples y tipadas; sin dependencias innecesarias. Ejecutar build y pruebas disponibles; no inventar resultados. Reportar archivos cambiados, pruebas ejecutadas, bloqueos, acciones manuales y propuesta de commit. Priorizar funcionalidad y seguridad sobre efectos. Probar con dos cuentas que RLS aísla datos; comprobar una decisión óptima, parcial y riesgosa, los cinco niveles, recarga, guardado e historial. Si falla un servicio, mostrar error y conservar el último incremento estable; nunca simular integración exitosa.
