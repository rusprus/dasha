<script setup>
import { publicPath } from '../lib/publicPath'
import { person } from '../data/portfolio'
</script>

<template>
  <section id="hero" class="hero" data-section>
    <div class="hero__glow" aria-hidden="true" />
    <div class="container hero__grid">
      <div class="hero__copy reveal">
        <p class="eyebrow">{{ person.role }} · {{ person.city }}</p>
        <h1>
          Портфолио
          <span>event-менеджера</span>
        </h1>
        <p class="hero__lead">{{ person.tagline }}</p>
        <p class="hero__name">{{ person.name }}</p>
        <div class="hero__actions">
          <a class="btn btn--solid" href="#cases">Смотреть кейсы</a>
          <a class="btn btn--ghost" :href="`mailto:${person.email}`">{{ person.email }}</a>
        </div>
      </div>

      <div class="hero__visual reveal">
        <p class="hero__word" aria-hidden="true">PORTFOLIO</p>
        <img
          class="hero__photo"
          :src="publicPath('images/hero.webp')"
          :alt="person.name"
          width="592"
          height="887"
        />
        <div class="hero__badge">
          <span>{{ person.city }}</span>
          <strong>зима и Новый год</strong>
        </div>
      </div>
    </div>
  </section>
</template>
