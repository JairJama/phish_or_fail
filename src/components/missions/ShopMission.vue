<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ReceiptText, ShoppingBag } from 'lucide-vue-next'
import type { DesktopApp } from '../../game/desktop'
import type { Outcome } from '../../game/missionPresentation'

defineProps<{ locked: boolean; app: DesktopApp }>()
const emit = defineEmits<{ decide: [outcome: Outcome]; open: [app: DesktopApp] }>()
const products = [
  { name: 'Auriculares inalámbricos', image: 'auriculares.png', price: 50, seller: 'Taller Nube', profile: 'Perfil creado hoy. El vendedor pide continuar el pago fuera de la tienda.', review: '“Lo recomiendo.” La cuenta publicó esta misma opinión en otros anuncios hoy.' },
  { name: 'Teclado compacto', image: 'teclado.png', price: 75, seller: 'Bodega Punto', profile: 'Perfil reciente, sin ventas registradas. El anuncio pide un anticipo por fuera de la tienda.', review: '“Llegó perfecto.” El comentario no está asociado a una compra en la plataforma.' },
]
const selected = ref(0)
const panel = ref<'product' | 'seller' | 'reviews'>('product')
const requestPrepared = ref(false)
const inspected = ref({ seller: false, reviews: false })
const product = computed(() => products[selected.value])

function selectProduct(index: number) {
  if (index === selected.value) return

  selected.value = index
  panel.value = 'product'
  requestPrepared.value = false
  inspected.value = { seller: false, reviews: false }
}

function inspect(section: 'seller' | 'reviews') {
  inspected.value[section] = true
  panel.value = section
}

function preparePurchase() {
  requestPrepared.value = true
  emit('open', 'bank')
}
</script>

<template>
  <section class="sim-window shop-sim">
    <fieldset v-show="app === 'browser'" class="shop-layout" :disabled="locked">
      <div class="shop-gallery">
        <img :src="`/simulations/${product.image}`" :alt="product.name" width="1254" height="1254" loading="lazy" />
        <div class="shop-catalog" aria-label="Productos">
          <button
            v-for="(item, index) in products" :key="item.name"
            class="shop-listing" type="button" :aria-pressed="selected === index" @click="selectProduct(index)"
          >
            <strong>{{ item.name }}</strong>
            <span>${{ item.price }} · {{ item.seller }}</span>
          </button>
        </div>
      </div>
      <div class="sim-body shop-details">
        <h3>{{ product.name }}</h3>
        <p class="shop-price">${{ product.price }}</p>
        <nav class="sim-actions" aria-label="Información del anuncio">
          <button class="sim-button" type="button" :aria-pressed="panel === 'product'" @click="panel = 'product'">Anuncio</button>
          <button class="sim-button" type="button" :aria-pressed="panel === 'seller'" @click="inspect('seller')">Perfil del vendedor</button>
          <button class="sim-button" type="button" :aria-pressed="panel === 'reviews'" @click="inspect('reviews')">Opiniones</button>
        </nav>
        <div class="shop-sheet" aria-live="polite">
          <template v-if="panel === 'seller'"><h4>{{ product.seller }}</h4><p>{{ product.profile }}</p></template>
          <template v-else-if="panel === 'reviews'"><h4>Opiniones del anuncio</h4><p>{{ product.review }}</p></template>
          <template v-else><h4>Publicado por {{ product.seller }}</h4><p>El vendedor ofrece reservar el producto con un anticipo.</p></template>
        </div>
        <div class="sim-actions">
          <button v-if="inspected.seller && inspected.reviews" class="primary-action" type="button" @click="emit('decide', 100)">Descartar tras verificar</button>
          <button class="sim-button" type="button" @click="preparePurchase"><ShoppingBag :size="16" aria-hidden="true" /> Preparar compra</button>
          <button class="back-action" type="button" @click="emit('decide', 50)">Salir de la tienda</button>
        </div>
      </div>
    </fieldset>
    <fieldset v-if="app === 'bank'" class="sim-body desktop-app-body" :disabled="locked">
      <h3><ReceiptText :size="18" aria-hidden="true" /> Pedido simulado</h3>
      <template v-if="requestPrepared">
        <p>{{ product.seller }} pide un anticipo ficticio de $50 para reservar {{ product.name.toLowerCase() }} por fuera de la tienda.</p>
        <button class="sim-button sim-danger" type="button" @click="emit('decide', 0)">Confirmar anticipo simulado</button>
      </template>
      <p v-else>Todavía no hay una compra preparada desde el anuncio.</p>
      <button class="back-action" type="button" @click="emit('open', 'browser')"><ArrowLeft :size="16" aria-hidden="true" /> Volver al anuncio</button>
    </fieldset>
  </section>
</template>
