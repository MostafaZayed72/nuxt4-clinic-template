<script setup lang="ts">
import type { MedicalSpecialty } from '~/config/clinic'

const props = defineProps<{
  specialty: MedicalSpecialty
  logoUrl?: string
  clinicName: string
  variant?: 'default' | 'angel' | 'dental-smile'
  size?: 'md' | 'xl'
}>()

const isXl = computed(() => props.size === 'xl')
</script>

<template>
  <div class="flex items-center gap-3 shrink-0">
    <img
      v-if="logoUrl"
      :src="logoUrl"
      :alt="clinicName"
      :class="[
        'rounded-xl object-contain bg-white shadow-sm border border-slate-200/70 dark:border-slate-700',
        isXl ? 'h-24 w-auto max-w-[220px] px-3 py-2 rounded-2xl' : 'h-10 w-auto max-w-[130px] px-2 py-1',
      ]"
    >
    <!-- Auto-generated Specialty SVG Logo -->
    <div
      v-else
      :class="[
        'bg-gradient-to-br from-[#0F6B6E] to-[#14888C] dark:from-[#14B8A6] dark:to-[#0F6B6E] flex items-center justify-center text-white shadow-md shadow-[#0F6B6E]/20',
        isXl ? 'h-24 w-24 rounded-3xl shadow-xl scale-125' : 'h-11 w-11 rounded-xl',
      ]"
      aria-hidden="true"
    >
      <!-- Cardiology -->
      <svg v-if="specialty === 'cardiology'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M6.5 11H9l1.5-3 2 6 1.5-3h3.5" />
      </svg>
      <!-- Angel Dental Clinic: Tooth + Wing + Halo -->
      <svg v-else-if="specialty === 'dentistry' && variant === 'angel'" class="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="15" cy="4.2" rx="4.5" ry="1.4" stroke="#FDE68A" stroke-width="1.6" />
        <path d="M9.5 11.5C6.5 10.5 4.2 8.8 3 6.5c.8 2.6 2.1 4.4 4.2 5.7-1.6-.2-3-.7-4.2-1.5 1 2 2.6 3.4 5 4.1" stroke="#FDE68A" stroke-width="1.5" />
        <path d="M11 8.5c-2.2 0-3.5 1.8-3.5 4.3 0 2.1 1 3.7 1.6 5.4.6 1.7 1.1 5.6 2.5 5.6 1.1 0 1.6-2.6 2.3-4.1.3-.8.9-1.2 1.8-1.2s1.5.4 1.8 1.2c.7 1.5 1.2 4.1 2.3 4.1 1.4 0 1.9-3.9 2.5-5.6.6-1.7 1.6-3.3 1.6-5.4 0-2.5-1.3-4.3-3.5-4.3-1.6 0-2.8.9-4.7.9s-3.1-.9-4.7-.9Z" />
      </svg>
      <!-- Dentistry (El Sheikh Dental Emblem) -->
      <svg v-else-if="specialty === 'dentistry'" class="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8.5 4.5C5.6 4.5 4 6.8 4 10c0 2.7 1.3 4.6 2 6.8.7 2.2 1.3 7.2 3 7.2 1.4 0 2-3.4 2.8-5.3.4-1 1.1-1.6 2.2-1.6s1.8.6 2.2 1.6c.8 1.9 1.4 5.3 2.8 5.3 1.7 0 2.3-5 3-7.2.7-2.2 2-4.1 2-6.8 0-3.2-1.6-5.5-4.5-5.5-2 0-3.5 1.1-5.5 1.1S10.5 4.5 8.5 4.5Z" />
        <path d="M9.5 10.5c1.3 1.1 3.1 1.5 4.5 1.5s3.2-.4 4.5-1.5" stroke="#FDE68A" stroke-width="1.6" />
        <path d="M22.5 3.5v3M21 5h3" stroke="#FDE68A" stroke-width="1.6" />
      </svg>
      <!-- Ophthalmology -->
      <svg v-else-if="specialty === 'ophthalmology'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <!-- Dermatology -->
      <svg v-else-if="specialty === 'dermatology'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3a9 9 0 1 0 9 9c0-4.97-4.03-9-9-9Z" />
        <path d="M12 7v5l3 3" />
        <path d="M17 3l2 2M19 3l-2 2" />
      </svg>
      <!-- Orthopedics -->
      <svg v-else-if="specialty === 'orthopedics'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
      </svg>
      <!-- Pediatrics -->
      <svg v-else-if="specialty === 'pediatrics'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      </svg>
      <!-- Gynecology & Obstetrics (Dr. Shoala Clinic) -->
      <svg v-else-if="specialty === 'gynecology'" class="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 23.5s-7.5-4.7-7.5-10.5A4.8 4.8 0 0 1 11.3 8c1.4 0 2.7.7 2.7 1.8C14 8.7 15.3 8 16.7 8a4.8 4.8 0 0 1 4.8 5c0 5.8-7.5 10.5-7.5 10.5Z" />
        <circle cx="14" cy="13.5" r="2.2" stroke="#FDE68A" stroke-width="1.6" />
        <path d="M14 4.5v2M11 5.5l1 1.5M17 5.5l-1 1.5" stroke="#FDE68A" stroke-width="1.5" />
      </svg>
      <!-- General / Default Medical Cross -->
      <svg v-else class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" />
      </svg>
    </div>
  </div>
</template>
