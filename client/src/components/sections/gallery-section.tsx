import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gallery1 from '@assets/generated_images/Black_chef_preparing_sushi_85851bb1.png';
import gallery2 from '@assets/generated_images/Black_chef_with_African_spices_4dcc90e0.png';
import gallery3 from '@assets/generated_images/Black_chef_rolling_sushi_986c390f.png';
import gallery4 from '@assets/generated_images/Black_chef_presenting_fusion_dishes_af31a2de.png';
import gallery5 from '@assets/generated_images/Black_culinary_team_brainstorming_abb0508a.png';
import gallery6 from '@assets/generated_images/Black_entrepreneurs_brainstorming_restaurant_074816c6.png';
import gallery7 from '@assets/generated_images/Black_culinary_team_cooking_54a6a5f4.png';

export default function GallerySection() {
  const galleryImages = [
    {
      src: gallery1,
      alt: "Elegant sushi platter presentation"
    },
    {
      src: gallery2,
      alt: "Colorful fusion sushi rolls"
    },
    {
      src: gallery3,
      alt: "Modern sushi with tropical garnish"
    },
    {
      src: gallery4,
      alt: "Artistic sushi arrangement on slate"
    },
    {
      src: gallery5,
      alt: "Close-up premium sushi with elegant garnish",
      className: "md:col-span-2"
    },
    {
      src: gallery6,
      alt: "Sushi chef hands preparing rolls"
    },
    {
      src: gallery7,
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
