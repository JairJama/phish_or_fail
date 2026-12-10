<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { ArrowLeft, ExternalLink, Inbox, Mail, ShieldAlert } from 'lucide-vue-next'
import type { Outcome } from '../../game/missionPresentation'

defineProps<{ locked: boolean }>()
const emit = defineEmits<{ decide: [outcome: Outcome] }>()
const screen = ref<'message' | 'preview' | 'official'>('message')
const heading = ref<HTMLElement | null>(null)

async function open(screenName: typeof screen.value) {
  screen.value = screenName
  await nextTick()
  heading.value?.focus()
}
</script>

<template>
  <section class="sim-window mail-sim" aria-labelledby="mail-title">
    <header class="sim-toolbar">
      <h2 id="mail-title"><Mail :size="19" aria-hidden="true" /> Correo</h2>
      <span>Buzón ficticio</span>
    </header>
    <fieldset class="sim-split mail-split" :disabled="locked">
      <aside class="sim-rail">
        <div class="sim-contact"><Inbox :size="20" aria-hidden="true" /><strong>Recibidos</strong></div>
        <button class="mail-thread" type="button" :aria-current="screen === 'message' ? 'page' : undefined" @click="open('message')">
          <span>Servicio bancario</span>
          <strong>Revisión de cuenta</strong>
        </button>
        <button class="sim-button" type="button" @click="open('official')">Consultar buzón oficial</button>
      </aside>
      <div class="sim-body mail-body">
        <template v-if="screen === 'message'">
          <h3 ref="heading" tabindex="-1">Revisión de cuenta</h3>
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
            <button class="sim-button" type="button" @click="open('preview')">
              <ExternalLink :size="16" aria-hidden="true" /> Abrir página simulada
            </button>
            <button class="sim-button" type="button" @click="emit('decide', 50)">
              <ShieldAlert :size="16" aria-hidden="true" /> Denunciar el correo
            </button>
          </div>
        </template>
        <template v-else>
          <button class="back-action" type="button" @click="open('message')"><ArrowLeft :size="16" aria-hidden="true" /> Volver al correo</button>
          <template v-if="screen === 'preview'">
            <h3 ref="heading" tabindex="-1">Página simulada del enlace</h3>
            <p>Esta vista es parte del juego. Aquí puedes representar la aceptación de la solicitud sin ingresar datos.</p>
            <button class="sim-button sim-danger" type="button" @click="emit('decide', 0)">Confirmar solicitud ficticia</button>
          </template>
          <template v-else>
            <h3 ref="heading" tabindex="-1">Buzón oficial simulado</h3>
            <p>No hay alertas ni solicitudes pendientes en el buzón oficial.</p>
            <button class="primary-action" type="button" @click="emit('decide', 100)">Cerrar el incidente</button>
          </template>
        </template>
      </div>
    </fieldset>
  </section>
</template>
