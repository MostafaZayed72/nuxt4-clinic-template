export interface BiText {
  ar: string
  en: string
}

export type MedicalSpecialty =
  | 'cardiology'
  | 'dentistry'
  | 'dermatology'
  | 'orthopedics'
  | 'pediatrics'
  | 'ophthalmology'
  | 'gynecology'
  | 'nutrition'
  | 'general'

export interface HeroSlide {
  image: string
  eyebrow: BiText
  headline: BiText
  subheadline: BiText
  primaryCta: BiText
  secondaryCta: BiText
}

export interface ServiceItem {
  id: string
  icon: string
  image?: string
  title: BiText
  description: BiText
  duration: BiText
}

export interface ArticleItem {
  id: string
  category: BiText
  title: BiText
  excerpt: BiText
  content: BiText
  image: string
  readTime: BiText
  date: BiText
}

export interface TestimonialItem {
  id: string
  name: BiText
  location: BiText
  treatment: BiText
  rating: number
  quote: BiText
}

export interface BranchInfo {
  id: string
  name: BiText
  address: BiText
  phone: string
  hours: BiText
  mapUrl: string
}

export interface ClinicConfig {
  specialty: MedicalSpecialty
  clinicName: BiText
  tagline: BiText
  /** Leave empty to auto-generate a specialty-matched medical SVG logo */
  logoUrl?: string
  doctor: {
    name: BiText
    title: BiText
    specialtyLabel: BiText
    bio: BiText
    /** Modest hijabi portrait or professional clinic photo */
    photoUrl: string
    experienceYears: number
    patientsCount: string
    proceduresCount: string
    rating: string
    credentials: BiText[]
  }
  contact: {
    phone: string
    whatsapp: string
    email: string
    city: BiText
  }
  googleReviewUrl?: string
  heroSlides: HeroSlide[]
  services: ServiceItem[]
  articles: ArticleItem[]
  testimonialsRow1: TestimonialItem[]
  testimonialsRow2: TestimonialItem[]
  branches: BranchInfo[]
  availableSlots: string[]
}

/**
 * ============================================================================
 * EL SHEIKH DENTAL CLINICS — DR. MARWA MOHAMED EL-SHEIKH
 * 44 Saad Zaghloul St, Raml Station, Alexandria, Egypt
 * ============================================================================
 */
export const clinicConfig: ClinicConfig = {
  specialty: 'dentistry',
  clinicName: {
    ar: 'عيادات الشيخ التخصصية للأسنان',
    en: 'El Sheikh Dental Clinics',
  },
  tagline: {
    ar: 'ابتسامة صحية ومستقبل مشرق بأحدث تقنيات تجميل وتقويم الأسنان في قلب الإسكندرية',
    en: 'Healthy Smiles, Bright Futures — Cosmetic & Orthodontic Dentistry in Alexandria',
  },
  logoUrl: '/images/clinics/elsheikh-logo.svg',

  doctor: {
    name: {
      ar: 'د. مروة محمد الشيخ',
      en: 'Dr. Marwa Mohamed El-Sheikh',
    },
    title: {
      ar: 'استشاري الحشو والتركيبات الثابتة وعلاج الجذور وتجميل وتقويم الأسنان',
      en: 'Consultant of Restorative Dentistry, Fixed Prosthodontics, Endodontics & Orthodontics',
    },
    specialtyLabel: {
      ar: 'تجميل وتقويم وعلاج الأسنان',
      en: 'Cosmetic & Orthodontic Dentistry',
    },
    bio: {
      ar: 'خبرة متميزة في تجميل وتقويم الأسنان وعلاج الجذور بدون ألم، مع التركيز على الحفاظ على الأسنان الطبيعية والتركيبات الثابتة الدقيقة. نقدم رعاية متكاملة للأطفال والكبار في بيئة هادئة ومعقمة بالكامل في محطة الرمل بالإسكندرية.',
      en: 'Dedicated specialist in painless endodontics, natural-looking restorations, cosmetic smile design, and orthodontics. Delivering gentle, thoroughly sterilized care for children and adults in the heart of Raml Station, Alexandria.',
    },
    photoUrl: '/images/doctor-portrait.jpg',
    experienceYears: 14,
    patientsCount: '+9,800',
    proceduresCount: '+4,500',
    rating: '4.9',
    credentials: [
      {
        ar: 'استشاري الحشو والتركيبات الثابتة وعلاج الجذور',
        en: 'Consultant of Restorative Dentistry, Prosthodontics & Endodontics',
      },
      {
        ar: 'تخصص تجميل الأسنان وتصميم الابتسامة الرقمية (DSD)',
        en: 'Specialist in Cosmetic Dentistry & Digital Smile Design',
      },
      {
        ar: 'تقويم الأسنان الشفاف والمعدني للأطفال والبالغين',
        en: 'Clear & Fixed Orthodontics for Children and Adults',
      },
    ],
  },

  contact: {
    phone: '+20 155 414 7995',
    whatsapp: '201554147995',
    email: 'drelsheikhdentalcenter@gmail.com',
    city: {
      ar: 'محطة الرمل، الإسكندرية',
      en: 'Raml Station, Alexandria',
    },
  },

  heroSlides: [
    {
      image: '/images/hero-1.jpg',
      eyebrow: {
        ar: 'محطة الرمل • ٤٤ ش سعد زغلول',
        en: 'Raml Station • 44 Saad Zaghloul St.',
      },
      headline: {
        ar: 'ابتسامة صحية واثقة تبدأ بعناية دقيقة وبدون ألم',
        en: 'A Healthy, Confident Smile Begins with Gentle Precision Care',
      },
      subheadline: {
        ar: 'في عيادات الشيخ التخصصية نجمع بين أحدث أجهزة علاج الجذور والتركيبات الثابتة وتقويم الأسنان لراحة تدوم لسنوات.',
        en: 'At El Sheikh Dental Clinics, we combine modern endodontics, fixed prosthodontics, and orthodontics for lasting comfort.',
      },
      primaryCta: {
        ar: 'احجز موعدك الآن',
        en: 'Book Appointment',
      },
      secondaryCta: {
        ar: 'استكشف خدماتنا',
        en: 'Explore Services',
      },
    },
    {
      image: '/images/hero-2.jpg',
      eyebrow: {
        ar: 'تقنية المسح الرقمي والتقويم الشفاف',
        en: '3D Digital Scanning & Clear Aligners',
      },
      headline: {
        ar: 'تصميم ابتسامتك رقمياً وتقويم الأسنان بدقة متناهية',
        en: 'Digital Smile Design & Precision Orthodontic Alignment',
      },
      subheadline: {
        ar: 'وداعاً للطبعات التقليدية؛ شاهد نتيجة ابتسامتك قبل البدء مع حلول التقويم الشفاف والفينير التجميلي الطبيعي.',
        en: 'Say goodbye to messy impressions—preview your smile transformation with 3D scanning, clear aligners, and natural veneers.',
      },
      primaryCta: {
        ar: 'احجز استشارة تجميل',
        en: 'Book Smile Consult',
      },
      secondaryCta: {
        ar: 'اقرأ المقالات الطبية',
        en: 'Dental Articles',
      },
    },
    {
      image: '/images/hero-3.jpg',
      eyebrow: {
        ar: 'رعاية متكاملة لجميع أفراد الأسرة',
        en: 'Complete Family Dental Care',
      },
      headline: {
        ar: 'بيئة هادئة ومعقمة بالكامل لصحة أسنانك وأسنان أطفالك',
        en: 'A Calm, Fully Sterilized Environment for You and Your Family',
      },
      subheadline: {
        ar: 'مواعيد مرنة، تعقيم بمعايير عالمية، ومتابعة مستمرة لضمان الحفاظ على أسنانك الطبيعية لأطول فترة ممكنة.',
        en: 'Flexible appointments, hospital-grade sterilization, and attentive follow-up to preserve your natural teeth.',
      },
      primaryCta: {
        ar: 'احجز كشف العيادة',
        en: 'Schedule a Visit',
      },
      secondaryCta: {
        ar: 'تعرف على د. مروة',
        en: 'Meet Dr. Marwa',
      },
    },
  ],

  services: [
    {
      id: 'endo',
      icon: 'ShieldCheck',
      image: '/images/article-1.jpg',
      title: {
        ar: 'علاج الجذور وحشو العصب بدون ألم',
        en: 'Painless Root Canal & Endodontics',
      },
      description: {
        ar: 'تنظيف وحشو قنوات الجذور بأحدث أجهزة الروتاري والأشعة الرقمية لإنقاذ الضرس من الخلع في جلسة مريحة.',
        en: 'Rotary endodontics and digital radiography to save natural teeth comfortably without extraction.',
      },
      duration: { ar: '٤٥ دقيقة', en: '45 mins' },
    },
    {
      id: 'prostho',
      icon: 'Sparkles',
      image: '/images/article-2.jpg',
      title: {
        ar: 'التركيبات الثابتة (زيركون وإيماكس)',
        en: 'Zirconia & E-Max Fixed Crowns',
      },
      description: {
        ar: 'تيجان وجسور عالية الجمال والمتانة تحاكي لون وشفافية الأسنان الطبيعية بدقة فائقة.',
        en: 'High-strength aesthetic crowns and bridges crafted to match natural tooth translucency.',
      },
      duration: { ar: '٤٠ دقيقة', en: '40 mins' },
    },
    {
      id: 'ortho',
      icon: 'Activity',
      image: '/images/hero-2.jpg',
      title: {
        ar: 'تقويم الأسنان الشفاف والمعدني',
        en: 'Clear Aligners & Orthodontics',
      },
      description: {
        ar: 'علاج اعوجاج الأسنان وتصحيح الإطباق للأطفال والكبار بخطط مدروسة تمنحك تناسقاً مثالياً.',
        en: 'Customized alignment plans for children and adults using discreet clear aligners or braces.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'cosmetic',
      icon: 'HeartPulse',
      image: '/images/hero-3.jpg',
      title: {
        ar: 'تجميل الأسنان والفينير والابتسامة',
        en: 'Cosmetic Dentistry & Veneers',
      },
      description: {
        ar: 'عدسات الفينير التجميلية وتبييض الأسنان الطبي الآمن لإطلالة مشرقة وطبيعية بدون حساسية.',
        en: 'Custom porcelain veneers and sensitivity-free clinical whitening for a radiant natural smile.',
      },
      duration: { ar: '٤٥ دقيقة', en: '45 mins' },
    },
    {
      id: 'restorative',
      icon: 'ClipboardCheck',
      image: '/images/hero-1.jpg',
      title: {
        ar: 'الحشوات التجميلية وعلاج التسوس',
        en: 'Aesthetic Composite Restorations',
      },
      description: {
        ar: 'حشوات ليزر بلون السن الطبيعي تعالج التسوس وتحافظ على بنية الضرس القوية.',
        en: 'Tooth-colored composite fillings that restore strength and blend seamlessly with your enamel.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'pediatric',
      icon: 'Stethoscope',
      image: '/images/article-3.jpg',
      title: {
        ar: 'أسنان الأطفال والفحص الدوري',
        en: 'Pediatric & Preventive Dentistry',
      },
      description: {
        ar: 'رعاية لطيفة ومحببة للأطفال تشمل الفلورايد الوقائي وحماية الضروس الدائمة مع بداية الدراسة.',
        en: 'Gentle child-friendly checkups, fluoride protection, and sealants for healthy growing smiles.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
  ],

  articles: [
    {
      id: 'art-1',
      category: { ar: 'علاج الجذور', en: 'Endodontics' },
      title: {
        ar: 'يا ترى إيه اللي خلّى الضرس يوصل للخلع؟ وكيف ننقذه مبكراً؟',
        en: 'What Leads a Tooth to Extraction—and How Can We Save It Early?',
      },
      excerpt: {
        ar: 'إهمال تسوس بسيط أو ألم متقطع قد يمتد للعصب؛ تعرف على خطوات إنقاذ الضرس الطبيعي بحشو العصب الدقيق.',
        en: 'Ignoring minor decay can reach the nerve. Learn how modern root canal therapy preserves your natural tooth.',
      },
      content: {
        ar: 'كثير من المرضى يظنون أن اختفاء ألم الضرس بعد فترة يعني شفاءه، بينما في الحقيقة قد يكون العصب قد تضرر بصمت. الفحص المبكر بالأشعة الرقمية وعلاج الجذور بأجهزة الروتاري الحديثة يتيح لنا تنظيف القنوات بدقة وإنقاذ الضرس بتركيبة ثابتة تحميه لسنوات طويلة بدلاً من اللجوء للخلع.',
        en: 'Many patients assume tooth pain fading away means the issue resolved, when the nerve may actually be silently affected. Early digital X-rays and rotary root canal treatment allow us to clean canals precisely and protect the tooth with a crown rather than extracting it.',
      },
      image: '/images/article-1.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '٢٤ ديسمبر ٢٠٢٦', en: 'Dec 24, 2026' },
    },
    {
      id: 'art-2',
      category: { ar: 'تجميل الأسنان', en: 'Cosmetic Care' },
      title: {
        ar: 'الفرق بين تركيبات الزيركون والإيماكس: أيهما يناسب أسنانك؟',
        en: 'Zirconia vs. E-Max Crowns: Which Option Fits Your Smile Best?',
      },
      excerpt: {
        ar: 'دليل مبسط لاختيار الخامة الأنسب للأسنان الأمامية والخلفية من حيث المتانة واللون الطبيعي.',
        en: 'A clear guide to choosing the right ceramic material for front aesthetics versus posterior strength.',
      },
      content: {
        ar: 'تتميز تركيبات الإيماكس (E-Max) بشفافيتها العالية التي تحاكي مينا الأسنان الطبيعية للأسنان الأمامية، بينما يجمع الزيركون (Zirconia) بين الصلابة الفائقة والمظهر الجمالي للضروس الخلفية التي تتحمل قوة المضغ. في عيادات الشيخ نحدد الخيار الأمثل بعد فحص الإطباق بدقة.',
        en: 'E-Max ceramics offer lifelike translucency ideal for front teeth, while Zirconia delivers exceptional strength alongside natural aesthetics for back molars. At El Sheikh Clinics, we select the ideal material after evaluating your bite.',
      },
      image: '/images/article-2.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '١٦ ديسمبر ٢٠٢٦', en: 'Dec 16, 2026' },
    },
    {
      id: 'art-3',
      category: { ar: 'أسنان الأطفال', en: 'Pediatric Care' },
      title: {
        ar: 'فحص الأسنان الدوري للأطفال: خطوة بسيطة تحمي ابتسامتهم طوال العام',
        en: 'Routine Dental Checkups for Kids: Protecting Their Smile Year-Round',
      },
      excerpt: {
        ar: 'نصائح عملية للأهل للحفاظ على الأسنان اللبنية والدائمة بدون خوف من عيادة الأسنان.',
        en: 'Practical tips for parents to keep baby and permanent teeth cavity-free without dental anxiety.',
      },
      content: {
        ar: 'تبدأ العلاقة الإيجابية للطفل مع طبيب الأسنان من الزيارات الوقائية البسيطة قبل وجود أي ألم. جلسة كل ٦ أشهر لتطبيق الفلورايد وفحص نمو الفكين وتنظيف الأسنان تمنع التسوس المبكر وتجعل الطفل مطمئناً وسعيداً.',
        en: 'A child’s positive relationship with dental care starts with painless preventive visits before any toothache occurs. Semiannual fluoride checks and gentle cleanings prevent early cavities and build lifelong confidence.',
      },
      image: '/images/article-3.jpg',
      readTime: { ar: '٣ دقائق قراءة', en: '3 min read' },
      date: { ar: '٩ ديسمبر ٢٠٢٦', en: 'Dec 9, 2026' },
    },
  ],

  testimonialsRow1: [
    {
      id: 't1',
      name: { ar: 'أ. نورهان حسني', en: 'Nourhan Hosny' },
      location: { ar: 'محطة الرمل، الإسكندرية', en: 'Raml Station, Alexandria' },
      treatment: { ar: 'حشو عصب وتركيبة زيركون', en: 'Root Canal & Zirconia Crown' },
      rating: 5,
      quote: {
        ar: 'دكتورة مروة إيدها خفيفة جداً، عملت حشو عصب بدون أي ألم وشرحتلي كل خطوة بهدوء.',
        en: 'Dr. Marwa has such a gentle touch—completely painless root canal and calm explanations.',
      },
    },
    {
      id: 't2',
      name: { ar: 'م. أحمد الجندي', en: 'Eng. Ahmed El-Gendy' },
      location: { ar: 'الأزاريطة، الإسكندرية', en: 'El-Azarita, Alexandria' },
      treatment: { ar: 'تركيبات ثابتة', en: 'Fixed Prosthodontics' },
      rating: 5,
      quote: {
        ar: 'مكان نظيف جداً وتعقيم على أعلى مستوى، والتركيبة شكلها طبيعي ومريح من أول يوم.',
        en: 'Spotless clinic with top-tier sterilization; my crown felt completely natural from day one.',
      },
    },
    {
      id: 't3',
      name: { ar: 'أ. سارة عبد الله', en: 'Sara Abdallah' },
      location: { ar: 'كامب شيزار، الإسكندرية', en: 'Camp Caesar, Alexandria' },
      treatment: { ar: 'تقويم وتجميل أسنان', en: 'Orthodontics & Cosmetic' },
      rating: 5,
      quote: {
        ar: 'أفضل عيادة أسنان في محطة الرمل، التزام بالمواعيد ومتابعة ممتازة بعد كل جلسة.',
        en: 'Best dental clinic in Raml Station—punctual appointments and attentive follow-up.',
      },
    },
    {
      id: 't4',
      name: { ar: 'د. محمد شوقي', en: 'Dr. Mohamed Shawky' },
      location: { ar: 'الشاطبي، الإسكندرية', en: 'El-Shatby, Alexandria' },
      treatment: { ar: 'علاج جذور وحشو تجميلي', en: 'Endodontics & Composite' },
      rating: 5,
      quote: {
        ar: 'أمانة طبية عالية جداً، دكتورة مروة أنقذتلي ضرس كنت فاكر إنه هيحتاج خلع.',
        en: 'Remarkable clinical integrity; Dr. Marwa saved a molar I thought had to be extracted.',
      },
    },
  ],

  testimonialsRow2: [
    {
      id: 't5',
      name: { ar: 'مدام هبة طارق', en: 'Heba Tarek' },
      location: { ar: 'سيدي جابر، الإسكندرية', en: 'Sidi Gaber, Alexandria' },
      treatment: { ar: 'أسنان أطفال وفحص دوري', en: 'Pediatric Dental Checkup' },
      rating: 5,
      quote: {
        ar: 'ابني كان بيخاف جداً من دكتور الأسنان، مع دكتورة مروة بقى يدخل الكشف وهو مبسوط.',
        en: 'My son used to fear dental visits, but with Dr. Marwa he walks in smiling.',
      },
    },
    {
      id: 't6',
      name: { ar: 'أ. مصطفى عمار', en: 'Mostafa Ammar' },
      location: { ar: 'سموحة، الإسكندرية', en: 'Smouha, Alexandria' },
      treatment: { ar: 'تبييض وحشو تجميلي', en: 'Whitening & Aesthetic Filling' },
      rating: 5,
      quote: {
        ar: 'النتيجة طبيعية جداً بدون حساسية، والموقع سهل الوصول إليه في شارع سعد زغلول.',
        en: 'Very natural whitening result with zero sensitivity, and a convenient Raml Station location.',
      },
    },
    {
      id: 't7',
      name: { ar: 'أ. يارا نبيل', en: 'Yara Nabil' },
      location: { ar: 'الإبراهيمية، الإسكندرية', en: 'Ibrahimia, Alexandria' },
      treatment: { ar: 'تقويم شفاف', en: 'Clear Aligners' },
      rating: 5,
      quote: {
        ar: 'خطة التقويم واضحة والأسعار مناسبة جداً مقارنة بالمستوى الراقي للعيادة.',
        en: 'Clear treatment plan and fair pricing compared to the clinic’s premium standard.',
      },
    },
    {
      id: 't8',
      name: { ar: 'أ. طارق زين', en: 'Tarek Zein' },
      location: { ar: 'بحري، الإسكندرية', en: 'Bahary, Alexandria' },
      treatment: { ar: 'تركيبات إيماكس', en: 'E-Max Restorations' },
      rating: 5,
      quote: {
        ar: 'دقة متناهية في الشغل وذوق راقي في التعامل، أنصح بها لكل أهالي الإسكندرية.',
        en: 'Exceptional precision and warm hospitality. Highly recommended across Alexandria.',
      },
    },
  ],

  branches: [
    {
      id: 'raml-station',
      name: { ar: 'عيادات الشيخ — محطة الرمل', en: 'El Sheikh Clinics — Raml Station' },
      address: {
        ar: '٤٤ شارع سعد زغلول، أعلى البن البرازيلي، محطة الرمل، الإسكندرية',
        en: '44 Saad Zaghloul St., Above Brazilian Coffee, Raml Station, Alexandria 21519',
      },
      phone: '01554147995 / 034868042',
      hours: {
        ar: 'السبت: ٤:٠٠ – ٧:٠٠ م | الأحد والثلاثاء: ١٠:٠٠ ص – ١:٠٠ م',
        en: 'Sat: 4:00 – 7:00 PM | Sun & Tue: 10:00 AM – 1:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=44+Saad+Zaghloul+St,Raml+Station,Alexandria,Egypt',
    },
  ],

  availableSlots: [
    '10:00 AM',
    '10:45 AM',
    '11:30 AM',
    '12:15 PM',
    '04:00 PM',
    '04:45 PM',
    '05:30 PM',
    '06:15 PM',
  ],
}
