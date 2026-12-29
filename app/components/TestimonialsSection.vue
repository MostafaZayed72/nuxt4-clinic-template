<script setup lang="ts">
import { Quote, Star } from '@lucide/vue'

const { clinic } = useActiveClinic()
const { t, ui, locale } = useSiteLocale()

const row1Doubled = computed(() => [
  ...clinic.value.testimonialsRow1,
  ...clinic.value.testimonialsRow1,
])

const row2Doubled = computed(() => [
  ...clinic.value.testimonialsRow2,
  ...clinic.value.testimonialsRow2,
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

    <!-- Rate Us on Google CTA -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center" data-aos="fade-up">
      <a
        :href="clinic.googleReviewUrl || 'https://g.page/r/CRjknlDgadgwEAE/review'"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-3 rounded-2xl bg-white dark:bg-[#131C26] hover:bg-slate-50 dark:hover:bg-slate-800/90 px-6 py-3.5 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
      >
        <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
          <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.98-2.19-6.96-5.13H1.03v3.14C3.05 21.18 7.21 24 12 24Z" />
          <path fill="#FBBC05" d="M5.04 14.04A7.19 7.19 0 0 1 4.66 12c0-.71.13-1.4.38-2.04V6.82H1.03A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.03 5.18l4.01-3.14Z" />
          <path fill="#EA4335" d="M12 4.83c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.82 1.03 6.82l4.01 3.14c.98-2.94 3.72-5.13 6.96-5.13Z" />
        </svg>
        <span class="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
          {{ t(ui.testimonials.rateGoogle) }}
        </span>
        <span class="inline-flex items-center gap-0.5 text-amber-400">
          <Star class="w-4 h-4 fill-current" />
        </span>
      </a>
    </div>
  </section>
</template>
