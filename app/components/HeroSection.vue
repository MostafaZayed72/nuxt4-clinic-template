<script setup lang="ts">
import { ArrowLeft, ArrowRight, CalendarCheck, ChevronLeft, ChevronRight, ShieldCheck, Star } from '@lucide/vue'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { clinicConfig } from '~/config/clinic'

const { t, isRtl, locale } = useSiteLocale()
const modules = [Autoplay, EffectFade, Pagination, Navigation]
</script>

<template>
  <section id="hero" class="relative w-full overflow-hidden">
    <Swiper
      :key="locale"
      :modules="modules"
      :slides-per-view="1"
      :loop="true"
      effect="fade"
      :speed="900"
      :autoplay="{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }"
      :pagination="{ clickable: true }"
      :navigation="{ nextEl: '.hero-next', prevEl: '.hero-prev' }"
      class="hero-swiper relative h-[84vh] min-h-[580px] max-h-[820px] w-full"
    >
      <SwiperSlide v-for="(slide, idx) in clinicConfig.heroSlides" :key="idx">
        <div class="relative h-full w-full">
          <!-- Background Image -->
          <img
            :src="slide.image"
            :alt="t(slide.headline)"
            class="absolute inset-0 h-full w-full object-cover object-center scale-105 transition-transform duration-[6000ms] ease-out"
          >
          <!-- Editorial Gradient Overlay -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/25"
          />

          <!-- Content Container -->
          <div class="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 lg:px-20 flex items-center">
            <div class="max-w-2xl space-y-6 pt-8">
              <p class="text-sm sm:text-base font-semibold tracking-wide text-[#5EEAD4] uppercase">
                {{ t(slide.eyebrow) }}
              </p>

              <h1
                v-if="idx === 0"
                class="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.2]"
              >
                {{ t(slide.headline) }}
              </h1>
              <h2
                v-else
                class="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.2]"
              >
                {{ t(slide.headline) }}
              </h2>

              <p class="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {{ t(slide.subheadline) }}
              </p>

              <div class="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#booking"
                  class="inline-flex items-center gap-2.5 rounded-xl bg-[#0F6B6E] hover:bg-[#14888C] text-white font-semibold px-6 py-3.5 shadow-lg shadow-[#0F6B6E]/30 transition-all hover:-translate-y-0.5"
                >
                  <CalendarCheck class="w-5 h-5" />
                  <span>{{ t(slide.primaryCta) }}</span>
                </a>
                <a
                  href="#services"
                  class="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/25 font-medium px-6 py-3.5 transition-all"
                >
                  <span>{{ t(slide.secondaryCta) }}</span>
                  <ArrowLeft v-if="isRtl" class="w-4 h-4" />
                  <ArrowRight v-else class="w-4 h-4" />
                </a>
              </div>

              <!-- Subtle Trust Strip -->
              <div class="pt-4 flex flex-wrap items-center gap-6 text-sm text-slate-200/90">
                <div class="flex items-center gap-2">
                  <Star class="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span class="font-semibold text-white">{{ clinicConfig.doctor.rating }}/5</span>
                  <span>{{ t(clinicConfig.doctor.specialtyLabel) }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <ShieldCheck class="w-4 h-4 text-[#5EEAD4]" />
                  <span>{{ t(clinicConfig.contact.city) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>

      <!-- Custom Carousel Controls -->
      <button
        type="button"
        aria-label="Previous slide"
        class="hero-prev hidden md:flex absolute top-1/2 -translate-y-1/2 start-5 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 transition-all cursor-pointer"
      >
        <ChevronRight v-if="isRtl" class="w-5 h-5" />
        <ChevronLeft v-else class="w-5 h-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        class="hero-next hidden md:flex absolute top-1/2 -translate-y-1/2 end-5 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 transition-all cursor-pointer"
      >
        <ChevronLeft v-if="isRtl" class="w-5 h-5" />
        <ChevronRight v-else class="w-5 h-5" />
      </button>
    </Swiper>
  </section>
</template>
