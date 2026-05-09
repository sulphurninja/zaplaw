import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { CapabilitiesGrid } from "@/components/sections/CapabilitiesGrid";
import { ResearchShowcase } from "@/components/sections/ResearchShowcase";
import { DrafterShowcase } from "@/components/sections/DrafterShowcase";
import { MatterShowcase } from "@/components/sections/MatterShowcase";
import { BNSConverter } from "@/components/sections/BNSConverter";
import { ZaptickIntegration } from "@/components/sections/ZaptickIntegration";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="bg-paper">
        <Hero />
        <TrustStrip />
        <CapabilitiesGrid />
        <ResearchShowcase />
        <DrafterShowcase />
        <MatterShowcase />
        <BNSConverter />
        <ZaptickIntegration />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
