<script setup lang="ts">
import { Mail, MapPin, Phone } from '@lucide/vue'
import { clinicConfig } from '~/config/clinic'

const { t, ui } = useSiteLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24">
      <div class="grid md:grid-cols-12 gap-10">
        <!-- Brand -->
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <ClinicLogo
              :specialty="clinicConfig.specialty"
              :logo-url="clinicConfig.logoUrl"
              :clinic-name="t(clinicConfig.clinicName)"
            />
            <div>
              <span class="block font-bold text-lg text-white">
                {{ t(clinicConfig.clinicName) }}
              </span>
              <span class="block text-xs text-slate-400">
                {{ t(clinicConfig.doctor.name) }}
              </span>
            </div>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
            {{ t(clinicConfig.tagline) }}
          </p>
        </div>

        <!-- Quick Links -->
        <div class="md:col-span-3 space-y-3">
          <h3 class="text-sm font-bold text-white uppercase tracking-wider">
            {{ t(ui.footer.quickLinks) }}
          </h3>
          <ul class="space-y-2 text-sm">
            <li><a href="#hero" class="hover:text-[#2DD4BF] transition-colors">{{ t(ui.nav.home) }}</a></li>
            <li><a href="#about" class="hover:text-[#2DD4BF] transition-colors">{{ t(ui.nav.about) }}</a></li>
            <li><a href="#services" class="hover:text-[#2DD4BF] transition-colors">{{ t(ui.nav.services) }}</a></li>
            <li><a href="#articles" class="hover:text-[#2DD4BF] transition-colors">{{ t(ui.nav.articles) }}</a></li>
            <li><a href="#booking" class="hover:text-[#2DD4BF] transition-colors">{{ t(ui.nav.contact) }}</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="md:col-span-4 space-y-3">
          <h3 class="text-sm font-bold text-white uppercase tracking-wider">
            {{ t(ui.footer.contactInfo) }}
          </h3>
          <div class="space-y-2.5 text-sm">
            <p class="flex items-center gap-2.5">
              <MapPin class="w-4 h-4 text-[#2DD4BF] shrink-0" />
              <span>{{ t(clinicConfig.contact.city) }}</span>
            </p>
            <a :href="`tel:${clinicConfig.contact.phone}`" dir="ltr" class="flex items-center gap-2.5 hover:text-[#2DD4BF]">
              <Phone class="w-4 h-4 text-[#2DD4BF] shrink-0" />
              <span>{{ clinicConfig.contact.phone }}</span>
            </a>
            <a :href="`mailto:${clinicConfig.contact.email}`" dir="ltr" class="flex items-center gap-2.5 hover:text-[#2DD4BF]">
              <Mail class="w-4 h-4 text-[#2DD4BF] shrink-0" />
              <span>{{ clinicConfig.contact.email }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {{ year }} {{ t(clinicConfig.clinicName) }}. {{ t(ui.footer.rights) }}.</p>
        <p>{{ t(clinicConfig.doctor.name) }} — {{ t(clinicConfig.doctor.specialtyLabel) }}</p>
      </div>
    </div>
  </footer>
</template>
