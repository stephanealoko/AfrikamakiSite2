import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GallerySection() {
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Elegant sushi platter presentation"
    },
    {
      src: "https://pixabay.com/get/gfd0a0d7ccd13a5bb3a94021c5b8888a9f0ea7002c63c1dab7a4bb781c50fe5cb6842636cd8fa19e53380d24c225e0bdd36201e03e706aebc6876b9e573df731a_1280.jpg",
      alt: "Colorful fusion sushi rolls"
    },
    {
      src: "https://pixabay.com/get/g6a4de1fc21defd5d0af9b363e2474dde330b4de45af31f1e0e9609279b6dd517700f53c8d115bee8331cecda510251ad59e4bbd1701d8bbda1cdd8fe90b9127f_1280.jpg",
      alt: "Modern sushi with tropical garnish"
    },
    {
      src: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Artistic sushi arrangement on slate"
    },
    {
      src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      alt: "Close-up premium sushi with elegant garnish",
      className: "md:col-span-2"
    },
    {
      src: "https://pixabay.com/get/ge6f7af9fecc3d34c5fbb24d918280825043339ebf9f74ccaab9807a599223198b6d7580e3037a1eaa66b5e6c577351822c3ed0206712ae2e2d7f196533dad612_1280.jpg",
      alt: "Sushi chef hands preparing rolls"
    },
    {
      src: "https://images.unsplash.com/photo-1563612116625-3012372fccce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Elegant sushi with floral presentation"
    }
  ];

  return (
    <section id="galerie" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6" data-testid="gallery-title">
              Galerie Gourmande
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="gallery-description">
              Une expérience visuelle de nos créations afro-japonaises
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className={`group cursor-pointer relative overflow-hidden rounded-lg aspect-square ${image.className || ''}`}
                data-testid={`gallery-image-${index}`}
              >
                <img 
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              className="bg-foreground hover:bg-foreground/90 text-background px-8 py-4 text-lg font-semibold transition-all"
              data-testid="button-instagram"
            >
              <Instagram className="mr-2 h-5 w-5" />
              Voir Plus sur Instagram
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
