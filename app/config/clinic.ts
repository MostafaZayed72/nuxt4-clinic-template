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
    /** Defaults to professional model portrait if doctor has no photo */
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
 * CENTRAL CLINIC CONFIGURATION
 * To customize for a new Alexandria doctor, update only this file and images.
 * ============================================================================
 */
export const clinicConfig: ClinicConfig = {
  specialty: 'cardiology',
  clinicName: {
    ar: 'عيادات ألكس هارت التخصصية',
    en: 'AlexHeart Specialist Clinic',
  },
  tagline: {
    ar: 'رعاية قلبية دقيقة بمعايير عالمية في قلب الإسكندرية',
    en: 'Precision Cardiovascular Care in the Heart of Alexandria',
  },
  logoUrl: '', // Auto-uses custom Cardiology SVG logo when empty

  doctor: {
    name: {
      ar: 'د. طارق المنصوري',
      en: 'Dr. Tarek El-Mansoury',
    },
    title: {
      ar: 'استشاري أمراض القلب والقسطرة العلاجية',
      en: 'Consultant of Cardiology & Interventional Catheterization',
    },
    specialtyLabel: {
      ar: 'أمراض القلب والأوعية الدموية',
      en: 'Cardiology & Vascular Medicine',
    },
    bio: {
      ar: 'خبرة تمتد لأكثر من ١٨ عاماً في تشخيص وعلاج أمراض القلب والشرايين التاجية، مع الاعتماد على أحدث تقنيات الإيكو رباعي الأبعاد والمتابعة الوقائية الدقيقة لمرضى الضغط والسكري في الإسكندرية.',
      en: 'Over 18 years of clinical excellence in diagnosing and treating coronary artery disease, utilizing 4D echocardiography and personalized preventive care for hypertension and heart health in Alexandria.',
    },
    photoUrl: '/images/doctor-portrait.jpg',
    experienceYears: 18,
    patientsCount: '+14,500',
    proceduresCount: '+3,200',
    rating: '4.9',
    credentials: [
      {
        ar: 'دكتوراه أمراض القلب والأوعية الدموية - جامعة الإسكندرية',
        en: 'MD in Cardiology & Vascular Medicine — Alexandria University',
      },
      {
        ar: 'زمالة الجمعية الأوروبية لأمراض القلب (FESC)',
        en: 'Fellow of the European Society of Cardiology (FESC)',
      },
      {
        ar: 'عضو جمعية القسطرة القلبية التداخلية',
        en: 'Member of the Interventional Cardiology Society',
      },
    ],
  },

  contact: {
    phone: '+20 122 456 7890',
    whatsapp: '201224567890',
    email: 'care@alexheart-clinic.eg',
    city: {
      ar: 'الإسكندرية، مصر',
      en: 'Alexandria, Egypt',
    },
  },

  heroSlides: [
    {
      image: '/images/hero-1.jpg',
      eyebrow: {
        ar: 'الإسكندرية • سموحة ورشدي',
        en: 'Alexandria • Smouha & Roushdy',
      },
      headline: {
        ar: 'صحة قلبك تستحق تشخيصاً دقيقاً ورعاية إنسانية متكاملة',
        en: 'Your Heart Deserves Precision Diagnostics & Compassionate Care',
      },
      subheadline: {
        ar: 'نجمع بين الخبرة الأكاديمية وأحدث أجهزة فحص القلب غير التداخلية لنمنحك خطة علاج واضحة وراحة بال حقيقية.',
        en: 'Combining academic excellence with non-invasive cardiac imaging to deliver clear treatment plans and lasting peace of mind.',
      },
      primaryCta: {
        ar: 'احجز موعدك الآن',
        en: 'Book Appointment',
      },
      secondaryCta: {
        ar: 'تعرف على خدماتنا',
        en: 'Explore Services',
      },
    },
    {
      image: '/images/hero-2.jpg',
      eyebrow: {
        ar: 'تكنولوجيا تشخيص متقدمة',
        en: 'Advanced Cardiac Diagnostics',
      },
      headline: {
        ar: 'فحص شامل للقلب بالموجات الصوتية ورسم القلب الرقمي في زيارة واحدة',
        en: 'Comprehensive Echocardiography & Digital ECG in a Single Visit',
      },
      subheadline: {
        ar: 'تقارير فورية دقيقة، متابعة مستمرة عبر واتساب، ومواعيد منظمة بدون انتظار طويل داخل العيادة.',
        en: 'Immediate diagnostic reports, continuous WhatsApp follow-up, and punctual appointments with minimal waiting time.',
      },
      primaryCta: {
        ar: 'اختر موعد الكشف',
        en: 'Schedule a Visit',
      },
      secondaryCta: {
        ar: 'مقالات التوعية الطبية',
        en: 'Medical Articles',
      },
    },
  ],

  services: [
    {
      id: 'echo',
      icon: 'HeartPulse',
      title: {
        ar: 'الموجات الصوتية للقلب (الإيكو)',
        en: '4D Echocardiography',
      },
      description: {
        ar: 'تقييم دقيق لعضلة القلب والصمامات وكفاءة الضخ بأحدث أجهزة السونار القلبي.',
        en: 'Detailed assessment of heart muscle, valves, and pumping efficiency using modern cardiac ultrasound.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'ecg',
      icon: 'Activity',
      title: {
        ar: 'رسم القلب الرقمي والهولتر ٢٤ ساعة',
        en: 'Digital ECG & 24h Holter',
      },
      description: {
        ar: 'رصد اضطرابات نبضات القلب بدقة عالية سواء في العيادة أو أثناء ممارسة حياتك اليومية.',
        en: 'High-precision detection of cardiac arrhythmias both in-clinic and during daily activities.',
      },
      duration: { ar: '٢٠ دقيقة', en: '20 mins' },
    },
    {
      id: 'hypertension',
      icon: 'ShieldCheck',
      title: {
        ar: 'ضبط ضغط الدم والوقاية المبكرة',
        en: 'Hypertension & Preventive Care',
      },
      description: {
        ar: 'بروتوكولات علاجية مخصصة لضبط الضغط والكوليسترول وحماية الشرايين على المدى الطويل.',
        en: 'Tailored protocols to control blood pressure, cholesterol, and protect arterial health long-term.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'cath',
      icon: 'Stethoscope',
      title: {
        ar: 'استشارات القسطرة والدعامات',
        en: 'Catheterization & Stent Consults',
      },
      description: {
        ar: 'تقييم شامل لحالات ضيق الشرايين التاجية وتحديد التوقيت الأنسب للتدخل الآمن.',
        en: 'Comprehensive evaluation of coronary artery narrowing and optimal timing for safe intervention.',
      },
      duration: { ar: '٣٥ دقيقة', en: '35 mins' },
    },
    {
      id: 'preop',
      icon: 'ClipboardCheck',
      title: {
        ar: 'تقييم القلب قبل العمليات الجراحية',
        en: 'Pre-Operative Cardiac Clearance',
      },
      description: {
        ar: 'فحص سريع ومعتمد لتأهيل المرضى للعمليات الجراحية بأعلى درجات الأمان الطبي.',
        en: 'Fast, certified cardiac clearance ensuring maximum safety prior to surgical procedures.',
      },
      duration: { ar: '٢٠ دقيقة', en: '20 mins' },
    },
    {
      id: 'followup',
      icon: 'Sparkles',
      title: {
        ar: 'المتابعة الدورية لمرضى السكري',
        en: 'Diabetic Heart Monitoring',
      },
      description: {
        ar: 'برنامج وقائي متكامل لحماية القلب والأوعية الدموية لدى مرضى السكري من النوع الأول والثاني.',
        en: 'Integrated preventive program protecting cardiovascular health in diabetic patients.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
  ],

  articles: [
    {
      id: 'art-1',
      category: { ar: 'الوقاية', en: 'Prevention' },
      title: {
        ar: 'متى يكون خفقان القلب طبيعياً ومتى يستدعي زيارة الطبيب؟',
        en: 'When Are Heart Palpitations Harmless and When Should You See a Doctor?',
      },
      excerpt: {
        ar: 'تعرف على الفرق بين الخفقان الناتج عن التوتر أو الكافيين، والعلامات التي تتطلب فحص رسم القلب.',
        en: 'Learn the difference between stress-induced palpitations and warning signs requiring an ECG.',
      },
      content: {
        ar: 'يشعر الكثيرون أحياناً بتسارع أو رفرفة في نبضات القلب، وغالباً ما يكون السبب بسيطاً مثل قلة النوم أو زيادة الكافيين أو التوتر النفسي. ومع ذلك، إذا صاحب الخفقان دوار أو ضيق في التنفس أو ألم في الصدر، أو استمر لفترات متكررة، فإن إجراء رسم قلب رقمي وفحص إيكو يصبح خطوة أساسية للاطمئنان المبكر.',
        en: 'Many people occasionally notice a racing or fluttering heartbeat, often triggered by lack of sleep, excess caffeine, or stress. However, if palpitations are accompanied by dizziness, shortness of breath, or chest discomfort, a digital ECG and echocardiogram are essential for early reassurance.',
      },
      image: '/images/article-1.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '١٥ ديسمبر ٢٠٢٦', en: 'Dec 15, 2026' },
    },
    {
      id: 'art-2',
      category: { ar: 'التغذية الصحية', en: 'Nutrition' },
      title: {
        ar: 'نظام البحر المتوسط الغذائي: درع حماية لشرايين القلب',
        en: 'The Mediterranean Diet: A Natural Shield for Your Arteries',
      },
      excerpt: {
        ar: 'كيف تساعد الدهون الصحية وزيت الزيتون والأسماك في خفض الكوليسترول الضار بشكل طبيعي.',
        en: 'How healthy fats, olive oil, and fresh fish naturally reduce LDL cholesterol levels.',
      },
      content: {
        ar: 'أثبتت الدراسات الطبية الحديثة أن الالتزام بنمط التغذية المتوسطي الغني بزيت الزيتون البكر والخضروات الطازجة والأسماك يقلل من مخاطر أمراض الشرايين التاجية بنسبة تتجاوز ٣٠٪. في عيادتنا بالإسكندرية نضع خططاً غذائية واقعية تتماشى مع نمط حياتك اليومي.',
        en: 'Clinical studies show that adhering to a Mediterranean eating pattern rich in extra virgin olive oil, fresh vegetables, and fish reduces coronary risk by over 30%. At our Alexandria clinic, we tailor practical nutrition plans to fit your daily routine.',
      },
      image: '/images/article-2.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '٨ ديسمبر ٢٠٢٦', en: 'Dec 8, 2026' },
    },
    {
      id: 'art-3',
      category: { ar: 'التشخيص', en: 'Diagnostics' },
      title: {
        ar: 'أهمية الفحص الدوري للضغط والكوليسترول بعد سن الأربعين',
        en: 'Why Routine Blood Pressure & Lipid Screening Matters After 40',
      },
      excerpt: {
        ar: 'ارتفاع ضغط الدم غالباً ما يكون صامتاً؛ الاكتشاف المبكر يحمي القلب والكلى لسنوات طويلة.',
        en: 'Hypertension is often silent; early detection protects both your heart and kidneys for decades.',
      },
      content: {
        ar: 'يُطلق على ارتفاع ضغط الدم اسم القاتل الصامت لأنه نادراً ما يسبب أعراضاً واضحة في مراحله الأولى. الفحص السنوي المنتظم مع قياس دهون الدم والسكر التراكمي يمنحنا فرصة ذهبية للتدخل البسيط قبل حدوث أي مضاعفات.',
        en: 'Hypertension is often called the silent condition because it rarely causes obvious early symptoms. Annual screening alongside lipid and HbA1c checks gives us a golden window for simple preventive care.',
      },
      image: '/images/article-3.jpg',
      readTime: { ar: '٣ دقائق قراءة', en: '3 min read' },
      date: { ar: '٢ ديسمبر ٢٠٢٦', en: 'Dec 2, 2026' },
    },
  ],

  testimonialsRow1: [
    {
      id: 't1',
      name: { ar: 'أ. محمود الشناوي', en: 'Mahmoud El-Shenawy' },
      location: { ar: 'سموحة، الإسكندرية', en: 'Smouha, Alexandria' },
      treatment: { ar: 'فحص إيكو ومتابعة ضغط', en: 'Echocardiography & BP Care' },
      rating: 5,
      quote: {
        ar: 'دكتور طارق قمة في الذوق والاحترافية، شرحلي كل تفاصيل الأشعة بهدوء وطمني جداً.',
        en: 'Dr. Tarek is remarkably professional and kind; he explained every scan detail calmly.',
      },
    },
    {
      id: 't2',
      name: { ar: 'م. ناهد عبد الرحمن', en: 'Eng. Nahed Abdelrahman' },
      location: { ar: 'رشدي، الإسكندرية', en: 'Roushdy, Alexandria' },
      treatment: { ar: 'رسم قلب ومتابعة وقائية', en: 'Digital ECG & Prevention' },
      rating: 5,
      quote: {
        ar: 'أفضل عيادة قلب زرتها في إسكندرية. المواعيد منضبطة جداً والمكان مريح ونظيف.',
        en: 'Best cardiology clinic in Alexandria. Very punctual appointments and a serene environment.',
      },
    },
    {
      id: 't3',
      name: { ar: 'أ. كريم الفقي', en: 'Karim El-Feki' },
      location: { ar: 'جليم، الإسكندرية', en: 'Gleem, Alexandria' },
      treatment: { ar: 'تقييم ما قبل الجراحة', en: 'Pre-Op Cardiac Clearance' },
      rating: 5,
      quote: {
        ar: 'احتجت تقييم قلب سريع لوالدي قبل عملية، والتقرير كان دقيق ومفصل في نفس اليوم.',
        en: 'Needed urgent pre-op clearance for my father; the detailed report was ready the same day.',
      },
    },
    {
      id: 't4',
      name: { ar: 'د. سلمى حجازي', en: 'Dr. Salma Hegazy' },
      location: { ar: 'كفر عبده، الإسكندرية', en: 'Kafr Abdo, Alexandria' },
      treatment: { ar: 'جهاز هولتر ٢٤ ساعة', en: '24h Holter Monitoring' },
      rating: 5,
      quote: {
        ar: 'التزام علمي رائع وأجهزة حديثة، والأهم هو المتابعة بعد الكشف والرد على الاستفسارات.',
        en: 'Outstanding medical standards, modern equipment, and attentive post-visit follow-up.',
      },
    },
  ],

  testimonialsRow2: [
    {
      id: 't5',
      name: { ar: 'حاج عادل مصطفى', en: 'Adel Mostafa' },
      location: { ar: 'سيدي جابر، الإسكندرية', en: 'Sidi Gaber, Alexandria' },
      treatment: { ar: 'متابعة شرايين تاجية', en: 'Coronary Follow-Up' },
      rating: 5,
      quote: {
        ar: 'بفضل الله ثم خطة العلاج مع دكتور طارق، ضغطي استقر وحالتي اتحسنت بشكل كبير.',
        en: 'Thanks to Dr. Tarek’s treatment plan, my blood pressure stabilized and I feel much stronger.',
      },
    },
    {
      id: 't6',
      name: { ar: 'أ. ياسمين غانم', en: 'Yasmine Ghanem' },
      location: { ar: 'لوران، الإسكندرية', en: 'Louran, Alexandria' },
      treatment: { ar: 'كشف وعلاج خفقان القلب', en: 'Arrhythmia Consultation' },
      rating: 5,
      quote: {
        ar: 'العيادة منظمة جداً والحجز أونلاين سهل عليا كتير بدون أي تضييع وقت.',
        en: 'Super organized clinic and effortless online booking without any wasted time.',
      },
    },
    {
      id: 't7',
      name: { ar: 'أ. شريف البرنس', en: 'Sherif El-Prince' },
      location: { ar: 'الشاطبي، الإسكندرية', en: 'El-Shatby, Alexandria' },
      treatment: { ar: 'متابعة كوليسترول', en: 'Cholesterol Management' },
      rating: 5,
      quote: {
        ar: 'بيسمع للمريض باهتمام ومش بيستعجل الكشف، تحس إنك في أيد أمينة فعلاً.',
        en: 'He truly listens without rushing the consultation. You feel in genuinely safe hands.',
      },
    },
    {
      id: 't8',
      name: { ar: 'م. هاني زكي', en: 'Eng. Hany Zaki' },
      location: { ar: 'سبورتنج، الإسكندرية', en: 'Sporting, Alexandria' },
      treatment: { ar: 'فحص شامل للقلب', en: 'Comprehensive Heart Check' },
      rating: 5,
      quote: {
        ar: 'تجربة ممتازة من أول الاستقبال لحد الخروج، ربنا يبارك في علمه ووقته.',
        en: 'An excellent experience from reception to checkout. Truly grateful for his care.',
      },
    },
  ],

  branches: [
    {
      id: 'smouha',
      name: { ar: 'فرع سموحة الرئيسي', en: 'Smouha Main Clinic' },
      address: {
        ar: '٤٢ شارع فوزي معاذ، برج الصفوة الطبي، الدور الرابع، سموحة',
        en: '42 Fawzy Moaz St, El-Safwa Medical Tower, 4th Floor, Smouha',
      },
      phone: '+20 122 456 7890',
      hours: {
        ar: 'السبت – الأربعاء: ٢:٠٠ ظهراً – ٩:٠٠ مساءً',
        en: 'Sat – Wed: 2:00 PM – 9:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=Smouha,Alexandria,Egypt',
    },
    {
      id: 'roushdy',
      name: { ar: 'فرع رشدي التخصصي', en: 'Roushdy Specialist Branch' },
      address: {
        ar: '١٨٥ طريق الحرية (أبو قير)، أمام محطة ترام رشدي، الدور الثالث',
        en: '185 El-Horreya Rd, Facing Roushdy Tram Station, 3rd Floor',
      },
      phone: '+20 122 456 7891',
      hours: {
        ar: 'الأحد – الخميس: ٤:٠٠ عصراً – ١٠:٠٠ مساءً',
        en: 'Sun – Thu: 4:00 PM – 10:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=Roushdy,Alexandria,Egypt',
    },
  ],

  availableSlots: [
    '02:30 PM',
    '03:15 PM',
    '04:00 PM',
    '04:45 PM',
    '05:30 PM',
    '06:15 PM',
    '07:00 PM',
    '07:45 PM',
    '08:30 PM',
  ],
}
