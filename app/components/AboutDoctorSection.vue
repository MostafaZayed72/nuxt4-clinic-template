<script setup lang="ts">
import { Award, CheckCircle2, Star, Users } from '@lucide/vue'
import { clinicConfig } from '~/config/clinic'

const { t, ui } = useSiteLocale()
</script>

<template>
  <section id="about" class="py-20 lg:py-28 bg-white dark:bg-[#0E1620]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Doctor Portrait Column -->
        <div class="lg:col-span-5" data-aos="fade-up">
          <div class="relative mx-auto max-w-md lg:max-w-none">
            <div class="aspect-[3/4] overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800 shadow-xl">
              <img
                :src="clinicConfig.doctor.photoUrl"
                :alt="t(clinicConfig.doctor.name)"
                class="h-full w-full object-cover object-top"
              >
            </div>

            <!-- Floating Experience Summary Card -->
            <div
              class="absolute -bottom-6 start-6 end-6 sm:start-8 sm:end-8 rounded-2xl bg-white dark:bg-[#131C26] p-5 shadow-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4"
            >
              <div>
                <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ t(clinicConfig.doctor.specialtyLabel) }}
                </p>
                <p class="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  {{ t(clinicConfig.doctor.name) }}
                </p>
              </div>
              <div class="flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 px-3 py-2 text-amber-600 dark:text-amber-400 shrink-0">
                <Star class="w-4 h-4 fill-current" />
                <span class="font-bold text-sm">{{ clinicConfig.doctor.rating }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bio & Credentials Column -->
        <div class="lg:col-span-7 space-y-8 pt-6 lg:pt-0" data-aos="fade-up" data-aos-delay="120">
          <div class="space-y-3">
            <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
              {{ t(ui.about.eyebrow) }}
            </p>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
              {{ t(clinicConfig.doctor.name) }}
            </h2>
            <p class="text-lg font-medium text-[#0F6B6E] dark:text-[#5EEAD4]">
              {{ t(clinicConfig.doctor.title) }}
            </p>
          </div>

          <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ t(clinicConfig.doctor.bio) }}
          </p>

          <!-- Credentials -->
          <div class="space-y-3">
            <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide flex items-center gap-2">
              <Award class="w-4 h-4 text-[#C89B54]" />
              <span>{{ t(ui.about.credentialsTitle) }}</span>
            </h3>
            <ul class="space-y-2.5">
              <li
                v-for="(cred, i) in clinicConfig.doctor.credentials"
                :key="i"
                class="flex items-start gap-3 text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 class="w-5 h-5 text-[#0F6B6E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>{{ t(cred) }}</span>
              </li>
            </ul>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div class="rounded-2xl bg-[#FAF9F6] dark:bg-[#131C26] p-4 border border-slate-200/60 dark:border-slate-800">
              <p class="text-2xl sm:text-3xl font-bold text-[#0F6B6E] dark:text-[#2DD4BF]">
                +{{ clinicConfig.doctor.experienceYears }}
              </p>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {{ t(ui.about.experienceLabel) }}
              </p>
            </div>
            <div class="rounded-2xl bg-[#FAF9F6] dark:bg-[#131C26] p-4 border border-slate-200/60 dark:border-slate-800">
              <p class="text-2xl sm:text-3xl font-bold text-[#0F6B6E] dark:text-[#2DD4BF]">
                {{ clinicConfig.doctor.patientsCount }}
              </p>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {{ t(ui.about.patientsLabel) }}
              </p>
            </div>
            <div class="rounded-2xl bg-[#FAF9F6] dark:bg-[#131C26] p-4 border border-slate-200/60 dark:border-slate-800">
              <p class="text-2xl sm:text-3xl font-bold text-[#0F6B6E] dark:text-[#2DD4BF]">
                {{ clinicConfig.doctor.proceduresCount }}
              </p>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {{ t(ui.about.proceduresLabel) }}
              </p>
            </div>
            <div class="rounded-2xl bg-[#FAF9F6] dark:bg-[#131C26] p-4 border border-slate-200/60 dark:border-slate-800">
              <p class="text-2xl sm:text-3xl font-bold text-[#C89B54] flex items-center gap-1">
                <span>{{ clinicConfig.doctor.rating }}</span>
                <Users class="w-5 h-5" />
              </p>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {{ t(ui.about.ratingLabel) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
