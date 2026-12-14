import { onMounted, onUnmounted, ref } from 'vue'

export function usePageChrome(fallbackId = 'hero') {
  const activeId = ref(fallbackId)
  let stop = () => {}

  onMounted(() => {
    const sections = [...document.querySelectorAll('[data-section]')]
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = sections[0]?.id ?? fallbackId
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id
      })
      activeId.value = current
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

    stop = () => {
      window.removeEventListener('scroll', updateActive)
      revealObserver.disconnect()
    }
  })

  onUnmounted(() => stop())

  return { activeId }
}
