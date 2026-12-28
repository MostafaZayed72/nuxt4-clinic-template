<script setup lang="ts">
import { findDoctorBySlug } from '~/config/doctorsRegistry'

const route = useRoute()
const { t } = useSiteLocale()
const { clinic, setActiveClinic } = useActiveClinic()

const slug = computed(() => String(route.params.slug || ''))
const entry = computed(() => findDoctorBySlug(slug.value))

if (!entry.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Clinic not found',
  })
}

watch(
  entry,
  (val) => {
    if (val) {
      setActiveClinic(val.config, val.logoVariant ?? 'default')
    }
  },
  { immediate: true },
)

const selectedService = ref('')
const requestUrl = useRequestURL()
const ogImageUrl = computed(() => {
  const path = clinic.value.heroSlides[0]?.image || clinic.value.doctor.photoUrl
  return path.startsWith('http') ? path : `${requestUrl.origin}${path}`
})
const pageTitle = computed(() => `${t(clinic.value.clinicName)} | ${t(clinic.value.doctor.name)}`)
const pageDesc = computed(() => t(clinic.value.tagline))

useSeoMeta({
  title: () => pageTitle.value,
  description: () => pageDesc.value,
  ogTitle: () => pageTitle.value,
  ogDescription: () => pageDesc.value,
  ogType: 'website',
  ogUrl: () => requestUrl.href,
  ogImage: () => ogImageUrl.value,
  ogImageWidth: 1200,
  ogImageHeight: 675,
  ogImageAlt: () => pageTitle.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => pageTitle.value,
  twitterDescription: () => pageDesc.value,
  twitterImage: () => ogImageUrl.value,
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <SiteHeader />

    <main class="flex-1">
      <HeroSection />
      <AboutDoctorSection />
      <ServicesSection @select-service="selectedService = $event" />
      <ArticlesSection />
      <TestimonialsSection />
      <BookingContactSection :selected-service="selectedService" />
    </main>

    <SiteFooter />
    <FloatingActions />
  </div>
</template>
