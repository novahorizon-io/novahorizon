import { Hero } from "./components/Hero";
import { SubtitleSection } from "./components/SubtitleSection";
import { Services } from "./components/Services";
import { ExpertiseSection } from "./components/ExpertiseTabs";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <SubtitleSection />
      <Services />
      <ExpertiseSection />
      <Footer />
    </>
  );
}
