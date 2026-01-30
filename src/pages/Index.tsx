import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import WhatIsSection from "@/components/WhatIsSection";
import HowToUseSection from "@/components/HowToUseSection";
import WhyThisSection from "@/components/WhyThisSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import OrderSection from "@/components/OrderSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <HeroSection />
      <BenefitsSection />
      <WhatIsSection />
      <HowToUseSection />
      <WhyThisSection />
      <TestimonialsSection />
      <FAQSection />
      <OrderSection />
      <Footer />
    </main>
  );
};

export default Index;
