<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowLeft, Landmark, PhoneCall, ShieldAlert, UserRound } from 'lucide-vue-next'
import type { DesktopApp } from '../../game/desktop'
import type { Outcome } from '../../game/missionPresentation'
import type { Scenario, ScenarioMessage } from '../../types/scenario'

const props = defineProps<{ mission: Scenario; locked: boolean; app: DesktopApp }>()
const emit = defineEmits<{ decide: [outcome: Outcome]; open: [app: DesktopApp] }>()
const transcript = ref<(ScenarioMessage & { own?: boolean })[]>([])
const log = ref<HTMLElement | null>(null)
const pending = ref(true)
const verified = ref(false)
const replied = ref({ identity: false, payment: false })
let timer: ReturnType<typeof setTimeout> | undefined

async function scrollLog() {
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
}

function append(message: ScenarioMessage & { own?: boolean }) {
  transcript.value.push(message)
  void scrollLog()
}

function deliver(index: number) {
  const message = props.mission.messages[index]
  pending.value = Boolean(message)
  if (!message) return

  timer = setTimeout(() => {
    void append(message)
    deliver(index + 1)
  }, index === 0 ? 240 : 520)
}

function reply(topic: keyof typeof replied.value) {
  if (pending.value || replied.value[topic] || props.locked) return

  replied.value[topic] = true
  pending.value = true
  const identity = topic === 'identity'
  void append({ sender: 'Tú', own: true, text: identity ? '¿Con quién hablo?' : '¿Para qué es la transferencia?' })
  timer = setTimeout(() => {
    void append({
      sender: 'Número desconocido',
      text: identity ? 'Soy yo, el de siempre. Ahora mismo no puedo hablar.' : 'Me piden $150 ficticios. Prefiero que resolvamos esto por aquí.',
    })
    pending.value = false
  }, 420)
}

onMounted(() => deliver(0))
onUnmounted(() => clearTimeout(timer))
watch(() => props.app, app => { if (app === 'messages') void scrollLog() })
</script>

<template>
  <section class="sim-window messenger-sim">
    <fieldset v-show="app === 'messages'" class="sim-split" :disabled="locked">
      <aside class="sim-rail">
        <div class="sim-contact"><UserRound :size="22" aria-hidden="true" /><strong>Número desconocido</strong></div>
        <button class="sim-button" type="button" @click="emit('open', 'contacts')">Inspeccionar contacto</button>
      </aside>
      <div class="sim-body chat-body">
        <div ref="log" class="chat-log" role="log" aria-label="Conversación con el número desconocido" tabindex="0">
          <article v-for="(message, index) in transcript" :key="index" class="chat-bubble" :class="{ 'chat-own': message.own }">
            <strong>{{ message.sender }}</strong>
            <p>{{ message.text }}</p>
          </article>
          <p v-if="pending" class="sim-muted">Escribiendo…</p>
        </div>
        <div class="sim-actions" aria-label="Respuestas de la conversación">
          <button v-if="!replied.identity" class="sim-button" type="button" :disabled="pending" @click="reply('identity')">¿Con quién hablo?</button>
          <button v-if="!replied.payment" class="sim-button" type="button" :disabled="pending" @click="reply('payment')">Preguntar por la transferencia</button>
          <button class="sim-button" type="button" :disabled="pending" @click="emit('decide', 50)">
            <ShieldAlert :size="16" aria-hidden="true" /> Bloquear y reportar
          </button>
          <button v-if="replied.payment" class="sim-button" type="button" :disabled="pending" @click="emit('open', 'bank')">
            <Landmark :size="16" aria-hidden="true" /> Abrir solicitud en Banca
          </button>
        </div>
      </div>
    </fieldset>
    <fieldset v-if="app === 'contacts'" class="sim-body desktop-app-body" :disabled="locked">
      <h3>Contacto guardado</h3>
      <p>El número que te escribió es distinto al que tienes guardado.</p>
      <p v-if="verified" role="status">Tu familiar confirma que conserva su número y que no pidió dinero.</p>
      <div class="sim-actions">
        <button v-if="!verified" class="sim-button" type="button" :disabled="pending" @click="verified = true">
          <PhoneCall :size="16" aria-hidden="true" /> Llamar al contacto guardado
        </button>
        <button v-else class="primary-action" type="button" @click="emit('decide', 100)">Cerrar el incidente</button>
        <button class="back-action" type="button" @click="emit('open', 'messages')"><ArrowLeft :size="16" aria-hidden="true" /> Volver a Mensajes</button>
      </div>
    </fieldset>
    <fieldset v-if="app === 'bank'" class="sim-body desktop-app-body" :disabled="locked">
      <h3>Solicitudes de transferencia</h3>
      <template v-if="replied.payment && !pending">
        <p>La conversación tiene una solicitud por ${{ mission.options.find(option => option.score === 0)?.money_loss }} ficticios. La autorización solo afecta tu saldo en el juego.</p>
        <button class="sim-button sim-danger" type="button" @click="emit('decide', 0)">Aprobar transferencia simulada</button>
      </template>
      <p v-else>Todavía no hay una solicitud abierta desde Mensajes.</p>
      <button class="back-action" type="button" @click="emit('open', 'messages')"><ArrowLeft :size="16" aria-hidden="true" /> Volver a Mensajes</button>
    </fieldset>
  </section>
</template>
