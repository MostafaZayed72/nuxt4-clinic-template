<script setup lang="ts">
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  Clock,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from '@lucide/vue'

const { clinic } = useActiveClinic()
const emit = defineEmits<{
  selectService: [serviceTitle: string]
}>()

const { t, ui, isRtl } = useSiteLocale()

const iconMap: Record<string, any> = {
  HeartPulse,
  Activity,
  ShieldCheck,
  Stethoscope,
  ClipboardCheck,
  Sparkles,
}

const handleBookService = (title: string) => {
  emit('selectService', title)
  const el = document.getElementById('booking')
  el?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="services" class="py-20 lg:py-28 bg-[#FAF9F6] dark:bg-[#0B1118]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-2xl mx-auto text-center space-y-3 mb-14" data-aos="fade-up">
        <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
          {{ t(ui.services.eyebrow) }}
        </p>
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {{ t(ui.services.title) }}
        </h2>
        <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {{ t(ui.services.subtitle) }}
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="(service, idx) in clinic.services"
          :key="service.id"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
          class="group rounded-2xl overflow-hidden bg-white dark:bg-[#131C26] border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <!-- Service Image Header -->
            <div v-if="service.image" class="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-800">
              <img
                :src="service.image"
                :alt="t(service.title)"
                class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              >
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
              <span class="absolute top-3 end-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                <Clock class="w-3.5 h-3.5 text-[#0F6B6E] dark:text-[#2DD4BF]" />
                {{ t(service.duration) }}
              </span>
              <div class="absolute bottom-3 start-3 h-10 w-10 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm text-[#0F6B6E] dark:text-[#2DD4BF] flex items-center justify-center shadow-md">
                <component :is="iconMap[service.icon] || Stethoscope" class="w-5 h-5" />
              </div>
            </div>

            <div class="p-6">
              <div v-if="!service.image" class="flex items-center justify-between gap-4 mb-5">
                <div class="h-12 w-12 rounded-xl bg-[#0F6B6E]/10 dark:bg-[#2DD4BF]/10 text-[#0F6B6E] dark:text-[#2DD4BF] flex items-center justify-center">
                  <component :is="iconMap[service.icon] || Stethoscope" class="w-6 h-6" />
                </div>
                <span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-full">
                  <Clock class="w-3.5 h-3.5" />
                  {{ t(service.duration) }}
                </span>
              </div>

              <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2.5">
                {{ t(service.title) }}
              </h3>
              <p class="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {{ t(service.description) }}
              </p>
            </div>
          </div>

          <div class="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              @click="handleBookService(t(service.title))"
              class="inline-flex items-center gap-2 text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] hover:gap-3 transition-all cursor-pointer"
            >
              <span>{{ t(ui.services.bookService) }}</span>
              <ArrowLeft v-if="isRtl" class="w-4 h-4" />
              <ArrowRight v-else class="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
