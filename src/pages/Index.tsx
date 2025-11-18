import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { PainSection } from "@/components/PainSection";
import { IntroSection } from "@/components/IntroSection";
import { AuthoritySection } from "@/components/AuthoritySection";
import { ProofSection } from "@/components/ProofSection";
import { MechanismsSection } from "@/components/MechanismsSection";
import { FAQSection } from "@/components/FAQSection";
import { TestimonialSection } from "@/components/TestimonialSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { FormDialog } from "@/components/FormDialog";
import { initUTMTracking } from "@/lib/utm";

const Index = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Inicializa a coleta de UTMs quando a página carrega
  useEffect(() => {
    initUTMTracking();
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero onOpenForm={() => setIsFormOpen(true)} />
        <PainSection />
        <IntroSection onOpenForm={() => setIsFormOpen(true)} />
        <AuthoritySection />
        <ProofSection />
        <MechanismsSection />
        <TestimonialSection />
        <FAQSection />
        <CTASection onOpenForm={() => setIsFormOpen(true)} />
      </main>
      <Footer />
      <FormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
    </div>
  );
};

export default Index;
