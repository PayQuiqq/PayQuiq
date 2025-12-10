import { Hero } from "./components/Hero";
import { FeaturesSection } from "./components/FeaturesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FooterCTA } from "./components/FooterCTA";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col">
      <Hero />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FooterCTA />
      <Footer />
    </div>
  );
}
