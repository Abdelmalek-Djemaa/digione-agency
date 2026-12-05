import { Hero } from '../components/home/Hero';
import { CategoriesSection, FaqPreviewSection, FeaturedServicesSection, HowItWorksSection, TestimonialsSection, TrustSection } from '../components/home/HomeSections';
import { WhyDigiOne } from '../components/home/WhyDigiOne';
import { CtaBanner } from '../components/shared/blocks';
import { useI18n } from '../i18n/I18nProvider';
import { Seo } from '../lib/seo';
import { organizationSchema, websiteSchema } from '../lib/structured-data';

export default function HomePage() {
  const { t, lang } = useI18n();
  const cta = t.home.finalCta;
  return (
    <>
      <Seo
        title={t.home.seo.title}
        description={t.home.seo.description}
        path="/"
        brand={false}
        jsonLd={[organizationSchema(t), websiteSchema(lang, t)]}
      />
      <Hero />
      <CategoriesSection />
      <WhyDigiOne />
      <HowItWorksSection />
      <FeaturedServicesSection />
      <TrustSection />
      <TestimonialsSection />
      <FaqPreviewSection />
      <CtaBanner title={cta.title} text={cta.text} note={cta.note} primaryLabel={cta.primary} whatsappMessage={t.whatsapp.general} />
    </>
  );
}
