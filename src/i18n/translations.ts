export type Language = 'en' | 'ur';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    experiences: string;
    portfolio: string;
    planEvent: string;
    contact: string;
    bookEvent: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headlineStart: string;
    headlineHighlight: string;
    supporting: string;
    urduAccent: string;
    ctaExplore: string;
    ctaPlan: string;
    scrollLabel: string;
  };
  marquee: {
    items: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    body1: string;
    body2: string;
    pillars: { title: string; text: string }[];
    cta: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreBtn: string;
    inquireBtn: string;
    closeModal: string;
  };
  experiences: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreCta: string;
    inquireCta: string;
  };
  planner: {
    eyebrow: string;
    heading: string;
    subheading: string;
    stepOf: string;
    steps: string[];
    step1Title: string;
    step2Title: string;
    step2Hint: string;
    step3Title: string;
    step4Title: string;
    step5Title: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    prevBtn: string;
    nextBtn: string;
    sendWhatsApp: string;
    saveDate: string;
    summaryTitle: string;
    validationName: string;
    validationPhone: string;
    validationEventType: string;
    validationDate: string;
    validationGuests: string;
    validationStyle: string;
    savedDateToast: string;
    eventTypes: { id: string; en: string; ur: string }[];
    guestCounts: { id: string; en: string; ur: string }[];
    styles: { id: string; en: string; ur: string; descEn: string; descUr: string }[];
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    subheading: string;
    noteBanner: string;
    allLabel: string;
    inquireCategory: string;
    categories: { key: string; en: string; ur: string }[];
  };
  transformation: {
    eyebrow: string;
    heading: string;
    subheading: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
  };
  whyChooseUs: {
    eyebrow: string;
    heading: string;
    subheading: string;
    points: { title: string; description: string }[];
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: { number: string; title: string; description: string }[];
  };
  packages: {
    eyebrow: string;
    heading: string;
    subheading: string;
    requestQuote: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  instagram: {
    eyebrow: string;
    heading: string;
    followBtn: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
    hoursLabel: string;
    chatWhatsApp: string;
    callNow: string;
    copyNumber: string;
    copyAddress: string;
    getDirections: string;
    qrTitle: string;
    qrSubtitle: string;
    copiedNumberToast: string;
    copiedAddressToast: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    servicesHeading: string;
    contactHeading: string;
    closingUrdu: string;
    whatsappCta: string;
    rights: string;
  };
  floating: {
    greeting: string;
    tooltip: string;
    dismiss: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      experiences: 'Experiences',
      portfolio: 'Portfolio',
      planEvent: 'Plan Event',
      contact: 'Contact',
      bookEvent: 'Book an Event',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      kicker: 'EVENT PLANNING · EVENT STYLING · SPECIAL CELEBRATIONS',
      headlineStart: 'Creating Celebrations',
      headlineHighlight: 'Worth Remembering',
      supporting:
        'Every celebration deserves thoughtful planning and beautiful details. HA Events brings your ideas together through creative event concepts, elegant styling and carefully coordinated celebrations.',
      urduAccent: 'آپ کے خاص لمحات، ہماری خوبصورت منصوبہ بندی',
      ctaExplore: 'Explore Our Services',
      ctaPlan: 'Plan Your Event',
      scrollLabel: 'Scroll to discover',
    },
    marquee: {
      items: [
        'WEDDINGS',
        'MEHNDI',
        'MAYUN',
        'NIKKAH',
        'ENGAGEMENT',
        'BIRTHDAYS',
        'RECEPTIONS',
        'CORPORATE EVENTS',
        'CELEBRATIONS',
      ],
    },
    about: {
      eyebrow: 'About HA Events',
      heading: 'Your Vision. Our Planning. Beautiful Memories.',
      lead: 'Thoughtful event design begins with listening closely to what matters most to your family and guests.',
      body1:
        'At HA Events, we believe every gathering holds a singular atmosphere waiting to be shaped. From serene Nikkah mornings to candlelit reception halls and vibrant Mehndi courtyards, our role is to unify creative styling with calm, dependable coordination.',
      body2:
        'Every floral placement, lighting cue, and guest seating detail is prepared with quiet precision so you remain fully present in every moment.',
      pillars: [
        {
          title: 'Thoughtful Planning',
          text: 'Clear schedules and attentive preparation tailored around your occasion.',
        },
        {
          title: 'Creative Concepts',
          text: 'Cohesive palettes, architectural framing, and bespoke floral direction.',
        },
        {
          title: 'Organized Coordination',
          text: 'Seamless transitions on the day so your celebration flows naturally.',
        },
      ],
      cta: 'Discuss Your Celebration',
    },
    services: {
      eyebrow: 'Event Planning & Styling',
      heading: 'Curated Event Services',
      subheading:
        'Each gathering is approached with bespoke styling, structured logistics, and attentive hospitality.',
      exploreBtn: 'Explore Service',
      inquireBtn: 'Inquire on WhatsApp',
      closeModal: 'Close details',
    },
    experiences: {
      eyebrow: 'Signature Collections',
      heading: 'Signature Event Experiences',
      subheading:
        'Four distinct visual aesthetics tailored to complement your venue, traditions, and celebration mood.',
      exploreCta: 'Explore Experience',
      inquireCta: 'Inquire on WhatsApp',
    },
    planner: {
      eyebrow: 'Interactive Consultation',
      heading: 'Plan Your Event',
      subheading:
        'Share your celebration vision in five simple steps and send a complete inquiry straight to our WhatsApp desk.',
      stepOf: 'Step',
      steps: ['Event Type', 'Event Date', 'Guest Count', 'Event Style', 'Your Details'],
      step1Title: 'What type of celebration are you planning?',
      step2Title: 'When is your celebration taking place?',
      step2Hint: 'Select your tentative or confirmed date. You can also save it to your calendar.',
      step3Title: 'What is your estimated guest count?',
      step4Title: 'Choose a styling direction for your event',
      step5Title: 'How may we reach you?',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. 03XX XXXXXXX',
      locationLabel: 'City or Venue Location',
      locationPlaceholder: 'Share your city or preferred venue',
      notesLabel: 'Additional Requirements',
      notesPlaceholder: 'Share color preferences, ceremony timings, or inspiration notes...',
      prevBtn: 'Previous',
      nextBtn: 'Continue',
      sendWhatsApp: 'Send Inquiry on WhatsApp',
      saveDate: 'Save Event Date (.ics)',
      summaryTitle: 'Your Event Brief',
      validationName: 'Please enter your full name.',
      validationPhone: 'Please enter a valid phone number.',
      validationEventType: 'Please select an event type to continue.',
      validationDate: 'Please select an event date to continue.',
      validationGuests: 'Please choose an estimated guest count.',
      validationStyle: 'Please choose an event styling direction.',
      savedDateToast: 'Calendar file downloaded for your selected date.',
      eventTypes: [
        { id: 'Wedding', en: 'Wedding', ur: 'شادی' },
        { id: 'Mehndi', en: 'Mehndi', ur: 'مہندی' },
        { id: 'Mayun', en: 'Mayun', ur: 'مایوں' },
        { id: 'Nikkah', en: 'Nikkah', ur: 'نکاح' },
        { id: 'Barat', en: 'Barat', ur: 'بارات' },
        { id: 'Walima', en: 'Walima', ur: 'ولیمہ' },
        { id: 'Engagement', en: 'Engagement', ur: 'منگنی' },
        { id: 'Birthday', en: 'Birthday', ur: 'سالگرہ' },
        { id: 'Bridal Shower', en: 'Bridal Shower', ur: 'برائیڈل شاور' },
        { id: 'Baby Shower', en: 'Baby Shower', ur: 'بے بی شاور' },
        { id: 'Corporate Event', en: 'Corporate Event', ur: 'کارپوریٹ ایونٹ' },
        { id: 'Other', en: 'Other', ur: 'دیگر تقریب' },
      ],
      guestCounts: [
        { id: 'Under 50', en: 'Under 50', ur: '50 سے کم' },
        { id: '50–100', en: '50–100', ur: '50 تا 100' },
        { id: '100–200', en: '100–200', ur: '100 تا 200' },
        { id: '200–400', en: '200–400', ur: '200 تا 400' },
        { id: '400–600', en: '400–600', ur: '400 تا 600' },
        { id: '600+', en: '600+', ur: '600 سے زائد' },
        { id: 'Not decided yet', en: 'Not decided yet', ur: 'ابھی طے نہیں' },
      ],
      styles: [
        {
          id: 'Royal Elegance',
          en: 'Royal Elegance',
          ur: 'رائل ایلیگنس',
          descEn: 'Grand floral arches, antique gold accents & chandelier lighting',
          descUr: 'بلند پھولوں کی محرابیں، سنہری سجاوٹ اور فانوس کی روشنی',
        },
        {
          id: 'Floral Romance',
          en: 'Floral Romance',
          ur: 'فلورل رومانس',
          descEn: 'Abundant white roses, silk table linens & taper candlelight',
          descUr: 'سفید گلابوں، ریشمی میز پوش اور شمعوں کی رومانوی فضا',
        },
        {
          id: 'Traditional Pakistani',
          en: 'Traditional Pakistani',
          ur: 'روایتی پاکستانی انداز',
          descEn: 'Marigold garlands, warm brass lanterns & heritage bolsters',
          descUr: 'گیندے کے ہار، پیتل کے فانوس اور روایتی نشستیں',
        },
        {
          id: 'Modern Minimal',
          en: 'Modern Minimal',
          ur: 'جدید سادگی',
          descEn: 'Sheer organza draping, clean lines & daylight serenity',
          descUr: 'شفاف ریشمی پردے، سادہ خطوط اور دن کی روشنی کا وقار',
        },
        {
          id: 'Customized Theme',
          en: 'Customized Theme',
          ur: 'مخصوص کسٹم تھیم',
          descEn: 'A bespoke visual direction crafted around your mood board',
          descUr: 'آپ کی پسند اور تصور کے مطابق منفرد سجاوٹ',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Visual Showcase',
      heading: 'Event Styling Portfolio',
      subheading:
        'Explore curated wedding stages, intimate ceremonies, and banquet concepts across every celebration style.',
      noteBanner: 'Curated styling inspiration & architectural concepts for HA Events consultations',
      allLabel: 'All Celebrations',
      inquireCategory: 'Inquire About This Style',
      categories: [
        { key: 'All', en: 'All', ur: 'تمام' },
        { key: 'Weddings', en: 'Weddings', ur: 'شادیاں' },
        { key: 'Mehndi', en: 'Mehndi', ur: 'مہندی' },
        { key: 'Mayun', en: 'Mayun', ur: 'مایوں' },
        { key: 'Nikkah', en: 'Nikkah', ur: 'نکاح' },
        { key: 'Barat', en: 'Barat', ur: 'بارات' },
        { key: 'Walima', en: 'Walima', ur: 'ولیمہ' },
        { key: 'Engagement', en: 'Engagement', ur: 'منگنی' },
        { key: 'Birthdays', en: 'Birthdays', ur: 'سالگرہ' },
        { key: 'Corporate Events', en: 'Corporate Events', ur: 'کارپوریٹ' },
        { key: 'Other Celebrations', en: 'Other Celebrations', ur: 'دیگر' },
      ],
    },
    transformation: {
      eyebrow: 'Venue Transformation',
      heading: 'Imagine the Possibilities',
      subheading:
        'Drag the handle across the venue to witness how thoughtful architectural styling and floral curation transform an empty hall.',
      beforeLabel: 'Before Styling',
      afterLabel: 'Styled by HA Events Concept',
      dragHint: 'Drag or use Left / Right arrow keys',
    },
    whyChooseUs: {
      eyebrow: 'Our Promise',
      heading: 'Why Choose HA Events',
      subheading:
        'A calm, detail-driven approach built on creativity, clear communication, and respect for your celebration.',
      points: [
        {
          title: 'Personalized Event Concepts',
          description:
            'Every layout and color palette is shaped around your vision rather than one-size-fits-all templates.',
        },
        {
          title: 'Thoughtful Planning',
          description:
            'Structured timelines and measured preparation ensure nothing is left to last-minute guesswork.',
        },
        {
          title: 'Attention to Detail',
          description:
            'From napkin folds and candle placement to entrance floral balance, every touch is deliberate.',
        },
        {
          title: 'Creative Event Styling',
          description:
            'Harmonious combinations of blooms, lighting warmth, drapery, and architectural framing.',
        },
        {
          title: 'Organized Coordination',
          description:
            'Composed on-site orchestration that keeps vendors, setup crews, and ceremony moments aligned.',
        },
        {
          title: 'Customer-Focused Communication',
          description:
            'Direct, responsive updates over WhatsApp and calls from your very first inquiry to event wrap-up.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Our Process',
      heading: 'How It Works',
      subheading: 'Four composed steps from your initial conversation to an effortless celebration.',
      steps: [
        {
          number: '01',
          title: 'Share Your Event Vision',
          description:
            'Reach out on WhatsApp or use our planner with your occasion, tentative dates, and inspiration ideas.',
        },
        {
          number: '02',
          title: 'Discuss Your Requirements',
          description:
            'We review venue dimensions, guest count, cultural ceremonies, and preferred styling themes together.',
        },
        {
          number: '03',
          title: 'Finalize Your Event Plan',
          description:
            'Confirm decor layouts, floral direction, color palettes, and celebration coordination schedules.',
        },
        {
          number: '04',
          title: 'Enjoy Your Celebration',
          description:
            'Step into a beautifully styled setting while our team oversees every coordinated detail.',
        },
      ],
    },
    packages: {
      eyebrow: 'Bespoke Offerings',
      heading: 'Event Packages',
      subheading: 'Tailored arrangements confirmed following your consultation.',
      requestQuote: 'Request a Quote',
    },
    faq: {
      eyebrow: 'Questions & Clarity',
      heading: 'Frequently Asked Questions',
      subheading:
        'Helpful answers on booking, customization, and planning your celebration with HA Events.',
    },
    instagram: {
      eyebrow: 'Editorial Feed',
      heading: 'Follow Our Celebrations',
      followBtn: 'Follow on Instagram',
    },
    contact: {
      eyebrow: 'Connect With Us',
      heading: "Let's Start Planning Something Beautiful",
      subheading:
        'Reach out directly via WhatsApp or phone to share your dates, venue thoughts, and celebration inspiration.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      addressLabel: 'Address',
      hoursLabel: 'Working Hours',
      chatWhatsApp: 'Chat on WhatsApp',
      callNow: 'Call Now',
      copyNumber: 'Copy Number',
      copyAddress: 'Copy Address',
      getDirections: 'Get Directions',
      qrTitle: 'Scan for WhatsApp',
      qrSubtitle: 'Open a direct chat with HA Events on your phone',
      copiedNumberToast: 'Phone number copied to clipboard.',
      copiedAddressToast: 'Address copied to clipboard.',
    },
    footer: {
      tagline: 'PLANNING · STYLING · CELEBRATIONS',
      quickLinks: 'Navigation',
      servicesHeading: 'Confirmed Services',
      contactHeading: 'Direct Inquiry',
      closingUrdu: 'آپ کی خوشیوں کو یادگار بنانا ہمارا مقصد ہے',
      whatsappCta: 'Message on WhatsApp',
      rights: 'All rights reserved.',
    },
    floating: {
      greeting: "Assalam-o-Alaikum! Planning a special event? Let's discuss your ideas!",
      tooltip: 'Chat on WhatsApp',
      dismiss: 'Dismiss greeting',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      services: 'خدمات',
      experiences: 'تجربات',
      portfolio: 'پورٹ فولیو',
      planEvent: 'ایونٹ پلان کریں',
      contact: 'رابطہ',
      bookEvent: 'تقریب بک کریں',
      menuOpen: 'مینو کھولیں',
      menuClose: 'مینو بند کریں',
    },
    hero: {
      kicker: 'ایونٹ پلاننگ · ایونٹ اسٹائلنگ · خصوصی تقریبات',
      headlineStart: 'ایسی یادگار تقریبات',
      headlineHighlight: 'جو دلوں میں بس جائیں',
      supporting:
        'ہر تقریب باوقار منصوبہ بندی اور نفیس جزئیات کی مستحق ہے۔ HA Events تخلیقی تصورات، پُروقار سجاوٹ اور منظم انتظامات کے ذریعے آپ کے خیالات کو حقیقت کا روپ دیتا ہے۔',
      urduAccent: 'آپ کے خاص لمحات، ہماری خوبصورت منصوبہ بندی',
      ctaExplore: 'ہماری خدمات دیکھیں',
      ctaPlan: 'اپنی تقریب پلان کریں',
      scrollLabel: 'مزید دیکھنے کے لیے نیچے جائیں',
    },
    marquee: {
      items: [
        'شادیاں',
        'مہندی',
        'مایوں',
        'نکاح',
        'منگنی',
        'سالگرہ',
        'استقبالیہ',
        'کارپوریٹ ایونٹس',
        'تقریبات',
      ],
    },
    about: {
      eyebrow: 'HA Events کا تعارف',
      heading: 'آپ کا تصور، ہماری منصوبہ بندی، خوبصورت یادیں',
      lead: 'خوبصورت تقریب کی بنیاد اس بات کو سمجھنے سے ہوتی ہے کہ آپ اور آپ کے اہلِ خانہ کے لیے کیا سب سے اہم ہے۔',
      body1:
        'HA Events میں ہم اس بات پر یقین رکھتے ہیں کہ ہر تقریب اپنی ایک منفرد فضا رکھتی ہے۔ نکاح کی پُرسکون صبح ہو، شمعوں سے سجا استقبالیہ ہال ہو یا مہندی کی رنگین محفل، ہمارا مقصد تخلیقی سجاوٹ کو منظم کوآرڈینیشن کے ساتھ یکجا کرنا ہے۔',
      body2:
        'پھولوں کی ترتیب، روشنیوں کا توازن اور مہمانوں کی نشستوں تک ہر جزو نہایت نفاست سے تیار کیا جاتا ہے تاکہ آپ ہر لمحے کا بھرپور لطف اٹھا سکیں۔',
      pillars: [
        {
          title: 'سوچی سمجھی منصوبہ بندی',
          text: 'آپ کی تقریب کے مطابق واضح شیڈول اور مکمل پیشگی تیاری۔',
        },
        {
          title: 'تخلیقی تصورات',
          text: 'ہم آہنگ رنگ، خوبصورت محرابیں اور تازہ پھولوں کی دلکش آرائش۔',
        },
        {
          title: 'منظم کوآرڈینیشن',
          text: 'تقریب کے روز تمام انتظامات کی روانی اور پُرسکون نگرانی۔',
        },
      ],
      cta: 'اپنی تقریب پر بات کریں',
    },
    services: {
      eyebrow: 'ایونٹ پلاننگ و اسٹائلنگ',
      heading: 'ہماری خصوصی خدمات',
      subheading:
        'ہر تقریب کو منفرد سجاوٹ، منظم ترتیب اور دلکش میزبانی کے ساتھ تیار کیا جاتا ہے۔',
      exploreBtn: 'تفصیلات دیکھیں',
      inquireBtn: 'واٹس ایپ پر رابطہ',
      closeModal: 'بند کریں',
    },
    experiences: {
      eyebrow: 'سگنیچر کلیکشنز',
      heading: 'منفرد ایونٹ تجربات',
      subheading:
        'چار نمایاں انداز جو آپ کی تقریب گاہ، روایات اور ذوق کے مطابق ڈیزائن کیے گئے ہیں۔',
      exploreCta: 'انداز دیکھیں',
      inquireCta: 'واٹس ایپ پر دریافت کریں',
    },
    planner: {
      eyebrow: 'آن لائن مشاورت',
      heading: 'اپنی تقریب کی منصوبہ بندی کریں',
      subheading:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں اور مکمل پیغام براہِ راست واٹس ایپ پر بھیجیں۔',
      stepOf: 'مرحلہ',
      steps: ['تقریب کی نوعیت', 'تاریخ', 'مہمانوں کی تعداد', 'تقریب کا انداز', 'آپ کی تفصیلات'],
      step1Title: 'آپ کس نوعیت کی تقریب منعقد کر رہے ہیں؟',
      step2Title: 'آپ کی تقریب کس تاریخ کو طے ہے؟',
      step2Hint: 'اپنی متوقع یا حتمی تاریخ منتخب کریں۔ آپ اسے اپنے کیلنڈر میں بھی محفوظ کر سکتے ہیں۔',
      step3Title: 'مہمانوں کی متوقع تعداد کتنی ہے؟',
      step4Title: 'اپنی تقریب کے لیے سجاوٹ کا انداز منتخب کریں',
      step5Title: 'ہم آپ سے کیسے رابطہ کر سکتے ہیں؟',
      fullNameLabel: 'مکمل نام',
      fullNamePlaceholder: 'اپنا مکمل نام درج کریں',
      phoneLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: 'مثال: 03XX XXXXXXX',
      locationLabel: 'شہر یا تقریب گاہ کا نام',
      locationPlaceholder: 'اپنا شہر یا مجوزہ وینیو لکھیں',
      notesLabel: 'اضافی ضروریات یا خواہشات',
      notesPlaceholder: 'پسندیدہ رنگ، اوقات یا سجاوٹ کے بارے میں مزید تفصیلات...',
      prevBtn: 'پچھلا مرحلہ',
      nextBtn: 'اگلا مرحلہ',
      sendWhatsApp: 'واٹس ایپ پر تفصیلات بھیجیں',
      saveDate: 'تاریخ محفوظ کریں (.ics)',
      summaryTitle: 'آپ کی تقریب کا خلاصہ',
      validationName: 'براہ کرم اپنا مکمل نام درج کریں۔',
      validationPhone: 'براہ کرم درست فون نمبر درج کریں۔',
      validationEventType: 'آگے بڑھنے کے لیے تقریب کی نوعیت منتخب کریں۔',
      validationDate: 'براہ کرم تقریب کی تاریخ منتخب کریں۔',
      validationGuests: 'براہ کرم مہمانوں کی متوقع تعداد منتخب کریں۔',
      validationStyle: 'براہ کرم تقریب کا انداز منتخب کریں۔',
      savedDateToast: 'منتخب تاریخ کی کیلنڈر فائل ڈاؤن لوڈ ہو گئی ہے۔',
      eventTypes: [
        { id: 'Wedding', en: 'Wedding', ur: 'شادی' },
        { id: 'Mehndi', en: 'Mehndi', ur: 'مہندی' },
        { id: 'Mayun', en: 'Mayun', ur: 'مایوں' },
        { id: 'Nikkah', en: 'Nikkah', ur: 'نکاح' },
        { id: 'Barat', en: 'Barat', ur: 'بارات' },
        { id: 'Walima', en: 'Walima', ur: 'ولیمہ' },
        { id: 'Engagement', en: 'Engagement', ur: 'منگنی' },
        { id: 'Birthday', en: 'Birthday', ur: 'سالگرہ' },
        { id: 'Bridal Shower', en: 'Bridal Shower', ur: 'برائیڈل شاور' },
        { id: 'Baby Shower', en: 'Baby Shower', ur: 'بے بی شاور' },
        { id: 'Corporate Event', en: 'Corporate Event', ur: 'کارپوریٹ ایونٹ' },
        { id: 'Other', en: 'Other', ur: 'دیگر تقریب' },
      ],
      guestCounts: [
        { id: 'Under 50', en: 'Under 50', ur: '50 سے کم' },
        { id: '50–100', en: '50–100', ur: '50 تا 100' },
        { id: '100–200', en: '100–200', ur: '100 تا 200' },
        { id: '200–400', en: '200–400', ur: '200 تا 400' },
        { id: '400–600', en: '400–600', ur: '400 تا 600' },
        { id: '600+', en: '600+', ur: '600 سے زائد' },
        { id: 'Not decided yet', en: 'Not decided yet', ur: 'ابھی طے نہیں' },
      ],
      styles: [
        {
          id: 'Royal Elegance',
          en: 'Royal Elegance',
          ur: 'رائل ایلیگنس',
          descEn: 'Grand floral arches, antique gold accents & chandelier lighting',
          descUr: 'بلند پھولوں کی محرابیں، سنہری سجاوٹ اور فانوس کی روشنی',
        },
        {
          id: 'Floral Romance',
          en: 'Floral Romance',
          ur: 'فلورل رومانس',
          descEn: 'Abundant white roses, silk table linens & taper candlelight',
          descUr: 'سفید گلابوں، ریشمی میز پوش اور شمعوں کی رومانوی فضا',
        },
        {
          id: 'Traditional Pakistani',
          en: 'Traditional Pakistani',
          ur: 'روایتی پاکستانی انداز',
          descEn: 'Marigold garlands, warm brass lanterns & heritage bolsters',
          descUr: 'گیندے کے ہار، پیتل کے فانوس اور روایتی نشستیں',
        },
        {
          id: 'Modern Minimal',
          en: 'Modern Minimal',
          ur: 'جدید سادگی',
          descEn: 'Sheer organza draping, clean lines & daylight serenity',
          descUr: 'شفاف ریشمی پردے، سادہ خطوط اور دن کی روشنی کا وقار',
        },
        {
          id: 'Customized Theme',
          en: 'Customized Theme',
          ur: 'مخصوص کسٹم تھیم',
          descEn: 'A bespoke visual direction crafted around your mood board',
          descUr: 'آپ کی پسند اور تصور کے مطابق منفرد سجاوٹ',
        },
      ],
    },
    portfolio: {
      eyebrow: 'بصری گیلری',
      heading: 'ایونٹ اسٹائلنگ پورٹ فولیو',
      subheading:
        'شادی کے شاہانہ اسٹیجز، نکاح کی پاکیزہ محفلوں اور استقبالیہ سجاوٹ کے حسین تصورات ملاحظہ کریں۔',
      noteBanner: 'HA Events کی مشاورت کے لیے تیار کردہ اسٹائلنگ تصورات اور تزئینِ محفل',
      allLabel: 'تمام تقریبات',
      inquireCategory: 'اس انداز کے بارے میں پوچھیں',
      categories: [
        { key: 'All', en: 'All', ur: 'تمام' },
        { key: 'Weddings', en: 'Weddings', ur: 'شادیاں' },
        { key: 'Mehndi', en: 'Mehndi', ur: 'مہندی' },
        { key: 'Mayun', en: 'Mayun', ur: 'مایوں' },
        { key: 'Nikkah', en: 'Nikkah', ur: 'نکاح' },
        { key: 'Barat', en: 'Barat', ur: 'بارات' },
        { key: 'Walima', en: 'Walima', ur: 'ولیمہ' },
        { key: 'Engagement', en: 'Engagement', ur: 'منگنی' },
        { key: 'Birthdays', en: 'Birthdays', ur: 'سالگرہ' },
        { key: 'Corporate Events', en: 'Corporate Events', ur: 'کارپوریٹ' },
        { key: 'Other Celebrations', en: 'Other Celebrations', ur: 'دیگر' },
      ],
    },
    transformation: {
      eyebrow: 'ہال کی تبدیلی',
      heading: 'امکانات کا تصور کریں',
      subheading:
        'سلائیڈر کو دائیں یا بائیں کھینچ کر دیکھیں کہ کس طرح خوبصورت سجاوٹ اور پھولوں کی ترتیب ایک سادہ ہال کو شاہانہ شکل دیتی ہے۔',
      beforeLabel: 'سجاوٹ سے پہلے',
      afterLabel: 'HA Events سجاوٹ کا تصور',
      dragHint: 'کھینچیں یا بائیں / دائیں تیر کے بٹن استعمال کریں',
    },
    whyChooseUs: {
      eyebrow: 'ہمارا عزم',
      heading: 'HA Events کا انتخاب کیوں؟',
      subheading:
        'تخلیقی ذوق، واضح رابطے اور ہر تقریب کے احترام پر مبنی ایک پُراعتماد اور نفیس انداز۔',
      points: [
        {
          title: 'انفرادی ایونٹ تصورات',
          description: 'ہر تقریب کا خاکہ اور رنگوں کا انتخاب آپ کی پسند کے مطابق خصوصی طور پر ترتیب دیا جاتا ہے۔',
        },
        {
          title: 'سوچی سمجھی منصوبہ بندی',
          description: 'باقاعدہ ٹائم لائن اور پیشگی تیاری اس بات کو یقینی بناتی ہے کہ کوئی بھی جزو ادھورا نہ رہے۔',
        },
        {
          title: 'جزئیات پر گہری توجہ',
          description: 'میز کی آرائش سے لے کر روشنیوں اور استقبالیہ پھولوں تک ہر باریکی کا خیال رکھا جاتا ہے۔',
        },
        {
          title: 'تخلیقی ایونٹ اسٹائلنگ',
          description: 'تازہ پھولوں، مدھم روشنیوں، ریشمی پردوں اور تعمیراتی ڈھانچوں کا حسین امتزاج۔',
        },
        {
          title: 'منظم کوآرڈینیشن',
          description: 'تقریب کے دوران ہر مرحلے کی پُرسکون نگرانی تاکہ سارا ماحول ہم آہنگ رہے۔',
        },
        {
          title: 'خریدار پر مرکوز رابطہ',
          description: 'پہلے رابطے سے تقریب کے اختتام تک واٹس ایپ اور فون کے ذریعے براہِ راست اور بروقت رہنمائی۔',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'ہمارا طریقہ کار',
      heading: 'یہ کیسے کام کرتا ہے',
      subheading: 'ابتدائی گفتگو سے لے کر یادگار تقریب تک چار آسان اور منظم مراحل۔',
      steps: [
        {
          number: '01',
          title: 'اپنا تصور شیئر کریں',
          description: 'واٹس ایپ یا ایونٹ پلانر کے ذریعے اپنی تقریب، متوقع تاریخ اور خیالات ہم تک پہنچائیں۔',
        },
        {
          number: '02',
          title: 'ضروریات پر گفتگو کریں',
          description: 'ہم مل کر تقریب گاہ، مہمانوں کی تعداد، رسومات اور سجاوٹ کے انداز پر تبادلہ خیال کرتے ہیں۔',
        },
        {
          number: '03',
          title: 'اپنا ایونٹ پلان حتمی بنائیں',
          description: 'سجاوٹ کا لے آؤٹ، پھولوں کا انتخاب، رنگوں کی ترتیب اور شیڈول کی توثیق کریں۔',
        },
        {
          number: '04',
          title: 'اپنی تقریب سے لطف اندوز ہوں',
          description: 'خوبصورتی سے سجے ماحول میں خوشیاں منائیں جبکہ ہماری ٹیم تمام انتظامات کی نگرانی کرے گی۔',
        },
      ],
    },
    packages: {
      eyebrow: 'خصوصی پیشکشیں',
      heading: 'ایونٹ پیکجز',
      subheading: 'آپ کی مشاورت کے بعد ترتیب دیے گئے خصوصی انتظامات۔',
      requestQuote: 'کوٹیشن طلب کریں',
    },
    faq: {
      eyebrow: 'سوالات و وضاحتیں',
      heading: 'اکثر پوچھے جانے والے سوالات',
      subheading: 'بکنگ، کسٹمائزیشن اور تقریب کی تیاری سے متعلق اہم معلومات۔',
    },
    instagram: {
      eyebrow: 'انسٹاگرام فیڈ',
      heading: 'ہماری تقریبات کی جھلکیاں',
      followBtn: 'انسٹاگرام پر فالو کریں',
    },
    contact: {
      eyebrow: 'ہم سے رابطہ کریں',
      heading: 'آئیے مل کر کچھ خوبصورت پلان کریں',
      subheading:
        'اپنی تقریب کی تاریخ، وینیو اور خیالات شیئر کرنے کے لیے واٹس ایپ یا فون پر براہِ راست رابطہ کریں۔',
      phoneLabel: 'فون نمبر',
      whatsappLabel: 'واٹس ایپ',
      addressLabel: 'پتہ',
      hoursLabel: 'اوقاتِ کار',
      chatWhatsApp: 'واٹس ایپ پر چیٹ کریں',
      callNow: 'ابھی کال کریں',
      copyNumber: 'نمبر کاپی کریں',
      copyAddress: 'پتہ کاپی کریں',
      getDirections: 'راستہ دیکھیں',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'اپنے فون سے براہِ راست HA Events سے چیٹ شروع کریں',
      copiedNumberToast: 'فون نمبر کلپ بورڈ پر کاپی ہو گیا ہے۔',
      copiedAddressToast: 'پتہ کلپ بورڈ پر کاپی ہو گیا ہے۔',
    },
    footer: {
      tagline: 'PLANNING · STYLING · CELEBRATIONS',
      quickLinks: 'مختصر روابط',
      servicesHeading: 'مصدقہ خدمات',
      contactHeading: 'براہِ راست رابطہ',
      closingUrdu: 'آپ کی خوشیوں کو یادگار بنانا ہمارا مقصد ہے',
      whatsappCta: 'واٹس ایپ پر پیغام بھیجیں',
      rights: 'جملہ حقوق محفوظ ہیں۔',
    },
    floating: {
      greeting: 'السلام علیکم! کیا آپ کسی خاص تقریب کی منصوبہ بندی کر رہے ہیں؟ آئیے بات کریں!',
      tooltip: 'واٹس ایپ پر چیٹ کریں',
      dismiss: 'پیغام بند کریں',
    },
  },
};
