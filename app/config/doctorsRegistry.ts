import type { ClinicConfig } from './clinic'
import { clinicConfig as drMarwaConfig } from './clinic'
import {
  drHendConfig,
  drKhaledConfig,
  drMarwaMahrousConfig,
  hassanKhalifaConfig,
  oralignConfig,
} from './extraClinics'

export interface DoctorDirectoryEntry {
  slug: string
  logoVariant?: 'default' | 'angel' | 'dental-smile'
  cardImage?: string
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
  logoUrl: '/images/clinics/angel-logo.svg',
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
        ar: 'تقنيات 3D حديثة لتصميم الابتسامة وتقويم الأسنان بدقة',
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
  logoUrl: '/images/clinics/alexheart-logo.svg',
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
  logoUrl: '/images/clinics/alexcare-logo.svg',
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

const drShoalaConfig: ClinicConfig = {
  specialty: 'gynecology',
  clinicName: {
    ar: 'عيادة د. شعلة للنساء والتوليد',
    en: 'Dr. Shoala OB/GYN Clinic',
  },
  tagline: {
    ar: 'رعاية طبية متكاملة في أمراض النساء والتوليد وعلاج تأخر الإنجاب للزوجين بالأزاريطة، الإسكندرية',
    en: 'Comprehensive Obstetrics, Gynecology & Fertility Care in El-Azarita, Alexandria',
  },
  logoUrl: '/images/dr-shoala-logo.png',
  doctor: {
    name: {
      ar: 'د. محمد سعيد شعلة',
      en: 'Dr. Mohamed Said Shoala',
    },
    title: {
      ar: 'إخصائي أمراض النساء والتوليد وعلاج العقم للزوجين',
      en: 'Specialist of Obstetrics, Gynecology & Couples Infertility',
    },
    specialtyLabel: {
      ar: 'أمراض النساء والتوليد وعلاج العقم',
      en: 'Obstetrics, Gynecology & Fertility',
    },
    bio: {
      ar: 'خبرة متميزة في متابعة الحمل الطبيعي وعالي الخطورة بأحدث أجهزة السونار رباعي الأبعاد، والولادة الآمنة بدون ألم، وتشخيص وعلاج تأخر الإنجاب للزوجين ومناظير النساء بأعلى معايير الأمان والرعاية في قلب الأزاريطة بالإسكندرية.',
      en: 'Dedicated specialist in high-risk and routine prenatal care with 4D ultrasound, safe painless delivery, couples fertility management, and gynecologic endoscopy in El-Azarita, Alexandria.',
    },
    photoUrl: '/images/dr-shoala-portrait.jpg',
    experienceYears: 13,
    patientsCount: '+10,500',
    proceduresCount: '+4,200',
    rating: '4.9',
    credentials: [
      {
        ar: 'إخصائي أمراض النساء والتوليد — الإسكندرية',
        en: 'Specialist of Obstetrics & Gynecology — Alexandria',
      },
      {
        ar: 'متابعة الحمل والسونار رباعي الأبعاد (4D Ultrasound)',
        en: 'High-Risk Pregnancy & 4D Fetal Ultrasound Diagnostics',
      },
      {
        ar: 'تشخيص وعلاج تأخر الإنجاب للزوجين ومناظير النساء',
        en: 'Couples Fertility Care & Diagnostic / Operative Endoscopy',
      },
    ],
  },
  contact: {
    phone: '+20 100 610 0045',
    whatsapp: '201006100045',
    email: 'shaalamohammed@gmail.com',
    city: {
      ar: 'الأزاريطة، الإسكندرية',
      en: 'El-Azarita, Alexandria',
    },
  },
  heroSlides: [
    {
      image: '/images/cardio-hero-2.jpg',
      eyebrow: {
        ar: 'الأزاريطة • ٢٣ شارع شامبليون',
        en: 'El-Azarita • 23 Champollion St.',
      },
      headline: {
        ar: 'رعاية مطمئنة للأم والجنين من بداية الحمل وحتى الولادة الآمنة',
        en: 'Reassuring Maternal & Fetal Care from Early Pregnancy to Safe Delivery',
      },
      subheadline: {
        ar: 'متابعة دقيقة بأحدث أجهزة السونار رباعي الأبعاد 4D وخطط ولادة آمنة بدون ألم تحت إشراف د. محمد سعيد شعلة.',
        en: 'Precision 4D ultrasound monitoring and safe, pain-managed delivery plans led by Dr. Mohamed Said Shoala.',
      },
      primaryCta: { ar: 'احجز موعدك الآن', en: 'Book Appointment' },
      secondaryCta: { ar: 'خدمات العيادة', en: 'Our Services' },
    },
    {
      image: '/images/cardio-hero-1.jpg',
      eyebrow: {
        ar: 'علاج تأخر الإنجاب للزوجين',
        en: 'Couples Fertility & Reproductive Care',
      },
      headline: {
        ar: 'تشخيص علمي دقيق وحلول متكاملة لعلاج تأخر الإنجاب',
        en: 'Evidence-Based Diagnostics & Tailored Fertility Solutions',
      },
      subheadline: {
        ar: 'نضع خطة علاجية واضحة ومخصصة لكل زوجين مع متابعة مستمرة وخصوصية تامة في قلب الإسكندرية.',
        en: 'Personalized treatment protocols for couples with attentive follow-up and complete privacy in Alexandria.',
      },
      primaryCta: { ar: 'احجز استشارة الآن', en: 'Book Consultation' },
      secondaryCta: { ar: 'مقالات التوعية', en: 'Medical Articles' },
    },
  ],
  services: [
    {
      id: 'ob-4d',
      icon: 'HeartPulse',
      image: '/images/cardio-hero-2.jpg',
      title: {
        ar: 'متابعة الحمل والسونار رباعي الأبعاد (4D)',
        en: 'Pregnancy Follow-Up & 4D Ultrasound',
      },
      description: {
        ar: 'متابعة نمو الجنين وفحص التشوهات المبكر بالسونار رباعي الأبعاد والاطمئنان على صحة الأم.',
        en: 'Detailed fetal growth tracking and anomaly screening with modern 4D ultrasound.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'delivery',
      icon: 'ShieldCheck',
      image: '/images/cardio-hero-1.jpg',
      title: {
        ar: 'الولادة الطبيعية بدون ألم والقيصرية الآمنة',
        en: 'Painless Natural & Safe Cesarean Delivery',
      },
      description: {
        ar: 'تخطيط متكامل ليوم الولادة بأعلى معايير الأمان الطبي والتعقيم ورعاية ما بعد الولادة.',
        en: 'Comprehensive delivery planning with modern pain relief and attentive postpartum care.',
      },
      duration: { ar: '٤٥ دقيقة', en: '45 mins' },
    },
    {
      id: 'fertility',
      icon: 'Sparkles',
      image: '/images/cardio-article-2.jpg',
      title: {
        ar: 'علاج تأخر الإنجاب والعقم للزوجين',
        en: 'Couples Infertility & Fertility Care',
      },
      description: {
        ar: 'تقييم الهرمونات والتبويض ووضع بروتوكولات علاجية دقيقة ومخصصة لزيادة فرص الحمل.',
        en: 'Hormonal profiling, ovulation tracking, and tailored fertility treatment protocols.',
      },
      duration: { ar: '٣٥ دقيقة', en: '35 mins' },
    },
    {
      id: 'endoscopy',
      icon: 'Activity',
      image: '/images/cardio-article-1.jpg',
      title: {
        ar: 'مناظير الرحم والبطن التشخيصية والعلاجية',
        en: 'Hysteroscopy & Laparoscopic Gynecology',
      },
      description: {
        ar: 'تدخلات دقيقة بأقل قدر من الألم وفترة تعافٍ سريعة لعلاج الأورام الليفية والالتصاقات.',
        en: 'Minimally invasive endoscopic procedures for fibroids, polyps, and rapid recovery.',
      },
      duration: { ar: '٤٠ دقيقة', en: '40 mins' },
    },
    {
      id: 'pcos',
      icon: 'ClipboardCheck',
      image: '/images/hero-3.jpg',
      title: {
        ar: 'علاج تكيس المبايض واضطرابات الدورة',
        en: 'PCOS & Hormonal Balance Care',
      },
      description: {
        ar: 'برامج علاجية وغذائية متوازنة لضبط الهرمونات وتنظيم التبويض وتحسين الخصوبة.',
        en: 'Balanced medical and lifestyle plans to regulate cycles and support reproductive health.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'checkup',
      icon: 'Stethoscope',
      image: '/images/hero-1.jpg',
      title: {
        ar: 'الفحص النسائي الدوري وتنظيم الأسرة',
        en: 'Routine Gynecology & Family Planning',
      },
      description: {
        ar: 'كشف دوري شامل للاطمئنان المبكر واختيار الوسيلة الأنسب لتنظيم الأسرة بأمان.',
        en: 'Preventive women’s health screenings and safe, individualized family planning.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
  ],
  articles: [
    {
      id: 'ob-art-1',
      category: { ar: 'متابعة الحمل', en: 'Prenatal Care' },
      title: {
        ar: 'أهمية السونار رباعي الأبعاد (4D) في متابعة نمو الجنين',
        en: 'Why 4D Ultrasound Matters for Monitoring Fetal Development',
      },
      excerpt: {
        ar: 'متى يُنصح بإجراء السونار التفصيلي وما الذي يكشفه للاطمئنان على صحة الجنين؟',
        en: 'When to schedule a detailed 4D scan and how it reassures expectant parents.',
      },
      content: {
        ar: 'يساعد السونار رباعي الأبعاد في تقييم نمو الجنين وأعضائه بدقة عالية خلال الثلث الثاني من الحمل، مما يمنح الطبيب والأم رؤية مطمئنة ومبكرة للاطمئنان على سلامة الحمل.',
        en: '4D ultrasound offers high-resolution visualization of fetal anatomy and growth during the second trimester, providing early clinical reassurance.',
      },
      image: '/images/cardio-hero-2.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '٢٥ ديسمبر ٢٠٢٦', en: 'Dec 25, 2026' },
    },
    {
      id: 'ob-art-2',
      category: { ar: 'الخصوبة', en: 'Fertility' },
      title: {
        ar: 'متى يجب استشارة طبيب لتأخر الإنجاب؟ الفحوصات الأساسية للزوجين',
        en: 'When to Seek Fertility Care: Essential Screening for Couples',
      },
      excerpt: {
        ar: 'خطوات علمية بسيطة تبدأ بفحوصات الهرمونات والسونار لوضع خطة علاج واضحة.',
        en: 'Simple diagnostic steps starting with hormonal and ultrasound checks for a clear plan.',
      },
      content: {
        ar: 'التقييم المبكر لتأخر الإنجاب للزوجين يوفر الكثير من الوقت والقلق. نبدأ في عيادة د. شعلة بفحوصات دقيقة غير معقدة لتحديد السبب بدقة ووضع أنسب خطة علاج.',
        en: 'Early fertility evaluation saves valuable time and reduces stress. At Dr. Shoala Clinic, straightforward diagnostics pinpoint the cause and guide effective care.',
      },
      image: '/images/cardio-article-2.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '١٨ ديسمبر ٢٠٢٦', en: 'Dec 18, 2026' },
    },
    {
      id: 'ob-art-3',
      category: { ar: 'صحة المرأة', en: 'Women’s Health' },
      title: {
        ar: 'متلازمة تكيس المبايض: الأعراض وطرق العلاج الحديثة',
        en: 'Understanding PCOS: Symptoms and Modern Management',
      },
      excerpt: {
        ar: 'كيف يمكن تنظيم الهرمونات والتبويض بخطة طبية متوازنة وتغذية صحية.',
        en: 'How balanced medical protocols and nutrition restore regular ovulation.',
      },
      content: {
        ar: 'تعد متلازمة تكيس المبايض من أكثر الحالات شيوعاً، ويمكن السيطرة عليها بفعالية عبر ضبط مقاومة الأنسولين وتنظيم الهرمونات تحت إشراف طبي متخصص.',
        en: 'PCOS is very common and highly manageable through targeted hormonal balance and metabolic support under specialist supervision.',
      },
      image: '/images/cardio-article-1.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '١٠ ديسمبر ٢٠٢٦', en: 'Dec 10, 2026' },
    },
  ],
  testimonialsRow1: [
    {
      id: 's1',
      name: { ar: 'مدام آية محمود', en: 'Aya Mahmoud' },
      location: { ar: 'الأزاريطة، الإسكندرية', en: 'El-Azarita, Alexandria' },
      treatment: { ar: 'متابعة حمل وولادة', en: 'Pregnancy & Delivery' },
      rating: 5,
      quote: {
        ar: 'دكتور محمد قمة في الذوق والاحترام، متابعة الحمل كانت مريحة ومطمئنة جداً لحد يوم الولادة.',
        en: 'Dr. Mohamed is remarkably respectful and reassuring; my entire pregnancy and delivery went smoothly.',
      },
    },
    {
      id: 's2',
      name: { ar: 'أ. نوران خالد', en: 'Nouran Khaled' },
      location: { ar: 'الشاطبي، الإسكندرية', en: 'El-Shatby, Alexandria' },
      treatment: { ar: 'سونار رباعي الأبعاد', en: '4D Ultrasound' },
      rating: 5,
      quote: {
        ar: 'العيادة نظيفة جداً والمكان مريح في شارع شامبليون، والدكتور بيشرح كل تفصيلة بهدوء.',
        en: 'Very clean clinic on Champollion St., and the doctor explains every scan detail calmly.',
      },
    },
    {
      id: 's3',
      name: { ar: 'مدام سمر عادل', en: 'Samar Adel' },
      location: { ar: 'كامب شيزار، الإسكندرية', en: 'Camp Caesar, Alexandria' },
      treatment: { ar: 'علاج تأخر الإنجاب', en: 'Fertility Care' },
      rating: 5,
      quote: {
        ar: 'بفضل الله ثم خطة العلاج مع د. محمد سعيد شعلة ربنا كرمنا بعد صبر، ربنا يباركله.',
        en: 'Grateful to God and Dr. Mohamed’s clear fertility plan that brought us wonderful news.',
      },
    },
    {
      id: 's4',
      name: { ar: 'أ. مي عبد الرحمن', en: 'Mai Abdelrahman' },
      location: { ar: 'سموحة، الإسكندرية', en: 'Smouha, Alexandria' },
      treatment: { ar: 'متابعة دورية', en: 'Routine Care' },
      rating: 5,
      quote: {
        ar: 'أمانة علمية والتزام بالمواعيد ومتابعة سريعة لأي استفسار على الواتساب.',
        en: 'High medical integrity, punctual appointments, and responsive WhatsApp follow-up.',
      },
    },
  ],
  testimonialsRow2: [
    {
      id: 's5',
      name: { ar: 'مدام ريم حسن', en: 'Reem Hassan' },
      location: { ar: 'محطة الرمل، الإسكندرية', en: 'Raml Station, Alexandria' },
      treatment: { ar: 'ولادة قيصرية آمنة', en: 'Safe Delivery' },
      rating: 5,
      quote: {
        ar: 'تجربة ولادة ممتازة بدون ألم واهتمام كبير بصحتي وصحة البيبي بعد العملية.',
        en: 'Smooth, pain-managed delivery experience with attentive care for both me and my baby.',
      },
    },
    {
      id: 's6',
      name: { ar: 'أ. دينا طارق', en: 'Dina Tarek' },
      location: { ar: 'سبورتنج، الإسكندرية', en: 'Sporting, Alexandria' },
      treatment: { ar: 'علاج تكيس المبايض', en: 'PCOS Management' },
      rating: 5,
      quote: {
        ar: 'دكتور شاطر جداً وبيسمع للمريضة باهتمام وبيشرح خطة العلاج ببساطة.',
        en: 'Very skilled doctor who listens attentively and explains the treatment plan clearly.',
      },
    },
    {
      id: 's7',
      name: { ar: 'مدام هدى سالم', en: 'Hoda Salem' },
      location: { ar: 'محرم بك، الإسكندرية', en: 'Moharram Bek, Alexandria' },
      treatment: { ar: 'منظار رحمي', en: 'Hysteroscopy' },
      rating: 5,
      quote: {
        ar: 'العملية تمت بسهولة وتعافيت بسرعة بفضل الله ثم مهارة دكتور محمد.',
        en: 'The procedure went smoothly with a fast recovery thanks to Dr. Mohamed’s skill.',
      },
    },
    {
      id: 's8',
      name: { ar: 'أ. منة الله مصطفى', en: 'Menna Mostafa' },
      location: { ar: 'سيدي جابر، الإسكندرية', en: 'Sidi Gaber, Alexandria' },
      treatment: { ar: 'متابعة حمل', en: 'Prenatal Care' },
      rating: 5,
      quote: {
        ar: 'أفضل دكتور نساء وتوليد في الأزاريطة، راحة نفسية وثقة كبيرة من أول زيارة.',
        en: 'Best OB/GYN in El-Azarita—complete peace of mind from the very first visit.',
      },
    },
  ],
  branches: [
    {
      id: 'azarita',
      name: { ar: 'عيادة د. شعلة — الأزاريطة', en: 'Dr. Shoala Clinic — El-Azarita' },
      address: {
        ar: '٢٣ شارع شامبليون، الأزاريطة، الإسكندرية',
        en: '23 Champollion St., Building 23, El-Azarita, Alexandria',
      },
      phone: '01006100045',
      hours: {
        ar: 'السبت – الخميس: ٥:٠٠ م – ١٠:٠٠ م',
        en: 'Sat – Thu: 5:00 PM – 10:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=23+Champollion+St,El-Azarita,Alexandria,Egypt',
    },
  ],
  availableSlots: ['05:00 PM', '05:45 PM', '06:30 PM', '07:15 PM', '08:00 PM', '08:45 PM', '09:30 PM'],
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
    slug: 'dr-marwa-mahrous',
    logoVariant: 'default',
    cardImage: '/images/clinics/marwa-mahrous-logo.jpg',
    featuredTag: { ar: 'الأحدث • محطة الرمل', en: 'Latest • Raml Station' },
    config: drMarwaMahrousConfig,
  },
  {
    slug: 'dr-hend-hussien',
    logoVariant: 'default',
    cardImage: '/images/clinics/hend-logo.jpg',
    featuredTag: { ar: 'الأحدث • الإسكندرية', en: 'Latest • Alexandria' },
    config: drHendConfig,
  },
  {
    slug: 'dr-khaled-elshakankiry',
    logoVariant: 'default',
    cardImage: '/images/clinics/khaled-logo.jpg',
    featuredTag: { ar: 'الأحدث • سموحة و٧ فروع', en: 'Latest • Smouha & 7 Branches' },
    config: drKhaledConfig,
  },
  {
    slug: 'hassan-khalifa-clinics',
    logoVariant: 'default',
    cardImage: '/images/clinics/hassan-logo.png',
    featuredTag: { ar: 'الأحدث • ٣ فروع', en: 'Latest • 3 Branches' },
    config: hassanKhalifaConfig,
  },
  {
    slug: 'oralign-clinics',
    logoVariant: 'default',
    cardImage: '/images/clinics/oralign-logo.png',
    featuredTag: { ar: 'الأحدث • تقويم شفاف', en: 'Latest • Clear Aligners' },
    config: oralignConfig,
  },
  {
    slug: 'dr-mohamed-shoala',
    logoVariant: 'default',
    cardImage: '/images/dr-shoala-logo.png',
    featuredTag: { ar: 'الأزاريطة', en: 'El-Azarita' },
    config: drShoalaConfig,
  },
  {
    slug: 'angel-dental-clinic',
    logoVariant: 'angel',
    featuredTag: { ar: 'محرم بك', en: 'Moharram Bek' },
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
