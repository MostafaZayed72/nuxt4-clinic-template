<template>
  <div
    class="relative h-11 w-11 rounded-xl bg-gradient-to-br from-[#0B4F52] via-[#0F6B6E] to-[#14B8A6] flex items-center justify-center shadow-lg shadow-[#0F6B6E]/25 ring-1 ring-white/15 overflow-hidden"
    aria-hidden="true"
  >
    <!-- Subtle geometric sheen -->
    <div class="absolute -top-3 -end-3 h-7 w-7 rounded-full bg-white/15 blur-[2px]" />

    <!-- MedTech Pulse + Growth Spark Emblem -->
    <svg class="w-7 h-7 relative z-10" viewBox="0 0 32 32" fill="none">
      <!-- Outer precision shield / frame -->
      <path
        d="M16 3.5L26 7.8V15.4C26 21.6 21.7 26.8 16 28.5C10.3 26.8 6 21.6 6 15.4V7.8L16 3.5Z"
        stroke="white"
        stroke-opacity="0.35"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <!-- Digital heartbeat / pulse line -->
      <path
        d="M8.5 16.5H12L14.2 11.5L17.4 20.8L19.8 15.5H23.5"
        stroke="white"
        stroke-width="2.1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- Gold digital star / SEO spark -->
      <circle cx="22.5" cy="9.5" r="2" fill="#FDE68A" />
    </svg>
  </div>
</template>
