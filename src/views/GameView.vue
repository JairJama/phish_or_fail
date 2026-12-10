<script setup lang="ts">
import { computed, nextTick, shallowRef, ref } from 'vue'
import { ArrowLeft, ArrowRight, Check, MessageSquare, RotateCcw } from 'lucide-vue-next'
import ResourceStats from '../components/ResourceStats.vue'
import { advanceGame, chooseOption, createGame } from '../game/engine'
import type { Scenario, ScenarioOption } from '../types/scenario'

const props = defineProps<{ scenario: Scenario }>()
const game = shallowRef(createGame([props.scenario]))
const view = ref<HTMLElement | null>(null)
const feedbackHeading = ref<HTMLHeadingElement | null>(null)
const mission = computed(() => game.value.missions[game.value.missionIndex])
const decision = computed(() => game.value.decisions[game.value.missionIndex])
const scoreLimit = computed(() => game.value.missions.length * 100)
const outcomeLabels: Record<ScenarioOption['score'], string> = {
  100: 'Decisión óptima',
  50: 'Decisión prudente',
  0: 'Decisión de riesgo',
}

async function selectOption(index: number) {
  const answered = chooseOption(game.value, index)
  if (answered === game.value) return

  game.value = answered
  await nextTick()
  feedbackHeading.value?.focus()
}

async function advance() {
  const next = advanceGame(game.value)
  if (next === game.value) return

  game.value = next
  await focusTitle()
}

async function restart() {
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
    <a class="back-action" href="#control">
      <ArrowLeft :size="17" aria-hidden="true" />
      Centro de control
    </a>

    <template v-if="game.phase === 'complete'">
      <div class="control-heading">
        <h1 id="mission-title" tabindex="-1">Misión completada</h1>
        <p>{{ mission.title }}</p>
      </div>
      <ResourceStats :resources="game.resources" :score-limit="scoreLimit" horizontal />
      <section v-if="decision" class="result-panel" aria-labelledby="result-title">
        <h2 id="result-title">{{ outcomeLabels[decision.option.score] }}</h2>
        <p>{{ decision.option.feedback }}</p>
        <button class="primary-action" type="button" @click="restart">
          Repetir misión
          <RotateCcw :size="18" aria-hidden="true" />
        </button>
      </section>
    </template>

    <template v-else>
      <div class="control-heading">
        <h1 id="mission-title" tabindex="-1">{{ mission.title }}</h1>
        <p>Misión {{ game.missionIndex + 1 }} de {{ game.missions.length }}</p>
      </div>
      <ResourceStats :resources="game.resources" :score-limit="scoreLimit" horizontal />

      <div class="mission-layout">
        <section class="conversation-panel" aria-labelledby="conversation-title">
          <h2 id="conversation-title"><MessageSquare :size="17" aria-hidden="true" /> Chat simulado</h2>
          <ul class="mission-messages">
            <li v-for="(message, index) in mission.messages" :key="index">
              <p class="message-sender">{{ message.sender }}</p>
              <p>{{ message.text }}</p>
            </li>
          </ul>
        </section>

        <section class="decision-panel" aria-labelledby="decision-title">
          <h2 id="decision-title">¿Cómo responderías?</h2>
          <ul class="decision-list">
            <li v-for="(option, index) in mission.options" :key="option.label">
              <button
                class="decision-action"
                :class="{
                  'decision-selected': decision?.optionIndex === index,
                  'decision-risk': decision?.optionIndex === index && option.score === 0,
                }"
                :aria-pressed="decision ? decision.optionIndex === index : undefined"
                :disabled="game.phase !== 'choosing'"
                type="button"
                @click="selectOption(index)"
              >
                {{ option.label }}
                <Check v-if="decision?.optionIndex === index" :size="17" aria-hidden="true" />
                <ArrowRight v-else :size="17" aria-hidden="true" />
              </button>
            </li>
          </ul>

          <section v-if="decision" class="decision-feedback" aria-labelledby="feedback-title">
            <h3
              id="feedback-title"
              ref="feedbackHeading"
              :class="{ 'feedback-risk': decision.option.score === 0 }"
              tabindex="-1"
            >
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
        </section>
      </div>
    </template>
  </section>
</template>
