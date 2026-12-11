import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureExperiences } from './components/SignatureExperiences';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

const LANG_STORAGE_KEY = 'ha_events_language';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const canonicalLink = document.getElementById('canonical-url') as HTMLLinkElement | null;
    if (canonicalLink) {
      canonicalLink.href = window.location.origin + window.location.pathname;
    }
  }, []);

  const t = TRANSLATIONS[language];
  const isRtl = language === 'ur';

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        lang={language}
        className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0A0A0A]"
      >
        {/* Section 01: Sticky Navigation */}
        <Navbar language={language} onLanguageChange={setLanguage} t={t.nav} />

        <main className="flex-1">
          {/* Section 02: Cinematic Hero */}
          <HeroSection t={t.hero} language={language} />

          {/* Section 03: Occasion Marquee */}
          <MarqueeSection t={t.marquee} language={language} />

          {/* Section 04: About HA Events */}
          <AboutSection t={t.about} language={language} />

          {/* Section 05: Event Planning Services */}
          <ServicesSection t={t.services} language={language} />

          {/* Section 06: Signature Event Experiences */}
          <SignatureExperiences t={t.experiences} language={language} />

          {/* Section 07: Plan Your Event (5-Step Inline Wizard) */}
          <EventPlanner t={t.planner} language={language} isRtl={isRtl} />

          {/* Section 08: Event Portfolio */}
          <PortfolioGallery t={t.portfolio} language={language} />

          {/* Section 09: Event Transformation (Before & After Slider) */}
          <BeforeAfterSlider t={t.transformation} language={language} />

          {/* Section 10: Why Choose HA Events */}
          <WhyChooseUs t={t.whyChooseUs} language={language} />

          {/* Section 11: How It Works */}
          <HowItWorks t={t.howItWorks} language={language} />

          {/* Section 12: Event Packages (Owner-Confirmed Only) */}
          <PackagesSection t={t.packages} language={language} />

          {/* Section 13: Client Testimonials (Hidden Until Genuine Reviews Supplied) */}
          <Testimonials />

          {/* Section 14: FAQ */}
          <FAQSection t={t.faq} language={language} />

          {/* Section 15: Instagram Showcase (Hidden Until Configured) */}
          <InstagramSection t={t.instagram} language={language} />

          {/* Section 16: Contact and Location */}
          <ContactSection t={t.contact} language={language} />
        </main>

        {/* Section 17: Premium Footer */}
        <Footer t={t.footer} navT={t.nav} language={language} />

        {/* Floating WhatsApp Conversion Button */}
        <FloatingWhatsAppButton
          greetingText={t.floating.greeting}
          tooltipLabel={t.floating.tooltip}
          dismissLabel={t.floating.dismiss}
          isRtl={isRtl}
        />
      </div>
    </MotionConfig>
  );
}
