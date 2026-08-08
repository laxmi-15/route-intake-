import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { WorkflowSection } from "@/components/sections/workflow";
import { IntakeSimulator } from "@/components/sections/intake-simulator";
import { DashboardPreview } from "@/components/sections/dashboard-preview";
import { FeaturesSection } from "@/components/sections/features";
import { IntegrationsSection } from "@/components/sections/integrations";
import { RoiCalculator } from "@/components/sections/roi-calculator";
import { FaqSection } from "@/components/sections/faq";
import { CtaSection } from "@/components/sections/cta-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="relative bg-background text-foreground selection:bg-accent/30 selection:text-white">
      <Navbar />
      <Hero />
      <WorkflowSection />
      <IntakeSimulator />
      <DashboardPreview />
      <FeaturesSection />
      <IntegrationsSection />
      <RoiCalculator />
      <FaqSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
