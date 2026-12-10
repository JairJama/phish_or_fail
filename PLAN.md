# Plan de desarrollo de 90 minutos

| Minutos | Entregable | Criterio de aceptación | Commit sugerido |
|---|---|---|---|
| 00–10 | Base Vue y despliegue con GitHub y Vercel | build correcto y pantalla inicial accesible | chore: bootstrap Vue game |
| 10–20 | Catálogo en Supabase Database | esquema y semillas aplicados, lectura pública y escrituras del cliente bloqueadas por permisos y RLS | feat: add Supabase mission catalog |
| 20–30 | Identidad visual y navegación | inicio y centro de control responsive | feat: add survival interface |
| 30–50 | Motor y resultados | una misión completa con tres decisiones, consecuencias, explicación y pantalla de resultados | feat: implement survival game engine |
| 50–60 | Cinco misiones | catálogo real de DB, recorrido completo, límites y puntuación | feat: add cybersecurity missions |
| 60–70 | Historial local | partidas terminadas disponibles después de recargar el mismo navegador, con reintento sin duplicados | feat: add local game history |
| 70–80 | Pruebas y pulido | cinco casos, tres tipos de decisión, permisos del catálogo, recarga, móvil, teclado y build | fix: verify gameplay and security |
| 80–90 | Demo y cierre | URL final, discurso y recorrido estable desde una ventana privada | fix: final production adjustments |

Los rangos indican minutos de desarrollo. Tras cada fase, revisar el diff, ejecutar `npm run build`, actualizar `PROGRESS.md` y someter a revisión commits separados por funcionalidad. Ejecutar nuevamente el build antes de un push aprobado y verificar el despliegue. Aplicar los cambios SQL por separado. Si falta tiempo, recortar sonido y efectos visuales. Solicitar autorización antes de iniciar la siguiente fase.
