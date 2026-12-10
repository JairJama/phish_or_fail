<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { ShieldCheck } from 'lucide-vue-next'
import ControlView from './views/ControlView.vue'
import GameView from './views/GameView.vue'
import HistoryView from './views/HistoryView.vue'
import StartView from './views/StartView.vue'
import type { GameMissions } from './game/engine'

const activeMissions = shallowRef<GameMissions | null>(null)
const screen = ref(readScreen())
const main = ref<HTMLElement | null>(null)

function readScreen(): 'start' | 'control' | 'mission' | 'history' {
  if (window.location.hash === '#mision') return activeMissions.value ? 'mission' : 'control'
  if (window.location.hash === '#historial') return 'history'
  return window.location.hash === '#control' ? 'control' : 'start'
}

async function syncScreen() {
  if (window.location.hash === '#mision' && !activeMissions.value) {
    window.history.replaceState(null, '', '#control')
  }
  const nextScreen = readScreen()
  if (screen.value === nextScreen) return

  screen.value = nextScreen
  await nextTick()
  main.value?.querySelector('h1')?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

function startGame(missions: GameMissions) {
  activeMissions.value = missions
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
      <ControlView v-if="screen === 'control'" @start="startGame" />
      <GameView v-else-if="screen === 'mission' && activeMissions" :missions="activeMissions" />
      <HistoryView v-else-if="screen === 'history'" />
      <StartView v-else />
    </main>
  </div>
</template>
