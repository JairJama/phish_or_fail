<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { ArrowLeft, AudioLines, Phone, PhoneOff, Volume2, VolumeX } from 'lucide-vue-next'
import type { DesktopApp } from '../../game/desktop'
import type { Outcome } from '../../game/missionPresentation'
import type { ScenarioMessage } from '../../types/scenario'

const props = defineProps<{ locked: boolean; app: DesktopApp }>()
const emit = defineEmits<{ decide: [outcome: Outcome]; open: [app: DesktopApp] }>()
const phase = ref<'incoming' | 'active' | 'ended' | 'verified'>('incoming')
const transcript = ref<ScenarioMessage[]>([])
const pending = ref(false)
const asked = ref({ identity: false, offer: false })
const toneUnavailable = ref(false)
const tonePlaying = ref(false)
const heading = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
let audio: AudioContext | undefined
let tone: OscillatorNode | undefined

function receive(text: string) {
  pending.value = true
  timer = setTimeout(() => {
    transcript.value.push({ sender: 'Persona que llama', text })
    pending.value = false
  }, 420)
}

async function changePhase(next: typeof phase.value) {
  clearTimeout(timer)
  pending.value = false
  phase.value = next
  if (next === 'active') receive('Dice representar a una central de promociones y afirma que tienes un premio pendiente.')
  await nextTick()
  if (props.app === 'phone') heading.value?.focus({ preventScroll: true })
}

function ask(topic: keyof typeof asked.value) {
  if (pending.value || asked.value[topic] || props.locked) return

  asked.value[topic] = true
  const identity = topic === 'identity'
  transcript.value.push({ sender: 'Tú', text: identity ? '¿De qué central estás llamando?' : '¿Cómo verifico el trámite?' })
  receive(identity ? 'Evita dar un número de central que puedas comprobar por tu cuenta.' : 'Insiste en que autorices los datos ficticios en la misma llamada para conservar el premio.')
}

function stopTone() {
  tone?.stop()
  tone = undefined
  tonePlaying.value = false
}

async function toggleTone() {
  if (tone) {
    stopTone()
    return
  }
  if (props.locked || phase.value !== 'incoming' || toneUnavailable.value) return

  try {
    audio ??= new AudioContext()
    await audio.resume()
    if (props.locked || props.app !== 'phone' || phase.value !== 'incoming' || tone) return

    const now = audio.currentTime
    const oscillator = audio.createOscillator()
    const volume = audio.createGain()
    oscillator.frequency.setValueAtTime(440, now)
    oscillator.frequency.setValueAtTime(620, now + 0.18)
    oscillator.frequency.setValueAtTime(440, now + 0.42)
    volume.gain.setValueAtTime(0.03, now)
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.75)
    oscillator.connect(volume).connect(audio.destination)
    tone = oscillator
    tonePlaying.value = true
    oscillator.onended = () => {
      if (tone === oscillator) {
        tone = undefined
        tonePlaying.value = false
      }
    }
    oscillator.start(now)
    oscillator.stop(now + 0.76)
  } catch {
    toneUnavailable.value = true
  }
}

watch([phase, () => props.app, () => props.locked], stopTone)

onUnmounted(() => {
  clearTimeout(timer)
  stopTone()
  void audio?.close().catch(() => {})
})
</script>

<template>
  <section class="sim-window call-sim">
    <fieldset v-show="app === 'phone'" class="call-layout" :class="{ 'call-active': phase === 'active' }" :disabled="locked">
      <div class="call-console">
        <div class="call-avatar" :class="{ 'call-ringing': phase === 'incoming' && !locked }"><Phone :size="37" aria-hidden="true" /></div>
        <template v-if="phase === 'incoming'">
          <h3 ref="heading" tabindex="-1">Llamada entrante</h3>
          <p class="sim-muted">Número sin identificar</p>
          <div class="call-actions">
            <button class="call-control" type="button" @click="changePhase('active')"><span><Phone :size="22" aria-hidden="true" /></span>Aceptar</button>
            <button class="call-control call-end" type="button" @click="emit('decide', 50)"><span><PhoneOff :size="22" aria-hidden="true" /></span>Rechazar</button>
          </div>
          <button class="back-action" type="button" :disabled="toneUnavailable" @click="toggleTone">
            <component :is="tonePlaying ? VolumeX : Volume2" :size="17" aria-hidden="true" />
            {{ tonePlaying ? 'Silenciar timbre' : 'Oír timbre' }}
          </button>
          <p v-if="toneUnavailable" class="sim-muted" role="status">El timbre no está disponible.</p>
        </template>
        <template v-else-if="phase === 'active'">
          <h3 ref="heading" tabindex="-1">En llamada</h3>
          <p class="sim-muted">Número sin identificar</p>
          <button class="call-control call-end" type="button" @click="changePhase('ended')"><span><PhoneOff :size="22" aria-hidden="true" /></span>Colgar</button>
        </template>
        <template v-else>
          <h3 ref="heading" tabindex="-1">{{ phase === 'verified' ? 'Central consultada' : 'Llamada finalizada' }}</h3>
          <div class="sim-actions">
            <button class="sim-button" type="button" @click="emit('open', 'contacts')">Consultar Contactos</button>
            <button class="back-action" type="button" @click="emit('decide', 50)">Finalizar sin compartir datos</button>
          </div>
        </template>
      </div>
      <div v-if="phase === 'active'" class="call-transcript">
        <h4><AudioLines :size="19" aria-hidden="true" /> Transcripción en directo</h4>
        <ol role="log" aria-label="Conversación de la llamada">
          <li v-for="(line, index) in transcript" :key="index"><strong>{{ line.sender }}</strong><p>{{ line.text }}</p></li>
        </ol>
        <p v-if="pending" class="sim-muted">La otra persona está hablando…</p>
        <div class="sim-actions">
          <button v-if="!asked.identity" class="sim-button" type="button" :disabled="pending" @click="ask('identity')">Preguntar quién llama</button>
          <button v-if="!asked.offer" class="sim-button" type="button" :disabled="pending" @click="ask('offer')">Preguntar por el trámite</button>
          <button v-else class="sim-button sim-danger" type="button" :disabled="pending" @click="emit('decide', 0)">Autorizar datos ficticios</button>
        </div>
      </div>
    </fieldset>
    <fieldset v-if="app === 'contacts'" class="sim-body desktop-app-body" :disabled="locked">
      <h3>Central oficial simulada</h3>
      <p v-if="phase === 'incoming' || phase === 'active'">Puedes consultar a la central después de terminar la llamada.</p>
      <button v-else-if="phase === 'ended'" class="sim-button" type="button" @click="changePhase('verified')">Verificar por la central oficial</button>
      <template v-else>
        <p role="status">La central oficial simulada no registra el premio.</p>
        <button class="primary-action" type="button" @click="emit('decide', 100)">Cerrar tras verificar</button>
      </template>
      <button class="back-action" type="button" @click="emit('open', 'phone')"><ArrowLeft :size="16" aria-hidden="true" /> Volver a Llamadas</button>
    </fieldset>
  </section>
</template>
