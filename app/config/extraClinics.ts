import type { ClinicConfig } from './clinic'
import { clinicConfig as baseDental } from './clinic'

export const drHendConfig: ClinicConfig = {
  specialty: 'nutrition',
  clinicName: {
    ar: 'عيادة د. هند حسين للتغذية العلاجية',
    en: 'Dr. Hend Hussien Clinical Nutrition',
  },
  tagline: {
    ar: 'برامج تغذية علاجية متكاملة لعلاج السمنة والنحافة والأمراض المزمنة في الإسكندرية وأونلاين',
    en: 'Personalized Clinical Nutrition for Weight Management & Chronic Care in Alexandria & Online',
  },
  logoUrl: '/images/clinics/hend-logo.jpg',
  doctor: {
    name: { ar: 'د. هند حسين', en: 'Dr. Hend Hussien' },
    title: {
      ar: 'طبيبة تغذية علاجية — خبرة أكثر من ٢٠ عاماً',
      en: 'Clinical Nutrition Physician — Over 20 Years of Experience',
    },
    specialtyLabel: {
      ar: 'التغذية العلاجية وعلاج السمنة والنحافة',
      en: 'Clinical Nutrition & Obesity Medicine',
    },
    bio: {
      ar: 'طبيبة متخصصة في التغذية العلاجية حاصلة على بكالوريوس الطب والجراحة من كلية الطب جامعة الإسكندرية، ودبلومة وماجستير التغذية العلاجية بتقدير امتياز. خبرة تمتد منذ عام ٢٠٠٤ في مستشفيات أندلسية والمستشفى السعودي الألماني لتقديم خطط غذائية علمية مرنة بدون حرمان.',
      en: 'Clinical Nutrition physician (Alexandria University MSc with Honors) with 20+ years of experience at Andalusia & Saudi German Hospitals, crafting sustainable, deprivation-free nutrition plans.',
    },
    photoUrl: '/images/clinics/hend-portrait.jpg',
    experienceYears: 20,
    patientsCount: '+16,000',
    proceduresCount: '+8,500',
    rating: '4.9',
    credentials: [
      {
        ar: 'بكالوريوس الطب والجراحة — كلية الطب جامعة الإسكندرية',
        en: 'MBBCh — Faculty of Medicine, Alexandria University',
      },
      {
        ar: 'ماجستير ودبلومة التغذية العلاجية بتقدير امتياز — جامعة الإسكندرية',
        en: 'Master & Diploma in Clinical Nutrition (Honors) — Alexandria University',
      },
      {
        ar: 'خبرة في مستشفيات أندلسية والمستشفى السعودي الألماني ومستشفى الإسكندرية للكلى',
        en: 'Clinical Experience at Andalusia, Saudi German & Alexandria Urology Hospitals',
      },
    ],
  },
  contact: {
    phone: '+20 155 136 5364',
    whatsapp: '201551365364',
    email: 'care@drhendhussien.org',
    city: { ar: 'الإسكندرية وأونلاين', en: 'Alexandria & Online' },
  },
  heroSlides: [
    {
      image: '/images/cardio-article-2.jpg',
      eyebrow: {
        ar: 'التغذية العلاجية وعلاج السمنة والنحافة',
        en: 'Clinical Nutrition & Healthy Lifestyle',
      },
      headline: {
        ar: 'رحلتك نحو صحة أفضل تبدأ بخطة غذائية مصممة لك وحدك',
        en: 'Your Journey to Better Health Starts with a Plan Designed Only for You',
      },
      subheadline: {
        ar: 'برامج تغذية علاجية متكاملة بإشراف د. هند حسين، مصممة حسب حالتك الصحية وأسلوب حياتك دون حرمان قاسٍ مع متابعة مستمرة أونلاين وفي العيادة.',
        en: 'Evidence-based nutrition programs tailored to your medical profile and daily routine without harsh deprivation—in-clinic and online.',
      },
      primaryCta: { ar: 'احجز موعدك أونلاين', en: 'Book Online' },
      secondaryCta: { ar: 'استكشف البرامج', en: 'Explore Programs' },
    },
    {
      image: '/images/cardio-hero-1.jpg',
      eyebrow: { ar: 'الإسكندرية • متابعة أونلاين شاملة', en: 'Alexandria • Full Online Follow-Up' },
      headline: {
        ar: 'أنظمة مرنة بالأكل البيتي لتغذية الرياضيين والأمراض المزمنة',
        en: 'Flexible Home-Cooked Plans for Athletes & Chronic Conditions',
      },
      subheadline: {
        ar: 'تقييم شامل للتحاليل الطبية وتعديل دوري للخطة لضمان الوصول للهدف الصحي بثبات.',
        en: 'Full lab evaluation and regular adjustments to achieve lasting, sustainable results.',
      },
      primaryCta: { ar: 'احجز استشارتك', en: 'Book Consultation' },
      secondaryCta: { ar: 'المقالات الغذائية', en: 'Nutrition Articles' },
    },
  ],
  services: [
    {
      id: 'obesity',
      icon: 'HeartPulse',
      image: '/images/cardio-article-2.jpg',
      title: { ar: 'علاج السمنة وإنقاص الوزن', en: 'Obesity & Healthy Weight Loss' },
      description: {
        ar: 'خطط غذائية متوازنة لخسارة الدهون والحفاظ على الكتلة العضلية ومعدل الحرق بدون حرمان.',
        en: 'Balanced plans to lose fat while preserving muscle mass and metabolic rate.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'underweight',
      icon: 'Sparkles',
      image: '/images/hero-3.jpg',
      title: { ar: 'علاج النحافة وزيادة الوزن', en: 'Underweight & Healthy Weight Gain' },
      description: {
        ar: 'برامج صحية لزيادة الوزن وبناء الجسم بشكل آمن مع معالجة أسباب ضعف الشهية وسوء الامتصاص.',
        en: 'Safe weight-gain protocols addressing appetite and nutrient absorption.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'chronic',
      icon: 'ShieldCheck',
      image: '/images/cardio-article-1.jpg',
      title: { ar: 'تغذية الأمراض المزمنة', en: 'Chronic Disease Nutrition' },
      description: {
        ar: 'أنظمة علاجية مخصصة لمرضى السكري، الضغط، مقاومة الإنسولين، الكلى واضطرابات الغدة الدرقية.',
        en: 'Therapeutic plans for diabetes, hypertension, insulin resistance, renal, and thyroid care.',
      },
      duration: { ar: '٣٥ دقيقة', en: '35 mins' },
    },
    {
      id: 'women-pcos',
      icon: 'Activity',
      image: '/images/cardio-hero-2.jpg',
      title: { ar: 'تغذية المرأة وتكيس المبايض', en: 'Women’s Health & PCOS Nutrition' },
      description: {
        ar: 'دعم غذائي متكامل لتوازن الهرمونات، الحمل والرضاعة، ومتلازمة تكيس المبايض.',
        en: 'Integrated nutritional support for hormonal balance, pregnancy, lactation, and PCOS.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'kids-teens',
      icon: 'Stethoscope',
      image: '/images/article-3.jpg',
      title: { ar: 'تغذية الأطفال والمراهقين', en: 'Pediatric & Teen Nutrition' },
      description: {
        ar: 'تأسيس عادات غذائية سليمة لدعم النمو السليم والتركيز والمناعة.',
        en: 'Building healthy eating habits to support growth, focus, and immunity.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'sports-online',
      icon: 'ClipboardCheck',
      image: '/images/cardio-hero-1.jpg',
      title: { ar: 'تغذية الرياضيين والمتابعة الأونلاين', en: 'Sports Nutrition & Online Care' },
      description: {
        ar: 'برامج لدعم الأداء البدني والاستشفاء العضلي مع متابعة أسبوعية عن بُعد من أي مكان.',
        en: 'Performance and muscle recovery programs with weekly remote follow-ups.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
  ],
  articles: [
    {
      id: 'hend-art-1',
      category: { ar: 'التغذية العلاجية', en: 'Clinical Nutrition' },
      title: {
        ar: 'كيف تنقص وزنك بدون حرمان قاسٍ أو نزول في الكتلة العضلية؟',
        en: 'How to Lose Weight Without Harsh Deprivation or Muscle Loss',
      },
      excerpt: {
        ar: 'الأساس العلمي لاختيار السعرات المتوازنة والبروتين الكافي لحرق الدهون بأمان.',
        en: 'The science of balanced calories and adequate protein for safe fat loss.',
      },
      content: {
        ar: 'الأنظمة القاسية تؤدي لفقدان العضلات وبطء الحرق. الاعتماد على خطة غذائية مرنة من الأكل البيتي المتوازن يضمن خسارة الدهون بثبات وصحة.',
        en: 'Crash diets cause muscle loss and metabolic slowdown. Flexible home-cooked plans ensure steady, healthy fat loss.',
      },
      image: '/images/cardio-article-2.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '٢٤ ديسمبر ٢٠٢٦', en: 'Dec 24, 2026' },
    },
    {
      id: 'hend-art-2',
      category: { ar: 'الأمراض المزمنة', en: 'Chronic Care' },
      title: {
        ar: 'دور التغذية العلاجية في ضبط مقاومة الإنسولين والسكري',
        en: 'The Role of Clinical Nutrition in Insulin Resistance & Diabetes',
      },
      excerpt: {
        ar: 'توزيع الوجبات واختيار الكربوهيدرات المعقدة يحسّن استجابة الجسم بشكل ملموس.',
        en: 'Meal timing and complex carbohydrates measurably improve insulin sensitivity.',
      },
      content: {
        ar: 'التخطيط الغذائي الدقيق يساعد على استقرار سكر الدم وتقليل نوبات الجوع المفاجئ وتحسين مؤشرات التحاليل الدورية.',
        en: 'Structured meal planning stabilizes blood glucose, reduces cravings, and improves periodic lab markers.',
      },
      image: '/images/cardio-article-1.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '١٥ ديسمبر ٢٠٢٦', en: 'Dec 15, 2026' },
    },
  ],
  testimonialsRow1: baseDental.testimonialsRow1,
  testimonialsRow2: baseDental.testimonialsRow2,
  branches: [
    {
      id: 'alex-online',
      name: { ar: 'عيادة الإسكندرية والمتابعة الأونلاين', en: 'Alexandria Clinic & Online Consults' },
      address: {
        ar: 'الإسكندرية، مصر — واستشارات أونلاين في جميع أنحاء مصر والخليج',
        en: 'Alexandria, Egypt — & Online Consultations Worldwide',
      },
      phone: '+20 155 136 5364',
      hours: {
        ar: 'السبت – الخميس: مواعيد العيادة والأونلاين بالحجز المسبق',
        en: 'Sat – Thu: In-Clinic & Online by Appointment',
      },
      mapUrl: 'https://maps.google.com/?q=Alexandria,Egypt',
    },
  ],
  availableSlots: ['12:00 PM', '01:00 PM', '02:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'],
}

export const drKhaledConfig: ClinicConfig = {
  specialty: 'dermatology',
  clinicName: {
    ar: 'عيادات أ.د. خالد الشقنقيري للتجميل',
    en: 'Prof. Dr. Khaled El-Shakankiry Aesthetics',
  },
  tagline: {
    ar: 'خبرة ٢٥ عاماً في الطب التجميلي، الحقن التجميلي، والغرز التجميلية بدون جراحة في ٨ فروع بمصر',
    en: '25 Years of Excellence in Aesthetic Medicine, Injectables & Non-Surgical Lifting Across 8 Branches',
  },
  logoUrl: '/images/clinics/khaled-logo.jpg',
  doctor: {
    name: { ar: 'أ.د. خالد الشقنقيري', en: 'Prof. Dr. Khaled El-Shakankiry' },
    title: {
      ar: 'أستاذ دكتور الطب التجميلي — مصر والخليج وإيطاليا',
      en: 'Professor of Aesthetic Medicine — Egypt, Gulf & Italy',
    },
    specialtyLabel: {
      ar: 'الطب التجميلي والحقن والغرز التجميلية',
      en: 'Aesthetic Medicine & Injectables',
    },
    bio: {
      ar: 'رائد في مجال الطب التجميلي المتقدم بخبرة ممتدة لأكثر من ٢٥ عاماً بين مصر ودول الخليج وإيطاليا، متخصص في تقنيات الحقن التجميلي الدقيقة (الفيلر والبوتوكس) وتقنيات شد الوجه بالغرز تحت الجلد بدون جراحة والشد المائي ومحفزات الكولاجين في ٨ فروع رئيسية منها سموحة بالإسكندرية.',
      en: 'Pioneer in advanced aesthetic medicine with 25+ years across Egypt, the Gulf, and Italy—specializing in precision fillers, Botox, non-surgical subdermal lifting threads, and collagen stimulators across 8 branches including Smouha, Alexandria.',
    },
    photoUrl: '/images/clinics/khaled-portrait.jpg',
    experienceYears: 25,
    patientsCount: '+25,000',
    proceduresCount: '+18,000',
    rating: '4.9',
    credentials: [
      {
        ar: 'خبرة دولية موثقة لأكثر من ٢٥ عاماً في مصر والخليج وإيطاليا',
        en: 'Over 25 Years of International Clinical Experience (Egypt, Gulf & Italy)',
      },
      {
        ar: 'رائد تقنيات الغرز التجميلية تحت الجلد والشد المائي بدون جراحة',
        en: 'Pioneer in Non-Surgical Subdermal Thread Lifting & Hydro-Lifting',
      },
      {
        ar: '٨ فروع معتمدة: سموحة الإسكندرية، القاهرة الكبرى، والمنوفية',
        en: '8 Certified Branches Across Alexandria (Smouha), Greater Cairo & Delta',
      },
    ],
  },
  contact: {
    phone: '01286452780',
    whatsapp: '201286452780',
    email: 'info@drkhaledelshakankiry.com',
    city: { ar: 'سموحة، الإسكندرية و٧ فروع', en: 'Smouha, Alexandria & 7 Branches' },
  },
  heroSlides: [
    {
      image: '/images/clinics/khaled-clinic.jpg',
      eyebrow: {
        ar: 'خبرة ٢٥ عاماً • مصر والخليج وإيطاليا',
        en: '25 Years Experience • Egypt, Gulf & Italy',
      },
      headline: {
        ar: 'جمال طبيعي مدروس بلمسة طبية عالمية وخبرة ٢٥ عاماً',
        en: 'Thoughtful Natural Beauty with International Medical Precision',
      },
      subheadline: {
        ar: 'أحدث تقنيات الحقن التجميلي، شد الوجه بالغرز تحت الجلد بدون جراحة، والشد المائي ومحفزات الكولاجين.',
        en: 'Advanced cosmetic injectables, non-surgical subdermal lifting, hydro-lift, and collagen biostimulators.',
      },
      primaryCta: { ar: 'احجز موعدك الآن', en: 'Book Appointment' },
      secondaryCta: { ar: 'الإجراءات التجميلية', en: 'Explore Procedures' },
    },
    {
      image: '/images/cardio-hero-1.jpg',
      eyebrow: { ar: 'سموحة، الإسكندرية • ٨ فروع بمصر', en: 'Smouha, Alexandria • 8 Branches' },
      headline: {
        ar: 'تناغم طبيعي لملامح الوجه دون مبالغة وبمواد معتمدة عالمياً',
        en: 'Natural Facial Harmony Using Globally Certified Materials',
      },
      subheadline: {
        ar: 'تقييم تشريحي دقيق لكل حالة عبر ٨ فروع مجهزة بأحدث التقنيات.',
        en: 'Anatomical facial assessment tailored to each patient across 8 modern clinics.',
      },
      primaryCta: { ar: 'اختر فرعك واحجز', en: 'Select Branch' },
      secondaryCta: { ar: 'المقالات التجميلية', en: 'Aesthetic Articles' },
    },
  ],
  services: [
    {
      id: 'lifting',
      icon: 'Sparkles',
      image: '/images/clinics/khaled-clinic.jpg',
      title: { ar: 'تقنيات شد الوجه بدون جراحة', en: 'Non-Surgical Facial Lifting' },
      description: {
        ar: 'الغرز التجميلية تحت الجلد والشد المائي للوجه والجلد ببنج موضعي مع محفزات الكولاجين.',
        en: 'Subdermal thread lifting and hydro-lifting under local anesthesia with collagen stimulators.',
      },
      duration: { ar: '٤٥ دقيقة', en: '45 mins' },
    },
    {
      id: 'filler',
      icon: 'HeartPulse',
      image: '/images/hero-3.jpg',
      title: { ar: 'حقن الفيلر التجميلي', en: 'Aesthetic Dermal Fillers' },
      description: {
        ar: 'تعبئة وتناسق الشفاه والخدود وتحت العين وإعادة الامتلاء الطبيعي للوجه بدقة عالية.',
        en: 'Natural lip, cheek, and under-eye restoration with anatomically balanced precision.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'botox',
      icon: 'ShieldCheck',
      image: '/images/cardio-hero-1.jpg',
      title: { ar: 'حقن البوتوكس وعلاج فرط التعرق', en: 'Botox & Hyperhidrosis Care' },
      description: {
        ar: 'علاج التجاعيد التعبيرية في الجبهة وحول العينين مع الحفاظ على تعبيرات الوجه الطبيعية.',
        en: 'Softening expression lines while preserving natural facial movement, plus hyperhidrosis relief.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'collagen',
      icon: 'Activity',
      image: '/images/cardio-article-2.jpg',
      title: { ar: 'إبر النضارة ومحفزات الكولاجين', en: 'Skin Boosters & Collagen Stimulators' },
      description: {
        ar: 'ترطيب عميق للبشرة وتحفيز إنتاج الكولاجين والإيلاستين لاستعادة الإشراقة والمرونة.',
        en: 'Deep dermal hydration and collagen/elastin stimulation for radiant skin elasticity.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'jawline',
      icon: 'ClipboardCheck',
      image: '/images/hero-1.jpg',
      title: { ar: 'نحت وتحديد الفك والذقن', en: 'Jawline & Chin Contouring' },
      description: {
        ar: 'رسم خط الفك (تكساس) وتحديد الذقن بتقنيات الحقن المتقدمة لإبراز تناسق الوجه.',
        en: 'Advanced contouring of the jawline and chin for balanced facial proportions.',
      },
      duration: { ar: '٣٥ دقيقة', en: '35 mins' },
    },
    {
      id: 'meso',
      icon: 'Stethoscope',
      image: '/images/cardio-article-1.jpg',
      title: { ar: 'الميزوثيرابي والبلازما', en: 'Mesotherapy & PRP Regeneration' },
      description: {
        ar: 'جلسات علاجية لتجديد خلايا البشرة، علاج الهالات، وتقوية بصيلات الشعر ومنع التساقط.',
        en: 'Targeted cellular renewal for skin radiance, dark circles, and hair follicle strength.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
  ],
  articles: [
    {
      id: 'kh-art-1',
      category: { ar: 'الحقن التجميلي', en: 'Injectables' },
      title: {
        ar: 'تجميل وترطيب الشفاه بتوازن طبيعي: كيف تختار الإجراء المناسب؟',
        en: 'Natural Lip Hydration & Contouring: Choosing the Right Approach',
      },
      excerpt: {
        ar: 'الفرق بين ترطيب الشفاه الخفيف وتحديدها بالفيلر المتخصص بدون مبالغة.',
        en: 'The difference between subtle lip hydration and structured filler enhancement.',
      },
      content: {
        ar: 'يعتمد أ.د. خالد الشقنقيري على التقييم التشريحي الدقيق لضمان مظهر ناعم ومتناسق يحافظ على الملامح الطبيعية.',
        en: 'Prof. Dr. Khaled uses anatomical assessment to ensure soft, proportionate, and natural-looking lip results.',
      },
      image: '/images/clinics/khaled-clinic.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '٢٤ ديسمبر ٢٠٢٦', en: 'Dec 24, 2026' },
    },
    {
      id: 'kh-art-2',
      category: { ar: 'تناسق الملامح', en: 'Facial Harmony' },
      title: {
        ar: 'علاج الهالات السوداء وتجويف تحت العين: الأسباب وأحدث الحلول',
        en: 'Treating Dark Circles & Under-Eye Hollows: Modern Solutions',
      },
      excerpt: {
        ar: 'الفرق بين الهالات الصبغية والتجويف التشريحي وطرق علاج كل منها.',
        en: 'Distinguishing pigmentary dark circles from anatomical tear-trough hollows.',
      },
      content: {
        ar: 'تحديد السبب بدقة هو مفتاح العلاج الناجح سواء بإبر النضارة أو الفيلر الدقيق أو الميزوثيرابي.',
        en: 'Accurate diagnosis guides effective care with targeted skin boosters, micro-fillers, or mesotherapy.',
      },
      image: '/images/hero-3.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '٢١ ديسمبر ٢٠٢٦', en: 'Dec 21, 2026' },
    },
  ],
  testimonialsRow1: baseDental.testimonialsRow1,
  testimonialsRow2: baseDental.testimonialsRow2,
  branches: [
    {
      id: 'smouha-alex',
      name: { ar: 'فرع الإسكندرية — سموحة', en: 'Alexandria Branch — Smouha' },
      address: {
        ar: '٧ ش بهاء الدين الغوري متفرع من فوزي معاذ، دينتوريا كلينك، الدور الأول، سموحة، الإسكندرية',
        en: '7 Bahaa El-Din El-Ghoury St. off Fawzy Moaz, Dentoria Clinic, 1st Floor, Smouha, Alexandria',
      },
      phone: '01286452780 / 01286452785',
      hours: {
        ar: 'السبت – الخميس: ٢:٠٠ ظهراً – ١٠:٠٠ مساءً',
        en: 'Sat – Thu: 2:00 PM – 10:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=Smouha,Alexandria,Egypt',
    },
    {
      id: 'cairo-branches',
      name: { ar: 'فروع القاهرة الكبرى والدلتا (٧ فروع)', en: 'Greater Cairo & Delta (7 Branches)' },
      address: {
        ar: 'مصر الجديدة • التجمع الخامس • مدينة نصر • مدينتي • المهندسين • الشيخ زايد • شبين الكوم',
        en: 'Heliopolis • New Cairo • Nasr City • Madinaty • Mohandessin • Sheikh Zayed • Shebin El-Kom',
      },
      phone: '01029075143 / 01281355559',
      hours: {
        ar: 'السبت – الخميس: ٢:٠٠ ظهراً – ١٠:٠٠ مساءً',
        en: 'Sat – Thu: 2:00 PM – 10:00 PM',
      },
      mapUrl: 'https://maps.google.com/?q=Cairo,Egypt',
    },
  ],
  availableSlots: ['02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM', '08:00 PM', '09:00 PM'],
}

export const hassanKhalifaConfig: ClinicConfig = {
  specialty: 'general',
  clinicName: {
    ar: 'مجموعة حسن خليفة الطبية (HKG)',
    en: 'Hassan Khalifa Medical Group (HKG)',
  },
  tagline: {
    ar: 'صرح طبي متكامل يجمع نخبة الاستشاريين في العظام والأسنان والمسالك والأطفال والباطنة في ٣ فروع',
    en: 'Integrated Multi-Specialty Medical Group Across 3 Branches (Orthopedics, Dental, Urology, Pediatrics & Internal Medicine)',
  },
  logoUrl: '/images/clinics/hassan-logo.png',
  doctor: {
    name: { ar: 'نخبة استشاريي مجموعة HKG', en: 'HKG Senior Medical Consultants' },
    title: {
      ar: 'عيادات تخصصية متكاملة — الحدائق • المطبعة • الطوابق',
      en: 'Multi-Specialty Clinics — Hadayek • Matbaa • Tawabeq',
    },
    specialtyLabel: {
      ar: 'مجموعة عيادات تخصصية متعددة',
      en: 'Multi-Specialty Medical Group',
    },
    bio: {
      ar: 'صرح طبي متكامل يجمع نخبة من كبار الاستشاريين في ٣ فروع رئيسية مجهزة بأحدث التقنيات الطبية لتقديم أعلى مستويات الرعاية في جراحة العظام، الأسنان الرقمية، جراحة المسالك، طب وجراحة الأطفال، الباطنة العامة، ومعمل التحاليل المتكامل.',
      en: 'An integrated medical network bringing together senior consultants across 3 fully equipped branches offering Orthopedics, Digital Dentistry, Urology, Pediatrics, Internal Medicine, and Diagnostics Lab.',
    },
    photoUrl: '/images/clinics/hassan-portrait.jpg',
    experienceYears: 18,
    patientsCount: '+32,000',
    proceduresCount: '+15,000',
    rating: '4.9',
    credentials: [
      {
        ar: '٣ فروع رئيسية مجهزة: حدائق الأهرام، المطبعة فيصل، والطوابق',
        en: '3 Main Branches: Hadayek El-Ahram, El-Matbaa Faisal & El-Tawabeq',
      },
      {
        ar: 'معمل تحاليل متكامل، صيدلية ملحقة، وغرف لجراحات اليوم الواحد',
        en: 'Integrated Diagnostics Lab, Pharmacy & One-Day Surgery Suites',
      },
      {
        ar: 'تعاقد مع جميع شركات التأمين الطبي والنقابات المهنية',
        en: 'Partnered with Major Medical Insurance Providers & Syndicates',
      },
    ],
  },
  contact: {
    phone: '0248835535',
    whatsapp: '201012345670',
    email: 'info@hassankhalifaclinics.eg',
    city: { ar: 'الحدائق • المطبعة • الطوابق', en: 'Hadayek • Matbaa • Tawabeq' },
  },
  heroSlides: [
    {
      image: '/images/cardio-hero-1.jpg',
      eyebrow: { ar: 'مجموعة حسن خليفة الطبية (HKG)', en: 'Hassan Khalifa Medical Group (HKG)' },
      headline: {
        ar: 'رعاية صحية متكاملة تليق بكم في ٣ فروع رئيسية',
        en: 'Comprehensive Healthcare You Deserve Across 3 Main Branches',
      },
      subheadline: {
        ar: 'نخبة من كبار الاستشاريين في العظام، الأسنان، المسالك، الأطفال، والباطنة مع معمل تحاليل متكامل يومياً من ٢ ظهراً حتى ١٠ مساءً.',
        en: 'Senior consultants in Orthopedics, Dental, Urology, Pediatrics, and Internal Medicine with an on-site lab open daily 2 PM – 10 PM.',
      },
      primaryCta: { ar: 'احجز موعد كشف الآن', en: 'Book Consultation' },
      secondaryCta: { ar: 'التخصصات الطبية', en: 'Our Specialties' },
    },
    {
      image: '/images/hero-1.jpg',
      eyebrow: { ar: 'تجهيزات حديثة واستراحة VIP', en: 'Modern Facilities & VIP Lounge' },
      headline: {
        ar: 'كل التخصصات الطبية الحيوية ومعامل التحاليل في مكان واحد',
        en: 'Every Essential Medical Specialty & Diagnostics Under One Roof',
      },
      subheadline: {
        ar: 'تغطية شاملة لجميع شركات التأمين والنقابات ومصاعد مجهزة للحالات الطارئة.',
        en: 'Full insurance and syndicate coverage with emergency-equipped accessibility.',
      },
      primaryCta: { ar: 'اختر الفرع الأقرب', en: 'Choose Nearest Branch' },
      secondaryCta: { ar: 'فروعنا الثلاثة', en: 'Our 3 Branches' },
    },
  ],
  services: [
    {
      id: 'ortho-hkg',
      icon: 'ShieldCheck',
      image: '/images/cardio-hero-1.jpg',
      title: { ar: 'جراحة العظام والمفاصل', en: 'Orthopedics & Joint Surgery' },
      description: {
        ar: 'جراحات المفاصل الدقيقة، مناظير الركبة والكتف، إصابات الملاعب، وعلاج العمود الفقري.',
        en: 'Joint surgery, knee & shoulder arthroscopy, sports injuries, and spine care.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'dental-hkg',
      icon: 'Sparkles',
      image: '/images/hero-1.jpg',
      title: { ar: 'عيادة الأسنان الرقمية', en: 'Digital Dental Clinic' },
      description: {
        ar: 'زراعة الأسنان الفورية، تجميل الأسنان وهوليوود سمايل، وتقويم وعلاج الجذور بالميكروسكوب.',
        en: 'Immediate implants, cosmetic smile design, orthodontics, and microscopic endodontics.',
      },
      duration: { ar: '٣٥ دقيقة', en: '35 mins' },
    },
    {
      id: 'uro-hkg',
      icon: 'Activity',
      image: '/images/cardio-hero-2.jpg',
      title: { ar: 'جراحة المسالك البولية', en: 'Urology & Laser Lithotripsy' },
      description: {
        ar: 'تفتيت الحصوات بالليزر، مناظير الكلى والمسالك، وأمراض الذكورة والخصوبة.',
        en: 'Laser stone fragmentation, kidney endoscopy, and male reproductive care.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'peds-hkg',
      icon: 'HeartPulse',
      image: '/images/article-3.jpg',
      title: { ar: 'طب وجراحة الأطفال', en: 'Pediatrics & Pediatric Surgery' },
      description: {
        ar: 'جراحة الأطفال والوراثة، متابعة حديثي الولادة، وتأهيل الأطفال بأحدث المعايير.',
        en: 'Pediatric surgery, newborn follow-up, and developmental care.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'internal-hkg',
      icon: 'Stethoscope',
      image: '/images/cardio-article-1.jpg',
      title: { ar: 'الباطنة العامة والجهاز الهضمي', en: 'Internal Medicine & GI' },
      description: {
        ar: 'تشخيص وعلاج أمراض الجهاز الهضمي والكبد والسكري وارتفاع ضغط الدم.',
        en: 'Diagnosis and management of GI, liver, diabetes, and hypertension.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'lab-hkg',
      icon: 'ClipboardCheck',
      image: '/images/cardio-article-2.jpg',
      title: { ar: 'معمل التحاليل والأوعية الدموية', en: 'Diagnostics Lab & Vascular Care' },
      description: {
        ar: 'تحاليل طبية دقيقة وفورية داخل الفروع مع متابعة أمراض الأوعية الدموية.',
        en: 'Accurate on-site laboratory diagnostics alongside vascular medicine.',
      },
      duration: { ar: '٢٠ دقيقة', en: '20 mins' },
    },
  ],
  articles: baseDental.articles,
  testimonialsRow1: baseDental.testimonialsRow1,
  testimonialsRow2: baseDental.testimonialsRow2,
  branches: [
    {
      id: 'hadayek',
      name: { ar: 'فرع الحدائق (حدائق الأهرام)', en: 'Hadayek El-Ahram Branch' },
      address: {
        ar: 'بوابة خفرع الثانية، حدائق الأهرام، برج الأطباء، الجيزة',
        en: '2nd Khafre Gate, Hadayek El-Ahram, Doctors Tower, Giza',
      },
      phone: '0248835535',
      hours: { ar: 'يومياً: ٢:٠٠ ظهراً – ١٠:٠٠ مساءً', en: 'Daily: 2:00 PM – 10:00 PM' },
      mapUrl: 'https://maps.google.com/?q=Hadayek+El+Ahram,Giza,Egypt',
    },
    {
      id: 'matbaa',
      name: { ar: 'فرع المطبعة (فيصل)', en: 'El-Matbaa Branch (Faisal)' },
      address: {
        ar: 'تقاطع شارع الملك فيصل مع المطبعة، مجمع العيادات التخصصية، الجيزة',
        en: 'King Faisal St. & El-Matbaa Intersection, Specialist Clinics Complex, Giza',
      },
      phone: '0248835535',
      hours: { ar: 'يومياً: ٢:٠٠ ظهراً – ١٠:٠٠ مساءً', en: 'Daily: 2:00 PM – 10:00 PM' },
      mapUrl: 'https://maps.google.com/?q=Faisal+Matbaa,Giza,Egypt',
    },
    {
      id: 'tawabeq',
      name: { ar: 'فرع الطوابق (عيادات اليسر)', en: 'El-Tawabeq Branch (El-Yusr)' },
      address: {
        ar: 'الطوابق، فيصل، طريق كعابيش، فوق سنتر شاهين، الدور الثاني',
        en: 'El-Tawabeq, Faisal, Kaabish Rd., Above Shaheen Center, 2nd Floor',
      },
      phone: '0248835535',
      hours: { ar: 'يومياً: ١٢:٠٠ ظهراً – ١٠:٠٠ مساءً', en: 'Daily: 12:00 PM – 10:00 PM' },
      mapUrl: 'https://maps.google.com/?q=Tawabeq+Faisal,Giza,Egypt',
    },
  ],
  availableSlots: ['02:00 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM', '09:00 PM'],
}

export const oralignConfig: ClinicConfig = {
  specialty: 'dentistry',
  clinicName: {
    ar: 'عيادات أورا لاين لتقويم الأسنان (OraLign)',
    en: 'OraLign Clear Aligner Clinics',
  },
  tagline: {
    ar: 'شريكك الأمثل لابتسامة مثالية بأحدث تقنيات التقويم الشفاف والمسح الرقمي ثلاثي الأبعاد 3D',
    en: 'Your Ultimate Partner for a Perfect Smile with Advanced 3D Clear Aligner Technology',
  },
  logoUrl: '/images/clinics/oralign-logo.png',
  doctor: {
    name: { ar: 'شبكة أطباء أورا لاين المعتمدين', en: 'OraLign Certified Orthodontists' },
    title: {
      ar: 'تقويم الأسنان الشفاف بالتصوير 3D والذكاء الاصطناعي',
      en: '3D Digital & AI-Planned Clear Aligner Orthodontics',
    },
    specialtyLabel: {
      ar: 'تقويم الأسنان الشفاف وتجميل الابتسامة',
      en: 'Clear Aligners & Digital Smile Design',
    },
    bio: {
      ar: 'نستخدم أحدث تقنيات التصوير ثلاثي الأبعاد والذكاء الاصطناعي لتصميم خطة علاج دقيقة لكل حالة، مع تصنيع قوالب التقويم الشفاف من خامات طبية فائقة الجودة تمنحك نتائج سريعة ومريحة بدون أسلاك معدنية.',
      en: 'We leverage 3D intraoral scanning and AI treatment planning to manufacture medical-grade clear aligners tailored to every case—delivering comfortable, discreet orthodontic results without metal braces.',
    },
    photoUrl: '/images/clinics/oralign-portrait.png',
    experienceYears: 10,
    patientsCount: '+12,000',
    proceduresCount: '+6,500',
    rating: '4.9',
    credentials: [
      {
        ar: 'تصميم خطة علاج رقمية 3D قبل بدء التقويم لمعاينة النتيجة',
        en: '3D Digital Treatment Simulation Before Starting Aligners',
      },
      {
        ar: 'خامات طبية مرنة ومعتمدة عالية الشفافية والراحة',
        en: 'Medical-Grade, High-Clarity & Comfortable Aligner Materials',
      },
      {
        ar: 'دعم فني وعلمي متكامل واستبدال سريع للقوالب المفقودة',
        en: '360° Clinical Support & Rapid Replacement for Lost Aligners',
      },
    ],
  },
  contact: {
    phone: '+20 100 000 0000',
    whatsapp: '201099658770',
    email: 'care@oralign.co',
    city: { ar: 'مصر والشرق الأوسط', en: 'Egypt & Middle East' },
  },
  heroSlides: [
    {
      image: '/images/clinics/oralign-aligner.png',
      eyebrow: { ar: 'تقنية OraLign 3D للتقويم الشفاف', en: 'OraLign 3D Clear Aligner Technology' },
      headline: {
        ar: 'ابتسامة مثالية بدون أسلاك بأحدث تقنيات التقويم الشفاف',
        en: 'A Perfect Smile Without Braces Using Advanced Clear Aligner Technology',
      },
      subheadline: {
        ar: 'فحص رقمي ثلاثي الأبعاد، خطة علاج دقيقة بالذكاء الاصطناعي، وقوالب شفافة مريحة مصممة خصيصاً لأسنانك.',
        en: '3D intraoral scanning, AI-powered treatment planning, and custom medical-grade clear aligners.',
      },
      primaryCta: { ar: 'احجز فحص التقويم', en: 'Book Aligner Scan' },
      secondaryCta: { ar: 'خطوات العلاج', en: 'How It Works' },
    },
    {
      image: '/images/hero-2.jpg',
      eyebrow: { ar: 'معاينة النتيجة قبل البدء', en: 'Preview Your Smile First' },
      headline: {
        ar: 'شاهد حركة أسنانك وابتسامتك النهائية بتقنية 3D قبل أول قالب',
        en: 'See Your 3D Tooth Movement & Final Smile Before Your First Aligner',
      },
      subheadline: {
        ar: 'مرونة كاملة في التعديلات وتسليم سريع للقوالب لضمان استمرار رحلة علاجك بدون تأخير.',
        en: 'Flexible plan adjustments and fast aligner delivery for an uninterrupted smile journey.',
      },
      primaryCta: { ar: 'احجز استشارتك الآن', en: 'Book Consultation' },
      secondaryCta: { ar: 'مقالات التقويم', en: 'Aligner Articles' },
    },
  ],
  services: [
    {
      id: 'clear-aligners',
      icon: 'Sparkles',
      image: '/images/clinics/oralign-aligner.png',
      title: { ar: 'التقويم الشفاف (Clear Aligners)', en: 'Custom Clear Aligners' },
      description: {
        ar: 'قوالب شفافة غير مرئية قابلة للإزالة تعالج تراكب الأسنان والفراغات براحة تامة.',
        en: 'Removable, virtually invisible aligners treating crowding and spacing comfortably.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: '3d-scan',
      icon: 'Activity',
      image: '/images/hero-2.jpg',
      title: { ar: 'المسح الرقمي ثلاثي الأبعاد 3D', en: '3D Intraoral Scanning' },
      description: {
        ar: 'تصوير رقمي فائق الدقة بدون طبعات تقليدية مزعجة لتصميم خطة العلاج.',
        en: 'High-precision digital scanning without messy traditional impressions.',
      },
      duration: { ar: '٢٠ دقيقة', en: '20 mins' },
    },
    {
      id: 'open-bite',
      icon: 'ShieldCheck',
      image: '/images/article-2.jpg',
      title: { ar: 'علاج العضة المفتوحة وتصحيح الإطباق', en: 'Open Bite & Occlusion Correction' },
      description: {
        ar: 'بروتوكولات متقدمة ومثبتات دقيقة لعلاج حالات الإطباق المعقدة بدون تقويم معدني.',
        en: 'Advanced protocols with precision attachments to fix open bites without braces.',
      },
      duration: { ar: '٣٥ دقيقة', en: '35 mins' },
    },
  ],
  articles: baseDental.articles,
  testimonialsRow1: baseDental.testimonialsRow1,
  testimonialsRow2: baseDental.testimonialsRow2,
  branches: [
    {
      id: 'oralign-hq',
      name: { ar: 'شبكة عيادات أورا لاين المعتمدة', en: 'OraLign Certified Clinics Network' },
      address: {
        ar: 'متاح لدى نخبة أطباء تقويم الأسنان المعتمدين في الإسكندرية والقاهرة',
        en: 'Available Through Certified Orthodontists Across Alexandria & Cairo',
      },
      phone: '+20 109 965 8770',
      hours: { ar: 'السبت – الخميس: ١٢:٠٠ ظهراً – ٩:٠٠ مساءً', en: 'Sat – Thu: 12:00 PM – 9:00 PM' },
      mapUrl: 'https://maps.google.com/?q=Alexandria,Egypt',
    },
  ],
  availableSlots: ['12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'],
}

export const drMarwaMahrousConfig: ClinicConfig = {
  specialty: 'dermatology',
  clinicName: {
    ar: 'عيادة د. مروة محروس للجلدية والليزر',
    en: 'Dr. Marwa Mahrous Dermatology & Laser',
  },
  tagline: {
    ar: 'استشاري الأمراض الجلدية والتجميل والليزر بخبرة أكثر من ١٣ سنة في محطة الرمل، الإسكندرية',
    en: 'Consultant of Dermatology, Aesthetics & Laser — Over 13 Years Experience in Raml Station, Alexandria',
  },
  logoUrl: '/images/clinics/marwa-mahrous-logo.jpg',
  doctor: {
    name: { ar: 'د. مروة محروس', en: 'Dr. Marwa Mahrous' },
    title: {
      ar: 'استشاري الأمراض الجلدية والتجميل والليزر',
      en: 'Consultant of Dermatology, Aesthetics & Laser',
    },
    specialtyLabel: {
      ar: 'الأمراض الجلدية والتجميل والليزر',
      en: 'Dermatology, Aesthetics & Laser',
    },
    bio: {
      ar: 'استشاري الأمراض الجلدية والتجميل والليزر بخبرة تمتد لأكثر من ١٣ عاماً، وعضو الجمعية المصرية للأمراض الجلدية. نقدم أحدث بروتوكولات علاج البشرة والشعر وإزالة الشعر بالليزر والحقن التجميلي الآمن في عيادتنا بمحطة الرمل، الإسكندرية.',
      en: 'Consultant Dermatologist & Laser Specialist with 13+ years of clinical experience and Member of the Egyptian Society of Dermatology, offering advanced skin, hair, laser, and aesthetic treatments in Raml Station, Alexandria.',
    },
    photoUrl: '/images/clinics/marwa-mahrous-portrait.jpg',
    experienceYears: 13,
    patientsCount: '+12,400',
    proceduresCount: '+6,800',
    rating: '4.9',
    credentials: [
      {
        ar: 'استشاري الأمراض الجلدية والتجميل والليزر — خبرة ١٣ سنة',
        en: 'Consultant of Dermatology, Aesthetics & Laser — 13 Years Experience',
      },
      {
        ar: 'عضو الجمعية المصرية للأمراض الجلدية والتناسلية',
        en: 'Member of the Egyptian Society of Dermatology',
      },
      {
        ar: 'أحدث أجهزة الليزر الطبي وجلسات النضارة وعلاج تساقط الشعر',
        en: 'Modern Medical Laser Systems, Skin Rejuvenation & Hair Restoration',
      },
    ],
  },
  contact: {
    phone: '01276214295',
    whatsapp: '201276214295',
    email: 'care@drmarwamahrous.eg',
    city: { ar: 'محطة الرمل، الإسكندرية', en: 'Raml Station, Alexandria' },
  },
  heroSlides: [
    {
      image: '/images/clinics/khaled-clinic.jpg',
      eyebrow: {
        ar: 'محطة الرمل • ٢٦ شارع الغرفة التجارية',
        en: 'Raml Station • 26 El-Ghorfa El-Togareya St.',
      },
      headline: {
        ar: 'بشرة صحية نضرة وعناية جلدية متخصصة بأحدث تقنيات الليزر',
        en: 'Healthy, Radiant Skin & Specialized Dermatology with Modern Laser Care',
      },
      subheadline: {
        ar: 'بإشراف د. مروة محروس — خبرة ١٣ سنة في تشخيص وعلاج الأمراض الجلدية والتجميل والليزر في قلب الإسكندرية.',
        en: 'Led by Dr. Marwa Mahrous — 13 years of clinical excellence in dermatology, aesthetics, and laser treatments.',
      },
      primaryCta: { ar: 'احجز موعدك الآن', en: 'Book Appointment' },
      secondaryCta: { ar: 'خدمات العيادة', en: 'Our Services' },
    },
    {
      image: '/images/hero-3.jpg',
      eyebrow: { ar: 'عضو الجمعية المصرية للأمراض الجلدية', en: 'Egyptian Society of Dermatology Member' },
      headline: {
        ar: 'جلسات علاجية دقيقة للبشرة والشعر بنتائج طبيعية وآمنة',
        en: 'Precision Skin & Hair Protocols for Safe, Natural Results',
      },
      subheadline: {
        ar: 'فحص شامل للبشرة وفروة الرأس مع خطة علاج مخصصة ومتابعة مستمرة.',
        en: 'Comprehensive skin and scalp evaluation with tailored treatment plans and attentive follow-up.',
      },
      primaryCta: { ar: 'احجز استشارتك', en: 'Book Consultation' },
      secondaryCta: { ar: 'المقالات الطبية', en: 'Skin Articles' },
    },
  ],
  services: [
    {
      id: 'laser-hair',
      icon: 'Sparkles',
      image: '/images/clinics/khaled-clinic.jpg',
      title: { ar: 'إزالة الشعر بالليزر الطبي', en: 'Medical Laser Hair Removal' },
      description: {
        ar: 'أحدث أجهزة الليزر الآمنة لجميع أنواع البشرة مع تبريد فائق لراحة تامة بدون ألم.',
        en: 'Safe, modern laser technology suitable for all skin types with advanced cooling.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'skin-rejuv',
      icon: 'HeartPulse',
      image: '/images/hero-3.jpg',
      title: { ar: 'جلسات النضارة والهيدرافيشيال', en: 'Skin Rejuvenation & HydraFacial' },
      description: {
        ar: 'تنظيف عميق للبشرة وترطيب مكثف وتوحيد اللون وإزالة آثار الحبوب والتصبغات.',
        en: 'Deep cleansing, intensive hydration, and brightening for acne marks and pigmentation.',
      },
      duration: { ar: '٤٠ دقيقة', en: '40 mins' },
    },
    {
      id: 'hair-loss',
      icon: 'Activity',
      image: '/images/cardio-article-2.jpg',
      title: { ar: 'علاج تساقط الشعر والميزوثيرابي', en: 'Hair Loss & Mesotherapy Care' },
      description: {
        ar: 'تشخيص أسباب تساقط الشعر وجلسات البلازما والميزوثيرابي لتقوية البصيلات وزيادة الكثافة.',
        en: 'Root-cause scalp diagnostics with PRP and mesotherapy to strengthen hair follicles.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'derm-care',
      icon: 'ShieldCheck',
      image: '/images/cardio-article-1.jpg',
      title: { ar: 'علاج الأمراض الجلدية والحساسية', en: 'Clinical Dermatology & Allergies' },
      description: {
        ar: 'تشخيص وعلاج الإكزيما والصدفية وحب الشباب والالتهابات الجلدية للأطفال والكبار.',
        en: 'Evidence-based care for eczema, psoriasis, acne, and skin allergies for all ages.',
      },
      duration: { ar: '٢٥ دقيقة', en: '25 mins' },
    },
    {
      id: 'aesthetic-inject',
      icon: 'ClipboardCheck',
      image: '/images/hero-1.jpg',
      title: { ar: 'إبر النضارة والفيلر والبوتوكس', en: 'Skin Boosters, Fillers & Botox' },
      description: {
        ar: 'إجراءات تجميلية دقيقة بمواد أصلية معتمدة تمنحك إشراقة طبيعية بدون مبالغة.',
        en: 'Precision aesthetic injectables using certified products for subtle, natural radiance.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
    {
      id: 'peels',
      icon: 'Stethoscope',
      image: '/images/cardio-hero-1.jpg',
      title: { ar: 'التقشير الكيميائي البارد وعلاج التصبغات', en: 'Cold Chemical Peels & Pigmentation' },
      description: {
        ar: 'بروتوكولات آمنة لعلاج الكلف والهالات وتجديد خلايا البشرة بدون فترة نقاهة.',
        en: 'Gentle protocols for melasma, dark spots, and cellular renewal with minimal downtime.',
      },
      duration: { ar: '٣٠ دقيقة', en: '30 mins' },
    },
  ],
  articles: [
    {
      id: 'mm-art-1',
      category: { ar: 'العناية بالبشرة', en: 'Skincare' },
      title: {
        ar: 'كيف تختارين روتين العناية المناسب لنوع بشرتك في الإسكندرية؟',
        en: 'How to Choose the Right Skincare Routine for Your Skin Type',
      },
      excerpt: {
        ar: 'نصائح طبية لحماية البشرة من الرطوبة والشمس والوقاية من التصبغات.',
        en: 'Clinical tips to protect your skin from humidity, sun exposure, and pigmentation.',
      },
      content: {
        ar: 'يبدأ الروتين الصحيح بتحديد نوع البشرة واستخدام غسول لطيف وواقي شمس مناسب بشكل يومي، مع تجنب الخلطات غير الموثوقة.',
        en: 'An effective routine starts with identifying your skin type, using a gentle cleanser, and applying broad-spectrum sunscreen daily.',
      },
      image: '/images/hero-3.jpg',
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: '٢٨ ديسمبر ٢٠٢٦', en: 'Dec 28, 2026' },
    },
    {
      id: 'mm-art-2',
      category: { ar: 'علاج الشعر', en: 'Hair Care' },
      title: {
        ar: 'أسباب تساقط الشعر الشائعة ومتى تفيد جلسات البلازما والميزوثيرابي؟',
        en: 'Common Causes of Hair Loss & When PRP or Mesotherapy Helps',
      },
      excerpt: {
        ar: 'أهمية الفحص والتحاليل قبل بدء جلسات تحفيز البصيلات.',
        en: 'Why lab screening matters before starting follicle stimulation sessions.',
      },
      content: {
        ar: 'علاج تساقط الشعر يبدأ بفحص مخزون الحديد والفيتامينات والغدة الدرقية، ثم اختيار البروتوكول الأنسب لتحفيز النمو.',
        en: 'Effective hair restoration begins with checking ferritin, vitamins, and thyroid levels before selecting targeted scalp therapy.',
      },
      image: '/images/cardio-article-2.jpg',
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: '٢٠ ديسمبر ٢٠٢٦', en: 'Dec 20, 2026' },
    },
  ],
  testimonialsRow1: [
    {
      id: 'mm-t1',
      name: { ar: 'أ. سلمى نصر', en: 'Salma Nasr' },
      location: { ar: 'محطة الرمل، الإسكندرية', en: 'Raml Station, Alexandria' },
      treatment: { ar: 'جلسات نضارة وبشرة', en: 'Skin Rejuvenation' },
      rating: 5,
      quote: {
        ar: 'دكتورة مروة محروس قمة في الذوق والأمانة، بشرتي اتحسنت جداً من تاني جلسة.',
        en: 'Dr. Marwa Mahrous is so kind and honest—my skin improved noticeably by the second session.',
      },
    },
    {
      id: 'mm-t2',
      name: { ar: 'أ. هبة الله سمير', en: 'Heba Samir' },
      location: { ar: 'الأزاريطة، الإسكندرية', en: 'El-Azarita, Alexandria' },
      treatment: { ar: 'إزالة شعر بالليزر', en: 'Laser Hair Removal' },
      rating: 5,
      quote: {
        ar: 'أجهزة حديثة جداً وتعقيم ممتاز، والنتيجة مريحة وممتازة.',
        en: 'Very modern laser devices, spotless sterilization, and comfortable results.',
      },
    },
    {
      id: 'mm-t3',
      name: { ar: 'م. رنا طارق', en: 'Eng. Rana Tarek' },
      location: { ar: 'سموحة، الإسكندرية', en: 'Smouha, Alexandria' },
      treatment: { ar: 'علاج تساقط الشعر', en: 'Hair Loss Care' },
      rating: 5,
      quote: {
        ar: 'شخصتلي السبب بدقة وكتبتلي علاج واضح بعيد عن أي منتجات غالية ملهاش لازمة.',
        en: 'Accurate diagnosis and an honest, effective treatment plan without unnecessary products.',
      },
    },
  ],
  testimonialsRow2: [
    {
      id: 'mm-t4',
      name: { ar: 'أ. يمنى عادل', en: 'Yomna Adel' },
      location: { ar: 'كامب شيزار، الإسكندرية', en: 'Camp Caesar, Alexandria' },
      treatment: { ar: 'تقشير بارد وتوحيد لون', en: 'Cold Peel & Brightening' },
      rating: 5,
      quote: {
        ar: 'المكان سهل الوصول إليه في شارع الغرفة التجارية والمواعيد منضبطة جداً.',
        en: 'Easy to reach on El-Ghorfa El-Togareya St. and very punctual appointments.',
      },
    },
    {
      id: 'mm-t5',
      name: { ar: 'أ. نورهان فؤاد', en: 'Nourhan Fouad' },
      location: { ar: 'الشاطبي، الإسكندرية', en: 'El-Shatby, Alexandria' },
      treatment: { ar: 'علاج حب الشباب', en: 'Acne Treatment' },
      rating: 5,
      quote: {
        ar: 'تجربة ممتازة ومتابعة مستمرة بعد الكشف، بجد شكراً يا دكتورة مروة.',
        en: 'Wonderful experience with attentive post-visit follow-up. Truly grateful!',
      },
    },
  ],
  branches: [
    {
      id: 'raml-mahrous',
      name: { ar: 'عيادة د. مروة محروس — محطة الرمل', en: 'Dr. Marwa Mahrous — Raml Station' },
      address: {
        ar: '٢٦ شارع الغرفة التجارية، بجوار صيدلية خليل وأعلى كافيه شهرزاد، عمارة لوكاندة النصر، الدور الأول شمال، محطة الرمل، الإسكندرية',
        en: '26 El-Ghorfa El-Togareya St., Next to Khalil Pharmacy, Above Shahrazad Cafe, Lokandet El-Nasr Bldg, 1st Floor Left, Raml Station, Alexandria',
      },
      phone: '01276214295',
      hours: {
        ar: 'السبت – الخميس: بالحجز المسبق (٠١٢٧٦٢١٤٢٩٥)',
        en: 'Sat – Thu: By Appointment (01276214295)',
      },
      mapUrl: 'https://maps.google.com/?q=26+El+Ghorfa+El+Togareya+St,Raml+Station,Alexandria,Egypt',
    },
  ],
  availableSlots: ['02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'],
}
