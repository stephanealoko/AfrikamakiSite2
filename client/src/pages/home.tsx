import HeroSection from '@/components/sections/hero-section';
import ConceptPreview from '@/components/sections/concept-preview';
import MenuHighlights from '@/components/sections/menu-highlights';
import AboutSection from '@/components/sections/about-section';
import GallerySection from '@/components/sections/gallery-section';
import BlogSection from '@/components/sections/blog-section';
import ContactSection from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="scroll-smooth">
      <HeroSection />
      <ConceptPreview />
      <MenuHighlights />
      <AboutSection />
      <GallerySection />
      <BlogSection />
      <ContactSection />
    </div>
  );
}
