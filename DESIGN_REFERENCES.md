# Phish or Fail — referencias de diseño y experiencia

Complemento de AGENTS.md, README.md y PLAN.md. Leer antes de diseñar la interfaz (fase 3) y el motor de juego (fase 4). No sustituye el alcance ni las reglas del proyecto; si hay conflicto, prevalece AGENTS.md. Las referencias son inspiración, no plantillas que deban copiarse.

## 1. Referencias y qué tomar de cada una

| Referencia | Enlace | Aplicación en Phish or Fail |
|---|---|---|
| SIMULACRA (Kaigan Games) | https://store.steampowered.com/app/712730/ | Teléfono simulado como espacio de juego, mensajes y notificaciones que construyen la situación. No copiar su historia, sus recursos gráficos ni su estética de terror. |
| Papers, Please (Lucas Pope) | https://papersplea.se/presskit/ | Decisiones con consecuencias visibles y acumulativas, revisión de información y tensión narrativa. No replicar su interfaz ni introducir presión temporal obligatoria. |
| Phishing Quiz (Google Jigsaw) | https://phishingquiz.withgoogle.com/?hl=es-419 | Referencia educativa adicional: detectar señales concretas y explicar por qué una conducta es segura. Diferenciarnos con recursos simulados, progresión y decisiones prácticas de tres opciones. |
| Estética propia: centro de operaciones de ciberseguridad | Especificación de este archivo | Fondo oscuro, verde menta, monoespaciado en indicadores, rejilla sutil y sensación de misión activa; no convertir el producto en un dashboard administrativo. |

No descargar recursos de terceros para incorporarlos al juego. Las marcas de chats, bancos y servicios son ficticias; los enlaces o QR de las misiones son representaciones inertes. Las referencias externas son opcionales para el agente: este documento contiene las decisiones necesarias aun sin acceso a Internet.

## 2. Identidad visual

- Nombre: PHISH OR FAIL. Lema: Detecta. Decide. Sobrevive.
- Mensaje central: Comete el error en el juego, no en la vida real.
- Fondo #081116; panel #12232B; acento #3ECF8E; texto #EAF4F0; peligro #F87171. Texto secundario claro con contraste suficiente.
- Títulos de misión y métricas con tipografía monoespaciada del sistema; texto de conversación con sans-serif legible. No depender de fuentes remotas.
- Iconos Lucide Vue; escudo como símbolo principal; rejilla tenue y brillo moderado. Usar CSS para entradas y variaciones de indicadores. Sin canvas, 3D, motor de juegos ni nuevas dependencias obligatorias.
- Textos en español. Diseño responsive y accesible: navegación por teclado, foco visible, etiquetas además de color, respeto de prefers-reduced-motion. No usar parpadeos intensos.

## 3. Pantallas y jerarquía

### Inicio
Pantalla inicial centrada con escudo, logotipo tipográfico, lema, breve contexto y botón Iniciar misión. El botón da acceso directo al centro de control. Explicar que toda pérdida es ficticia.

### Centro de control
Botón principal Nueva misión y acceso al historial de este navegador. Introducción breve al saldo inicial ($1000), integridad (100%) y puntuación (0/500). Evitar llenar la pantalla de gráficos sin utilidad.

### Misión: pantalla principal de la demo
En escritorio, cabecera con número de misión y métricas persistentes; a la izquierda, teléfono/chat/correo simulado; a la derecha, contexto y tres acciones. En móvil, métricas compactas, conversación, acciones y feedback apilados. Simular distintos canales con encabezados e iconos, reutilizando un único componente para ahorrar tiempo.

```text
+----------------------------------------------------------+
| PHISH OR FAIL       MISION 01/05       SALDO $1000       |
| Integridad 100% [==========]           PUNTOS 0/500      |
+-----------------------------+----------------------------+
| TELEFONO SIMULADO           | EL FAMILIAR DESCONOCIDO    |
| Numero desconocido          | ¿Como responderias?        |
| [Mensaje ficticio]          | [ Accion 1 ]               |
| [Mensaje ficticio]          | [ Accion 2 ]               |
| [Mensaje ficticio]          | [ Accion 3 ]               |
|                             | Feedback tras elegir      |
+-----------------------------+----------------------------+
| SIMULACION EDUCATIVA / SIN TRANSACCIONES REALES           |
+----------------------------------------------------------+
```

Al seleccionar una acción: bloquear las tres opciones, aplicar efectos una sola vez, mostrar el cambio de saldo/integridad, explicar la señal de alerta y ofrecer Siguiente misión. Usar texto como «Amenaza neutralizada», «Decisión prudente» o «Decisión de riesgo» según las reglas. Nunca insinuar que bloquear/reportar es una acción peligrosa. No exigir que el jugador haga clic en un enlace o ingrese datos reales.

### Resultados e historial
Mostrar rango, puntuación, saldo final, pérdidas ficticias e integridad. Mostrar resumen por misión y hábitos recomendados. Botones Jugar otra vez y Ver historial. Confirmar guardado después de escribir en el navegador y ofrecer reintento si falla.

## 4. Orden de implementación visual

1. Inicio y estilo base (fase 3).
2. HUD con saldo, integridad, puntos y progreso; tarjeta de conversación y tres acciones (fase 4).
3. Feedback y pantalla final; comprobar que las consecuencias sean visibles y accesibles (fase 4).
4. Variantes chat/SMS/correo usando el mismo componente y datos de Supabase (fase 5).
5. Historial y refinamiento visual (fases 6 y 7).

Si el tiempo se reduce, eliminar brillos, animaciones elaboradas y sonidos para preservar las misiones, las consecuencias y el historial. Usar las referencias como inspiración para un juego original.

## 5. Criterios de aceptación visual y de experiencia

- La primera pantalla comunica el propósito educativo y se reconoce como un juego.
- El jugador entiende qué debe hacer sin un tutorial extenso.
- Las tres métricas son visibles durante cada misión y se actualizan al responder.
- Cada escenario presenta una situación cotidiana ficticia y una decisión con consecuencias explicadas.
- El resultado y el historial usan datos reales del prototipo, no estadísticas inventadas ni guardados simulados.
- El flujo completo funciona en pantalla móvil y escritorio; los controles son legibles y navegables con teclado.
- La aplicación tiene identidad propia y no copia activos, marcas ni interfaces exactas de las referencias.

## 6. Demostración a jueces

Abrir el juego y permitir que un juez elija una acción. Mostrar cómo cambia el estado ficticio y por qué. Terminar la partida y recargar el navegador para comprobar el registro en el historial local.
