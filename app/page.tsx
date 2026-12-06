import Preloader from "@/src/components/layout/Preloader";
import FloatingNav from "@/src/components/layout/FloatingNav";
import ImmersiveOverlay from "@/src/components/layout/ImmersiveOverlay";
import FooterContact from "@/src/components/layout/FooterContact";
import ContactModal from "@/src/components/modals/ContactModal";
import HeroSection from "@/src/components/sections/HeroSection";
import HighlightsSection from "@/src/components/sections/HighlightsSection";
import WorkSection from "@/src/components/sections/WorkSection";
import ExpertiseSection from "@/src/components/sections/ExpertiseSection";
import TechStackSection from "@/src/components/sections/TechStackSection";
import TimelineSection from "@/src/components/sections/TimelineSection";
import CertificatesSection from "@/src/components/sections/CertificatesSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg text-fg selection:bg-accent selection:text-white">
      <ImmersiveOverlay />
      <Preloader />
      <FloatingNav />
      <HeroSection />
      <HighlightsSection />
      <WorkSection />
      <ExpertiseSection />
      <TechStackSection />
      <TimelineSection />
      <CertificatesSection />
      <FooterContact />
      <ContactModal />
    </main>
  );
}
