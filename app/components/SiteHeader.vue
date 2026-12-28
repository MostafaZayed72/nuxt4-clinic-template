<script setup lang="ts">
import { CalendarCheck, Globe, Menu, Moon, Sun, X } from '@lucide/vue'
import { clinicConfig } from '~/config/clinic'

const { t, ui, toggleLocale } = useSiteLocale()
const { isDark, toggleTheme } = useSiteTheme()

const mobileOpen = ref(false)
const scrolled = ref(false)

const navLinks = computed(() => [
  { href: '#hero', label: t(ui.nav.home) },
  { href: '#about', label: t(ui.nav.about) },
  { href: '#services', label: t(ui.nav.services) },
  { href: '#articles', label: t(ui.nav.articles) },
  { href: '#testimonials', label: t(ui.nav.testimonials) },
  { href: '#booking', label: t(ui.nav.contact) },
])

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-50 w-full transition-all duration-300',
      scrolled
        ? 'bg-white/90 dark:bg-[#0B1118]/90 backdrop-blur-lg shadow-sm border-b border-slate-200/70 dark:border-slate-800/80 py-2.5'
        : 'bg-[#FAF9F6]/80 dark:bg-[#0B1118]/80 backdrop-blur-md py-3.5',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <!-- Brand / Logo -->
      <a href="#hero" class="flex items-center gap-3 group">
        <ClinicLogo
          :specialty="clinicConfig.specialty"
          :logo-url="clinicConfig.logoUrl"
          :clinic-name="t(clinicConfig.clinicName)"
        />
        <div class="leading-tight">
          <span class="block font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-[#0F6B6E] dark:group-hover:text-[#2DD4BF] transition-colors">
            {{ t(clinicConfig.clinicName) }}
          </span>
          <span class="block text-xs text-slate-500 dark:text-slate-400">
            {{ t(clinicConfig.doctor.name) }}
          </span>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden lg:flex items-center gap-7">
        <a
          v-for="item in navLinks"
          :key="item.href"
          :href="item.href"
          class="text-sm font-medium text-slate-600 hover:text-[#0F6B6E] dark:text-slate-300 dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Actions: Lang, Theme, CTA -->
      <div class="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          @click="toggleLocale"
          class="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0F6B6E] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
        >
          <Globe class="w-4 h-4 text-[#0F6B6E] dark:text-[#2DD4BF]" />
          <span>{{ t(ui.header.switchLang) }}</span>
        </button>

        <button
          type="button"
          :aria-label="t(ui.header.toggleTheme)"
          @click="toggleTheme"
          class="inline-flex items-center justify-center rounded-xl p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0F6B6E] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
        >
          <Sun v-if="isDark" class="w-4 h-4 text-amber-400" />
          <Moon v-else class="w-4 h-4 text-slate-700" />
        </button>

        <a
          href="#booking"
          class="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#0F6B6E] hover:bg-[#0c5659] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-slate-950 font-semibold text-sm px-4 py-2.5 shadow-md shadow-[#0F6B6E]/20 transition-all hover:-translate-y-0.5 whitespace-nowrap"
        >
          <CalendarCheck class="w-4 h-4" />
          <span>{{ t(ui.header.bookCta) }}</span>
        </a>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center rounded-xl p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
          @click="mobileOpen = !mobileOpen"
          aria-label="Menu"
        >
          <X v-if="mobileOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1118] px-4 py-4 space-y-2"
      >
        <a
          v-for="item in navLinks"
          :key="item.href"
          :href="item.href"
          @click="mobileOpen = false"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {{ item.label }}
        </a>
        <a
          href="#booking"
          @click="mobileOpen = false"
          class="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0F6B6E] text-white font-semibold text-sm px-4 py-3"
        >
          <CalendarCheck class="w-4 h-4" />
          <span>{{ t(ui.header.bookCta) }}</span>
        </a>
      </div>
    </Transition>
  </header>
</template>
