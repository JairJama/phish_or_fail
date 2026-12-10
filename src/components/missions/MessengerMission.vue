<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { MessageSquare, PhoneCall, ShieldAlert, UserRound } from 'lucide-vue-next'
import type { Outcome } from '../../game/missionPresentation'
import type { Scenario, ScenarioMessage } from '../../types/scenario'

const props = defineProps<{ mission: Scenario; locked: boolean }>()
const emit = defineEmits<{ decide: [outcome: Outcome] }>()
const transcript = ref<(ScenarioMessage & { own?: boolean })[]>([])
const log = ref<HTMLElement | null>(null)
const pending = ref(true)
const contactOpen = ref(false)
const verified = ref(false)
const replied = ref({ identity: false, payment: false })
let timer: ReturnType<typeof setTimeout> | undefined

async function append(message: ScenarioMessage & { own?: boolean }) {
  transcript.value.push(message)
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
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
</script>

<template>
  <section class="sim-window messenger-sim" aria-labelledby="messenger-title">
    <header class="sim-toolbar">
      <h2 id="messenger-title"><MessageSquare :size="19" aria-hidden="true" /> Mensajería</h2>
      <span>Conversación ficticia</span>
    </header>
    <fieldset class="sim-split" :disabled="locked">
      <aside class="sim-rail">
        <div class="sim-contact"><UserRound :size="22" aria-hidden="true" /><strong>Número desconocido</strong></div>
        <button class="sim-button" type="button" :aria-expanded="contactOpen" aria-controls="chat-contact" @click="contactOpen = !contactOpen">
          Inspeccionar contacto
        </button>
        <div v-if="contactOpen" id="chat-contact" class="sim-inspection">
          <p>Este número de la simulación no coincide con el contacto guardado de tu familiar.</p>
          <button v-if="!verified" class="sim-button" type="button" :disabled="pending" @click="verified = true">
            <PhoneCall :size="16" aria-hidden="true" /> Llamar al contacto guardado
          </button>
          <template v-else>
            <p role="status">Tu familiar confirma que conserva su número y que no pidió dinero.</p>
            <button class="primary-action" type="button" @click="emit('decide', 100)">Cerrar el incidente</button>
          </template>
        </div>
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
          <button v-if="replied.payment" class="sim-button sim-danger" type="button" :disabled="pending" @click="emit('decide', 0)">
            Aprobar transferencia simulada
          </button>
        </div>
      </div>
    </fieldset>
  </section>
</template>
