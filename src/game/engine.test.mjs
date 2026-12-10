import assert from 'node:assert/strict'
import { test } from 'node:test'
import { advanceGame, chooseOption, createGame } from './engine.ts'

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
