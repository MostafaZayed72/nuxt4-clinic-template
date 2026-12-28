<script setup lang="ts">
import { Quote, Star } from '@lucide/vue'
import { clinicConfig } from '~/config/clinic'

const { t, ui, locale } = useSiteLocale()

const row1Doubled = computed(() => [
  ...clinicConfig.testimonialsRow1,
  ...clinicConfig.testimonialsRow1,
])

const row2Doubled = computed(() => [
  ...clinicConfig.testimonialsRow2,
  ...clinicConfig.testimonialsRow2,
])
</script>

<template>
  <section id="testimonials" class="py-20 lg:py-28 bg-[#FAF9F6] dark:bg-[#0B1118] overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div class="max-w-2xl mx-auto text-center space-y-3" data-aos="fade-up">
        <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
          {{ t(ui.testimonials.eyebrow) }}
        </p>
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {{ t(ui.testimonials.title) }}
        </h2>
        <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {{ t(ui.testimonials.subtitle) }}
        </p>
      </div>
    </div>

    <!-- Opposite-Direction Dual Marquee Strips -->
    <div class="marquee-wrapper space-y-6 relative" dir="ltr">
      <!-- Side Fade Masks -->
      <div class="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10 bg-gradient-to-r from-[#FAF9F6] dark:from-[#0B1118] to-transparent" />
      <div class="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10 bg-gradient-to-l from-[#FAF9F6] dark:from-[#0B1118] to-transparent" />

      <!-- Row 1: Moves Left -->
      <div class="overflow-hidden">
        <div class="animate-marquee-left gap-5 px-2.5">
          <div
            v-for="(item, idx) in row1Doubled"
            :key="`r1-${item.id}-${idx}`"
            :dir="locale === 'ar' ? 'rtl' : 'ltr'"
            class="w-[320px] sm:w-[370px] shrink-0 rounded-2xl bg-white dark:bg-[#131C26] p-6 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-1 text-amber-400">
                <Star v-for="n in item.rating" :key="n" class="w-4 h-4 fill-current" />
              </div>
              <Quote class="w-5 h-5 text-[#0F6B6E]/25 dark:text-[#2DD4BF]/25" />
            </div>

            <p class="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-5">
              "{{ t(item.quote) }}"
            </p>

            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <div>
                <p class="font-bold text-sm text-slate-900 dark:text-white">
                  {{ t(item.name) }}
                </p>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  {{ t(item.location) }}
                </p>
              </div>
              <span class="text-[11px] font-medium text-[#0F6B6E] dark:text-[#2DD4BF] bg-[#0F6B6E]/10 dark:bg-[#2DD4BF]/10 px-2.5 py-1 rounded-full">
                {{ t(item.treatment) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 2: Moves Right (Opposite Direction) -->
      <div class="overflow-hidden">
        <div class="animate-marquee-right gap-5 px-2.5">
          <div
            v-for="(item, idx) in row2Doubled"
            :key="`r2-${item.id}-${idx}`"
            :dir="locale === 'ar' ? 'rtl' : 'ltr'"
            class="w-[320px] sm:w-[370px] shrink-0 rounded-2xl bg-white dark:bg-[#131C26] p-6 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-1 text-amber-400">
                <Star v-for="n in item.rating" :key="n" class="w-4 h-4 fill-current" />
              </div>
              <Quote class="w-5 h-5 text-[#C89B54]/35" />
            </div>

            <p class="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-5">
              "{{ t(item.quote) }}"
            </p>

            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <div>
                <p class="font-bold text-sm text-slate-900 dark:text-white">
                  {{ t(item.name) }}
                </p>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  {{ t(item.location) }}
                </p>
              </div>
              <span class="text-[11px] font-medium text-[#C89B54] bg-[#C89B54]/10 px-2.5 py-1 rounded-full">
                {{ t(item.treatment) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
