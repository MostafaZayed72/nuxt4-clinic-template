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

useSeoMeta({
  title: () => `${t(clinic.value.clinicName)} | ${t(clinic.value.doctor.name)}`,
  description: () => t(clinic.value.tagline),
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
