import type { Scenario, ScenarioOption } from '../types/scenario'

export const STARTING_RESOURCES = { balance: 1000, integrity: 100, score: 0 } as const
export const MAX_SCORE = 500

export type Resources = {
  balance: number
  integrity: number
  score: number
}

type Decision = {
  optionIndex: number
  option: ScenarioOption
  balanceLoss: number
  integrityLoss: number
  points: number
}

type GameState = {
  missions: readonly [Scenario, ...Scenario[]]
  missionIndex: number
  phase: 'choosing' | 'feedback' | 'complete'
  resources: Resources
  decisions: readonly Decision[]
}

export function createGame(missions: GameState['missions']): GameState {
  return {
    missions,
    missionIndex: 0,
    phase: 'choosing',
    resources: { ...STARTING_RESOURCES },
    decisions: [],
  }
}

export function chooseOption(game: GameState, optionIndex: number): GameState {
  if (game.phase !== 'choosing') return game

  const option = game.missions[game.missionIndex].options[optionIndex]
  if (!option) return game

  const before = game.resources
  const balanceLoss = Math.min(before.balance, Math.max(0, option.money_loss))
  const integrityLoss = Math.min(before.integrity, Math.max(0, option.integrity_loss))
  const points = Math.min(MAX_SCORE - before.score, option.score)

  return {
    ...game,
    phase: 'feedback',
    resources: {
      balance: before.balance - balanceLoss,
      integrity: before.integrity - integrityLoss,
      score: before.score + points,
    },
    decisions: [...game.decisions, { optionIndex, option, balanceLoss, integrityLoss, points }],
  }
}

export function advanceGame(game: GameState): GameState {
  if (game.phase !== 'feedback') return game

  if (game.missionIndex === game.missions.length - 1) return { ...game, phase: 'complete' }

  return { ...game, missionIndex: game.missionIndex + 1, phase: 'choosing' }
}
