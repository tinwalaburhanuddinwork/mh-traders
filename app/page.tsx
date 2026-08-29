import { buildMetadata, getPageSeo, localBusinessJsonLd } from "@/lib/seo";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import AboutSection from "@/components/AboutSection";
import ProductCategories from "@/components/ProductCategories";
import WhyMH from "@/components/WhyMH";
import IndustriesSection from "@/components/IndustriesSection";
import Brands from "@/components/Brands";
import ContactSection from "@/components/ContactSection";
import CTA from "@/components/CTA";

const seo = getPageSeo("/");

export const metadata = buildMetadata(seo);

export default function HomePage() {
  const businessJson = localBusinessJsonLd();

  return (
    <>
      <Hero />
      <TrustSection />
      <AboutSection />
      <ProductCategories />
      <WhyMH />
      <IndustriesSection />
      <Brands />
      <ContactSection />
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJson) }}
      />
    </>
  );
}