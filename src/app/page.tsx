import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PhotoGrid from "@/components/PhotoGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <TestimonialsSection />
      <PhotoGrid />
      <Footer />
    </main>
  );
}
