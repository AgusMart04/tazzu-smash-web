import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import MenuSection from "@/components/MenuSection";
import ExperienceSection from "@/components/ExperienceSection";
import BrandingSection from "@/components/BrandingSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProductShowcase />
      <MenuSection />
      <ExperienceSection />
      <BrandingSection />
      <ReviewsSection />
      <CTASection />
      <WhatsAppButton />

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border">
        <p className="font-heading text-primary text-xl mb-2">TAZZU</p>
        <p className="text-muted-foreground font-body text-sm">
          Marcos Paz, Buenos Aires · © {new Date().getFullYear()}
        </p>
        <p className="text-muted-foreground font-body text-sm mt-2">
          <a
            href="https://maps.app.goo.gl/YiYj5VA1j1Pum78A9"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            📍 Ver ubicación en Google Maps
          </a>
        </p>
      </footer>
    </main>
  );
};

export default Index;
