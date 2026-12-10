<script setup lang="ts">
import { shallowRef } from 'vue'
import { ArrowLeft, CircleAlert } from 'lucide-vue-next'
import ResourceStats from '../components/ResourceStats.vue'
import { rankForScore } from '../game/engine'
import { loadHistory, type SavedGame } from '../game/history'

const history = shallowRef<SavedGame[] | null>(null)
const dateFormat = new Intl.DateTimeFormat('es-EC', { dateStyle: 'medium', timeStyle: 'short' })

function refreshHistory() {
  try {
    history.value = loadHistory()
  } catch {
    history.value = null
  }
}

refreshHistory()
</script>

<template>
  <section class="control-view" aria-labelledby="history-title">
    <a class="back-action" href="#control">
      <ArrowLeft :size="17" aria-hidden="true" />
      Centro de control
    </a>
    <div class="control-heading">
      <h1 id="history-title" tabindex="-1">Historial</h1>
      <p>Partidas guardadas en este navegador.</p>
    </div>

    <div v-if="history === null" class="result-panel">
      <p class="save-error" role="alert">
        <CircleAlert :size="18" aria-hidden="true" />
        No se pudo leer el historial local.
      </p>
      <button class="retry-action" type="button" @click="refreshHistory">Reintentar</button>
    </div>
    <p v-else-if="!history.length" class="result-panel" role="status">Todavía no hay partidas guardadas.</p>
    <ol v-else class="history-list">
      <li v-for="game in history" :key="game.id" class="result-panel">
        <div class="history-entry-heading">
          <h2>{{ rankForScore(game.resources.score) }}</h2>
          <time :datetime="game.completedAt">{{ dateFormat.format(new Date(game.completedAt)) }}</time>
        </div>
        <ResourceStats :resources="game.resources" horizontal />
        <details class="history-decisions">
          <summary>Ver decisiones</summary>
          <ol class="result-list">
            <li v-for="(decision, index) in game.decisions" :key="index">
              <h3>{{ decision.missionTitle }}</h3>
              <p class="result-outcome">+{{ decision.points }} puntos</p>
              <p><strong>{{ decision.choice }}</strong></p>
              <p>{{ decision.feedback }}</p>
            </li>
          </ol>
        </details>
      </li>
    </ol>
  </section>
</template>
