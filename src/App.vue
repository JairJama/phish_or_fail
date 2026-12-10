<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { ShieldCheck } from 'lucide-vue-next'
import ControlView from './views/ControlView.vue'
import GameView from './views/GameView.vue'
import StartView from './views/StartView.vue'
import type { Scenario } from './types/scenario'

const selectedScenario = shallowRef<Scenario | null>(null)
const screen = ref(readScreen())
const main = ref<HTMLElement | null>(null)

function readScreen(): 'start' | 'control' | 'mission' {
  if (window.location.hash === '#mision') return selectedScenario.value ? 'mission' : 'control'
  return window.location.hash === '#control' ? 'control' : 'start'
}

async function syncScreen() {
  if (window.location.hash === '#mision' && !selectedScenario.value) {
    window.history.replaceState(null, '', '#control')
  }
  const nextScreen = readScreen()
  if (screen.value === nextScreen) return

  screen.value = nextScreen
  await nextTick()
  main.value?.querySelector('h1')?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

function startMission(scenario: Scenario) {
  selectedScenario.value = scenario
  window.location.hash = '#mision'
}

onMounted(() => {
  window.addEventListener('hashchange', syncScreen)
  void syncScreen()
})
onUnmounted(() => window.removeEventListener('hashchange', syncScreen))
</script>

<template>
  <div class="game-shell">
    <header class="game-header">
      <a class="game-brand" href="#inicio">
        <ShieldCheck :size="23" aria-hidden="true" />
        <span>Phish or Fail</span>
      </a>
      <span class="game-mode">Simulación educativa</span>
    </header>

    <main ref="main">
      <ControlView v-if="screen === 'control'" @start="startMission" />
      <GameView v-else-if="screen === 'mission' && selectedScenario" :scenario="selectedScenario" />
      <StartView v-else />
    </main>
  </div>
</template>
