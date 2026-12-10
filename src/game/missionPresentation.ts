import type { Scenario, ScenarioOption } from '../types/scenario'

export type Outcome = ScenarioOption['score']
export type MissionKind = 'messenger' | 'mail' | 'shop' | 'call' | 'scanner'
type OptionCopy = Pick<ScenarioOption, 'label' | 'feedback'>

type Presentation = {
  kind: MissionKind
  title: string
  channelLabel: string
  options?: Record<Outcome, OptionCopy>
}

export const missionPresentations: Partial<Record<number, Presentation>> = {
  1: { kind: 'messenger', title: 'El familiar desconocido', channelLabel: 'Mensajería' },
  2: {
    kind: 'mail', title: 'La alerta bancaria', channelLabel: 'Correo',
    options: {
      100: { label: 'Consultar el buzón oficial', feedback: 'Verificaste la alerta por un canal independiente. El buzón oficial de la simulación no tenía alertas pendientes.' },
      50: { label: 'Denunciar el correo', feedback: 'Denunciar el correo evita abrir el enlace. Si necesitas comprobar el estado de la cuenta, visita el canal oficial por tu cuenta.' },
      0: { label: 'Confirmar la solicitud ficticia', feedback: 'La página de la simulación venía del propio correo. Comprueba las alertas en la aplicación oficial antes de aceptar solicitudes.' },
    },
  },
  3: {
    kind: 'shop', title: 'La compra fraudulenta', channelLabel: 'Tienda',
    options: {
      100: { label: 'Descartar tras verificar el anuncio', feedback: 'Revisaste el perfil y las opiniones. El vendedor es reciente y las reseñas no acreditan compras, así que evitaste un anticipo fuera de la tienda.' },
      50: { label: 'Salir de la tienda', feedback: 'Salir evita el anticipo. Revisar al vendedor y las opiniones también ayuda a reconocer señales en futuros anuncios.' },
      0: { label: 'Confirmar anticipo simulado', feedback: 'El anticipo solicitado por el vendedor estaba fuera del pago protegido. Conserva la conversación y usa medios de pago con protección dentro de la plataforma.' },
    },
  },
  4: {
    kind: 'call', title: 'La llamada fraudulenta', channelLabel: 'Llamada',
    options: {
      100: { label: 'Verificar con la central y cerrar', feedback: 'Terminaste la llamada y consultaste por un canal independiente. La central ficticia no tenía registro del supuesto premio.' },
      50: { label: 'Finalizar sin compartir datos', feedback: 'Rechazar o colgar es seguro. Si la llamada pudiera ser legítima, confirma el motivo desde un número que ya conozcas.' },
      0: { label: 'Autorizar datos ficticios', feedback: 'Autorizaste datos ficticios en una llamada sin verificar. Un supuesto premio y la urgencia tampoco prueban quién llama.' },
    },
  },
  5: {
    kind: 'scanner', title: 'El código QR', channelLabel: 'Escáner',
    options: {
      100: { label: 'Usar el canal oficial', feedback: 'Inspeccionaste el destino y comprobaste el destinatario por una vía independiente. Evitaste autorizar el pago desde el QR.' },
      50: { label: 'Cancelar el escaneo', feedback: 'Cancelar evita el cobro. Si necesitas completar el trámite, confirma el destino mediante el canal oficial.' },
      0: { label: 'Autorizar pago ficticio', feedback: 'El QR de la simulación dirigía a un destino distinto del servicio original. Verifica destinatario y canal antes de pagar.' },
    },
  },
}

export function presentMission(scenario: Scenario): Scenario {
  const presentation = missionPresentations[scenario.position]
  if (!presentation) return scenario

  return {
    ...scenario,
    title: presentation.title,
    options: scenario.options.map(option => ({ ...option, ...presentation.options?.[option.score] })),
  }
}
