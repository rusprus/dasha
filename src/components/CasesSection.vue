<script setup>
import { computed, ref } from 'vue'
import { cases } from '../data/portfolio'

const activeId = ref(cases[0].id)
const activeCase = computed(() => cases.find((item) => item.id === activeId.value))

function problemText(value) {
  return Array.isArray(value) ? value : [value]
}
</script>

<template>
  <section id="cases" class="section section--alt" data-section>
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Кейсы</p>
        <h2>Проекты, в которых программа держит внимание</h2>
      </div>

      <div class="case-tabs reveal" role="tablist" aria-label="Выбор кейса">
        <button
          v-for="item in cases"
          :key="item.id"
          class="case-tab"
          :class="{ 'is-active': item.id === activeId }"
          type="button"
          role="tab"
          :aria-selected="item.id === activeId"
          @click="activeId = item.id"
        >
          <span>{{ item.number }}</span>
          {{ item.title }}
        </button>
      </div>

      <article class="case reveal" role="tabpanel">
        <header class="case__head">
          <p>Кейс {{ activeCase.number }}</p>
          <h3>
            {{ activeCase.title }}
            <span>{{ activeCase.subtitle }}</span>
          </h3>
        </header>

        <div class="case__photos">
          <img
            v-for="photo in activeCase.images"
            :key="photo.src"
            :src="photo.src"
            :alt="photo.alt"
            width="860"
            height="640"
          />
        </div>

        <div class="case__grid">
          <section>
            <h4>Проблема</h4>
            <p v-for="line in problemText(activeCase.problem)" :key="line">{{ line }}</p>
          </section>
          <section>
            <h4>Решение</h4>
            <p>{{ activeCase.solution }}</p>
          </section>
          <section>
            <h4>Реализация</h4>
            <ul>
              <li v-for="item in activeCase.implementation" :key="item">{{ item }}</li>
            </ul>
          </section>
          <section class="case__result">
            <h4>Результат</h4>
            <p>{{ activeCase.result }}</p>
          </section>
        </div>
      </article>
    </div>
  </section>
</template>
