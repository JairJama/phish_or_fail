<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { ArrowLeft, Bell, ChevronRight, Minus, MonitorUp, ShieldCheck, X } from 'lucide-vue-next'
import ResourceStats from './ResourceStats.vue'
import { desktopApps, desktopMissions, type DesktopApp } from '../game/desktop'
import type { Resources } from '../game/engine'
import type { MissionKind } from '../game/missionPresentation'
import '../styles/desktop.css'

const props = defineProps<{ kind: MissionKind; missionNumber: number; missionCount: number; resources: Resources }>()
const context = desktopMissions[props.kind]
const primaryApp = context.apps[0]
const activeApp = ref<DesktopApp>(primaryApp)
const windowState = ref<'open' | 'minimized' | 'closed'>('open')
const windowTitle = ref<HTMLElement | null>(null)
const desktopTitle = ref<HTMLElement | null>(null)
const taskbar = ref<HTMLElement | null>(null)
const trayToggle = ref<HTMLButtonElement | null>(null)
const showNotification = ref(true)
const unread = ref(true)
const runningApp = computed(() => windowState.value === 'closed' ? null : activeApp.value)
const clock = computed(() => `09:${String(41 + (props.missionNumber - 1) * 4).padStart(2, '0')}`)
const formatStep = (value: number) => String(value).padStart(2, '0')

async function openApp(app: DesktopApp) {
  if (!context.apps.includes(app)) return

  if (app === primaryApp) unread.value = false
  activeApp.value = app
  windowState.value = 'open'
  await nextTick()
  windowTitle.value?.focus({ preventScroll: true })
}

async function hideWindow(state: 'closed' | 'minimized') {
  windowState.value = state
  await nextTick()
  taskbar.value?.querySelector<HTMLButtonElement>(`[data-desktop-app="${activeApp.value}"]`)?.focus({ preventScroll: true })
}

function readNotification() {
  showNotification.value = false
  void openApp(primaryApp)
}

function hideNotification() {
  showNotification.value = false
  trayToggle.value?.focus({ preventScroll: true })
}

async function toggleNotifications() {
  showNotification.value = !showNotification.value
  if (!showNotification.value) return

  await nextTick()
  desktopTitle.value?.focus()
}
</script>

<template>
  <div class="mission-desktop">
    <header class="desktop-topbar">
      <a class="desktop-brand" href="#control" aria-label="Phish or Fail, volver al centro de control">
        <ShieldCheck :size="23" aria-hidden="true" />
        <span>Phish or Fail</span>
      </a>
      <ResourceStats :resources="resources" horizontal class="desktop-resources" />
      <dl class="desktop-progress">
        <dt>Progreso</dt>
        <dd>{{ formatStep(missionNumber) }} / {{ formatStep(missionCount) }}</dd>
      </dl>
      <a class="desktop-back" href="#control" aria-label="Centro de control"><ArrowLeft :size="17" aria-hidden="true" /> <span>Centro de control</span></a>
    </header>

    <div class="desktop-space">
      <nav class="desktop-launcher" aria-label="Aplicaciones de la misión">
        <button
          v-for="app in context.apps" :key="app" type="button" class="desktop-shortcut" :data-app="app"
          :aria-pressed="activeApp === app && windowState === 'open'" @click="openApp(app)"
        >
          <span class="desktop-app-icon"><component :is="desktopApps[app].icon" :size="22" aria-hidden="true" /></span>
          <span>{{ desktopApps[app].label }}</span>
        </button>
      </nav>

      <div class="desktop-workspace">
        <Transition name="desktop-window" appear>
          <section v-show="windowState === 'open'" class="desktop-window" aria-labelledby="desktop-window-title">
            <header class="desktop-window-bar">
              <h2 id="desktop-window-title" ref="windowTitle" tabindex="-1">
                <component :is="desktopApps[activeApp].icon" :size="17" aria-hidden="true" />
                {{ desktopApps[activeApp].label }}
              </h2>
              <div class="desktop-window-controls">
                <button type="button" aria-label="Minimizar ventana" title="Minimizar ventana" @click="hideWindow('minimized')"><Minus :size="18" aria-hidden="true" /></button>
                <button type="button" aria-label="Cerrar ventana" title="Cerrar ventana" @click="hideWindow('closed')"><X :size="18" aria-hidden="true" /></button>
              </div>
            </header>
            <slot name="application" :app="activeApp" :open-app="openApp" />
          </section>
        </Transition>
        <div v-if="windowState !== 'open'" class="desktop-empty">
          <MonitorUp :size="28" aria-hidden="true" />
          <button class="sim-button" type="button" @click="openApp(activeApp)">
            {{ windowState === 'minimized' ? 'Restaurar' : 'Abrir' }} {{ desktopApps[activeApp].label }}
          </button>
        </div>
      </div>

      <aside class="desktop-side" aria-label="Información de la misión">
        <section v-if="showNotification" class="desktop-notice" aria-labelledby="desktop-notice-title">
          <div class="desktop-notice-header">
            <Bell :size="16" aria-hidden="true" />
            <h2 id="desktop-notice-title" ref="desktopTitle" tabindex="-1">{{ context.notification }}</h2>
            <button type="button" aria-label="Ocultar notificación" @click="hideNotification"><X :size="16" aria-hidden="true" /></button>
          </div>
          <p>{{ context.message }}</p>
          <button type="button" class="desktop-notice-action" @click="readNotification">
            Abrir {{ desktopApps[primaryApp].label }} <ChevronRight :size="16" aria-hidden="true" />
          </button>
        </section>
        <section class="desktop-objective" aria-labelledby="mission-title">
          <h1 id="mission-title" tabindex="-1">{{ context.title }}</h1>
          <p>{{ context.objective }}</p>
          <progress :value="missionNumber" :max="missionCount" aria-label="Progreso de la partida" />
        </section>
        <slot name="feedback" />
      </aside>
    </div>

    <footer class="desktop-taskbar">
      <nav ref="taskbar" aria-label="Barra de tareas">
        <button
          v-for="app in context.apps" :key="app" class="desktop-task" :data-app="app" :data-desktop-app="app" type="button"
          :class="{ 'desktop-task-running': runningApp === app }" :aria-label="desktopApps[app].label" :title="desktopApps[app].label"
          :aria-pressed="activeApp === app && windowState === 'open'" @click="openApp(app)"
        >
          <component :is="desktopApps[app].icon" :size="18" aria-hidden="true" />
        </button>
      </nav>
      <div class="desktop-tray">
        <button ref="trayToggle" type="button" :aria-expanded="showNotification" :aria-label="unread ? 'Notificaciones, una sin leer' : 'Notificaciones'" @click="toggleNotifications">
          <Bell :size="19" aria-hidden="true" /><span v-if="unread" class="desktop-unread" aria-hidden="true" />
        </button>
        <time :datetime="clock" :aria-label="`Hora simulada ${clock}`">{{ clock }}</time>
      </div>
    </footer>
  </div>
</template>
