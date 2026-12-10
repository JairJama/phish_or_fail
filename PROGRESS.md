# Estado del proyecto

## Fase 2 · Catálogo en Supabase

- **10 de diciembre de 2026.** Apliqué `supabase/schema.sql` y `supabase/seed.sql` al proyecto `phish_or_fail` tras la aprobación. La tabla `public.scenarios` tiene RLS activo y permite únicamente lectura al rol `anon`.
- **Verificación.** `npm run build` pasó. PostgreSQL local aplicó ambos scripts dos veces sin duplicados. `npm run test:catalog` leyó cinco registros ordenados y 15 opciones en Supabase con la clave publicable, sin sesión. POST, PATCH y DELETE devolvieron HTTP 401 con código PostgreSQL `42501`.
- **Archivos.** Esquema y semillas en `supabase/`, cliente tipado en `src/lib/supabase.ts`, tipos en `src/types/scenario.ts` y comprobación remota en `supabase/check-catalog.mjs`.
- **Siguiente paso.** Implementar inicio y centro de control en la fase 3 autorizada. El código de la fase 2 permanece en el repositorio local hasta que se apruebe su publicación.

## Fase 1 · Base y despliegue

- **Fase 1 (00–10), 10 de diciembre de 2026.** Base publicada y verificada en producción.
- **Cambios.** Base Vue, Vite, TypeScript, Tailwind y Lucide, pantalla inicial en español, archivo de bloqueo npm y plantilla de variables. Plan, documento maestro e instrucciones actualizados para acceso directo, catálogo en Supabase e historial en el navegador.
- **Verificación local.** `npm ci` y `npm run build` completados. Edge abrió la compilación en 320×640, 390×844 y 1440×900 con HTTP 200, sin errores de consola ni desbordamiento horizontal. Documento maestro renderizado y revisado en diez páginas.
- **Vercel.** [Producción](https://phish-or-fail.vercel.app/) en estado `READY` para el commit `124e0ed` de `main`. Edge confirmó la pantalla inicial en 320×640, 390×844 y 1440×900 con HTTP 200, sin errores de consola ni desbordamiento horizontal.
- **Git.** `e3dfea4` (`docs: revise hackathon work plan`) y `124e0ed` (`chore: bootstrap Vue game`) publicados en `origin/main` tras aprobación. `npm run build` pasó antes del push. Solo `.env.example` está versionado.
- **Supabase.** El usuario preparó las variables locales para la integración de la fase 2.

## Registro de fase (actualizar al finalizar)
- Fecha y fase:
- Archivos modificados:
- Qué funciona y cómo se comprobó:
- Pruebas/build (resultado real):
- SQL aplicado / acciones manuales pendientes:
- Problemas pendientes:
- Commit propuesto / hash si confirmado:
- Próximo paso:

No incluir contraseñas, tokens ni claves secretas.
