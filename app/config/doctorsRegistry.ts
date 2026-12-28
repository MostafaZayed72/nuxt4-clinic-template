import type { ClinicConfig } from './clinic'
import { clinicConfig as drMarwaConfig } from './clinic'

export interface DoctorDirectoryEntry {
  slug: string
  logoVariant?: 'default' | 'angel' | 'dental-smile'
  featuredTag: { ar: string; en: string }
  config: ClinicConfig
}

const angelDentalConfig: ClinicConfig = {
  specialty: 'dentistry',
  clinicName: {
    ar: 'عيادة أنجل للأسنان',
    en: 'Angel Dental Clinic',
  },
  tagline: {
    ar: 'رعاية متكاملة لأسنانك وخطة علاج دقيقة بأحدث تقنيات الزراعة والتجميل في محرم بك',
    en: 'Comprehensive Dental Care & Tailored Treatment Plans in Moharram Bek, Alexandria',
  },
  logoUrl: '',
  doctor: {
    name: {
      ar: 'فريق أطباء Angel Dental Clinic',
      en: 'Angel Dental Specialist Team',
    },
    title: {
      ar: 'استشاريو زراعة وتجميل وتقويم وعلاج الأسنان',
      en: 'Specialists in Dental Implants, Cosmetic Dentistry & Orthodontics',
    },
    specialtyLabel: {
      ar: 'زراعة وتجميل الأسنان',
      en: 'Implants & Cosmetic Dentistry',
    },
    bio: {
      ar: 'في عيادة أنجل للأسنان بمحرم بك نضع خطة علاج متكاملة ومخصصة لكل مريض بدءاً من الفحص الدقيق والأشعة الرقمية، وصولاً إلى زراعة الأسنان الفورية، والتركيبات الثابتة، وتصميم الابتسامة بأعلى معايير التعقيم والراحة.',
      en: 'At Angel Dental Clinic in Moharram Bek, we craft a personalized treatment plan for every patient—from digital diagnostics and painless root canal care to immediate dental implants, zirconia crowns, and smile aesthetics.',
    },
    photoUrl: '/images/doctor-male.jpg',
    experienceYears: 12,
    patientsCount: '+8,400',
    proceduresCount: '+3,900',
    rating: '4.9',
    credentials: [
      {
        ar: 'زراعة الأسنان الألمانية والسويسرية بأعلى نسب نجاح',
        en: 'German & Swiss Dental Implant Systems with High Precision',
      },
      {
        ar: 'خطط علاج متكاملة للتركيبات الثابتة وتجميل الأسنان',
        en: 'Tailored Treatment Plans for Fixed Prosthodontics & Smile Design',
      },
      {
        ar: 'أحدث أجهزة علاج الجذور والتعقيم الكامل لكل مريض',
        en: 'Modern Rotary Endodontics & Hospital-Grade Sterilization',
      },
    ],
  },
  contact: {
    phone: '+20 104 211 1711',
    whatsapp: '201042111711',
    email: 'care@angeldental-alex.eg',
    city: { ar: 'محرم بك، الإسكندرية', en: 'Moharram Bek, Alexandria' },
  },
  heroSlides: [
    {
      image: '/images/hero-1.jpg',
      eyebrow: { ar: 'محرم بك • ٨٠ شارع إسكندراني', en: 'Moharram Bek • 80 Eskandrany St.' },
      headline: {
        ar: 'رعاية لأسنانك وخطة علاج متكاملة لابتسامة تدوم بثقة',
        en: 'Dedicated Dental Care & Tailored Treatment Plans for a Lasting Smile',
      },
      subheadline: {
        ar: 'نجمع بين دقة زراعة الأسنان وجمال التركيبات الحديثة في بيئة هادئة ومريحة بجوار مستشفى عجلان.',
        en: 'Combining precision dental implantology and modern aesthetic restorations next to Aglan Hospital.',
      },
      primaryCta: { ar: 'احجز موعدك الآن', en: 'Book Appointment' },
      secondaryCta: { ar: 'خدمات العيادة', en: 'Our Services' },
    },
    {
      image: '/images/hero-2.jpg',
      eyebrow: { ar: 'التشخيص الرقمي والتقويم الشفاف', en: 'Digital Scanning & Clear Aligners' },
      headline: {
        ar: 'تقنيات ٣D حديثة لتصميم الابتسامة وتقويم الأسنان بدقة',
        en: 'Modern 3D Technology for Smile Design & Precision Alignment',
      },
      subheadline: {
        ar: 'فحص رقمي متطور يحدد خطة العلاج المثالية لك منذ الزيارة الأولى بأعلى درجات الأمان والوضوح.',
        en: 'Advanced digital imaging maps out your optimal treatment plan from your very first visit.',
      },
      primaryCta: { ar: 'احجز استشارة الآن', en: 'Book Consultation' },
      secondaryCta: { ar: 'مقالات التوعية', en: 'Dental Articles' },
    },
    {
      image: '/images/hero-3.jpg',
      eyebrow: { ar: 'Angel Dental Clinic • الإسكندرية', en: 'Angel Dental Clinic • Alexandria' },
      headline: {
        ar: 'عناية فائقة بالتعقيم وراحة تامة لجميع أفراد الأسرة',
        en: 'Strict Sterilization & Complete Comfort for Every Member of Your Family',
      },
      subheadline: {
        ar: 'احجز موعدك بسهولة وتواصل معنا مباشرة عبر واتساب لتأكيد زيارتك في الوقت المناسب لك.',
        en: 'Schedule effortlessly online and confirm directly via WhatsApp at your convenience.',
      },
      primaryCta: { ar: 'احجز عبر الكاليندر', en: 'Schedule a Visit' },
      secondaryCta: { ar: 'تواصل معنا', en: 'Contact Us' },
    },
  ],
  services: drMarwaConfig.services,
  articles: drMarwaConfig.articles,
  testimonialsRow1: drMarwaConfig.testimonialsRow1,
  testimonialsRow2: drMarwaConfig.testimonialsRow2,
  branches: [
    {
      id: 'moharram-bek',
      name: { ar: 'Angel Dental Clinic — محرم بك', en: 'Angel Dental Clinic — Moharram Bek' },
      address: {
        ar: '٨٠ شارع إسكندراني، بجوار مستشفى عجلان، الدور الأول، محرم بك، الإسكندرية',
        en: '80 Eskandrany St., Next to Aglan Hospital, 1st Floor, Moharram Bek, Alexandria',
      },
      phone: '01042111711 / 033930222',
      hours: {
        ar: 'السبت – الخميس: ١٢:٠٠ ظهراً – ١٠:٠٠ مساءً',
        en: 'Sat – Thu: 12:00 PM – 10:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=80+Eskandrany+St,Moharram+Bek,Alexandria,Egypt',
    },
  ],
  availableSlots: ['12:30 PM', '01:30 PM', '02:30 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:30 PM', '08:30 PM'],
}

const alexHeartConfig: ClinicConfig = {
  specialty: 'cardiology',
  clinicName: {
    ar: 'عيادات ألكس هارت التخصصية',
    en: 'AlexHeart Specialist Clinic',
  },
  tagline: {
    ar: 'رعاية قلبية دقيقة بمعايير عالمية في سموحة ورشدي بالإسكندرية',
    en: 'Precision Cardiovascular Care in Smouha & Roushdy, Alexandria',
  },
  logoUrl: '',
  doctor: {
    name: { ar: 'د. طارق المنصوري', en: 'Dr. Tarek El-Mansoury' },
    title: {
      ar: 'استشاري أمراض القلب والقسطرة العلاجية',
      en: 'Consultant of Cardiology & Interventional Catheterization',
    },
    specialtyLabel: { ar: 'أمراض القلب والأوعية الدموية', en: 'Cardiology & Vascular Medicine' },
    bio: {
      ar: 'خبرة تمتد لأكثر من ١٨ عاماً في تشخيص وعلاج أمراض القلب والشرايين التاجية، مع الاعتماد على أحدث تقنيات الإيكو رباعي الأبعاد والمتابعة الوقائية الدقيقة لمرضى الضغط والسكري في الإسكندرية.',
      en: 'Over 18 years of clinical excellence in diagnosing and treating coronary artery disease, utilizing 4D echocardiography and personalized preventive care in Alexandria.',
    },
    photoUrl: '/images/doctor-male.jpg',
    experienceYears: 18,
    patientsCount: '+14,500',
    proceduresCount: '+3,200',
    rating: '4.9',
    credentials: [
      { ar: 'دكتوراه أمراض القلب والأوعية الدموية - جامعة الإسكندرية', en: 'MD in Cardiology — Alexandria University' },
      { ar: 'زمالة الجمعية الأوروبية لأمراض القلب (FESC)', en: 'Fellow of the European Society of Cardiology (FESC)' },
      { ar: 'عضو جمعية القسطرة القلبية التداخلية', en: 'Member of the Interventional Cardiology Society' },
    ],
  },
  contact: {
    phone: '+20 122 456 7890',
    whatsapp: '201224567890',
    email: 'care@alexheart-clinic.eg',
    city: { ar: 'سموحة ورشدي، الإسكندرية', en: 'Smouha & Roushdy, Alexandria' },
  },
  heroSlides: [
    {
      image: '/images/cardio-hero-1.jpg',
      eyebrow: { ar: 'الإسكندرية • سموحة ورشدي', en: 'Alexandria • Smouha & Roushdy' },
      headline: {
        ar: 'صحة قلبك تستحق تشخيصاً دقيقاً ورعاية إنسانية متكاملة',
        en: 'Your Heart Deserves Precision Diagnostics & Compassionate Care',
      },
      subheadline: {
        ar: 'نجمع بين الخبرة الأكاديمية وأحدث أجهزة فحص القلب غير التداخلية لنمنحك خطة علاج واضحة.',
        en: 'Combining academic excellence with non-invasive cardiac imaging for lasting peace of mind.',
      },
      primaryCta: { ar: 'احجز موعدك الآن', en: 'Book Appointment' },
      secondaryCta: { ar: 'خدمات العيادة', en: 'Explore Services' },
    },
    {
      image: '/images/cardio-hero-2.jpg',
      eyebrow: { ar: 'تكنولوجيا تشخيص متقدمة', en: 'Advanced Cardiac Diagnostics' },
      headline: {
        ar: 'فحص شامل للقلب بالموجات الصوتية ورسم القلب الرقمي في زيارة واحدة',
        en: 'Comprehensive Echocardiography & Digital ECG in a Single Visit',
      },
      subheadline: {
        ar: 'تقارير فورية دقيقة، متابعة مستمرة عبر واتساب، ومواعيد منظمة بدون انتظار طويل.',
        en: 'Immediate diagnostic reports, WhatsApp follow-up, and punctual appointments.',
      },
      primaryCta: { ar: 'اختر موعد الكشف', en: 'Schedule a Visit' },
      secondaryCta: { ar: 'المقالات الطبية', en: 'Medical Articles' },
    },
  ],
  services: [
    {
      id: 'echo',
      icon: 'HeartPulse',
      image: '/images/cardio-hero-2.jpg',
      title: { ar: 'الموجات الصوتية للقلب (الإيكو)', en: '4D Echocardiography' },
      description: {
        ar: 'تقييم دقيق لعضلة القلب والصمامات وكفاءة الضخ بأحدث أجهزة السونار القلبي.',
        en: 'Detailed assessment of heart muscle, valves, and pumping efficiency.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'ecg',
      icon: 'Activity',
      image: '/images/cardio-article-1.jpg',
      title: { ar: 'رسم القلب الرقمي والهولتر ٢٤ ساعة', en: 'Digital ECG & 24h Holter' },
      description: {
        ar: 'رصد اضطرابات نبضات القلب بدقة عالية في العيادة أو أثناء يومك الطبيعي.',
        en: 'High-precision detection of cardiac arrhythmias in-clinic or over 24 hours.',
      },
      duration: { ar: '٢٠ دقيقة', en: '20 mins' },
    },
    {
      id: 'bp',
      icon: 'ShieldCheck',
      image: '/images/cardio-article-2.jpg',
      title: { ar: 'ضبط ضغط الدم والوقاية المبكرة', en: 'Hypertension & Preventive Care' },
      description: {
        ar: 'بروتوكولات علاجية مخصصة لضبط الضغط والكوليسترول وحماية الشرايين.',
        en: 'Tailored protocols to control blood pressure and protect arterial health.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
  ],
  articles: [
    {
      id: 'c-art-1',
      category: { ar: 'التشخيص', en: 'Diagnostics' },
      title: { ar: 'متى يكون خفقان القلب طبيعياً ومتى يستدعي زيارة الطبيب؟', en: 'When Are Heart Palpitations Harmless vs. Urgent?' },
      excerpt: { ar: 'تعرف على الفرق بين الخفقان البسيط والعلامات التي تتطلب رسم قلب.', en: 'Learn when palpitations warrant a digital ECG.' },
      content: { ar: 'إجراء رسم قلب رقمي وفحص إيكو يصبح خطوة أساسية للاطمئنان المبكر عند تكرار الخفقان أو وجود دوار.', en: 'A digital ECG and echocardiogram provide fast reassurance for recurring palpitations.' },
      image: '/images/cardio-article-1.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '١٥ ديسمبر ٢٠٢٦', en: 'Dec 15, 2026' },
    },
    {
      id: 'c-art-2',
      category: { ar: 'الوقاية', en: 'Prevention' },
      title: { ar: 'نظام البحر المتوسط الغذائي: درع حماية لشرايين القلب', en: 'The Mediterranean Diet: A Shield for Your Arteries' },
      excerpt: { ar: 'كيف تساعد الدهون الصحية وزيت الزيتون في خفض الكوليسترول الضار.', en: 'How olive oil and fresh fish naturally support heart health.' },
      content: { ar: 'الالتزام بالتغذية المتوسطية يقلل من مخاطر أمراض الشرايين التاجية بنسبة كبيرة.', en: 'A Mediterranean diet significantly lowers coronary risk.' },
      image: '/images/cardio-article-2.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '٨ ديسمبر ٢٠٢٦', en: 'Dec 8, 2026' },
    },
  ],
  testimonialsRow1: drMarwaConfig.testimonialsRow1,
  testimonialsRow2: drMarwaConfig.testimonialsRow2,
  branches: [
    {
      id: 'smouha',
      name: { ar: 'فرع سموحة الرئيسي', en: 'Smouha Main Clinic' },
      address: { ar: '٤٢ شارع فوزي معاذ، برج الصفوة الطبي، سموحة، الإسكندرية', en: '42 Fawzy Moaz St, El-Safwa Medical Tower, Smouha, Alexandria' },
      phone: '+20 122 456 7890',
      hours: { ar: 'السبت – الأربعاء: ٢:٠٠ – ٩:٠٠ م', en: 'Sat – Wed: 2:00 – 9:00 PM' },
      mapUrl: 'https://maps.google.com/?q=Smouha,Alexandria,Egypt',
    },
  ],
  availableSlots: ['02:30 PM', '03:15 PM', '04:00 PM', '05:30 PM', '07:00 PM', '08:00 PM'],
}

const alexCarePediatricsConfig: ClinicConfig = {
  specialty: 'pediatrics',
  clinicName: {
    ar: 'عيادة ألكس كير لطب الأطفال',
    en: 'AlexCare Pediatrics Clinic',
  },
  tagline: {
    ar: 'متابعة نمو طفلك وتغذيته وصحته في بيئة هادئة وآمنة بجليم بالإسكندرية',
    en: 'Compassionate Pediatric & Newborn Care in Gleem, Alexandria',
  },
  logoUrl: '',
  doctor: {
    name: { ar: 'د. كريم عبد السلام', en: 'Dr. Karim Abdel-Salam' },
    title: { ar: 'استشاري طب الأطفال وحديثي الولادة', en: 'Consultant of Pediatrics & Neonatology' },
    specialtyLabel: { ar: 'طب الأطفال وحديثي الولادة', en: 'Pediatrics & Neonatology' },
    bio: {
      ar: 'رعاية شاملة للأطفال منذ الولادة وحتى سن المراهقة، تشمل متابعة النمو والتطعيمات وحساسية الصدر والتغذية العلاجية في جليم بالإسكندرية.',
      en: 'Comprehensive care from newborn checkups and immunizations to pediatric nutrition and respiratory care in Gleem, Alexandria.',
    },
    photoUrl: '/images/doctor-male.jpg',
    experienceYears: 15,
    patientsCount: '+11,200',
    proceduresCount: '+5,000',
    rating: '4.9',
    credentials: [
      { ar: 'دكتوراه طب الأطفال وحديثي الولادة - جامعة الإسكندرية', en: 'MD in Pediatrics — Alexandria University' },
      { ar: 'عضو الجمعية المصرية لطب الأطفال', en: 'Member of the Egyptian Pediatric Association' },
    ],
  },
  contact: {
    phone: '+20 111 234 5678',
    whatsapp: '201112345678',
    email: 'hello@alexcare-peds.eg',
    city: { ar: 'جليم، الإسكندرية', en: 'Gleem, Alexandria' },
  },
  heroSlides: [
    {
      image: '/images/hero-3.jpg',
      eyebrow: { ar: 'جليم • طريق الحرية، الإسكندرية', en: 'Gleem • El-Horreya Rd, Alexandria' },
      headline: {
        ar: 'رعاية طبية مطمئنة لصحة طفلك ونموه في كل مرحلة',
        en: 'Gentle, Reassuring Pediatric Care for Every Stage of Childhood',
      },
      subheadline: {
        ar: 'متابعة حديثي الولادة، التطعيمات، وعلاج حساسية الأطفال بمواعيد منظمة بدون انتظار.',
        en: 'Newborn follow-up, vaccinations, and allergy care with punctual appointments.',
      },
      primaryCta: { ar: 'احجز موعداً لطفلك', en: 'Book Pediatric Visit' },
      secondaryCta: { ar: 'خدمات العيادة', en: 'Our Services' },
    },
  ],
  services: [
    {
      id: 'newborn',
      icon: 'HeartPulse',
      image: '/images/hero-3.jpg',
      title: { ar: 'متابعة حديثي الولادة والنمو', en: 'Newborn & Growth Monitoring' },
      description: { ar: 'فحص دوري لمتابعة الوزن والطول والتطور الحركي للطفل.', en: 'Regular checks for weight, height, and developmental milestones.' },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'vaccines',
      icon: 'ShieldCheck',
      image: '/images/article-3.jpg',
      title: { ar: 'برامج التطعيمات الإضافية', en: 'Immunization Programs' },
      description: { ar: 'توفير التطعيمات الأساسية والإضافية وفق أحدث التوصيات العالمية.', en: 'Core and optional vaccines following international guidelines.' },
      duration: { ar: '١٥ دقيقة', en: '15 mins' },
    },
    {
      id: 'allergy',
      icon: 'Stethoscope',
      image: '/images/cardio-hero-1.jpg',
      title: { ar: 'علاج حساسية الصدر والأنف', en: 'Pediatric Respiratory & Allergy Care' },
      description: { ar: 'خطط وقائية وعلاجية آمنة لحماية الطفل طوال فصول السنة.', en: 'Safe preventive and therapeutic respiratory plans year-round.' },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
  ],
  articles: drMarwaConfig.articles,
  testimonialsRow1: drMarwaConfig.testimonialsRow1,
  testimonialsRow2: drMarwaConfig.testimonialsRow2,
  branches: [
    {
      id: 'gleem',
      name: { ar: 'عيادة ألكس كير — جليم', en: 'AlexCare — Gleem' },
      address: { ar: '٤١٢ طريق الحرية، جليم، الإسكندرية', en: '412 El-Horreya Rd, Gleem, Alexandria' },
      phone: '+20 111 234 5678',
      hours: { ar: 'السبت – الخميس: ٣:٠٠ م – ٩:٠٠ م', en: 'Sat – Thu: 3:00 PM – 9:00 PM' },
      mapUrl: 'https://maps.google.com/?q=Gleem,Alexandria,Egypt',
    },
  ],
  availableSlots: ['03:00 PM', '04:00 PM', '05:00 PM', '06:30 PM', '07:30 PM', '08:30 PM'],
}

/**
 * ============================================================================
 * SYNCHRONIZED DOCTORS REGISTRY
 * Ordered newest-first. Adding a doctor here automatically updates:
 * 1) Home Page (Latest 3 Doctors)
 * 2) /doctors Directory (with Search & Pagination)
 * 3) /doctors/[slug] Full Clinic Website
 * ============================================================================
 */
export const doctorsRegistry: DoctorDirectoryEntry[] = [
  {
    slug: 'angel-dental-clinic',
    logoVariant: 'angel',
    featuredTag: { ar: 'الأحدث • محرم بك', en: 'Latest • Moharram Bek' },
    config: angelDentalConfig,
  },
  {
    slug: 'dr-marwa-elsheikh',
    logoVariant: 'dental-smile',
    featuredTag: { ar: 'محطة الرمل', en: 'Raml Station' },
    config: drMarwaConfig,
  },
  {
    slug: 'alexheart-cardiology',
    logoVariant: 'default',
    featuredTag: { ar: 'سموحة ورشدي', en: 'Smouha & Roushdy' },
    config: alexHeartConfig,
  },
  {
    slug: 'alexcare-pediatrics',
    logoVariant: 'default',
    featuredTag: { ar: 'جليم', en: 'Gleem' },
    config: alexCarePediatricsConfig,
  },
]

export const findDoctorBySlug = (slug: string): DoctorDirectoryEntry | undefined => {
  return doctorsRegistry.find((d) => d.slug === slug)
}
