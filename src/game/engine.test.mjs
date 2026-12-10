import assert from 'node:assert/strict'
import { test } from 'node:test'
import { advanceGame, chooseOption, createGame, rankForScore } from './engine.ts'

const scenario = {
  id: 'first',
  position: 1,
  title: 'Caso de práctica',
  channel: 'chat',
  messages: [],
  options: [
    { label: 'Verificar', score: 100, money_loss: 0, integrity_loss: 0, feedback: 'Verificado.' },
    { label: 'Reportar', score: 50, money_loss: 0, integrity_loss: 0, feedback: 'Prudente.' },
    { label: 'Confirmar', score: 0, money_loss: 150, integrity_loss: 25, feedback: 'Riesgoso.' },
  ],
}

test('las tres decisiones aplican sus consecuencias y conservan el estado anterior', () => {
  const initial = createGame([scenario])
  const expected = [
    { balance: 1000, integrity: 100, score: 100 },
    { balance: 1000, integrity: 100, score: 50 },
    { balance: 850, integrity: 75, score: 0 },
  ]

  for (const [index, resources] of expected.entries()) {
    const game = chooseOption(initial, index)
    assert.deepEqual(game.resources, resources)
    assert.equal(game.phase, 'feedback')
    assert.equal(game.decisions[0].option, scenario.options[index])
  }
  assert.deepEqual(initial.resources, { balance: 1000, integrity: 100, score: 0 })
  assert.deepEqual(initial.decisions, [])
})

test('una segunda respuesta y un avance prematuro dejan intacta la partida', () => {
  const initial = createGame([scenario])
  assert.equal(advanceGame(initial), initial)
  assert.equal(chooseOption(initial, 3), initial)
  const answered = chooseOption(initial, 2)
  assert.equal(chooseOption(answered, 0), answered)
  const complete = advanceGame(answered)
  assert.equal(complete.phase, 'complete')
  assert.equal(chooseOption(complete, 1), complete)
  assert.equal(advanceGame(complete), complete)
})

test('saldo e integridad llegan a cero y la puntuación se limita a 500', () => {
  const initial = createGame([scenario])
  const nearLimits = { ...initial, resources: { balance: 40, integrity: 12, score: 475 } }
  const risky = chooseOption(nearLimits, 2)
  assert.deepEqual(risky.resources, { balance: 0, integrity: 0, score: 475 })
  assert.equal(risky.decisions[0].balanceLoss, 40)
  assert.equal(risky.decisions[0].integrityLoss, 12)
  const optimal = chooseOption(nearLimits, 0)
  assert.equal(optimal.resources.score, 500)
  assert.equal(optimal.decisions[0].points, 25)
})

test('avanzar habilita una decisión nueva y finalizar conserva las anteriores', () => {
  const second = { ...scenario, id: 'second', position: 2 }
  const initial = createGame([scenario, second])
  const next = advanceGame(chooseOption(initial, 1))
  assert.equal(next.missionIndex, 1)
  assert.equal(next.phase, 'choosing')
  const final = advanceGame(chooseOption(next, 0))
  assert.equal(final.phase, 'complete')
  assert.equal(final.resources.score, 150)
  assert.equal(final.decisions.length, 2)
})

const missionLosses = [[150, 25], [300, 30], [50, 15], [0, 25], [100, 20]]
const missions = missionLosses.map(([moneyLoss, integrityLoss], index) => ({
  ...scenario,
  id: `mission-${index + 1}`,
  position: index + 1,
  options: [
    ...scenario.options.slice(0, 2),
    { ...scenario.options[2], money_loss: moneyLoss, integrity_loss: integrityLoss },
  ],
}))

for (const [label, choices, resources, rank, lastIntegrityLoss] of [
  ['óptimas', [0, 0, 0, 0, 0], { balance: 1000, integrity: 100, score: 500 }, 'Guardián digital', 0],
  ['mixtas', [0, 2, 1, 2, 0], { balance: 700, integrity: 45, score: 250 }, 'Superviviente', 0],
  ['riesgosas', [2, 2, 2, 2, 2], { balance: 400, integrity: 0, score: 0 }, 'Aprendiz', 5],
]) {
  test(`la partida acumula cinco decisiones ${label} y obtiene el rango correcto`, () => {
    let game = createGame(missions)

    for (const [index, choice] of choices.entries()) {
      assert.equal(game.missionIndex, index)
      assert.equal(game.phase, 'choosing')
      game = chooseOption(game, choice)
      assert.equal(game.phase, 'feedback')
      game = advanceGame(game)
    }

    assert.equal(game.phase, 'complete')
    assert.equal(game.decisions.length, missions.length)
    assert.deepEqual(game.resources, resources)
    assert.equal(rankForScore(game.resources.score), rank)
    assert.equal(game.decisions[4].integrityLoss, lastIntegrityLoss)
  })
}

test('los rangos cambian en 250 y 400 puntos', () => {
  assert.deepEqual([249, 250, 399, 400].map(rankForScore), [
    'Aprendiz', 'Superviviente', 'Superviviente', 'Guardián digital',
  ])
})
