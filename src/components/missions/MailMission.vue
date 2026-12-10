<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, ExternalLink, Inbox, ShieldAlert } from 'lucide-vue-next'
import type { DesktopApp } from '../../game/desktop'
import type { Outcome } from '../../game/missionPresentation'

defineProps<{ locked: boolean; app: DesktopApp }>()
const emit = defineEmits<{ decide: [outcome: Outcome]; open: [app: DesktopApp] }>()
const previewRequested = ref(false)

function openPreview() {
  previewRequested.value = true
  emit('open', 'browser')
}
</script>

<template>
  <section class="sim-window mail-sim">
    <fieldset v-show="app === 'mail'" class="sim-split mail-split" :disabled="locked">
      <aside class="sim-rail">
        <div class="sim-contact"><Inbox :size="20" aria-hidden="true" /><strong>Recibidos</strong></div>
        <div class="mail-thread" aria-current="page">
          <span>Servicio bancario</span>
          <strong>Revisión de cuenta</strong>
        </div>
        <button class="sim-button" type="button" @click="emit('open', 'bank')">Consultar buzón oficial</button>
      </aside>
      <div class="sim-body mail-body">
        <h3>Revisión de cuenta</h3>
        <details class="sim-detail">
          <summary>Detalles del remitente</summary>
          <dl class="sim-metadata">
            <div><dt>De</dt><dd>Servicio bancario · <code>aviso@servicios-demo.invalid</code></dd></div>
            <div><dt>Responder a</dt><dd><code>ayuda@buzon-temporal.invalid</code></dd></div>
          </dl>
          <p>El nombre visible del remitente no valida estas direcciones.</p>
        </details>
        <p>El mensaje afirma que hay una alerta urgente en tu cuenta ficticia y te pide revisar una solicitud.</p>
        <details class="sim-detail">
          <summary>Inspeccionar destino</summary>
          <p><code>https://revisar-cuenta.invalid/aviso</code></p>
          <p>El destino de muestra no coincide con el buzón oficial de este ejercicio.</p>
        </details>
        <div class="sim-actions">
          <button class="sim-button" type="button" @click="openPreview">
            <ExternalLink :size="16" aria-hidden="true" /> Abrir página simulada
          </button>
          <button class="sim-button" type="button" @click="emit('decide', 50)">
            <ShieldAlert :size="16" aria-hidden="true" /> Denunciar el correo
          </button>
        </div>
      </div>
    </fieldset>
    <fieldset v-if="app === 'browser'" class="sim-body desktop-app-body" :disabled="locked">
      <template v-if="previewRequested">
        <p class="scan-address"><code>https://revisar-cuenta.invalid/aviso</code></p>
        <h3>Página simulada del enlace</h3>
        <p>Esta vista es parte del juego. Aquí puedes representar la aceptación de la solicitud sin ingresar datos.</p>
        <button class="sim-button sim-danger" type="button" @click="emit('decide', 0)">Confirmar solicitud ficticia</button>
      </template>
      <p v-else>Abre una página desde Correo para ver su destino aquí.</p>
      <button class="back-action" type="button" @click="emit('open', 'mail')"><ArrowLeft :size="16" aria-hidden="true" /> Volver al correo</button>
    </fieldset>
    <fieldset v-if="app === 'bank'" class="sim-body desktop-app-body" :disabled="locked">
      <h3>Buzón oficial simulado</h3>
      <p>No hay alertas ni solicitudes pendientes en el buzón oficial.</p>
      <button class="primary-action" type="button" @click="emit('decide', 100)">Cerrar el incidente</button>
      <button class="back-action" type="button" @click="emit('open', 'mail')"><ArrowLeft :size="16" aria-hidden="true" /> Volver al correo</button>
    </fieldset>
  </section>
</template>
