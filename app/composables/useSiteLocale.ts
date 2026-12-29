import type { BiText } from '~/config/clinic'

export type SiteLocale = 'ar' | 'en'

const uiDictionary = {
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    about: { ar: 'عن الطبيب', en: 'About' },
    services: { ar: 'الخدمات', en: 'Services' },
    articles: { ar: 'المقالات', en: 'Articles' },
    testimonials: { ar: 'آراء المرضى', en: 'Reviews' },
    contact: { ar: 'التواصل والحجز', en: 'Booking & Contact' },
  },
  header: {
    bookCta: { ar: 'احجز الآن', en: 'Book Now' },
    switchLang: { ar: 'EN', en: 'عربي' },
    toggleTheme: { ar: 'تبديل المظهر', en: 'Toggle theme' },
  },
  about: {
    eyebrow: { ar: 'الخبرة والاعتماد الطبي', en: 'Clinical Excellence' },
    experienceLabel: { ar: 'سنة خبرة', en: 'Years Experience' },
    patientsLabel: { ar: 'مريض تم علاجهم', en: 'Patients Treated' },
    proceduresLabel: { ar: 'فحص وإجراء دقيق', en: 'Procedures' },
    ratingLabel: { ar: 'تقييم المرضى', en: 'Patient Rating' },
    credentialsTitle: { ar: 'المؤهلات والزمالات العلمية', en: 'Academic Credentials & Fellowships' },
  },
  services: {
    eyebrow: { ar: 'خدمات العيادة', en: 'Medical Services' },
    title: { ar: 'رعاية طبية شاملة بأحدث تقنيات التشخيص', en: 'Comprehensive Care with Modern Diagnostics' },
    subtitle: {
      ar: 'نقدم باقة متكاملة من الفحوصات والاستشارات الطبية المصممة لراحتك وسلامتك.',
      en: 'Tailored diagnostic and therapeutic consultations designed around your comfort and safety.',
    },
    bookService: { ar: 'احجز هذا الفحص', en: 'Book This Service' },
  },
  articles: {
    eyebrow: { ar: 'المكتبة الطبية', en: 'Medical Journal' },
    title: { ar: 'مقالات ونصائح طبية موثوقة', en: 'Trusted Health Insights & Articles' },
    subtitle: {
      ar: 'محتوى علمي مبسط يساعدك على الوقاية وفهم حالتك الصحية بشكل أفضل.',
      en: 'Clear, evidence-based guidance to help you understand and protect your health.',
    },
    readMore: { ar: 'اقرأ المقال كاملاً', en: 'Read Full Article' },
    closeModal: { ar: 'إغلاق', en: 'Close' },
  },
  testimonials: {
    eyebrow: { ar: 'ثقة مرضانا في الإسكندرية', en: 'Patient Stories in Alexandria' },
    title: { ar: 'آراء وتجارب المرضى', en: 'What Our Patients Say' },
    subtitle: {
      ar: 'تقييمات حقيقية تعكس التزامنا بالدقة الطبية وحسن الاستقبال.',
      en: 'Verified patient experiences reflecting our commitment to clinical precision and care.',
    },
    rateGoogle: { ar: 'قيّمنا الآن على جوجل', en: 'Rate Us Now on Google' },
  },
  booking: {
    eyebrow: { ar: 'الحجز والتواصل', en: 'Appointments & Contact' },
    title: { ar: 'احجز موعدك بسهولة أو تواصل معنا', en: 'Book Your Visit or Reach Out' },
    subtitle: {
      ar: 'اختر الفرع والتاريخ والوقت المناسب لك، وسيتواصل معك فريق العيادة لتأكيد الحجز فوراً.',
      en: 'Select your preferred branch, date, and time slot. Our clinic coordinator will confirm promptly.',
    },
    tabBooking: { ar: 'حجز موعد', en: 'Book Appointment' },
    tabContact: { ar: 'رسالة واستفسار', en: 'Send Message' },
    selectBranch: { ar: 'اختر الفرع', en: 'Select Branch' },
    selectDate: { ar: 'اختر التاريخ', en: 'Select Date' },
    selectTime: { ar: 'اختر الموعد المتاح', en: 'Select Available Time' },
    patientName: { ar: 'الاسم الكامل', en: 'Full Name' },
    patientPhone: { ar: 'رقم الهاتف / واتساب', en: 'Phone / WhatsApp' },
    visitNotes: { ar: 'سبب الزيارة (اختياري)', en: 'Reason for Visit (Optional)' },
    confirmBooking: { ar: 'تأكيد حجز الموعد', en: 'Confirm Appointment' },
    bookingSuccessTitle: { ar: 'تم استلام طلب الحجز بنجاح!', en: 'Appointment Request Received!' },
    bookingSuccessDesc: {
      ar: 'سيتم تأكيد الموعد معك عبر واتساب أو الهاتف خلال دقائق. يمكنك أيضاً تأكيده مباشرة عبر واتساب الآن.',
      en: 'Our team will confirm your slot via WhatsApp or phone shortly. You can also confirm directly on WhatsApp.',
    },
    sendViaWhatsapp: { ar: 'تأكيد سريع عبر واتساب', en: 'Quick Confirm via WhatsApp' },
    bookAnother: { ar: 'حجز موعد آخر', en: 'Book Another Slot' },
    contactName: { ar: 'الاسم', en: 'Your Name' },
    contactEmail: { ar: 'البريد الإلكتروني', en: 'Email Address' },
    contactPhone: { ar: 'رقم الهاتف', en: 'Phone Number' },
    contactMessage: { ar: 'رسالتك أو استفسارك الطبي', en: 'Your Message or Inquiry' },
    sendMessage: { ar: 'إرسال الرسالة', en: 'Send Message' },
    messageSent: { ar: 'تم إرسال رسالتك بنجاح! سنرد عليك في أقرب وقت.', en: 'Message sent! We will get back to you soon.' },
    branchesTitle: { ar: 'فروع العيادة في الإسكندرية', en: 'Alexandria Clinic Locations' },
    viewOnMap: { ar: 'عرض على الخريطة', en: 'View on Map' },
  },
  footer: {
    rights: { ar: 'جميع الحقوق محفوظة', en: 'All rights reserved' },
    quickLinks: { ar: 'روابط سريعة', en: 'Quick Links' },
    contactInfo: { ar: 'معلومات التواصل', en: 'Contact Info' },
    whatsappFloat: { ar: 'تواصل عبر واتساب', en: 'Chat on WhatsApp' },
    scrollTop: { ar: 'العودة للأعلى', en: 'Back to top' },
  },
} as const

export const useSiteLocale = () => {
  const locale = useCookie<SiteLocale>('clinic_locale', {
    default: () => 'ar',
    watch: true,
  })

  const isRtl = computed(() => locale.value === 'ar')

  const toggleLocale = () => {
    locale.value = locale.value === 'ar' ? 'en' : 'ar'
  }

  const t = (text: BiText): string => {
    return text[locale.value] ?? text.ar
  }

  useHead(() => ({
    htmlAttrs: {
      lang: locale.value,
      dir: locale.value === 'ar' ? 'rtl' : 'ltr',
    },
  }))

  return {
    locale,
    isRtl,
    toggleLocale,
    t,
    ui: uiDictionary,
  }
}
