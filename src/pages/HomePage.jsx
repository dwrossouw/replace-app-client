import { HeroSection, HowItWorksSection, MissionSection, CommunityBenefitsSection, CallToActionSection } from "../components/HomePageSections";

function HomePage() {
  return (
    <main>
      <HeroSection />
      <HowItWorksSection />
      <MissionSection />
      <CommunityBenefitsSection />
      <CallToActionSection />
    </main>
  );
}

export default HomePage;
