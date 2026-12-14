<script setup>
import { publicPath } from '../lib/publicPath'
import { directing, extras, skills } from '../data/portfolio'
</script>

<template>
  <section id="skills" class="section" data-section>
    <div class="container">
      <div class="skills-intro reveal">
        <div>
          <p class="eyebrow">Больше, чем профессия</p>
          <h2>Дополнительные навыки, которые расширяют мои возможности</h2>
          <div class="extras">
            <article v-for="item in extras" :key="item.title">
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </article>
          </div>
        </div>
        <img
          class="skills-intro__photo"
          :src="publicPath('images/red-stand.webp')"
          alt="Дарья в красном свитере"
          width="282"
          height="913"
        />
      </div>

      <div class="skills-grid">
        <article class="skills-card reveal">
          <p class="eyebrow">Режиссёрская база</p>
          <h3>И сценическая подготовка</h3>
          <p>Я не просто организую мероприятия — я:</p>
          <ul>
            <li v-for="item in directing" :key="item">{{ item }}</li>
          </ul>
          <p>
            Соединяю режиссёрское мышление, сценическую уверенность и управленческую точность
            в реализации проектов.
          </p>
        </article>

        <article class="skills-card skills-card--photo reveal">
          <img
            :src="publicPath('images/red-skills.webp')"
            alt="Дарья, event-менеджер"
            width="270"
            height="789"
          />
        </article>

        <article class="skills-card reveal">
          <p class="eyebrow">Навыки</p>
          <h3>Которыми я обладаю</h3>
          <ul class="skill-pills">
            <li v-for="item in skills" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
