<script setup>
import { publicPath } from '../lib/publicPath'
</script>

<template>
  <section class="winter" aria-label="Зимние и новогодние площадки">
    <div class="container winter__head">
      <p class="eyebrow">Зима и Новый год</p>
      <h2>Праздничные площадки Санкт-Петербурга</h2>
    </div>
    <div class="winter__row">
      <figure>
        <img
          :src="publicPath('images/newyear-yard.webp')"
          alt="Новогодний праздник во дворе Санкт-Петербурга"
          width="768"
          height="576"
        />
      </figure>
      <figure>
        <img
          :src="publicPath('images/winter-mascots.webp')"
          alt="Зимняя программа с ростовыми куклами"
          width="1400"
          height="1050"
        />
      </figure>
      <figure>
        <img
          :src="publicPath('images/santa-kids.webp')"
          alt="Новогодний интерактив с детьми"
          width="768"
          height="576"
        />
      </figure>
      <figure>
        <img
          :src="publicPath('images/stage-hosts.webp')"
          alt="Праздничная сцена в Санкт-Петербурге"
          width="1400"
          height="1050"
        />
      </figure>
    </div>
  </section>
</template>
