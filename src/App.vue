<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
</script>

<template>
  <main class="grid min-h-svh place-items-center px-5 py-8 sm:px-10">
    <section class="intro w-full max-w-3xl px-6 py-10 sm:px-12 sm:py-14" aria-labelledby="game-title">
      <div class="shield mb-8 grid size-14 place-items-center" aria-hidden="true">
        <ShieldCheck :size="28" :stroke-width="1.5" />
      </div>
      <h1 id="game-title" class="game-title font-mono font-bold uppercase">
        Phish<br />or <span>Fail</span>
      </h1>
      <p class="tagline mt-5 font-mono">Detecta. Decide. Sobrevive.</p>
      <p class="mt-4 max-w-sm leading-relaxed">
        Practica cómo responder a intentos de fraude en misiones ficticias inspiradas en Ecuador.
      </p>
      <p class="status mt-8 border-t pt-4 text-sm">Misiones en desarrollo</p>
    </section>
  </main>
</template>
