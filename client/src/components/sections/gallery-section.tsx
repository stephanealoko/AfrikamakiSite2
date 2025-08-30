import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GallerySection() {
  const galleryImages = [
    {
      src: "/attached_assets/generated_images/Black_chef_preparing_sushi_85851bb1.png",
      alt: "Elegant sushi platter presentation"
    },
    {
      src: "/attached_assets/generated_images/Black_chef_with_African_spices_4dcc90e0.png",
      alt: "Colorful fusion sushi rolls"
    },
    {
      src: "/attached_assets/generated_images/Black_chef_rolling_sushi_986c390f.png",
      alt: "Modern sushi with tropical garnish"
    },
    {
      src: "/attached_assets/generated_images/Black_chef_presenting_fusion_dishes_af31a2de.png",
      alt: "Artistic sushi arrangement on slate"
    },
    {
      src: "/attached_assets/generated_images/Black_culinary_team_brainstorming_abb0508a.png",
      alt: "Close-up premium sushi with elegant garnish",
      className: "md:col-span-2"
    },
    {
      src: "/attached_assets/generated_images/Black_entrepreneurs_brainstorming_restaurant_074816c6.png",
      alt: "Sushi chef hands preparing rolls"
    },
    {
      src: "/attached_assets/generated_images/Black_culinary_team_cooking_54a6a5f4.png",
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
