import HeroSection from '../../components/home/HeroSection/HeroSection';
import PhilosophySection from '../../components/home/PhilosophySection/PhilosophySection';
import ConnectedEnterprise from '../../components/home/ConnectedEnterprise/ConnectedEnterprise';
import DirectionSection from '../../components/home/DirectionSection/DirectionSection';
import NewsSection from '../../components/home/NewsSection/NewsSection';
import LeadershipSection from '../../components/home/LeadershipSection/LeadershipSection';
import CareersSection from '../../components/home/CareersSection/CareersSection';
import ContactSection from '../../components/home/ContactSection/ContactSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <ConnectedEnterprise />
      <DirectionSection />
      <NewsSection />
      <LeadershipSection />
      <CareersSection />
      <ContactSection />
    </>
  );
}
