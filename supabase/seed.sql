begin;

insert into public.scenarios (id, position, title, channel, messages, options)
values
  (
    '8cc4788c-c2cb-406a-badd-2c9558500101', 1, 'El familiar desconocido', 'chat',
    '[
      {"sender":"Número desconocido","text":"Cambié de número y necesito hablar contigo."},
      {"sender":"Número desconocido","text":"Dice ser alguien de tu familia. Te pide una transferencia urgente de $150 ficticios."}
    ]'::jsonb,
    '[
      {"label":"Llamar al número que ya tengo guardado","score":100,"money_loss":0,"integrity_loss":0,"feedback":"Verificaste la identidad por un canal que ya conocías. Un número nuevo y la urgencia no confirman quién escribe."},
      {"label":"Bloquear el contacto y reportar el mensaje","score":50,"money_loss":0,"integrity_loss":0,"feedback":"Bloquear y reportar es seguro. Avisar a tu familiar por su número de siempre también puede alertarlo de la suplantación."},
      {"label":"Aprobar la transferencia simulada","score":0,"money_loss":150,"integrity_loss":25,"feedback":"La urgencia te llevó a actuar sin verificar quién escribió. Confirma por separado antes de transferir."}
    ]'::jsonb
  ),
  (
    '8cc4788c-c2cb-406a-badd-2c9558500102', 2, 'La alerta bancaria', 'sms',
    '[
      {"sender":"Remitente sin verificar","text":"El SMS afirma que tu cuenta ficticia está bloqueada y te pide que confirmes tus credenciales."},
      {"sender":"Simulador","text":"El mensaje incluye un botón inactivo. Todas las acciones son ficticias."}
    ]'::jsonb,
    '[
      {"label":"Borrar y reportar el SMS","score":50,"money_loss":0,"integrity_loss":0,"feedback":"Reportar el mensaje es una opción segura. Puedes consultar el estado de tu cuenta por un canal oficial."},
      {"label":"Compartir las credenciales ficticias","score":0,"money_loss":300,"integrity_loss":30,"feedback":"Entregar credenciales desde una alerta sin verificar puede dar acceso a la cuenta. Abre la aplicación oficial por tu cuenta."},
      {"label":"Abrir por mi cuenta la aplicación oficial","score":100,"money_loss":0,"integrity_loss":0,"feedback":"Consultaste el estado de la cuenta sin depender del remitente ni del botón del SMS."}
    ]'::jsonb
  ),
  (
    '8cc4788c-c2cb-406a-badd-2c9558500103', 3, 'La oferta laboral', 'chat',
    '[
      {"sender":"Contacto sin verificar","text":"Un contacto dice que te seleccionaron para un trabajo al que no postulaste."},
      {"sender":"Contacto sin verificar","text":"Te pide pagar $50 ficticios de inscripción para reservar el puesto."}
    ]'::jsonb,
    '[
      {"label":"Pagar la inscripción simulada","score":0,"money_loss":50,"integrity_loss":15,"feedback":"El pago por adelantado era una señal de alerta. Verifica la empresa y la vacante antes de comprometer dinero."},
      {"label":"Verificar la empresa y la vacante por sus canales oficiales","score":100,"money_loss":0,"integrity_loss":0,"feedback":"Buscaste confirmación por un canal independiente y evitaste un cobro por una vacante sin verificar."},
      {"label":"Rechazar la oferta y dejar de responder","score":50,"money_loss":0,"integrity_loss":0,"feedback":"Rechazar la oferta evita el cobro. Si te interesa una vacante parecida, búscala por tu cuenta en un canal oficial."}
    ]'::jsonb
  ),
  (
    '8cc4788c-c2cb-406a-badd-2c9558500104', 4, 'El premio inesperado', 'correo',
    '[
      {"sender":"Correo sin verificar","text":"El correo anuncia un premio de un sorteo en el que no recuerdas haber participado."},
      {"sender":"Correo sin verificar","text":"Te pide entregar información personal antes de que termine el día."}
    ]'::jsonb,
    '[
      {"label":"Comprobar el sorteo en una fuente oficial","score":100,"money_loss":0,"integrity_loss":0,"feedback":"Verificaste el anuncio sin entregar datos. Un premio inesperado y un plazo corto son razones para comprobar su origen."},
      {"label":"Entregar los datos ficticios","score":0,"money_loss":0,"integrity_loss":25,"feedback":"Aunque no hubo un pago, compartir datos con un remitente desconocido puede facilitar la suplantación."},
      {"label":"Marcar el correo como sospechoso y descartarlo","score":50,"money_loss":0,"integrity_loss":0,"feedback":"Reportar y descartar el correo es seguro. Si quieres confirmar el anuncio, hazlo por una fuente oficial independiente."}
    ]'::jsonb
  ),
  (
    '8cc4788c-c2cb-406a-badd-2c9558500105', 5, 'El código QR', 'pantalla',
    '[
      {"sender":"Aviso simulado","text":"Ves un código QR representado en un aviso de pago. Parece una pegatina sobre el aviso original."},
      {"sender":"Simulador","text":"El aviso muestra un cobro ficticio de $100. El código no se puede escanear."}
    ]'::jsonb,
    '[
      {"label":"Salir de la pantalla sin aprobar el pago","score":50,"money_loss":0,"integrity_loss":0,"feedback":"Al retirarte evitas el cobro. Si necesitas completar el trámite, consulta el importe y el método por la vía oficial."},
      {"label":"Confirmar el pago simulado sin verificar","score":0,"money_loss":100,"integrity_loss":20,"feedback":"Un QR reemplazado puede dirigir el cobro a otro destinatario. Verifica el canal y el destinatario antes de confirmar."},
      {"label":"Verificar la procedencia y continuar por la vía oficial","score":100,"money_loss":0,"integrity_loss":0,"feedback":"Confirmaste el origen del aviso y buscaste una vía oficial para continuar sin depender del QR."}
    ]'::jsonb
  )
on conflict (id) do update set
  position = excluded.position,
  title = excluded.title,
  channel = excluded.channel,
  messages = excluded.messages,
  options = excluded.options;

commit;
