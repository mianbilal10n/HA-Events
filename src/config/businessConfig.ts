/**
 * Centralized Business Configuration for HA Events
 * -----------------------------------------------------------------------------
 * All business contact details, owner-confirmed services, portfolio imagery,
 * packages, testimonials, and social accounts live here.
 *
 * IMPORTANT:
 * - Unconfirmed details remain empty strings ('') so they are never fabricated.
 * - Flip `confirmed: true` on services or packages once approved by the owner.
 * - Add genuine client reviews to `TESTIMONIALS` when supplied.
 */

export interface BusinessConfigType {
  businessName: string;
  businessCategory: string;
  tagline: string;
  displayPhone: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  callUrl: string;
  // [OWNER TO CONFIRM] — Leave empty until verified by the business owner
  city: string;
  completeAddress: string;
  serviceAreas: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  businessEmail: string;
  workingHours: string;
  yearsOfExperience: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
}

export const BUSINESS_CONFIG: BusinessConfigType = {
  businessName: 'HA Events',
  businessCategory: 'Event Planner / Event Management / Event Decoration',
  tagline: 'PLANNING · STYLING · CELEBRATIONS',
  displayPhone: '0310 5484925',
  whatsappNumber: '923105484925',
  whatsappDisplay: '+92 310 5484925',
  whatsappUrl: 'https://wa.me/923105484925',
  callUrl: 'tel:+923105484925',
  // [OWNER TO CONFIRM]
  city: '',
  completeAddress: '',
  serviceAreas: '',
  instagramHandle: '',
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  businessEmail: '',
  workingHours: '',
  yearsOfExperience: '',
  googleMapsEmbedUrl: '',
  googleMapsDirectionsUrl: '',
};

export const GENERATED_IMAGES = {
  royalStage: '/src/assets/images/hero_royal_wedding_stage_1796985700016.jpg',
  mehndi: '/src/assets/images/hero_mehndi_celebration_1796985699295.jpg',
  floralReception: '/src/assets/images/hero_floral_reception_1796985699295.jpg',
  nikkah: '/src/assets/images/editorial_nikkah_setup_1796985701596.jpg',
  venueBefore: '/src/assets/images/venue_before_empty_1796985701619.jpg',
  venueAfter: '/src/assets/images/venue_after_styled_1796985700877.jpg',
} as const;

export interface ServiceItem {
  id: string;
  confirmed: boolean;
  featured?: boolean;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  detailsEn: string;
  detailsUr: string;
  image: string;
  imageFocus?: string;
  whatsappContext: string;
}

/**
 * Editable Service Categories (16 proposed categories).
 * Only services with `confirmed: true` are published on the website.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'complete-wedding-planning',
    confirmed: true,
    featured: true,
    titleEn: 'Complete Wedding Planning',
    titleUr: 'مکمل ویڈنگ پلاننگ',
    descriptionEn:
      'End-to-end wedding direction uniting concept design, floral architecture, and seamless schedule coordination.',
    descriptionUr:
      'تصور کی تیاری سے لے کر پھولوں کی سجاوٹ اور تقریب کے مکمل انتظامات تک ہر مرحلے کی جامع منصوبہ بندی۔',
    detailsEn:
      'Thoughtfully structured planning from initial creative direction to multi-day wedding execution, ensuring every ceremony unfolds with grace and calm.',
    detailsUr:
      'ابتدائی تخلیقی خاکے سے لے کر شادی کی تمام تقریبات کی تکمیل تک منظم منصوبہ بندی تاکہ ہر لمحہ وقار اور خوبصورتی کے ساتھ گزرے۔',
    image: GENERATED_IMAGES.royalStage,
    imageFocus: 'object-center',
    whatsappContext: 'Complete Wedding Planning',
  },
  {
    id: 'wedding-day-coordination',
    confirmed: true,
    titleEn: 'Wedding Day Coordination',
    titleUr: 'یومِ شادی کی کوآرڈینیشن',
    descriptionEn:
      'Structured on-site timeline management and guest hospitality oversight so families enjoy the day effortlessly.',
    descriptionUr:
      'تقریب کے دن وقت کی پابندی اور انتظامات کی منظم نگرانی تاکہ اہلِ خانہ بے فکر ہو کر خوشیاں سمیٹ سکیں۔',
    detailsEn:
      'Dedicated coordination for vendor arrivals, stage readiness, and ceremony transitions throughout your celebration day.',
    detailsUr:
      'انتظامات کی بروقت تکمیل، اسٹیج کی تیاری اور تقریبات کے تسلسل کے لیے مکمل پیشہ ورانہ نگرانی۔',
    image: GENERATED_IMAGES.venueAfter,
    imageFocus: 'object-center',
    whatsappContext: 'Wedding Day Coordination',
  },
  {
    id: 'mehndi-event-planning',
    confirmed: true,
    featured: true,
    titleEn: 'Mehndi Event Planning',
    titleUr: 'مہندی ایونٹ پلاننگ',
    descriptionEn:
      'Vibrant marigold canopies, warm brass lanterns, and richly curated traditional lounge seating.',
    descriptionUr:
      'گیندے اور چنبیلی کے پھولوں کی چھتریاں، پیتل کے فانوس اور روایتی نشستوں کا حسین امتزاج۔',
    detailsEn:
      'Designed around warm heritage textures, floral swing or canopy backdrops, and lively evening lighting tailored to your gathering.',
    detailsUr:
      'روایتی رنگوں، خوبصورت پھولوں کی آرائش اور دلکش روشنیوں کے ساتھ یادگار مہندی کی تقریب کا خصوصی اہتمام۔',
    image: GENERATED_IMAGES.mehndi,
    imageFocus: 'object-center',
    whatsappContext: 'Mehndi Event Planning',
  },
  {
    id: 'mayun-celebrations',
    confirmed: false,
    titleEn: 'Mayun Celebrations',
    titleUr: 'مایوں کی تقریبات',
    descriptionEn:
      'Intimate sunlit setups crafted with fresh jasmine garlands, warm textiles, and refined heritage touches.',
    descriptionUr:
      'تازہ موتیے کے ہاروں، گرمجوش روایتی ملبوسات اور سادہ وقار سے سجی مایوں کی پروقار تقریب۔',
    detailsEn: 'Editable Mayun celebration concept awaiting owner confirmation.',
    detailsUr: 'مایوں کی تقریب کا تفصیلی انتظام (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.mehndi,
    imageFocus: 'object-top',
    whatsappContext: 'Mayun Celebrations',
  },
  {
    id: 'nikkah-arrangements',
    confirmed: true,
    titleEn: 'Nikkah Arrangements',
    titleUr: 'نکاح کے انتظامات',
    descriptionEn:
      'Serene ivory drapery, delicate floral frames, and dignified seating curated for sacred daytime vows.',
    descriptionUr:
      'سفید ریشمی پردوں، نازک پھولوں اور پروقار نشستوں کے ساتھ نکاح کی بابرکت تقریب کی پُرسکون سجاوٹ۔',
    detailsEn:
      'Focused on serene daylight aesthetics, sheer organza partitions, white roses, and poised ceremonial seating.',
    detailsUr:
      'دن کی قدرتی روشنی، ہلکے سفید پردوں اور سفید گلابوں کے ساتھ پاکیزہ اور دلکش ماحول کی تخلیق۔',
    image: GENERATED_IMAGES.nikkah,
    imageFocus: 'object-center',
    whatsappContext: 'Nikkah Arrangements',
  },
  {
    id: 'barat-event-planning',
    confirmed: true,
    titleEn: 'Barat Event Planning',
    titleUr: 'بارات ایونٹ پلاننگ',
    descriptionEn:
      'Grand architectural stage styling, ceremonial entrances, and regal dining ambience for the Barat evening.',
    descriptionUr:
      'شاہانہ اسٹیج کی سجاوٹ، دلکش استقبالیہ راہداری اور بارات کی شام کے لیے پُروقار ماحول۔',
    detailsEn:
      'Layered floral arches, ambient chandeliers, and formal seating plans curated for memorable Barat hospitality.',
    detailsUr:
      'شاندار محرابوں، فانوسوں کی روشنی اور معزز مہمانوں کی شایانِ شان میزبانی کے لیے مکمل ترتیب۔',
    image: GENERATED_IMAGES.royalStage,
    imageFocus: 'object-right',
    whatsappContext: 'Barat Event Planning',
  },
  {
    id: 'walima-coordination',
    confirmed: true,
    titleEn: 'Walima Coordination',
    titleUr: 'ولیمہ کوآرڈینیشن',
    descriptionEn:
      'Soft pastel florals, candlelight reception tables, and poised hospitality styling for your Walima reception.',
    descriptionUr:
      'نرم رنگوں کے پھول، شمعوں کی مدھم روشنی اور ولیمے کی تقریب کے لیے نفیس استقبالیہ سجاوٹ۔',
    detailsEn:
      'Refined reception table runners, crystal and antique brass tableware styling, and cohesive entrance floral installations.',
    detailsUr:
      'نفیس میزوں کی آرائش، کرسٹل اور سنہری کینڈل اسٹینڈز کے ساتھ ولیمے کی باوقار تقریب۔',
    image: GENERATED_IMAGES.floralReception,
    imageFocus: 'object-center',
    whatsappContext: 'Walima Coordination',
  },
  {
    id: 'engagement-celebrations',
    confirmed: false,
    titleEn: 'Engagement Celebrations',
    titleUr: 'منگنی کی تقریبات',
    descriptionEn:
      'Romantic ring-ceremony backdrops, bespoke floral vignettes, and intimate lounge layouts.',
    descriptionUr:
      'رومانوی پس منظر، خاص پھولوں کی سجاوٹ اور منگنی کی خوبصورت تقریب کا خصوصی اہتمام۔',
    detailsEn: 'Editable Engagement service awaiting owner confirmation.',
    detailsUr: 'منگنی کی تقریب کی تفصیلات (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.nikkah,
    imageFocus: 'object-center',
    whatsappContext: 'Engagement Celebrations',
  },
  {
    id: 'birthday-events',
    confirmed: false,
    titleEn: 'Birthday Events',
    titleUr: 'سالگرہ کی تقریبات',
    descriptionEn:
      'Curated milestone celebrations with tasteful custom backdrops, tablescapes, and lighting.',
    descriptionUr:
      'سالگرہ کی خاص تقریبات کے لیے نفیس تھیم، خوبصورت میزیں اور دلکش روشنیوں کا اہتمام۔',
    detailsEn: 'Editable Birthday Events service awaiting owner confirmation.',
    detailsUr: 'سالگرہ کے انتظامات (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.floralReception,
    imageFocus: 'object-left',
    whatsappContext: 'Birthday Events',
  },
  {
    id: 'bridal-showers',
    confirmed: false,
    titleEn: 'Bridal Showers',
    titleUr: 'برائیڈل شاورز',
    descriptionEn:
      'Delicate garden-inspired tea tables, pastel floral accents, and celebratory photo corners.',
    descriptionUr:
      'نازک پھولوں، دلکش چائے کی میزوں اور تصاویر کے لیے خوبصورت کارنرز کے ساتھ برائیڈل شاور۔',
    detailsEn: 'Editable Bridal Showers service awaiting owner confirmation.',
    detailsUr: 'برائیڈل شاور کا انتظام (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.floralReception,
    imageFocus: 'object-center',
    whatsappContext: 'Bridal Showers',
  },
  {
    id: 'baby-showers',
    confirmed: false,
    titleEn: 'Baby Showers',
    titleUr: 'بے بی شاورز',
    descriptionEn:
      'Warm family gatherings framed in soft ivory linens, gentle florals, and bespoke welcome signage.',
    descriptionUr:
      'خاندانی خوشیوں کے لیے نرم رنگوں، تازہ پھولوں اور خوش آمدید بورڈز سے سجی تقریب۔',
    detailsEn: 'Editable Baby Showers service awaiting owner confirmation.',
    detailsUr: 'بے بی شاور کا انتظام (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.nikkah,
    imageFocus: 'object-center',
    whatsappContext: 'Baby Showers',
  },
  {
    id: 'corporate-events',
    confirmed: false,
    titleEn: 'Corporate Events',
    titleUr: 'کارپوریٹ ایونٹس',
    descriptionEn:
      'Polished galas, executive dinners, and brand gatherings planned with architectural precision.',
    descriptionUr:
      'کارپوریٹ ڈنرز، سالانہ اجلاس اور برانڈ تقریبات کے لیے منظم اور باوقار انتظامات۔',
    detailsEn: 'Editable Corporate Events service awaiting owner confirmation.',
    detailsUr: 'کارپوریٹ ایونٹس کی تفصیلات (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.venueAfter,
    imageFocus: 'object-center',
    whatsappContext: 'Corporate Events',
  },
  {
    id: 'event-decoration',
    confirmed: true,
    featured: true,
    titleEn: 'Event Decoration',
    titleUr: 'ایونٹ ڈیکوریشن',
    descriptionEn:
      'Bespoke stage architecture, entrance walkways, lighting warmth, and cohesive venue transformation.',
    descriptionUr:
      'اسٹیج کی تعمیر، استقبالیہ راہداری، مدھم روشنیوں اور پورے ہال کی دلکش تزئین و آرائش۔',
    detailsEn:
      'Transforming indoor ballrooms and outdoor lawns through architectural framing, drapery, furniture curation, and candlelit styling.',
    detailsUr:
      'انڈور ہالز اور آؤٹ ڈور لانز کو خوبصورت پردوں، فرنیچر اور شمعوں کی روشنی سے یادگار شکل دینا۔',
    image: GENERATED_IMAGES.venueAfter,
    imageFocus: 'object-center',
    whatsappContext: 'Event Decoration',
  },
  {
    id: 'venue-coordination',
    confirmed: false,
    titleEn: 'Venue Coordination',
    titleUr: 'وینیو کوآرڈینیشن',
    descriptionEn:
      'Site layout planning, seating flow optimization, and decor logistics tailored to your chosen venue.',
    descriptionUr:
      'تقریب گاہ کے مطابق نشستوں کی ترتیب، راستوں کی منصوبہ بندی اور سجاوٹ کی ہم آہنگی۔',
    detailsEn: 'Editable Venue Coordination service awaiting owner confirmation.',
    detailsUr: 'وینیو کوآرڈینیشن (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.venueBefore,
    imageFocus: 'object-center',
    whatsappContext: 'Venue Coordination',
  },
  {
    id: 'floral-styling',
    confirmed: true,
    titleEn: 'Floral Styling',
    titleUr: 'فلورل اسٹائلنگ',
    descriptionEn:
      'Abundant seasonal blooms arranged into dramatic arches, suspended installations, and refined table runners.',
    descriptionUr:
      'تازہ پھولوں سے بنی خوبصورت محرابیں، چھت کی سجاوٹ اور میزوں کے لیے نفیس گلدستے۔',
    detailsEn:
      'Artisanal floral compositions crafted with white roses, hydrangeas, jasmine, and lush botanical foliage.',
    detailsUr:
      'سفید گلاب، ہائیڈرینجیا، موتیے اور تازہ ہریالی کے حسین امتزاج سے تیار کردہ پھولوں کی آرائش۔',
    image: GENERATED_IMAGES.floralReception,
    imageFocus: 'object-center',
    whatsappContext: 'Floral Styling',
  },
  {
    id: 'private-celebrations',
    confirmed: false,
    titleEn: 'Private Celebrations',
    titleUr: 'نجی تقریبات',
    descriptionEn:
      'Bespoke home dinners, anniversaries, and family milestones styled with quiet luxury.',
    descriptionUr:
      'گھریلو عشائیے، سالگرہ اور خاندانی محفلوں کی نجی اور پُروقار سجاوٹ۔',
    detailsEn: 'Editable Private Celebrations service awaiting owner confirmation.',
    detailsUr: 'نجی تقریبات کا انتظام (مالک کی تصدیق کے مطابق)۔',
    image: GENERATED_IMAGES.floralReception,
    imageFocus: 'object-right',
    whatsappContext: 'Private Celebrations',
  },
];

export interface ExperienceCollection {
  id: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  highlightsEn: string[];
  highlightsUr: string[];
  image: string;
  whatsappContext: string;
}

export const SIGNATURE_EXPERIENCES: ExperienceCollection[] = [
  {
    id: 'royal-wedding-elegance',
    titleEn: 'Royal Wedding Elegance',
    titleUr: 'شاہانہ ویڈنگ ایلیگنس',
    subtitleEn: 'Grand Architecture & Candlelit Splendor',
    subtitleUr: 'عظیم الشان طرزِ تعمیر اور شمعوں کی چمک',
    descriptionEn:
      'Sweeping ivory floral arches, antique-gold candelabras, crystal chandeliers, and tailored stage drapery designed for grand Barat and Walima evenings.',
    descriptionUr:
      'سفید پھولوں کی بلند محرابیں، قدیم سنہری کینڈل اسٹینڈز، کرسٹل فانوس اور بارات و ولیمے کی شاموں کے لیے شاہانہ اسٹیج۔',
    highlightsEn: ['Architectural Floral Arches', 'Antique Gold Centerpieces', 'Velvet Lounge Styling'],
    highlightsUr: ['پھولوں کی بلند محرابیں', 'سنہری میز کی سجاوٹ', 'مخملی نشستوں کا انتظام'],
    image: GENERATED_IMAGES.royalStage,
    whatsappContext: 'Royal Wedding Elegance',
  },
  {
    id: 'floral-romance',
    titleEn: 'Floral Romance',
    titleUr: 'فلورل رومانس',
    subtitleEn: 'Botanical Poetry & Warm Illumination',
    subtitleUr: 'تازہ پھولوں کی شاعری اور مدھم روشنی',
    descriptionEn:
      'Lush white rose runners, cascading jasmine, soft silk linens, and romantic taper candlelight crafted for intimate receptions and garden celebrations.',
    descriptionUr:
      'سفید گلابوں کی قطاریں، نازک ریشمی ملبوسات اور رومانوی شمعوں کی روشنی جو استقبالیہ اور باغیچے کی تقریبات کو سحر انگیز بنا دے۔',
    highlightsEn: ['Bespoke Floral Runners', 'Silk & Linen Layering', 'Warm Taper Candlelight'],
    highlightsUr: ['پھولوں کی طویل قطاریں', 'ریشمی میز پوش', 'شمعوں کی دلکش روشنی'],
    image: GENERATED_IMAGES.floralReception,
    whatsappContext: 'Floral Romance',
  },
  {
    id: 'traditional-pakistani',
    titleEn: 'Traditional Pakistani Celebrations',
    titleUr: 'روایتی پاکستانی تقریبات',
    subtitleEn: 'Heritage Warmth & Cultural Artistry',
    subtitleUr: 'ثقافتی ورثہ اور روایتی رنگوں کی دلکشی',
    descriptionEn:
      'Authentic Mehndi and Mayun environments woven with marigold garlands, glowing brass lanterns, handloom bolsters, and festive courtyard energy.',
    descriptionUr:
      'گیندے اور چنبیلی کے ہاروں، پیتل کے روشن فانوسوں اور روایتی گاؤ تکیوں سے سجی مہندی اور مایوں کی پرکشش محفلیں۔',
    highlightsEn: ['Marigold & Jasmine Canopies', 'Brass Lantern Pathways', 'Heritage Bolster Lounges'],
    highlightsUr: ['گیندے اور موتیے کی چھتریاں', 'پیتل کے فانوس', 'روایتی بیٹھک کا انداز'],
    image: GENERATED_IMAGES.mehndi,
    whatsappContext: 'Traditional Pakistani Celebrations',
  },
  {
    id: 'modern-minimal',
    titleEn: 'Modern Minimal Events',
    titleUr: 'جدید سادگی اور وقار',
    subtitleEn: 'Poised Geometry & Daylight Serenity',
    subtitleUr: 'نفیس خطوط اور قدرتی روشنی کا سکون',
    descriptionEn:
      'Clean architectural frames, sheer ivory organza, sculptural white botanicals, and calm spatial balance curated for contemporary Nikkah ceremonies.',
    descriptionUr:
      'سادہ مگر دلکش ڈھانچے، ہلکے سفید کپڑے کی تہیں اور تازہ سفید پھول جو جدید نکاح کی تقریب کو پُرسکون وقار عطا کریں۔',
    highlightsEn: ['Sheer Organza Drapery', 'Sculptural Gold Frames', 'Daylight Editorial Calm'],
    highlightsUr: ['شفاف ریشمی پردے', 'سنہری جیومیٹرک فریم', 'دن کی روشنی میں سادگی'],
    image: GENERATED_IMAGES.nikkah,
    whatsappContext: 'Modern Minimal Events',
  },
];

export interface PortfolioItem {
  id: string;
  category:
    | 'Weddings'
    | 'Mehndi'
    | 'Mayun'
    | 'Nikkah'
    | 'Barat'
    | 'Walima'
    | 'Engagement'
    | 'Birthdays'
    | 'Corporate Events'
    | 'Other Celebrations';
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  conceptNoteEn: string;
  conceptNoteUr: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
}

/**
 * Centralized Portfolio & Styling Inspiration Array.
 * Clearly labeled as curated styling concepts rather than fabricated past client claims.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'concept-royal-stage',
    category: 'Weddings',
    titleEn: 'Ivory & Gold Grand Stage Concept',
    titleUr: 'آئیوری اور گولڈ گرینڈ اسٹیج تصور',
    descriptionEn: 'Cascading white orchids, gilded archways, and crystal chandelier illumination.',
    descriptionUr: 'سفید آرکڈز، سنہری محرابوں اور کرسٹل فانوس کی روشنی میں شاہانہ اسٹیج۔',
    conceptNoteEn: 'Styling Concept · Grand Ballroom',
    conceptNoteUr: 'اسٹائلنگ تصور · گرینڈ بال روم',
    image: GENERATED_IMAGES.royalStage,
    aspect: 'wide',
  },
  {
    id: 'concept-mehndi-courtyard',
    category: 'Mehndi',
    titleEn: 'Twilight Courtyard Mehndi Lounge',
    titleUr: 'شام کے وقت صحن میں مہندی لاؤنج',
    descriptionEn: 'Marigold strands, suspended brass lanterns, and richly textured cushions.',
    descriptionUr: 'گیندے کی لڑیاں، لٹکتے پیتل کے فانوس اور روایتی کشن والی نشستیں۔',
    conceptNoteEn: 'Styling Concept · Outdoor Courtyard',
    conceptNoteUr: 'اسٹائلنگ تصور · کھلا صحن',
    image: GENERATED_IMAGES.mehndi,
    aspect: 'tall',
  },
  {
    id: 'concept-nikkah-pavilion',
    category: 'Nikkah',
    titleEn: 'Daylight Organza Nikkah Pavilion',
    titleUr: 'دن کی روشنی میں نکاح پویلین',
    descriptionEn: 'Sheer ivory drapery framed with white roses and delicate olive foliage.',
    descriptionUr: 'سفید گلابوں اور ہلکے ریشمی پردوں سے سجا نکاح کا پُرسکون منظر۔',
    conceptNoteEn: 'Styling Concept · Ceremonial Garden',
    conceptNoteUr: 'اسٹائلنگ تصور · باغیچہ تقریب',
    image: GENERATED_IMAGES.nikkah,
    aspect: 'square',
  },
  {
    id: 'concept-walima-banquet',
    category: 'Walima',
    titleEn: 'Candlelit Reception Tablescape',
    titleUr: 'شمعوں سے سجی استقبالیہ میز',
    descriptionEn: 'Tall antique-gold candelabras paired with endless white hydrangea runners.',
    descriptionUr: 'سنہری کینڈل اسٹینڈز اور سفید پھولوں کی طویل قطاروں والی میز۔',
    conceptNoteEn: 'Styling Concept · Formal Dining',
    conceptNoteUr: 'اسٹائلنگ تصور · عشائیہ',
    image: GENERATED_IMAGES.floralReception,
    aspect: 'wide',
  },
  {
    id: 'concept-barat-hall',
    category: 'Barat',
    titleEn: 'Sweeping Floral Entrance Hall',
    titleUr: 'پھولوں کی عظیم استقبالیہ محراب',
    descriptionEn: 'Monumental white floral archway guiding guests toward the main ceremonial stage.',
    descriptionUr: 'مہمانوں کے استقبال کے لیے سفید پھولوں کی شاندار محراب۔',
    conceptNoteEn: 'Styling Concept · Barat Procession',
    conceptNoteUr: 'اسٹائلنگ تصور · بارات استقبالیہ',
    image: GENERATED_IMAGES.venueAfter,
    aspect: 'tall',
  },
  {
    id: 'concept-engagement-intimate',
    category: 'Engagement',
    titleEn: 'Intimate Golden Hour Gathering',
    titleUr: 'سنہری شام کی پُرسکون منگنی',
    descriptionEn: 'Refined warm metallic framing and curated floral columns for close family vows.',
    descriptionUr: 'قریبی عزیزوں کے درمیان سنہری فریم اور تازہ پھولوں کی نفیس آرائش۔',
    conceptNoteEn: 'Styling Concept · Engagement & Ring Ceremony',
    conceptNoteUr: 'اسٹائلنگ تصور · منگنی کی تقریب',
    image: GENERATED_IMAGES.nikkah,
    aspect: 'square',
  },
  {
    id: 'concept-mayun-heritage',
    category: 'Mayun',
    titleEn: 'Warm Marigold & Brass Accent Canopy',
    titleUr: 'گیندے اور پیتل کے فانوس کی چھتری',
    descriptionEn: 'Celebratory heritage warmth balanced with soft cream upholstery.',
    descriptionUr: 'روایتی گیندے کے رنگ اور کریم رنگ کی آرام دہ نشستوں کا امتزاج۔',
    conceptNoteEn: 'Styling Concept · Mayun & Dholki',
    conceptNoteUr: 'اسٹائلنگ تصور · مایوں و ڈھولکی',
    image: GENERATED_IMAGES.mehndi,
    aspect: 'square',
  },
  {
    id: 'concept-corporate-gala',
    category: 'Corporate Events',
    titleEn: 'Architectural Gala & Formal Dinner',
    titleUr: 'باوقار کارپوریٹ گالا ڈنر',
    descriptionEn: 'Symmetrical hall styling with crystal lighting and refined dining choreography.',
    descriptionUr: 'کرسٹل روشنیوں اور منظم نشستوں کے ساتھ باوقار عشائیہ۔',
    conceptNoteEn: 'Styling Concept · Gala Reception',
    conceptNoteUr: 'اسٹائلنگ تصور · رسمی تقریب',
    image: GENERATED_IMAGES.venueAfter,
    aspect: 'wide',
  },
];

export interface PackageItem {
  id: string;
  confirmed: boolean;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  inclusionsEn: string[];
  inclusionsUr: string[];
  image: string;
}

/**
 * Editable Packages Configuration.
 * Hidden automatically until the business owner confirms package names and inclusions.
 */
export const PACKAGES: PackageItem[] = [
  {
    id: 'essential-celebration',
    confirmed: false,
    nameEn: 'Essential Celebration',
    nameUr: 'ایسنشل سیلیبریشن',
    descriptionEn: '[OWNER TO CONFIRM] — Editable package description.',
    descriptionUr: '[مالک کی تصدیق کے بعد شامل کیا جائے گا]',
    inclusionsEn: [],
    inclusionsUr: [],
    image: GENERATED_IMAGES.nikkah,
  },
  {
    id: 'signature-experience',
    confirmed: false,
    nameEn: 'Signature Experience',
    nameUr: 'سگنیچر ایکسپیرینس',
    descriptionEn: '[OWNER TO CONFIRM] — Editable package description.',
    descriptionUr: '[مالک کی تصدیق کے بعد شامل کیا جائے گا]',
    inclusionsEn: [],
    inclusionsUr: [],
    image: GENERATED_IMAGES.floralReception,
  },
  {
    id: 'royal-celebration',
    confirmed: false,
    nameEn: 'Royal Celebration',
    nameUr: 'رائل سیلیبریشن',
    descriptionEn: '[OWNER TO CONFIRM] — Editable package description.',
    descriptionUr: '[مالک کی تصدیق کے بعد شامل کیا جائے گا]',
    inclusionsEn: [],
    inclusionsUr: [],
    image: GENERATED_IMAGES.royalStage,
  },
];

export interface TestimonialItem {
  id: string;
  customerName: string;
  review: string;
  rating: number;
  eventType: string;
}

/**
 * Editable Testimonials Array.
 * Remains empty until genuine verified client testimonials are supplied by the owner.
 * The Testimonials section automatically stays hidden while this array is empty.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

export interface FAQItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    questionEn: 'How can I book HA Events?',
    questionUr: 'میں HA Events کی بکنگ کیسے کروا سکتا ہوں؟',
    answerEn:
      'You can contact us directly on WhatsApp at +92 310 5484925 or complete the Plan Your Event form on this page. We will respond promptly to discuss your celebration details and arrange a consultation.',
    answerUr:
      'آپ براہِ راست واٹس ایپ (+92 310 5484925) پر رابطہ کر سکتے ہیں یا اسی صفحے پر موجود 5 مراحل پر مشتمل ایونٹ پلانر فارم پُر کر کے ہمیں تفصیلات بھیج سکتے ہیں۔',
  },
  {
    id: 'faq-2',
    questionEn: 'How early should I start planning my event?',
    questionUr: 'مجھے اپنی تقریب کی منصوبہ بندی کتنی جلدی شروع کرنی چاہیے؟',
    answerEn:
      'We recommend reaching out as soon as you have tentative dates in mind. Early conversations allow ample time for creative mood boards, floral planning, and coordinated preparations.',
    answerUr:
      'ہم تجویز کرتے ہیں کہ تاریخ طے ہوتے ہی جلد رابطہ کریں تاکہ تخلیقی خاکوں، پھولوں کی سجاوٹ اور تمام انتظامات کے لیے مناسب وقت میسر آ سکے۔',
  },
  {
    id: 'faq-3',
    questionEn: 'Can I request a customized event theme?',
    questionUr: 'کیا میں اپنی پسند کا کسٹم ایونٹ تھیم بنوا سکتا ہوں؟',
    answerEn:
      'Yes. Every event concept can be customized around your preferred color palette, floral aesthetic, venue architecture, and cultural traditions.',
    answerUr:
      'جی ہاں، ہر تقریب کا تھیم آپ کے پسندیدہ رنگوں، پھولوں کے انداز، تقریب گاہ اور خاندانی روایات کے مطابق خصوصی طور پر ڈیزائن کیا جا سکتا ہے۔',
  },
  {
    id: 'faq-4',
    questionEn: 'Do you manage complete wedding events?',
    questionUr: 'کیا آپ شادی کی مکمل تقریبات کا انتظام کرتے ہیں؟',
    answerEn:
      'Yes. HA Events handles complete wedding planning as well as dedicated styling and coordination for individual functions such as Mehndi, Nikkah, Barat, and Walima.',
    answerUr:
      'جی ہاں، HA Events مکمل شادی کی منصوبہ بندی کے ساتھ ساتھ مہندی، نکاح، بارات اور ولیمے کی علیحدہ تقریبات کی سجاوٹ اور کوآرڈینیشن بھی فراہم کرتا ہے۔',
  },
  {
    id: 'faq-5',
    questionEn: 'Can I share inspiration photographs?',
    questionUr: 'کیا میں اپنی پسند کی حوالہ جاتی تصاویر شیئر کر سکتا ہوں؟',
    answerEn:
      'Of course. Sharing reference photos, color swatches, or venue photographs on WhatsApp helps us understand your vision and tailor a cohesive visual direction.',
    answerUr:
      'بالکل! آپ واٹس ایپ پر اپنی پسند کی تصاویر یا تقریب گاہ کی جھلکیاں شیئر کر سکتے ہیں تاکہ ہم آپ کے ذوق کے عین مطابق تصور تیار کر سکیں۔',
  },
  {
    id: 'faq-6',
    questionEn: 'Can you help coordinate different event arrangements?',
    questionUr: 'کیا آپ تقریب کے مختلف انتظامات میں ہم آہنگی کے لیے مدد فراہم کرتے ہیں؟',
    answerEn:
      'Yes. Thoughtful coordination is central to our approach, helping align event timelines, decor setup schedules, and venue hospitality smoothly.',
    answerUr:
      'جی ہاں، ہماری منظم کوآرڈینیشن اس بات کو یقینی بناتی ہے کہ تقریب کا شیڈول، سجاوٹ کی تکمیل اور مہمانوں کا استقبال باہمی ہم آہنگی سے مکمل ہو۔',
  },
  {
    id: 'faq-7',
    questionEn: 'How can I request a quotation?',
    questionUr: 'میں کوٹیشن کیسے حاصل کر سکتا ہوں؟',
    answerEn:
      'Simply share your event type, date, estimated guest count, and preferred styling direction through our Plan Your Event wizard or WhatsApp button, and we will prepare a personalized consultation.',
    answerUr:
      'ایونٹ پلانر یا واٹس ایپ بٹن کے ذریعے اپنی تقریب کی نوعیت، تاریخ، مہمانوں کی متوقع تعداد اور انداز کی تفصیلات بھیجیں، جس کے بعد آپ کو موزوں مشاورت فراہم کی جائے گی۔',
  },
];

export interface InstagramTile {
  id: string;
  image: string;
  caption: string;
}

export const INSTAGRAM_TILES: InstagramTile[] = [
  { id: 'ig-1', image: GENERATED_IMAGES.royalStage, caption: 'Royal Wedding Stage' },
  { id: 'ig-2', image: GENERATED_IMAGES.mehndi, caption: 'Mehndi Courtyard' },
  { id: 'ig-3', image: GENERATED_IMAGES.floralReception, caption: 'Candlelit Tablescape' },
  { id: 'ig-4', image: GENERATED_IMAGES.nikkah, caption: 'Serene Nikkah Setup' },
];
