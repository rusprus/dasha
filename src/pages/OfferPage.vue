<script setup>
import { publicPath } from '../lib/publicPath'
import { ref } from 'vue'
import { usePageChrome } from '../composables/usePageChrome'
import WinterGallery from '../components/WinterGallery.vue'
import '../offer.css'
import {
  audiences,
  mailHref,
  offerCases,
  offerNav,
  person,
  proof,
  scopes,
  steps,
} from '../data/offer'

const { activeId } = usePageChrome('top')
const open = ref(false)

function closeMenu() {
  open.value = false
}
</script>

<template>
  <div class="offer">
    <a class="skip-link" href="#proof">Перейти к содержанию</a>

    <header class="offer-header">
      <div class="container offer-header__inner">
        <a class="logo" href="#top" @click="closeMenu">
          <span>DD</span>
          <small>{{ person.role }}</small>
        </a>

        <nav class="nav" :class="{ 'nav--open': open }" aria-label="Разделы лендинга">
          <a
            v-for="item in offerNav"
            :key="item.id"
            :href="`#${item.id}`"
            :class="{ 'is-active': activeId === item.id }"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
          <a href="index.html" @click="closeMenu">Портфолио</a>
        </nav>

        <a class="header__cta" :href="person.phoneHref">{{ person.phone }}</a>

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

    <main>
      <section id="top" class="offer-hero" data-section>
        <div class="container offer-hero__grid">
          <div class="reveal">
            <p class="eyebrow">{{ person.name }} · {{ person.city }}</p>
            <h1>Новогодние праздники <span>под ключ</span></h1>
            <p class="offer-hero__lead">
              Городские, дворовые и зимние программы в Санкт-Петербурге. Беру мероприятие
              целиком: концепция, подрядчики, смета и координация на площадке.
            </p>
            <div class="offer-hero__actions">
              <a class="btn btn--solid" :href="mailHref()">Обсудить дату</a>
              <a class="btn btn--ghost" :href="person.telegram" target="_blank" rel="noreferrer">
                Написать в Telegram
              </a>
            </div>
            <ul class="offer-audiences">
              <li v-for="item in audiences" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div class="offer-hero__visual reveal">
            <img
              :src="publicPath('images/hero.webp')"
              :alt="person.name"
              width="592"
              height="887"
            />
          </div>
        </div>
      </section>

      <WinterGallery />

      <section id="proof" class="section" data-section>
        <div class="container">
          <div class="section-head reveal">
            <p class="eyebrow">Результаты проектов</p>
            <h2>Цифры с площадок, а не обещания</h2>
          </div>
          <div class="proof">
            <article v-for="item in proof" :key="item.value" class="proof__card reveal">
              <strong>{{ item.value }}</strong>
              <h3>{{ item.label }}</h3>
              <p>{{ item.text }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="cases" class="section section--alt" data-section>
        <div class="container">
          <div class="section-head reveal">
            <p class="eyebrow">Кейсы</p>
            <h2>Три программы, которые удержали зал</h2>
          </div>

          <article
            v-for="(item, index) in offerCases"
            :key="item.id"
            class="offer-case reveal"
            :class="{ 'offer-case--flip': index % 2 === 1 }"
          >
            <img :src="item.images[0].src" :alt="item.images[0].alt" width="860" height="640" />
            <div>
              <p class="offer-case__index">Кейс {{ item.number }}</p>
              <h3>
                {{ item.title }}
                <span>{{ item.subtitle }}</span>
              </h3>
              <p>{{ item.problem }}</p>
              <ul>
                <li v-for="point in item.points" :key="point">{{ point }}</li>
              </ul>
              <p class="offer-case__result">{{ item.result }}</p>
              <a class="btn btn--ghost" :href="mailHref(`Хочу программу как «${item.title}»`)">
                Хочу такую программу
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="process" class="section" data-section>
        <div class="container">
          <div class="section-head reveal">
            <p class="eyebrow">Как работаю</p>
            <h2>Что происходит после вашего сообщения</h2>
          </div>
          <ol class="offer-steps">
            <li v-for="(step, index) in steps" :key="step.title" class="reveal">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="budget" class="section section--alt" data-section>
        <div class="container">
          <div class="section-head reveal">
            <p class="eyebrow">Смета</p>
            <h2>Стоимость считается от масштаба, не из прайса</h2>
            <p>
              Готовой вилки в рублях нет: дату, город и число площадок нельзя усреднить.
              После брифа показываю состав работ и где можно сократить бюджет без потери качества.
            </p>
          </div>
          <div class="scopes">
            <article v-for="scope in scopes" :key="scope.title" class="reveal">
              <h3>{{ scope.title }}</h3>
              <p>{{ scope.text }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="why" class="section" data-section>
        <div class="container offer-why">
          <img
            class="reveal"
            :src="publicPath('images/red-stand.webp')"
            alt="Дарья Драгун"
            width="282"
            height="913"
          />
          <div class="reveal">
            <p class="eyebrow">Почему это держится</p>
            <h2>Режиссура программы и управление площадкой в одних руках</h2>
            <p>
              Я не только собираю подрядчиков. Выстраиваю драматургию, чувствую зал и держу
              тайминг, когда на площадке сразу несколько поколений.
            </p>
            <p>
              Дополнительно опираюсь на хореографию, актёрскую подготовку, видео и графику —
              когда событию нужен образ, а не только расписание.
            </p>
          </div>
        </div>
      </section>

      <section id="request" class="offer-request" data-section>
        <div class="container offer-request__grid">
          <div class="reveal">
            <p class="eyebrow">Заявка</p>
            <h2>Напишите дату, город и формат</h2>
            <p>
              Этого достаточно, чтобы предложить механику и понять, беру ли я площадку в работу.
            </p>
            <div class="offer-request__links">
              <a :href="mailHref()">{{ person.email }}</a>
              <a :href="person.phoneHref">{{ person.phone }}</a>
              <a :href="person.telegram" target="_blank" rel="noreferrer">Telegram</a>
            </div>
            <a class="btn btn--solid" :href="mailHref()">Обсудить мероприятие</a>
          </div>
          <img
            class="reveal"
            :src="publicPath('images/thank-you.webp')"
            :alt="person.name"
            width="696"
            height="816"
          />
        </div>
        <footer class="footer container">
          <span>{{ person.role }}</span>
          <a href="index.html">Портфолио</a>
          <span>{{ person.name }}</span>
        </footer>
      </section>
    </main>

    <div class="offer-dock">
      <a :href="person.phoneHref">Позвонить</a>
      <a class="btn btn--solid" :href="mailHref()">Написать</a>
    </div>
  </div>
</template>
