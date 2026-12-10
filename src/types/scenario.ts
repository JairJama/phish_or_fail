export type ScenarioMessage = {
  sender: string
  text: string
}

export type ScenarioOption = {
  label: string
  score: 0 | 50 | 100
  money_loss: number
  integrity_loss: number
  feedback: string
}

export type Scenario = {
  id: string
  position: number
  title: string
  channel: 'chat' | 'sms' | 'correo' | 'pantalla'
  messages: ScenarioMessage[]
  options: ScenarioOption[]
}
