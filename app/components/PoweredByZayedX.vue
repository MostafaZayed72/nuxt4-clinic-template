<template>
  <div class="pt-5 mt-5 border-t border-slate-800/70 flex items-center justify-center">
    <a
      href="https://github.com/MostafaZayed72"
      target="_blank"
      rel="noopener noreferrer"
      dir="ltr"
      class="group inline-flex items-center gap-2.5 rounded-full bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-[#14B8A6]/40 px-4 py-1.5 transition-all duration-300"
    >
      <span class="text-[11px] font-medium tracking-wide text-slate-400">
        Powered by
      </span>

      <span class="inline-flex items-center gap-1.5">
        <!-- Geometric ZayedX Monogram -->
        <svg class="w-5 h-5 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect width="28" height="28" rx="7" fill="url(#zayedxGrad)" />
          <path
            d="M7 9.5H14.5L7.5 18.5H15"
            stroke="white"
            stroke-width="2.1"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16.5 9.5L21.5 18.5M21.5 9.5L16.5 18.5"
            stroke="#FDE68A"
            stroke-width="2.1"
            stroke-linecap="round"
          />
          <defs>
            <linearGradient id="zayedxGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop stop-color="#0F6B6E" />
              <stop offset="1" stop-color="#14B8A6" />
            </linearGradient>
          </defs>
        </svg>

        <span class="text-xs font-bold tracking-tight text-white group-hover:text-[#5EEAD4] transition-colors">
          Zayed<span class="text-[#FDE68A]">X</span>
        </span>
      </span>
    </a>
  </div>
</template>
