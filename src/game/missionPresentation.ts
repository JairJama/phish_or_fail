import type { Scenario, ScenarioOption } from '../types/scenario'

export type Outcome = ScenarioOption['score']
type OptionCopy = Pick<ScenarioOption, 'label' | 'feedback'>

type Presentation = {
  kind: 'messenger' | 'mail' | 'shop' | 'call' | 'scanner'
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
