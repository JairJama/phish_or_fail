<script setup lang="ts">
import { Coins, ShieldCheck, Target } from 'lucide-vue-next'
import { MAX_SCORE, type Resources } from '../game/engine'

defineProps<{ resources: Resources; horizontal?: boolean; scoreLimit?: number }>()

const formatNumber = new Intl.NumberFormat('es-EC')
</script>

<template>
  <dl class="resources" :class="{ 'resources-horizontal': horizontal }">
    <div>
      <dt><Coins :size="17" aria-hidden="true" /> Saldo ficticio</dt>
      <dd>${{ formatNumber.format(resources.balance) }}</dd>
    </div>
    <div>
      <dt><ShieldCheck :size="17" aria-hidden="true" /> Integridad</dt>
      <dd>{{ resources.integrity }} %</dd>
    </div>
    <div>
      <dt><Target :size="17" aria-hidden="true" /> Puntuación</dt>
      <dd>{{ resources.score }}<span> / {{ scoreLimit ?? MAX_SCORE }}</span></dd>
    </div>
  </dl>
</template>
