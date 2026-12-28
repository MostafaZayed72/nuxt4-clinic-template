<script setup lang="ts">
import {
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from '@lucide/vue'

const { clinic } = useActiveClinic()
const props = defineProps<{
  selectedService?: string
}>()

const { t, ui, locale, isRtl } = useSiteLocale()

const activeTab = ref<'booking' | 'contact'>('booking')

// Booking state
const selectedBranchId = ref(clinic.value.branches[0]?.id ?? 'main')
const selectedTime = ref(clinic.value.availableSlots[2] ?? clinic.value.availableSlots[0] ?? '04:00 PM')
const patientName = ref('')
const patientPhone = ref('')
const visitNotes = ref('')
const bookingConfirmed = ref(false)

watch(
  () => props.selectedService,
  (val) => {
    if (val) {
      activeTab.value = 'booking'
      visitNotes.value = val
      bookingConfirmed.value = false
    }
  },
)

// Interactive Calendar Logic
const today = new Date()
today.setHours(0, 0, 0, 0)

const currentMonth = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const selectedDate = ref(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))

const monthLabel = computed(() => {
  return currentMonth.value.toLocaleDateString(locale.value === 'ar' ? 'ar-EG' : 'en-US', {
    month: 'long',
    year: 'numeric',
  })
})

const weekDays = computed(() => {
  if (locale.value === 'ar') {
    return ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']
  }
  return ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
})

const calendarDays = computed(() => {
  const year = currentMonth.value.getFullYear()
  const month = currentMonth.value.getMonth()
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells: Array<{ date: Date | null; isPast: boolean; isSelected: boolean; isToday: boolean }> = []

  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push({ date: null, isPast: true, isSelected: false, isToday: false })
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d)
    const isPast = date < today
    const isSelected = date.toDateString() === selectedDate.value.toDateString()
    const isToday = date.toDateString() === today.toDateString()
    cells.push({ date, isPast, isSelected, isToday })
  }

  return cells
})

const prevMonth = () => {
  const prev = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() - 1, 1)
  const minMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  if (prev >= minMonth) {
    currentMonth.value = prev
  }
}

const nextMonth = () => {
  currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() + 1, 1)
}

const selectDay = (cell: { date: Date | null; isPast: boolean }) => {
  if (!cell.date || cell.isPast) return
  selectedDate.value = cell.date
}

const formattedSelectedDate = computed(() => {
  return selectedDate.value.toLocaleDateString(locale.value === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
})

const selectedBranch = computed(() => {
  return clinic.value.branches.find((b) => b.id === selectedBranchId.value) ?? clinic.value.branches[0]
})

const bookingSuccessRef = ref<HTMLElement | null>(null)
const contactSuccessRef = ref<HTMLElement | null>(null)

const submitBooking = async () => {
  if (!patientName.value.trim() || !patientPhone.value.trim()) return
  bookingConfirmed.value = true
  await nextTick()
  bookingSuccessRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const whatsappBookingUrl = computed(() => {
  const branchName = selectedBranch.value ? t(selectedBranch.value.name) : ''
  const msg =
    locale.value === 'ar'
      ? `مرحباً د. ${clinic.value.doctor.name.ar}، أرغب في تأكيد حجز موعد:\n- الاسم: ${patientName.value}\n- الهاتف: ${patientPhone.value}\n- الفرع: ${branchName}\n- التاريخ: ${formattedSelectedDate.value}\n- الوقت: ${selectedTime.value}${visitNotes.value ? `\n- السبب: ${visitNotes.value}` : ''}`
      : `Hello ${clinic.value.doctor.name.en} Clinic, I would like to confirm my appointment:\n- Name: ${patientName.value}\n- Phone: ${patientPhone.value}\n- Branch: ${branchName}\n- Date: ${formattedSelectedDate.value}\n- Time: ${selectedTime.value}${visitNotes.value ? `\n- Reason: ${visitNotes.value}` : ''}`
  return `https://wa.me/${clinic.value.contact.whatsapp}?text=${encodeURIComponent(msg)}`
})

// Contact Form State
const contactForm = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})
const contactSent = ref(false)

const submitContact = async () => {
  if (!contactForm.name.trim() || !contactForm.message.trim()) return
  contactSent.value = true
  await nextTick()
  contactSuccessRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
</script>

<template>
  <section id="booking" class="py-20 lg:py-28 bg-white dark:bg-[#0E1620]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="max-w-2xl mx-auto text-center space-y-3 mb-14" data-aos="fade-up">
        <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
          {{ t(ui.booking.eyebrow) }}
        </p>
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {{ t(ui.booking.title) }}
        </h2>
        <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {{ t(ui.booking.subtitle) }}
        </p>
      </div>

      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <!-- Left/Main Interactive Panel (Booking Calendar + Contact Tabs) -->
        <div
          data-aos="fade-up"
          class="lg:col-span-8 rounded-3xl bg-[#FAF9F6] dark:bg-[#131C26] p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm"
        >
          <!-- Tabs -->
          <div class="inline-flex rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 p-1.5 mb-8">
            <button
              type="button"
              @click="activeTab = 'booking'"
              :class="[
                'inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer',
                activeTab === 'booking'
                  ? 'bg-white dark:bg-slate-900 text-[#0F6B6E] dark:text-[#2DD4BF] shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white',
              ]"
            >
              <CalendarCheck class="w-4 h-4" />
              <span>{{ t(ui.booking.tabBooking) }}</span>
            </button>
            <button
              type="button"
              @click="activeTab = 'contact'"
              :class="[
                'inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer',
                activeTab === 'contact'
                  ? 'bg-white dark:bg-slate-900 text-[#0F6B6E] dark:text-[#2DD4BF] shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white',
              ]"
            >
              <Mail class="w-4 h-4" />
              <span>{{ t(ui.booking.tabContact) }}</span>
            </button>
          </div>

          <!-- BOOKING TAB -->
          <div v-if="activeTab === 'booking'">
            <!-- Success State -->
            <div
              v-if="bookingConfirmed"
              ref="bookingSuccessRef"
              class="rounded-2xl bg-white dark:bg-slate-900 p-8 text-center space-y-5 border border-emerald-200 dark:border-emerald-900/60"
            >
              <div class="mx-auto h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 class="w-8 h-8" />
              </div>
              <h3 class="text-2xl font-bold text-slate-900 dark:text-white">
                {{ t(ui.booking.bookingSuccessTitle) }}
              </h3>
              <p class="text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                {{ t(ui.booking.bookingSuccessDesc) }}
              </p>

              <div class="rounded-xl bg-[#FAF9F6] dark:bg-slate-800/60 p-4 text-sm text-slate-700 dark:text-slate-200 max-w-md mx-auto space-y-1">
                <p><strong>{{ selectedBranch ? t(selectedBranch.name) : '' }}</strong></p>
                <p>{{ formattedSelectedDate }} — {{ selectedTime }}</p>
              </div>

              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  :href="whatsappBookingUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold px-6 py-3 shadow-md transition-all"
                >
                  <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.266.641.906 2.219.984 2.375.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                  </svg>
                  <span>{{ t(ui.booking.sendViaWhatsapp) }}</span>
                </a>
                <button
                  type="button"
                  @click="bookingConfirmed = false"
                  class="rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-5 py-3 cursor-pointer"
                >
                  {{ t(ui.booking.bookAnother) }}
                </button>
              </div>
            </div>

            <!-- Booking Form + Interactive Calendar -->
            <form v-else @submit.prevent="submitBooking" class="space-y-6">
              <!-- Branch Selector -->
              <div>
                <label class="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2.5">
                  {{ t(ui.booking.selectBranch) }}
                </label>
                <div class="grid sm:grid-cols-2 gap-3">
                  <button
                    v-for="branch in clinic.branches"
                    :key="branch.id"
                    type="button"
                    @click="selectedBranchId = branch.id"
                    :class="[
                      'text-start rounded-2xl p-4 border transition-all cursor-pointer',
                      selectedBranchId === branch.id
                        ? 'border-[#0F6B6E] dark:border-[#2DD4BF] bg-white dark:bg-slate-900 shadow-sm ring-1 ring-[#0F6B6E]/30'
                        : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700',
                    ]"
                  >
                    <p class="font-bold text-sm text-slate-900 dark:text-white">
                      {{ t(branch.name) }}
                    </p>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {{ t(branch.hours) }}
                    </p>
                  </button>
                </div>
              </div>

              <!-- Calendar & Time Slots -->
              <div class="grid md:grid-cols-12 gap-6">
                <!-- Calendar Widget -->
                <div class="md:col-span-7 rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200/80 dark:border-slate-800">
                  <div class="flex items-center justify-between mb-4">
                    <span class="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      {{ monthLabel }}
                    </span>
                    <div class="flex items-center gap-1.5">
                      <button
                        type="button"
                        @click="prevMonth"
                        aria-label="Previous month"
                        class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                      >
                        <ChevronRight v-if="isRtl" class="w-4 h-4" />
                        <ChevronLeft v-else class="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        @click="nextMonth"
                        aria-label="Next month"
                        class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                      >
                        <ChevronLeft v-if="isRtl" class="w-4 h-4" />
                        <ChevronRight v-else class="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <!-- Weekdays -->
                  <div class="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 mb-2">
                    <span v-for="wd in weekDays" :key="wd" class="py-1">{{ wd }}</span>
                  </div>

                  <!-- Days Grid -->
                  <div class="grid grid-cols-7 gap-1">
                    <button
                      v-for="(cell, i) in calendarDays"
                      :key="i"
                      type="button"
                      :disabled="!cell.date || cell.isPast"
                      @click="selectDay(cell)"
                      :class="[
                        'h-9 rounded-lg text-sm font-medium transition-all flex items-center justify-center',
                        !cell.date
                          ? 'invisible'
                          : cell.isPast
                            ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
                            : cell.isSelected
                              ? 'bg-[#0F6B6E] dark:bg-[#14B8A6] text-white dark:text-slate-950 font-bold shadow-sm cursor-pointer'
                              : cell.isToday
                                ? 'border border-[#0F6B6E] dark:border-[#2DD4BF] text-[#0F6B6E] dark:text-[#2DD4BF] hover:bg-[#0F6B6E]/10 cursor-pointer'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer',
                      ]"
                    >
                      {{ cell.date?.getDate() }}
                    </button>
                  </div>
                </div>

                <!-- Time Slots -->
                <div class="md:col-span-5 flex flex-col justify-between">
                  <div>
                    <label class="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2.5">
                      {{ t(ui.booking.selectTime) }}
                    </label>
                    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2">
                      <button
                        v-for="slot in clinic.availableSlots"
                        :key="slot"
                        type="button"
                        @click="selectedTime = slot"
                        :class="[
                          'rounded-xl py-2.5 px-3 text-xs font-semibold border transition-all cursor-pointer',
                          selectedTime === slot
                            ? 'bg-[#0F6B6E] dark:bg-[#14B8A6] text-white dark:text-slate-950 border-transparent shadow-sm'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#0F6B6E]',
                        ]"
                      >
                        {{ slot }}
                      </button>
                    </div>
                  </div>

                  <div class="mt-4 rounded-xl bg-[#0F6B6E]/10 dark:bg-[#2DD4BF]/10 p-3 text-xs text-[#0F6B6E] dark:text-[#5EEAD4] font-medium">
                    {{ formattedSelectedDate }} • {{ selectedTime }}
                  </div>
                </div>
              </div>

              <!-- Patient Info Inputs -->
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {{ t(ui.booking.patientName) }} *
                  </label>
                  <input
                    v-model="patientName"
                    type="text"
                    required
                    class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {{ t(ui.booking.patientPhone) }} *
                  </label>
                  <input
                    v-model="patientPhone"
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="+20 1XX XXX XXXX"
                    class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                  >
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {{ t(ui.booking.visitNotes) }}
                </label>
                <input
                  v-model="visitNotes"
                  type="text"
                  class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                >
              </div>

              <button
                type="submit"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0F6B6E] hover:bg-[#0c5659] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-slate-950 font-bold px-8 py-3.5 shadow-lg shadow-[#0F6B6E]/20 transition-all cursor-pointer"
              >
                <CalendarCheck class="w-5 h-5" />
                <span>{{ t(ui.booking.confirmBooking) }}</span>
              </button>
            </form>
          </div>

          <!-- CONTACT TAB -->
          <div v-else>
            <div
              v-if="contactSent"
              ref="contactSuccessRef"
              class="rounded-2xl bg-white dark:bg-slate-900 p-8 text-center space-y-4 border border-emerald-200 dark:border-emerald-900/60"
            >
              <CheckCircle2 class="w-12 h-12 text-emerald-500 mx-auto" />
              <p class="text-lg font-bold text-slate-900 dark:text-white">
                {{ t(ui.booking.messageSent) }}
              </p>
              <button
                type="button"
                @click="contactSent = false; contactForm.message = ''"
                class="rounded-xl bg-slate-100 dark:bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {{ t(ui.booking.sendMessage) }}
              </button>
            </div>

            <form v-else @submit.prevent="submitContact" class="space-y-4">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {{ t(ui.booking.contactName) }} *
                  </label>
                  <input
                    v-model="contactForm.name"
                    type="text"
                    required
                    class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {{ t(ui.booking.contactPhone) }}
                  </label>
                  <input
                    v-model="contactForm.phone"
                    type="tel"
                    dir="ltr"
                    class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                  >
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {{ t(ui.booking.contactEmail) }}
                </label>
                <input
                  v-model="contactForm.email"
                  type="email"
                  dir="ltr"
                  class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {{ t(ui.booking.contactMessage) }} *
                </label>
                <textarea
                  v-model="contactForm.message"
                  rows="4"
                  required
                  class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                />
              </div>

              <button
                type="submit"
                class="inline-flex items-center gap-2 rounded-xl bg-[#0F6B6E] hover:bg-[#0c5659] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-slate-950 font-bold px-7 py-3.5 shadow-md transition-all cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>{{ t(ui.booking.sendMessage) }}</span>
              </button>
            </form>
          </div>
        </div>

        <!-- Right Sidebar: Alexandria Branches -->
        <div class="lg:col-span-4 space-y-5" data-aos="fade-up" data-aos-delay="120">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            {{ t(ui.booking.branchesTitle) }}
          </h3>

          <div
            v-for="branch in clinic.branches"
            :key="branch.id"
            class="rounded-2xl bg-[#FAF9F6] dark:bg-[#131C26] p-6 border border-slate-200/80 dark:border-slate-800 space-y-3"
          >
            <h4 class="font-bold text-base text-[#0F6B6E] dark:text-[#2DD4BF]">
              {{ t(branch.name) }}
            </h4>

            <p class="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              <MapPin class="w-4 h-4 text-[#C89B54] shrink-0 mt-1" />
              <span>{{ t(branch.address) }}</span>
            </p>

            <p class="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              <Clock class="w-4 h-4 text-[#0F6B6E] dark:text-[#2DD4BF] shrink-0" />
              <span>{{ t(branch.hours) }}</span>
            </p>

            <a
              :href="`tel:${branch.phone}`"
              dir="ltr"
              class="flex items-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0F6B6E]"
            >
              <Phone class="w-4 h-4 text-[#0F6B6E] dark:text-[#2DD4BF] shrink-0" />
              <span>{{ branch.phone }}</span>
            </a>

            <a
              :href="branch.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] pt-1 hover:underline"
            >
              <span>{{ t(ui.booking.viewOnMap) }}</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
