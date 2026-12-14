<script setup>
import { computed } from 'vue'
import OfferPage from './pages/OfferPage.vue'
import PortfolioPage from './pages/PortfolioPage.vue'

const isOffer = computed(() => /offer\.html$/.test(window.location.pathname))
</script>

<template>
  <div class="snow" aria-hidden="true">
    <i v-for="n in 12" :key="n" />
  </div>
  <OfferPage v-if="isOffer" />
  <PortfolioPage v-else />
</template>
