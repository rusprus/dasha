<script setup>
import { publicPath } from '../lib/publicPath'
import { person } from '../data/portfolio'
</script>

<template>
  <section id="contacts" class="contacts" data-section>
    <div class="container contacts__grid">
      <div class="contacts__copy reveal">
        <p class="eyebrow">Контакты</p>
        <h2>Thank you</h2>
        <p>
          Если нужно мероприятие от идеи до площадки — напишите. Обсудим формат, сроки и задачу.
        </p>
        <p class="contacts__name">{{ person.name }}</p>
        <div class="contacts__links">
          <a :href="`mailto:${person.email}`">{{ person.email }}</a>
          <a :href="person.phoneHref">{{ person.phone }}</a>
          <a :href="person.telegram" target="_blank" rel="noreferrer">Telegram</a>
        </div>
        <a class="btn btn--solid" :href="`mailto:${person.email}`">Обсудить проект</a>
      </div>

      <img
        class="contacts__photo reveal"
        :src="publicPath('images/thank-you.webp')"
        :alt="person.name"
        width="696"
        height="816"
      />
    </div>
    <footer class="footer container">
      <span>{{ person.role }}</span>
      <a href="offer.html">Продающий лендинг</a>
      <span>{{ person.name }}</span>
    </footer>
  </section>
</template>
