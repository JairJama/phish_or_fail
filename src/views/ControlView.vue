<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowLeft, CircleAlert, Coins, LoaderCircle, ShieldCheck, Target } from 'lucide-vue-next'
import type { Scenario } from '../types/scenario'

type CatalogState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; scenarios: Scenario[] }

const catalog = ref<CatalogState>({ status: 'loading' })
const catalogTitle = ref<HTMLHeadingElement | null>(null)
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
    catalog.value = { status: 'ready', scenarios: await loadScenarios() }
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
    </div>

    <div class="control-layout">
      <section class="resource-panel" aria-labelledby="resources-title">
        <h2 id="resources-title">Recursos iniciales</h2>
        <dl class="resources">
          <div>
            <dt><Coins :size="17" aria-hidden="true" /> Saldo ficticio</dt>
            <dd>$1.000</dd>
          </div>
          <div>
            <dt><ShieldCheck :size="17" aria-hidden="true" /> Integridad</dt>
            <dd>100 %</dd>
          </div>
          <div>
            <dt><Target :size="17" aria-hidden="true" /> Puntuación</dt>
            <dd>0<span> / 500</span></dd>
          </div>
        </dl>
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
              <span class="mission-channel">{{ channelLabels[mission.channel] }}</span>
            </li>
          </ol>
        </template>
      </section>
    </div>
  </section>
</template>
