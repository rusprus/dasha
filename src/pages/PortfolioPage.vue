<script setup>
import SiteHeader from '../components/SiteHeader.vue'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import FormatSection from '../components/FormatSection.vue'
import TurnkeySection from '../components/TurnkeySection.vue'
import CasesSection from '../components/CasesSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import ContactSection from '../components/ContactSection.vue'
import WinterGallery from '../components/WinterGallery.vue'
import { usePageChrome } from '../composables/usePageChrome'

const { activeId } = usePageChrome('hero')
</script>

<template>
  <a class="skip-link" href="#about">Перейти к содержанию</a>
  <SiteHeader :active-id="activeId" />
  <main>
    <HeroSection />
    <WinterGallery />
    <AboutSection />
    <FormatSection />
    <TurnkeySection />
    <CasesSection />
    <SkillsSection />
    <ContactSection />
  </main>
</template>
