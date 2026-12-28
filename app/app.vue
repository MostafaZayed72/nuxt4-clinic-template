<script setup lang="ts">
import { clinicConfig } from '~/config/clinic'

const { t } = useSiteLocale()
useSiteTheme()

const selectedService = ref('')

useSeoMeta({
  title: () => `${t(clinicConfig.clinicName)} | ${t(clinicConfig.doctor.name)}`,
  description: () => t(clinicConfig.tagline),
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <ScrollProgressBar />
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
