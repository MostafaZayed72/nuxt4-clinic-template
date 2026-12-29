<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  MessageCircle,
  Moon,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Zap,
} from '@lucide/vue'
import { doctorsRegistry } from '~/config/doctorsRegistry'

const { t, locale, isRtl, toggleLocale } = useSiteLocale()
const { isDark, toggleTheme } = useSiteTheme()

const latestThreeDoctors = computed(() => doctorsRegistry.slice(0, 3))

const copy = {
  seoTitle: {
    ar: 'ميديكا ويب الإسكندرية | تصميم مواقع احترافية للأطباء والعيادات',
    en: 'MedicaWeb Alexandria | Custom Medical Websites & SEO for Doctors',
  },
  seoDesc: {
    ar: 'نصمم مواقع طبية متخصصة لأطباء الإسكندرية تدعم الـ SEO، حجز المواعيد أونلاين، اللغتين العربية والإنجليزية، والوضع الليلي.',
    en: 'High-converting, SEO-optimized clinic websites for doctors in Alexandria with smart booking calendars, bilingual AR/EN, and dark mode.',
  },
  navFeatures: { ar: 'المميزات والـ SEO', en: 'Features & SEO' },
  navDemos: { ar: 'أحدث النماذج', en: 'Latest Demos' },
  navContact: { ar: 'اطلب موقعك', en: 'Get Started' },
  headerCta: { ar: 'اطلب موقعك الآن', en: 'Request Website' },
  heroEyebrow: {
    ar: 'حلول رقمية متكاملة لأطباء الإسكندرية',
    en: 'Digital Solutions for Alexandria Physicians',
  },
  heroHeadline: {
    ar: 'موقع طبي احترافي لعيادتك يتصدر بحث جوجل ويضاعف حجوزاتك',
    en: 'A Custom Medical Website That Ranks on Google & Doubles Clinic Bookings',
  },
  heroSub: {
    ar: 'نصمم ونطلق موقعاً مخصصاً باسم عيادتك وهويتك الطبية خلال وقت قياسي، مزوداً بكاليندر حجز ذكية، دعم كامل لمحركات البحث (SEO)، وربط مباشر مع واتساب.',
    en: 'Launch a tailored website for your clinic in record time—complete with smart appointment booking, local Alexandria SEO, bilingual AR/EN, and instant WhatsApp integration.',
  },
  heroPrimary: { ar: 'اطلب موقع عيادتك', en: 'Build My Clinic Site' },
  heroSecondary: { ar: 'شاهد نماذج الأطباء', en: 'Explore Doctor Demos' },
  featuresEyebrow: { ar: 'لماذا يختارنا الأطباء؟', en: 'Built for Medical Growth' },
  featuresTitle: {
    ar: 'كل ما تحتاجه عيادتك للتميز الرقمي وتصدر نتائج البحث',
    en: 'Everything Your Clinic Needs to Rank & Convert Patients',
  },
  featuresSub: {
    ar: 'بنية برمجية حديثة بـ Nuxt 4 تضمن سرعة فائقة، أرشفة قوية في جوجل، وتجربة حجز سلسة لمرضاك.',
    en: 'Engineered with Nuxt 4 SSR for blazing speed, strong Google indexing, and effortless patient booking.',
  },
  demosEyebrow: { ar: 'نماذج حية من أعمالنا', en: 'Live Clinic Showcases' },
  demosTitle: {
    ar: 'أحدث ٣ مواقع تم تجهيزها لأطباء الإسكندرية',
    en: 'Latest 3 Custom Websites for Alexandria Doctors',
  },
  demosSub: {
    ar: 'تصفح النماذج الحية وجرب الكاليندر واللغة والوضع الليلي في كل موقع بنفسك.',
    en: 'Explore live interactive demos—test the booking calendar, AR/EN toggle, and dark mode firsthand.',
  },
  viewLiveDemo: { ar: 'معاينة الموقع الحي', en: 'View Live Demo' },
  viewAllDoctors: { ar: 'عرض جميع النماذج', en: 'View All Doctor Demos' },
  totalDoctorsLabel: { ar: 'عيادة مسجلة', en: 'Clinics Live' },
  ctaTitle: {
    ar: 'جاهز لإطلاق الموقع الرسمي لعيادتك في الإسكندرية؟',
    en: 'Ready to Launch Your Official Clinic Website in Alexandria?',
  },
  ctaSub: {
    ar: 'أرسل لنا اسم العيادة والتخصص وسنجهز لك نسخة معاينة مخصصة خلال ساعات.',
    en: 'Share your clinic name and specialty—we will prepare a tailored live preview in hours.',
  },
  formName: { ar: 'اسم الدكتور / العيادة', en: 'Doctor / Clinic Name' },
  formSpecialty: { ar: 'التخصص الطبي', en: 'Medical Specialty' },
  formPhone: { ar: 'رقم الواتساب', en: 'WhatsApp Number' },
  formSubmit: { ar: 'إرسال عبر واتساب', en: 'Send via WhatsApp' },
}

const features = [
  {
    icon: Search,
    title: { ar: 'تحسين محركات البحث (Local SEO)', en: 'Technical & Local Alexandria SEO' },
    desc: {
      ar: 'هيكلة دلالية دقيقة، وسوم Meta وOpenGraph مخصصة لكل طبيب، وسرعة أرشفة عالية لتصدر نتائج البحث في منطقتك.',
      en: 'Semantic HTML, dynamic meta/OpenGraph tags, and fast SSR rendering to rank for local Alexandria searches.',
    },
  },
  {
    icon: CalendarCheck,
    title: { ar: 'كاليندر حجز مواعيد احترافية', en: 'Smart Appointment Calendar' },
    desc: {
      ar: 'يختار المريض الفرع والتاريخ والوقت المتاح، مع إمكانية تأكيد الحجز مباشرة برسالة منسقة على واتساب العيادة.',
      en: 'Patients pick branch, date, and time slot with one-click formatted WhatsApp confirmation.',
    },
  },
  {
    icon: Globe,
    title: { ar: 'عربي وإنجليزي + وضع ليلي ونهاري', en: 'Bilingual AR/EN & Dark/Light Mode' },
    desc: {
      ar: 'دعم كامل للاتجاهين RTL وLTR بخط IBM Plex الاحترافي، مع تبديل سلس بين المظهر الفاتح والداكن.',
      en: 'Full RTL & LTR support with IBM Plex typography and seamless Light/Dark theme switching.',
    },
  },
  {
    icon: Sparkles,
    title: { ar: 'لوجو وهوية بصرية حسب التخصص', en: 'Specialty-Tailored Logo & Branding' },
    desc: {
      ar: 'نجهز شعاراً مخصصاً لتخصصك الطبي مع صور احترافية تعكس ثقة المريض وجودة الرعاية الطبية.',
      en: 'Custom medical emblem matching your specialty alongside curated editorial clinic imagery.',
    },
  },
  {
    icon: Layers,
    title: { ar: 'مقالات طبية وآراء مرضى تفاعلية', en: 'Medical Journal & Dual-Marquee Reviews' },
    desc: {
      ar: 'قسم مقالات توعوية بنافذة قراءة مريحة، وشريطان متحركان لآراء المرضى يعززان ثقة الزوار الجدد.',
      en: 'Interactive article reader modal and opposite-direction patient review strips that build instant trust.',
    },
  },
  {
    icon: Zap,
    title: { ar: 'أداء فائق وتجاوب كامل مع الموبايل', en: 'Blazing Speed & 100% Mobile Ready' },
    desc: {
      ar: 'مبني بأحدث تقنيات Nuxt 4 وTailwind v4 مع شريط تقدم القراءة وزر واتساب عائم وتجربة مثالية على الهواتف.',
      en: 'Powered by Nuxt 4 and Tailwind v4 with scroll progress indicators and a mobile-first layout.',
    },
  },
]

const lead = reactive({
  doctorName: '',
  specialty: '',
  phone: '',
})

const sendLeadWhatsapp = () => {
  const msg =
    locale.value === 'ar'
      ? `مرحباً، أرغب في إنشاء موقع إلكتروني لعيادتي:\n- الاسم: ${lead.doctorName}\n- التخصص: ${lead.specialty}\n- الهاتف: ${lead.phone}`
      : `Hello, I would like a custom website for my clinic:\n- Name: ${lead.doctorName}\n- Specialty: ${lead.specialty}\n- Phone: ${lead.phone}`
  const url = `https://wa.me/201099658770?text=${encodeURIComponent(msg)}`
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) {
    window.location.href = url
  }
}

const requestUrl = useRequestURL()
const ogImageUrl = computed(() => `${requestUrl.origin}/images/og/alexdoctors-og-v2.jpg`)

useSeoMeta({
  title: () => t(copy.seoTitle),
  description: () => t(copy.seoDesc),
  ogTitle: () => t(copy.seoTitle),
  ogDescription: () => t(copy.seoDesc),
  ogType: 'website',
  ogUrl: () => requestUrl.href,
  ogImage: () => ogImageUrl.value,
  ogImageSecureUrl: () => ogImageUrl.value,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t(copy.seoTitle),
  twitterCard: 'summary_large_image',
  twitterTitle: () => t(copy.seoTitle),
  twitterDescription: () => t(copy.seoDesc),
  twitterImage: () => ogImageUrl.value,
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FAF9F6] dark:bg-[#0B1118]">
    <!-- Clean Agency Header (Logo-only + Nav + Lang/Theme + CTA) -->
    <header class="sticky top-0 z-50 w-full bg-white/90 dark:bg-[#0B1118]/90 backdrop-blur-lg border-b border-slate-200/70 dark:border-slate-800/80 py-3">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <NuxtLink to="/" aria-label="MedicaWeb Alexandria" class="flex items-center shrink-0">
          <AgencyLogo />
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#features" class="hover:text-[#0F6B6E] dark:hover:text-[#2DD4BF] transition-colors">{{ t(copy.navFeatures) }}</a>
          <a href="#latest-doctors" class="hover:text-[#0F6B6E] dark:hover:text-[#2DD4BF] transition-colors">{{ t(copy.navDemos) }}</a>
          <NuxtLink to="/doctors" class="hover:text-[#0F6B6E] dark:hover:text-[#2DD4BF] transition-colors">
            {{ t(copy.viewAllDoctors) }}
          </NuxtLink>
          <a href="#request-site" class="hover:text-[#0F6B6E] dark:hover:text-[#2DD4BF] transition-colors">{{ t(copy.navContact) }}</a>
        </nav>

        <div class="flex items-center gap-2">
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

          <a
            href="#request-site"
            class="inline-flex items-center gap-1.5 rounded-xl bg-[#0F6B6E] hover:bg-[#0c5659] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-slate-950 font-semibold text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 shadow-md transition-all whitespace-nowrap"
          >
            <span>{{ t(copy.headerCta) }}</span>
          </a>
        </div>
      </div>
    </header>

    <main class="flex-1">
      <!-- Agency Hero Section -->
      <section class="relative overflow-hidden py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-white to-[#FAF9F6] dark:from-[#0E1620] dark:to-[#0B1118]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6" data-aos="fade-up">
            <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
              {{ t(copy.heroEyebrow) }}
            </p>
            <h1 class="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-[1.22]">
              {{ t(copy.heroHeadline) }}
            </h1>
            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {{ t(copy.heroSub) }}
            </p>

            <div class="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#request-site"
                class="inline-flex items-center gap-2 rounded-xl bg-[#0F6B6E] hover:bg-[#0c5659] dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-slate-950 font-bold px-6 py-3.5 shadow-lg shadow-[#0F6B6E]/20 transition-all hover:-translate-y-0.5"
              >
                <span>{{ t(copy.heroPrimary) }}</span>
                <ArrowLeft v-if="isRtl" class="w-4 h-4" />
                <ArrowRight v-else class="w-4 h-4" />
              </a>
              <a
                href="#latest-doctors"
                class="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#0F6B6E] text-slate-800 dark:text-slate-200 font-semibold px-6 py-3.5 transition-all"
              >
                <span>{{ t(copy.heroSecondary) }}</span>
              </a>
            </div>

            <!-- Key Guarantees -->
            <div class="pt-4 flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
              <span class="inline-flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-[#0F6B6E] dark:text-[#2DD4BF]" />
                <span>SEO & Core Web Vitals</span>
              </span>
              <span class="inline-flex items-center gap-2">
                <Smartphone class="w-4 h-4 text-[#0F6B6E] dark:text-[#2DD4BF]" />
                <span>Nuxt 4 + Tailwind CSS</span>
              </span>
              <span class="inline-flex items-center gap-2">
                <ShieldCheck class="w-4 h-4 text-[#C89B54]" />
                <span>{{ doctorsRegistry.length }} {{ t(copy.totalDoctorsLabel) }}</span>
              </span>
            </div>
          </div>

          <!-- Editorial Visual Showcase -->
          <div class="lg:col-span-5" data-aos="fade-up" data-aos-delay="120">
            <div class="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#131C26]">
              <img
                src="/images/hero-1.jpg"
                alt="Medical Clinic Website Showcase"
                class="w-full aspect-[4/3] object-cover"
              >
              <div class="p-5 flex items-center justify-between gap-4">
                <div>
                  <p class="text-xs font-semibold text-[#0F6B6E] dark:text-[#2DD4BF]">Alexandria Medical Web</p>
                  <p class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {{ locale === 'ar' ? 'قالب طبي متكامل قابل للتخصيص' : 'Customizable Medical Template' }}
                  </p>
                </div>
                <NuxtLink
                  to="/doctors"
                  class="rounded-xl bg-[#0F6B6E]/10 dark:bg-[#2DD4BF]/10 text-[#0F6B6E] dark:text-[#2DD4BF] text-xs font-bold px-3.5 py-2 hover:bg-[#0F6B6E] hover:text-white transition-colors"
                >
                  {{ t(copy.viewAllDoctors) }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features & SEO Section -->
      <section id="features" class="py-20 lg:py-24 bg-[#FAF9F6] dark:bg-[#0B1118]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl mx-auto text-center space-y-3 mb-14" data-aos="fade-up">
            <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
              {{ t(copy.featuresEyebrow) }}
            </p>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {{ t(copy.featuresTitle) }}
            </h2>
            <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              {{ t(copy.featuresSub) }}
            </p>
          </div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="(feat, i) in features"
              :key="i"
              data-aos="fade-up"
              :data-aos-delay="i * 70"
              class="rounded-2xl bg-white dark:bg-[#131C26] p-7 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all"
            >
              <div class="h-12 w-12 rounded-xl bg-[#0F6B6E]/10 dark:bg-[#2DD4BF]/10 text-[#0F6B6E] dark:text-[#2DD4BF] flex items-center justify-center mb-5">
                <component :is="feat.icon" class="w-6 h-6" />
              </div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {{ t(feat.title) }}
              </h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {{ t(feat.desc) }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Latest 3 Doctors Showcase (Synchronized with doctorsRegistry) -->
      <section id="latest-doctors" class="py-20 lg:py-24 bg-white dark:bg-[#0E1620]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl mx-auto text-center space-y-3 mb-14" data-aos="fade-up">
            <p class="text-sm font-semibold text-[#0F6B6E] dark:text-[#2DD4BF] uppercase tracking-wider">
              {{ t(copy.demosEyebrow) }}
            </p>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {{ t(copy.demosTitle) }}
            </h2>
            <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              {{ t(copy.demosSub) }}
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-7">
            <article
              v-for="(entry, idx) in latestThreeDoctors"
              :key="entry.slug"
              data-aos="fade-up"
              :data-aos-delay="idx * 90"
              class="group rounded-3xl overflow-hidden bg-[#FAF9F6] dark:bg-[#131C26] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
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
                      <h3 class="font-bold text-base text-slate-900 dark:text-white truncate">
                        {{ t(entry.config.clinicName) }}
                      </h3>
                      <p class="text-xs text-[#0F6B6E] dark:text-[#2DD4BF] font-medium truncate">
                        {{ t(entry.config.doctor.specialtyLabel) }}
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
                  <span>{{ t(copy.viewLiveDemo) }}</span>
                  <ExternalLink class="w-4 h-4" />
                </NuxtLink>
              </div>
            </article>
          </div>

          <!-- View More Doctors Button -->
          <div class="mt-12 text-center" data-aos="fade-up">
            <NuxtLink
              to="/doctors"
              class="inline-flex items-center gap-2.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 font-bold text-sm sm:text-base px-8 py-4 shadow-lg transition-all hover:-translate-y-0.5"
            >
              <span>{{ t(copy.viewAllDoctors) }}</span>
              <ArrowLeft v-if="isRtl" class="w-5 h-5" />
              <ArrowRight v-else class="w-5 h-5" />
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- Request Your Clinic Website CTA -->
      <section id="request-site" class="py-20 bg-[#FAF9F6] dark:bg-[#0B1118]">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            class="rounded-3xl bg-white dark:bg-[#131C26] p-8 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-xl"
          >
            <div class="text-center space-y-3 mb-8">
              <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {{ t(copy.ctaTitle) }}
              </h2>
              <p class="text-slate-600 dark:text-slate-400">
                {{ t(copy.ctaSub) }}
              </p>
            </div>

            <form @submit.prevent="sendLeadWhatsapp" class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="min-w-0">
                <input
                  v-model="lead.doctorName"
                  type="text"
                  required
                  :placeholder="t(copy.formName)"
                  class="w-full min-w-0 rounded-xl bg-[#FAF9F6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                >
              </div>
              <div class="min-w-0">
                <input
                  v-model="lead.specialty"
                  type="text"
                  required
                  :placeholder="t(copy.formSpecialty)"
                  class="w-full min-w-0 rounded-xl bg-[#FAF9F6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]"
                >
              </div>
              <div class="min-w-0">
                <input
                  v-model="lead.phone"
                  type="tel"
                  required
                  dir="auto"
                  :placeholder="t(copy.formPhone)"
                  :class="[
                    'w-full min-w-0 rounded-xl bg-[#FAF9F6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0F6B6E]',
                    isRtl ? 'text-right' : 'text-left',
                  ]"
                >
              </div>
              <div class="md:col-span-3 flex justify-center pt-2">
                <button
                  type="submit"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-8 py-3.5 shadow-md transition-all cursor-pointer"
                >
                  <svg class="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.266.641.906 2.219.984 2.375.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                  </svg>
                  <span>{{ t(copy.formSubmit) }}</span>
                  <Send class="w-4 h-4 shrink-0" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="bg-slate-950 text-slate-400 py-8 px-4 text-center text-xs border-t border-slate-800">
      <p>© {{ new Date().getFullYear() }} MedicaWeb Alexandria — Custom Medical Websites for Doctors</p>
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
