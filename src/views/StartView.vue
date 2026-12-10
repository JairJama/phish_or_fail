<script setup lang="ts">
import { ArrowRight, Mail, MessageSquare, QrCode, ShieldCheck } from 'lucide-vue-next'
</script>

<template>
  <section class="start-view" aria-labelledby="game-title">
    <div class="start-copy">
      <p class="start-tagline">Detecta. Decide. Sobrevive.</p>
      <h1 id="game-title" class="game-title" tabindex="-1">
        Phish<br />Or <span>Fail</span>
      </h1>
      <p class="start-description">
        Pon a prueba tus decisiones ante cinco fraudes ficticios inspirados en Ecuador.
        Cada elección tiene consecuencias dentro del juego.
      </p>
      <a class="primary-action" href="#control">
        Iniciar misión
        <ArrowRight :size="19" aria-hidden="true" />
      </a>
    </div>

    <div class="signal-field" aria-hidden="true">
      <div class="signal-rings"></div>
      <div class="signal-emblem"><ShieldCheck :size="104" :stroke-width="1.1" /></div>
      <span class="signal-node signal-chat"><MessageSquare :size="21" /></span>
      <span class="signal-node signal-mail"><Mail :size="21" /></span>
      <span class="signal-node signal-qr"><QrCode :size="21" /></span>
    </div>
  </section>
</template>
