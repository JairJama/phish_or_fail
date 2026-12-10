import assert from 'node:assert/strict'
import { createServer, loadEnv } from 'vite'

const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false },
})

try {
  const { loadScenarios } = await server.ssrLoadModule('/src/lib/supabase.ts')
  const scenarios = await loadScenarios()
  const expected = [
    ['El familiar desconocido', 'chat', 150, 25],
    ['La alerta bancaria', 'sms', 300, 30],
    ['La oferta laboral', 'chat', 50, 15],
    ['El premio inesperado', 'correo', 0, 25],
    ['El código QR', 'pantalla', 100, 20],
  ]

  assert.equal(scenarios.length, expected.length)
  for (const [index, scenario] of scenarios.entries()) {
    const [title, channel, moneyLoss, integrityLoss] = expected[index]
    assert.deepEqual([scenario.position, scenario.title, scenario.channel], [index + 1, title, channel])
    assert.ok(scenario.messages.length > 0)
    assert.ok(scenario.messages.every(({ sender, text }) => sender && text))
    assert.deepEqual(scenario.options.map(({ score }) => score).sort((a, b) => a - b), [0, 50, 100])
    for (const option of scenario.options) {
      assert.ok(option.label && option.feedback)
      assert.equal(option.money_loss, option.score === 0 ? moneyLoss : 0)
      assert.equal(option.integrity_loss, option.score === 0 ? integrityLoss : 0)
    }
  }
  console.log('Lectura sin sesión: cinco misiones ordenadas y 15 opciones verificadas.')

  const env = loadEnv(server.config.mode, server.config.envDir)
  const endpoint = new URL('/rest/v1/scenarios', env.VITE_SUPABASE_URL)
  const unusedId = '00000000-0000-0000-0000-000000000000'
  const unusedRow = new URL(`?id=eq.${unusedId}`, endpoint)
  const headers = { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' }
  // El INSERT usa un ID existente. UPDATE y DELETE apuntan a un ID ausente.
  const requests = [
    ['POST', endpoint, JSON.stringify(scenarios[0])],
    ['PATCH', unusedRow, JSON.stringify({ title: 'Comprobación de permisos' })],
    ['DELETE', unusedRow, undefined],
  ]

  for (const [method, url, body] of requests) {
    const response = await fetch(url, { method, headers, body, signal: AbortSignal.timeout(10_000) })
    assert.ok([401, 403].includes(response.status), `${method} devolvió HTTP ${response.status}`)
    assert.equal((await response.json()).code, '42501', `${method} debe fallar por permisos`)
    console.log(`${method}: denegado por PostgreSQL (HTTP ${response.status}, 42501).`)
  }
} finally {
  await server.close()
}
