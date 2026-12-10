<script setup lang="ts">
import { computed, nextTick, shallowRef, ref } from 'vue'
import { ArrowLeft, ArrowRight, History, RotateCcw } from 'lucide-vue-next'
import MissionDesktop from '../components/MissionDesktop.vue'
import ResourceStats from '../components/ResourceStats.vue'
import CallMission from '../components/missions/CallMission.vue'
import MailMission from '../components/missions/MailMission.vue'
import MessengerMission from '../components/missions/MessengerMission.vue'
import ScannerMission from '../components/missions/ScannerMission.vue'
import ShopMission from '../components/missions/ShopMission.vue'
import { advanceGame, chooseOption, createGame, rankForScore, STARTING_RESOURCES, type GameMissions } from '../game/engine'
import { saveGame, type SavedGame } from '../game/history'
import { missionPresentations, type Outcome } from '../game/missionPresentation'
import type { ScenarioOption } from '../types/scenario'
import '../styles/simulations.css'

const props = defineProps<{ missions: GameMissions }>()
const game = shallowRef(createGame(props.missions))
const view = ref<HTMLElement | null>(null)
const feedbackPanel = ref<HTMLElement | null>(null)
const feedbackHeading = ref<HTMLHeadingElement | null>(null)
const savedMessage = ref<HTMLParagraphElement | null>(null)
const saveStatus = ref<'saved' | 'error' | null>(null)
let completedGame: SavedGame | null = null
const mission = computed(() => game.value.missions[game.value.missionIndex])
const presentation = computed(() => missionPresentations[mission.value.position])
const decision = computed(() => game.value.decisions[game.value.missionIndex])
const outcomeLabels: Record<ScenarioOption['score'], string> = {
  100: 'Decisión óptima',
  50: 'Decisión prudente',
  0: 'Decisión de riesgo',
}

async function decide(outcome: Outcome) {
  const index = mission.value.options.findIndex(option => option.score === outcome)
  const answered = chooseOption(game.value, index)
  if (answered === game.value) return

  game.value = answered
  await nextTick()
  feedbackHeading.value?.focus({ preventScroll: true })
  feedbackPanel.value?.scrollIntoView({ block: 'nearest' })
}

async function advance() {
  const next = advanceGame(game.value)
  if (next === game.value) return

  game.value = next
  if (next.phase === 'complete') {
    completedGame = {
      id: crypto.randomUUID(),
      completedAt: new Date().toISOString(),
      resources: next.resources,
      decisions: next.decisions.map((review, index) => ({
        missionTitle: next.missions[index].title,
        choice: review.option.label,
        points: review.points,
        feedback: review.option.feedback,
      })),
    }
    saveCompletedGame()
  }
  await focusTitle()
}

function saveCompletedGame() {
  if (!completedGame) return

  try {
    saveGame(completedGame)
    saveStatus.value = 'saved'
  } catch {
    saveStatus.value = 'error'
  }
}

async function retrySave() {
  saveCompletedGame()
  await nextTick()
  savedMessage.value?.focus()
}

async function restart() {
  completedGame = null
  saveStatus.value = null
  game.value = createGame(game.value.missions)
  await focusTitle()
}

async function focusTitle() {
  await nextTick()
  view.value?.querySelector('h1')?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
</script>

<template>
  <section ref="view" class="game-view" aria-labelledby="mission-title">
    <template v-if="game.phase === 'complete'">
      <a class="back-action" href="#control"><ArrowLeft :size="17" aria-hidden="true" /> Centro de control</a>
      <div class="control-heading">
        <h1 id="mission-title" tabindex="-1">Partida completada</h1>
        <p class="result-rank">{{ rankForScore(game.resources.score) }}</p>
      </div>
      <ResourceStats :resources="game.resources" horizontal />
      <section class="result-panel" aria-labelledby="result-title">
        <h2 id="result-title">Tus decisiones</h2>
        <p>
          Pérdidas totales de ${{ STARTING_RESOURCES.balance - game.resources.balance }} de saldo ficticio
          y {{ STARTING_RESOURCES.integrity - game.resources.integrity }} puntos de integridad.
        </p>
        <p v-if="saveStatus === 'saved'" ref="savedMessage" class="save-notice" role="status" tabindex="-1">
          Partida guardada en este navegador.
        </p>
        <div v-else-if="saveStatus === 'error'" class="save-notice">
          <p class="save-error" role="alert">No se pudo guardar la partida. Puedes reintentar desde aquí.</p>
          <button class="retry-action" type="button" @click="retrySave">Reintentar guardado</button>
        </div>
        <div class="screen-actions">
          <button class="primary-action" type="button" @click="restart">
            Jugar otra vez
            <RotateCcw :size="18" aria-hidden="true" />
          </button>
          <a v-if="saveStatus === 'saved'" class="back-action" href="#historial">
            <History :size="17" aria-hidden="true" />
            Ver historial
          </a>
        </div>
        <ol class="result-list">
          <li v-for="(review, index) in game.decisions" :key="game.missions[index].id">
            <h3>{{ game.missions[index].title }}</h3>
            <p class="result-outcome" :class="{ 'feedback-risk': review.option.score === 0 }">
              {{ outcomeLabels[review.option.score] }} · +{{ review.points }} puntos
            </p>
            <p><strong>{{ review.option.label }}</strong></p>
            <p>{{ review.option.feedback }}</p>
          </li>
        </ol>
      </section>
    </template>

    <MissionDesktop
      v-else-if="presentation" :key="mission.id" :kind="presentation.kind"
      :mission-number="game.missionIndex + 1" :mission-count="game.missions.length" :resources="game.resources"
    >
      <template #application="{ app, openApp }">
        <MessengerMission v-if="presentation.kind === 'messenger'" :app="app" :mission="mission" :locked="!!decision" @open="openApp" @decide="decide" />
        <MailMission v-else-if="presentation.kind === 'mail'" :app="app" :locked="!!decision" @open="openApp" @decide="decide" />
        <ShopMission v-else-if="presentation.kind === 'shop'" :app="app" :locked="!!decision" @open="openApp" @decide="decide" />
        <CallMission v-else-if="presentation.kind === 'call'" :app="app" :locked="!!decision" @open="openApp" @decide="decide" />
        <ScannerMission v-else-if="presentation.kind === 'scanner'" :app="app" :locked="!!decision" @open="openApp" @decide="decide" />
      </template>
      <template #feedback>
        <section v-if="decision" ref="feedbackPanel" class="decision-panel decision-feedback" aria-labelledby="feedback-title">
          <h3 id="feedback-title" ref="feedbackHeading" :class="{ 'feedback-risk': decision.option.score === 0 }" tabindex="-1">
            {{ outcomeLabels[decision.option.score] }}
          </h3>
          <p>{{ decision.option.feedback }}</p>
          <ul class="decision-effects" aria-label="Consecuencias">
            <li>+{{ decision.points }} puntos</li>
            <li v-if="decision.balanceLoss">−${{ decision.balanceLoss }} de saldo</li>
            <li v-if="decision.integrityLoss">−{{ decision.integrityLoss }} de integridad</li>
            <li v-if="!decision.balanceLoss && !decision.integrityLoss">Sin pérdidas</li>
          </ul>
          <button class="primary-action" type="button" @click="advance">
            {{ game.missionIndex + 1 < game.missions.length ? 'Siguiente misión' : 'Ver resultados' }}
            <ArrowRight :size="18" aria-hidden="true" />
          </button>
        </section>
      </template>
    </MissionDesktop>
  </section>
</template>
