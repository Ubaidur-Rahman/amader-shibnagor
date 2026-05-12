import HeroSection from "@/components/home/hero-section";
import StatsSection from "@/components/home/stats-section";
import Navbar from "@/components/layout/navbar";
import ProjectsSection from "@/components/home/projects-section";
import TransparencySection from "@/components/home/transparency-section";
import GallerySection from "@/components/home/gallery-section";
import Footer from "@/components/layout/footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ProjectsSection />
      <TransparencySection />
      <GallerySection />
      <Footer />
    </main>
  );
}
