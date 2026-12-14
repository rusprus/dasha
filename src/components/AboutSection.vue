<script setup>
import { publicPath } from '../lib/publicPath'
</script>

<template>
  <section id="about" class="section" data-section>
    <div class="container about">
      <div class="about__media reveal">
        <img
          class="about__stage"
          :src="publicPath('images/stage-hosts.webp')"
          alt="Дарья на сцене городского мероприятия"
          width="1400"
          height="1050"
        />
      </div>

      <div class="about__copy reveal">
        <p class="eyebrow">Обо мне сегодня</p>
        <h2>Собираю событие так, чтобы его прожили все поколения</h2>
        <ul class="about__roles">
          <li>Заместитель руководителя по организации мероприятий</li>
          <li>Ведущий специалист по профилактике асоциальных явлений среди молодежи</li>
        </ul>
        <p>
          Event Manager с опытом организации городских культурных мероприятий в Санкт-Петербурге.
          Работаю с зимними и новогодними праздниками, фестивалями и интерактивными площадками.
        </p>
        <p>
          Отвечаю за концепцию, координацию подрядчиков и реализацию проекта «под ключ».
        </p>
      </div>
    </div>
  </section>
</template>
