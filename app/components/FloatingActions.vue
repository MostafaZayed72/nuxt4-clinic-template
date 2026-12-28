<script setup lang="ts">
import { ArrowUp, MessageCircle } from '@lucide/vue'
import { clinicConfig } from '~/config/clinic'

const { t, ui, locale } = useSiteLocale()

const scrollPercent = ref(0)
const showScrollTop = ref(false)

const radius = 22
const circumference = 2 * Math.PI * radius

const dashOffset = computed(() => {
  return circumference - (scrollPercent.value / 100) * circumference
})

const whatsappHref = computed(() => {
  const text =
    locale.value === 'ar'
      ? `مرحباً، أود الاستفسار وحجز موعد في ${clinicConfig.clinicName.ar}`
      : `Hello, I would like to inquire and book an appointment at ${clinicConfig.clinicName.en}`
  return `https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`
})

const handleScroll = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  showScrollTop.value = scrollTop > 200
  if (docHeight <= 0) {
    scrollPercent.value = 0
    return
  }
  scrollPercent.value = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})
</script>

<template>
  <!-- Floating WhatsApp Button -->
  <a
    :href="whatsappHref"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="t(ui.footer.whatsappFloat)"
    class="group fixed bottom-6 end-6 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 sm:px-4 sm:py-3 shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:-translate-y-1"
  >
    <span class="relative flex h-6 w-6 items-center justify-center">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75" />
      <MessageCircle class="w-6 h-6 relative fill-white/15" />
    </span>
    <span class="hidden sm:inline-block text-sm font-semibold whitespace-nowrap">
      {{ t(ui.footer.whatsappFloat) }}
    </span>
  </a>

  <!-- Circular Scroll-Up Progress Button -->
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4 scale-90"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-4 scale-90"
  >
    <button
      v-if="showScrollTop"
      type="button"
      :aria-label="t(ui.footer.scrollTop)"
      @click="scrollToTop"
      class="fixed bottom-6 start-6 z-50 h-13 w-13 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center text-[#0F6B6E] dark:text-[#2DD4BF] hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
    >
      <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 52 52">
        <circle
          cx="26"
          cy="26"
          :r="radius"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          class="opacity-15"
        />
        <circle
          cx="26"
          cy="26"
          :r="radius"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          class="transition-[stroke-dashoffset] duration-75 ease-out"
        />
      </svg>
      <ArrowUp class="w-5 h-5 relative z-10" />
    </button>
  </Transition>
</template>
