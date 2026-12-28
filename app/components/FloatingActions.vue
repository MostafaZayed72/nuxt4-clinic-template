<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'

const props = defineProps<{
  whatsappNumber?: string
  whatsappMessage?: string
}>()

const { clinic } = useActiveClinic()
const { t, ui, locale } = useSiteLocale()

const scrollPercent = ref(0)
const showScrollTop = ref(false)

const radius = 22
const circumference = 2 * Math.PI * radius

const dashOffset = computed(() => {
  return circumference - (scrollPercent.value / 100) * circumference
})

const whatsappHref = computed(() => {
  const number = props.whatsappNumber || clinic.value.contact.whatsapp
  const text =
    props.whatsappMessage ||
    (locale.value === 'ar'
      ? `مرحباً، أود الاستفسار وحجز موعد في ${clinic.value.clinicName.ar}`
      : `Hello, I would like to inquire and book an appointment at ${clinic.value.clinicName.en}`)
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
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
      <svg class="w-6 h-6 relative fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.266.641.906 2.219.984 2.375.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
      </svg>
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
