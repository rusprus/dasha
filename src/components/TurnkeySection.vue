<script setup>
import { publicPath } from '../lib/publicPath'
import { fieldWork, turnkeySteps } from '../data/portfolio'
</script>

<template>
  <section id="turnkey" class="section" data-section>
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Мероприятие «под ключ»</p>
        <h2>Что я делаю на каждом этапе</h2>
      </div>

      <div class="turnkey-hero reveal">
        <img
          :src="publicPath('images/winter-mascots.webp')"
          alt="Зимняя программа с ростовыми куклами"
          width="1400"
          height="1050"
        />
      </div>

      <div class="steps">
        <article v-for="(step, index) in turnkeySteps" :key="step.title" class="step reveal">
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <h3>{{ step.title }}</h3>
          <ul>
            <li v-for="item in step.items" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>

      <div class="field">
        <article v-for="block in fieldWork" :key="block.title" class="field__card reveal">
          <img :src="block.image" :alt="block.alt" width="576" height="432" />
          <div>
            <h3>{{ block.title }}</h3>
            <ul>
              <li v-for="item in block.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
