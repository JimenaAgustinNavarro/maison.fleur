import { BenefitsSection } from "@/components/home/BenefitsSection";
import { CatalogSection } from "@/components/home/CatalogSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowToOrderSection } from "@/components/home/HowToOrderSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CatalogSection />
      <BenefitsSection />
      <HowToOrderSection />
      <FaqSection />
    </>
  );
}
