<script setup lang="ts">
import { nextTick, onUnmounted, ref } from 'vue'
import { ArrowLeft, QrCode, ScanLine } from 'lucide-vue-next'
import type { DesktopApp } from '../../game/desktop'
import type { Outcome } from '../../game/missionPresentation'

const props = defineProps<{ locked: boolean; app: DesktopApp }>()
const emit = defineEmits<{ decide: [outcome: Outcome]; open: [app: DesktopApp] }>()
const phase = ref<'ready' | 'scanning' | 'destination'>('ready')
const detail = ref(false)
const previewRequested = ref(false)
const heading = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

async function open(next: typeof phase.value) {
  phase.value = next
  await nextTick()
  if (props.app === 'scanner') heading.value?.focus({ preventScroll: true })
}

function scan() {
  phase.value = 'scanning'
  timer = setTimeout(() => void open('destination'), 500)
}

onUnmounted(() => clearTimeout(timer))

function openPreview() {
  previewRequested.value = true
  emit('open', 'browser')
}
</script>

<template>
  <section class="sim-window scanner-sim">
    <fieldset v-show="app === 'scanner'" class="scanner-layout" :disabled="locked">
      <div class="scan-stage" :class="{ 'scan-running': phase === 'scanning' }" aria-hidden="true">
        <div class="scan-frame"><QrCode :size="102" :stroke-width="1.4" /></div>
      </div>
      <div class="sim-body scan-details">
        <template v-if="phase === 'ready' || phase === 'scanning'">
          <h3 ref="heading" tabindex="-1">Aviso de pago</h3>
          <p>El QR parece pegado sobre el aviso original. Escanéalo dentro del simulador para ver el destino.</p>
          <button class="primary-action" type="button" :disabled="phase === 'scanning'" @click="scan">
            <ScanLine :size="18" aria-hidden="true" /> {{ phase === 'scanning' ? 'Escaneando…' : 'Escanear código' }}
          </button>
        </template>
        <template v-else>
          <h3 ref="heading" tabindex="-1">Destino detectado</h3>
          <p class="scan-address"><code>https://pago-express.invalid/recibo</code></p>
          <button class="sim-button" type="button" :aria-expanded="detail" aria-controls="qr-inspection" @click="detail = !detail">Inspeccionar dirección</button>
          <p v-if="detail" id="qr-inspection">El aviso oficial de la simulación usa <code>cobros-servicio.invalid</code>. El dominio del QR es distinto.</p>
          <div class="sim-actions">
            <button v-if="detail" class="primary-action" type="button" @click="emit('open', 'bank')">Consultar canal oficial</button>
            <button class="sim-button" type="button" @click="openPreview">Abrir en Navegador</button>
            <button class="back-action" type="button" @click="emit('decide', 50)">Cancelar escaneo</button>
          </div>
        </template>
      </div>
    </fieldset>
    <fieldset v-if="app === 'browser'" class="sim-body desktop-app-body" :disabled="locked">
      <template v-if="previewRequested">
        <p class="scan-address"><code>https://pago-express.invalid/recibo</code></p>
        <h3>Cobro simulado de $100</h3>
        <p>La autorización solo cambia tus recursos del juego.</p>
        <div class="sim-actions">
          <button class="sim-button sim-danger" type="button" @click="emit('decide', 0)">Autorizar pago ficticio</button>
          <button class="back-action" type="button" @click="emit('decide', 50)">Cancelar escaneo</button>
        </div>
      </template>
      <p v-else>Abre un destino desde Escáner para verlo aquí.</p>
      <button class="back-action" type="button" @click="emit('open', 'scanner')"><ArrowLeft :size="16" aria-hidden="true" /> Volver al escáner</button>
    </fieldset>
    <fieldset v-if="app === 'bank'" class="sim-body desktop-app-body" :disabled="locked">
      <h3>Canal oficial simulado</h3>
      <template v-if="detail">
        <p>El servicio confirma que el QR del anuncio fue reemplazado. El destinatario oficial se verifica en el aviso original.</p>
        <button class="primary-action" type="button" @click="emit('decide', 100)">Usar el canal oficial</button>
      </template>
      <p v-else>Inspecciona la dirección desde Escáner para poder contrastar el destino.</p>
      <button class="back-action" type="button" @click="emit('open', 'scanner')"><ArrowLeft :size="16" aria-hidden="true" /> Volver al escáner</button>
    </fieldset>
  </section>
</template>
