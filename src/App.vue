<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { ShieldCheck } from 'lucide-vue-next'
import ControlView from './views/ControlView.vue'
import StartView from './views/StartView.vue'

const isControl = ref(window.location.hash === '#control')
const main = ref<HTMLElement | null>(null)

async function syncScreen() {
  const nextScreen = window.location.hash === '#control'
  if (isControl.value === nextScreen) return

  isControl.value = nextScreen
  await nextTick()
  main.value?.querySelector('h1')?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

onMounted(() => window.addEventListener('hashchange', syncScreen))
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
      <ControlView v-if="isControl" />
      <StartView v-else />
    </main>
  </div>
</template>
