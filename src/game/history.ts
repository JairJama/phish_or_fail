import type { Resources } from './engine'

const gameKeyPrefix = 'phish-or-fail.history.v1.'

export type SavedGame = {
  id: string
  completedAt: string
  resources: Resources
  decisions: {
    missionTitle: string
    choice: string
    points: number
    feedback: string
  }[]
}

export function saveGame(game: SavedGame) {
  window.localStorage.setItem(gameKeyPrefix + game.id, JSON.stringify(game))
}

function readGame(raw: string | null): SavedGame | null {
  if (!raw) return null

  try {
    const game = JSON.parse(raw) as SavedGame | null
    if (game && typeof game.id === 'string' && typeof game.completedAt === 'string' &&
      Number.isFinite(Date.parse(game.completedAt)) &&
      Number.isFinite(game.resources?.balance) && Number.isFinite(game.resources?.integrity) &&
      Number.isFinite(game.resources?.score) && Array.isArray(game.decisions) &&
      game.decisions.every((decision) => decision && typeof decision.missionTitle === 'string' &&
        typeof decision.choice === 'string' && Number.isFinite(decision.points) &&
        typeof decision.feedback === 'string')) return game
  } catch {
    // Un registro local inválido no impide consultar las demás partidas.
  }

  return null
}

export function loadHistory(): SavedGame[] {
  const storage = window.localStorage
  const games: SavedGame[] = []

  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index)
    if (!key?.startsWith(gameKeyPrefix)) continue

    const game = readGame(storage.getItem(key))
    if (game && key === gameKeyPrefix + game.id) games.push(game)
  }

  return games.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))
}
