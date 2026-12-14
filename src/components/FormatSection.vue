<script setup>
import { publicPath } from '../lib/publicPath'
import { formats } from '../data/portfolio'
</script>

<template>
  <section id="format" class="section section--alt" data-section>
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Моя профессиональная роль</p>
        <h2>Формат моей работы</h2>
        <p>В Санкт-Петербурге веду мероприятия разных масштабов — от камерной программы до городской и новогодней площадки.</p>
      </div>

      <div class="format">
        <ul class="format__list reveal">
          <li v-for="(item, index) in formats" :key="item">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            {{ item }}
          </li>
        </ul>

        <div class="format__gallery reveal">
          <figure>
            <img
              :src="publicPath('images/festival-lawn.webp')"
              alt="Массовое уличное мероприятие на зелёной площадке"
              width="1024"
              height="768"
            />
          </figure>
          <figure>
            <img
              :src="publicPath('images/folk-costumes.webp')"
              alt="Команда фестивальной площадки в народных костюмах"
              width="1024"
              height="768"
            />
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
