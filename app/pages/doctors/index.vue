<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  MapPin,
  Moon,
  Search,
  Sun,
} from '@lucide/vue'
import { doctorsRegistry } from '~/config/doctorsRegistry'
import type { MedicalSpecialty } from '~/config/clinic'

const { t, locale, isRtl, toggleLocale } = useSiteLocale()
const { isDark, toggleTheme } = useSiteTheme()

const searchQuery = ref('')
const selectedSpecialty = ref<'all' | MedicalSpecialty>('all')
const currentPage = ref(1)
const perPage = 6

const specialties = computed(() => {
  const unique = Array.from(new Set(doctorsRegistry.map((d) => d.config.specialty)))
  const labels: Record<string, { ar: string; en: string }> = {
    all: { ar: 'الكل', en: 'All' },
    dentistry: { ar: 'طب الأسنان', en: 'Dentistry' },
    cardiology: { ar: 'أمراض القلب', en: 'Cardiology' },
    pediatrics: { ar: 'طب الأطفال', en: 'Pediatrics' },
    dermatology: { ar: 'الجلدية', en: 'Dermatology' },
    orthopedics: { ar: 'العظام', en: 'Orthopedics' },
    ophthalmology: { ar: 'العيون', en: 'Ophthalmology' },
    gynecology: { ar: 'النساء والتوليد', en: 'Gynecology' },
    nutrition: { ar: 'التغذية العلاجية', en: 'Clinical Nutrition' },
    general: { ar: 'طب عام', en: 'General' },
  }
  return ['all', ...unique].map((key) => ({
    key: key as 'all' | MedicalSpecialty,
    label: labels[key] ?? { ar: key, en: key },
  }))
})

const filteredDoctors = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return doctorsRegistry.filter((entry) => {
    const matchesSpecialty =
      selectedSpecialty.value === 'all' || entry.config.specialty === selectedSpecialty.value
    if (!matchesSpecialty) return false
    if (!q) return true
    const haystack = [
      entry.config.clinicName.ar,
      entry.config.clinicName.en,
      entry.config.doctor.name.ar,
      entry.config.doctor.name.en,
      entry.config.doctor.specialtyLabel.ar,
      entry.config.doctor.specialtyLabel.en,
      entry.config.contact.city.ar,
      entry.config.contact.city.en,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredDoctors.value.length / perPage)))

const paginatedDoctors = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredDoctors.value.slice(start, start + perPage)
})

watch([searchQuery, selectedSpecialty], () => {
  currentPage.value = 1
})

const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const requestUrl = useRequestURL()
const ogImageUrl = computed(() => `${requestUrl.origin}/images/og/alexdoctors-og-v2.jpg`)
const pageTitle = computed(() =>
  locale.value === 'ar'
    ? 'دليل مواقع الأطباء والعيادات | الإسكندرية'
    : 'All Doctor Clinic Websites | Alexandria',
)
const pageDesc = computed(() =>
  locale.value === 'ar'
    ? 'تصفح جميع نماذج مواقع الأطباء والعيادات الطبية في الإسكندرية حسب التخصص.'
    : 'Browse all live doctor and medical clinic website showcases in Alexandria.',
)

useSeoMeta({
  title: () => pageTitle.value,
  description: () => pageDesc.value,
  ogTitle: () => pageTitle.value,
  ogDescription: () => pageDesc.value,
  ogType: 'website',
  ogUrl: () => requestUrl.href,
  ogImage: () => ogImageUrl.value,
  ogImageSecureUrl: () => ogImageUrl.value,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => pageTitle.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => pageTitle.value,
  twitterDescription: () => pageDesc.value,
  twitterImage: () => ogImageUrl.value,
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FAF9F6] dark:bg-[#0B1118]">
    <!-- Header -->
    <header class="sticky top-0 z-50 w-full bg-white/90 dark:bg-[#0B1118]/90 backdrop-blur-lg border-b border-slate-200/70 dark:border-slate-800/80 py-3">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <NuxtLink to="/" aria-label="Home" class="flex items-center shrink-0">
          <AgencyLogo />
        </NuxtLink>

        <div class="flex items-center gap-2">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0F6B6E] dark:hover:text-[#2DD4BF]"
          >
            <ArrowRight v-if="isRtl" class="w-4 h-4" />
            <ArrowLeft v-else class="w-4 h-4" />
            <span>{{ locale === 'ar' ? 'الرئيسية' : 'Home' }}</span>
          </NuxtLink>

          <button
            type="button"
            @click="toggleLocale"
            class="inline-flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Globe class="w-4 h-4 text-[#0F6B6E] dark:text-[#2DD4BF]" />
            <span>{{ locale === 'ar' ? 'EN' : 'عربي' }}</span>
          </button>

          <button
            type="button"
            aria-label="Toggle theme"
            @click="toggleTheme"
            class="inline-flex items-center justify-center rounded-xl p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Sun v-if="isDark" class="w-4 h-4 text-amber-400" />
            <Moon v-else class="w-4 h-4 text-slate-700" />
          </button>
        </div>
      </div>
    </header>

    <main class="flex-1 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <!-- Title & Counter -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-2">
            <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
              {{ locale === 'ar' ? 'متزامن تلقائياً' : 'Live Synchronized Directory' }}
            </p>
            <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {{ locale === 'ar' ? 'جميع نماذج مواقع الأطباء' : 'All Doctor Website Showcases' }}
            </h1>
            <p class="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              {{
                locale === 'ar'
                  ? `عرض ${filteredDoctors.length} عيادة وطبيب متخصص في الإسكندرية`
                  : `Showing ${filteredDoctors.length} specialized clinics in Alexandria`
              }}
            </p>
          </div>

          <!-- Search Box -->
          <div class="relative w-full md:w-80">
            <Search class="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="locale === 'ar' ? 'ابحث باسم الدكتور أو التخصص أو المنطقة...' : 'Search doctor, specialty, area...'"
              class="w-full rounded-xl bg-white dark:bg-[#131C26] border border-slate-200 dark:border-slate-700 ps-11 pe-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
            >
          </div>
        </div>

        <!-- Specialty Filter Pills -->
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="spec in specialties"
            :key="spec.key"
            type="button"
            @click="selectedSpecialty = spec.key"
            :class="[
              'rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border',
              selectedSpecialty === spec.key
                ? 'bg-[#0F6B6E] dark:bg-[#14B8A6] text-white dark:text-slate-950 border-transparent shadow-sm'
                : 'bg-white dark:bg-[#131C26] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#0F6B6E]',
            ]"
          >
            {{ t(spec.label) }}
          </button>
        </div>

        <!-- Doctors Grid -->
        <div v-if="paginatedDoctors.length > 0" class="grid md:grid-cols-3 gap-7">
          <article
            v-for="entry in paginatedDoctors"
            :key="entry.slug"
            class="group rounded-3xl overflow-hidden bg-white dark:bg-[#131C26] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div class="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-white via-[#F4F8F8] to-[#E6F1F1] dark:from-[#16212E] dark:via-[#131C26] dark:to-[#0F1722] flex items-center justify-center border-b border-slate-100 dark:border-slate-800/80">
                <img
                  v-if="entry.cardImage || entry.config.logoUrl"
                  :src="entry.cardImage || entry.config.logoUrl"
                  :alt="t(entry.config.clinicName)"
                  class="h-full w-full object-contain p-6 bg-white group-hover:scale-105 transition-transform duration-500"
                >
                <div v-else class="group-hover:scale-105 transition-transform duration-500">
                  <ClinicLogo
                    :specialty="entry.config.specialty"
                    :clinic-name="t(entry.config.clinicName)"
                    :variant="entry.logoVariant"
                    size="xl"
                  />
                </div>
                <span class="absolute top-3 start-3 rounded-lg bg-white/95 dark:bg-slate-900/95 px-3 py-1 text-xs font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] shadow-sm border border-slate-200/60 dark:border-slate-700/60">
                  {{ t(entry.featuredTag) }}
                </span>
              </div>

              <div class="p-6 space-y-4">
                <div class="flex items-center gap-3">
                  <ClinicLogo
                    :specialty="entry.config.specialty"
                    :logo-url="entry.config.logoUrl"
                    :clinic-name="t(entry.config.clinicName)"
                    :variant="entry.logoVariant"
                  />
                  <div class="min-w-0">
                    <h2 class="font-bold text-base text-slate-900 dark:text-white truncate">
                      {{ t(entry.config.clinicName) }}
                    </h2>
                    <p class="text-xs text-[#0F6B6E] dark:text-[#2DD4BF] font-medium truncate">
                      {{ t(entry.config.doctor.name) }}
                    </p>
                  </div>
                </div>

                <p class="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {{ t(entry.config.tagline) }}
                </p>

                <p class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin class="w-3.5 h-3.5 text-[#C89B54] shrink-0" />
                  <span class="truncate">{{ t(entry.config.contact.city) }}</span>
                </p>
              </div>
            </div>

            <div class="px-6 pb-6 pt-2">
              <NuxtLink
                :to="`/doctors/${entry.slug}`"
                class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6B6E] hover:bg-[#0c5659] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-slate-950 font-semibold text-sm py-3 px-4 transition-all"
              >
                <span>{{ locale === 'ar' ? 'فتح موقع العيادة' : 'Open Clinic Website' }}</span>
                <ExternalLink class="w-4 h-4" />
              </NuxtLink>
            </div>
          </article>
        </div>

        <!-- Empty State -->
        <div
          v-else
          class="rounded-3xl bg-white dark:bg-[#131C26] p-12 text-center border border-slate-200 dark:border-slate-800"
        >
          <p class="text-slate-600 dark:text-slate-300 font-medium">
            {{ locale === 'ar' ? 'لا توجد نتائج مطابقة للبحث.' : 'No matching clinics found.' }}
          </p>
        </div>

        <!-- Pagination Controls -->
        <div
          v-if="totalPages > 1"
          class="pt-4 flex items-center justify-center gap-2"
          aria-label="Pagination"
        >
          <button
            type="button"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
            class="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C26] text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight v-if="isRtl" class="w-4 h-4" />
            <ChevronLeft v-else class="w-4 h-4" />
          </button>

          <button
            v-for="page in totalPages"
            :key="page"
            type="button"
            @click="goToPage(page)"
            :class="[
              'h-10 min-w-10 px-3 rounded-xl text-sm font-bold transition-all cursor-pointer border',
              currentPage === page
                ? 'bg-[#0F6B6E] dark:bg-[#14B8A6] text-white dark:text-slate-950 border-transparent shadow-sm'
                : 'bg-white dark:bg-[#131C26] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#0F6B6E]',
            ]"
          >
            {{ page }}
          </button>

          <button
            type="button"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
            class="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C26] text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft v-if="isRtl" class="w-4 h-4" />
            <ChevronRight v-else class="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>

    <footer class="bg-slate-950 text-slate-400 py-8 px-4 text-center text-xs border-t border-slate-800">
      <p>© {{ new Date().getFullYear() }} MedicaWeb Alexandria</p>
      <div class="max-w-7xl mx-auto">
        <PoweredByZayedX />
      </div>
    </footer>

    <FloatingActions
      whatsapp-number="201099658770"
      :whatsapp-message="locale === 'ar' ? 'مرحباً، أرغب في إنشاء موقع إلكتروني احترافي لعيادتي' : 'Hello, I would like to build a custom website for my clinic'"
    />
  </div>
</template>
