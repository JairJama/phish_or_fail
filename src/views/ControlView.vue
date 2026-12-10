<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, CircleAlert, History, LoaderCircle } from 'lucide-vue-next'
import ResourceStats from '../components/ResourceStats.vue'
import { MISSIONS_PER_GAME, STARTING_RESOURCES, type GameMissions } from '../game/engine'
import { missionPresentations, presentMission } from '../game/missionPresentation'
import type { Scenario } from '../types/scenario'

const emit = defineEmits<{ start: [missions: GameMissions] }>()

type CatalogState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; scenarios: Scenario[] }

const catalog = ref<CatalogState>({ status: 'loading' })
const catalogTitle = ref<HTMLHeadingElement | null>(null)
const playableMissions = computed<GameMissions | null>(() => {
  if (catalog.value.status !== 'ready') return null

  const { scenarios } = catalog.value
  if (scenarios.length !== MISSIONS_PER_GAME || !scenarios.every((scenario, index) => scenario.position === index + 1)) {
    return null
  }

  const [first, ...remaining] = scenarios
  return [first, ...remaining]
})
const channelLabels: Record<Scenario['channel'], string> = {
  chat: 'Chat',
  sms: 'SMS',
  correo: 'Correo',
  pantalla: 'Pantalla',
}

async function fetchCatalog() {
  catalog.value = { status: 'loading' }
  try {
    const { loadScenarios } = await import('../lib/supabase')
    catalog.value = { status: 'ready', scenarios: (await loadScenarios()).map(presentMission) }
  } catch {
    catalog.value = { status: 'error' }
  }
}

function retryCatalog() {
  catalogTitle.value?.focus()
  return fetchCatalog()
}

onMounted(fetchCatalog)
</script>

<template>
  <section class="control-view" aria-labelledby="control-title">
    <a class="back-action" href="#inicio">
      <ArrowLeft :size="17" aria-hidden="true" />
      Volver al inicio
    </a>
    <div class="control-heading">
      <h1 id="control-title" tabindex="-1">Centro de control</h1>
      <p>Consulta tus recursos iniciales y el catálogo de casos ficticios.</p>
      <div class="screen-actions">
        <button
          v-if="playableMissions"
          class="primary-action"
          type="button"
          @click="emit('start', playableMissions)"
        >
          Nueva partida
          <ArrowRight :size="19" aria-hidden="true" />
        </button>
        <a class="back-action" href="#historial">
          <History :size="17" aria-hidden="true" />
          Ver historial
        </a>
      </div>
    </div>

    <div class="control-layout">
      <section class="resource-panel" aria-labelledby="resources-title">
        <h2 id="resources-title">Recursos iniciales</h2>
        <ResourceStats :resources="STARTING_RESOURCES" />
      </section>

      <section class="catalog-panel" aria-labelledby="catalog-title">
        <h2 id="catalog-title" ref="catalogTitle" tabindex="-1">Catálogo de misiones</h2>

        <p v-if="catalog.status === 'loading'" class="catalog-status" role="status">
          <LoaderCircle class="loading-icon" :size="18" aria-hidden="true" />
          Cargando misiones…
        </p>

        <template v-else-if="catalog.status === 'error'">
          <p class="catalog-status catalog-error" role="alert">
            <CircleAlert :size="18" aria-hidden="true" />
            No se pudo cargar el catálogo.
          </p>
          <button class="retry-action" type="button" @click="retryCatalog">Reintentar</button>
        </template>

        <template v-else>
          <p v-if="!catalog.scenarios.length" class="catalog-status" role="status">
            Todavía no hay misiones en el catálogo.
          </p>
          <ol v-else class="mission-list">
            <li v-for="mission in catalog.scenarios" :key="mission.id">
              <span class="mission-index" aria-hidden="true">{{ String(mission.position).padStart(2, '0') }}</span>
              <span>{{ mission.title }}</span>
              <span class="mission-channel">{{ missionPresentations[mission.position]?.channelLabel ?? channelLabels[mission.channel] }}</span>
            </li>
          </ol>
          <template v-if="catalog.scenarios.length && !playableMissions">
            <p class="catalog-status" role="status">El catálogo aún no está completo para iniciar una partida.</p>
            <button class="retry-action" type="button" @click="retryCatalog">Reintentar</button>
          </template>
        </template>
      </section>
    </div>
  </section>
</template>
