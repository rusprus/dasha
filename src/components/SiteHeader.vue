<script setup>
import { ref } from 'vue'
import { navItems, person } from '../data/portfolio'

defineProps({
  activeId: {
    type: String,
    default: 'hero',
  },
})

const open = ref(false)

function closeMenu() {
  open.value = false
}
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <a class="logo" href="#hero" @click="closeMenu">
        <span>DD</span>
        <small>{{ person.role }}</small>
      </a>

      <nav class="nav" :class="{ 'nav--open': open }" aria-label="Основная навигация">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          :class="{ 'is-active': activeId === item.id }"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
        <a href="offer.html" @click="closeMenu">Лендинг</a>
      </nav>

      <a class="header__cta" :href="`mailto:${person.email}`">Написать</a>

      <button
        class="burger"
        type="button"
        :aria-expanded="open"
        aria-label="Открыть меню"
        @click="open = !open"
      >
        <span />
        <span />
      </button>
    </div>
  </header>
</template>
