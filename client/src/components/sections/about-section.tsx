import { Star, Globe, Award } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function AboutSection() {
  const values = [
    { icon: Star, label: "Créativité" },
    { icon: Globe, label: "Identité Africaine" },
    { icon: Award, label: "Qualité Premium" }
  ];

  return (
    <section id="concept" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-8" data-testid="about-title">
                L'Histoire d'Afrikamaki
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p data-testid="about-paragraph-1">
                  Né de la passion pour deux cultures culinaires exceptionnelles, Afrikamaki 
                  représente un pont gastronomique entre l'Afrique et le Japon.
                </p>
                <p data-testid="about-paragraph-2">
                  Notre mission est de créer une expérience culinaire unique qui célèbre 
                  la richesse des épices africaines dans l'élégance des techniques japonaises.
                </p>
                <p data-testid="about-paragraph-3">
                  Chaque création raconte une histoire, chaque bouchée est un voyage entre 
                  deux continents unis par l'amour de la gastronomie.
                </p>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                {values.map((value, index) => (
                  <Badge key={index} variant="secondary" className="px-4 py-2 text-sm font-medium" data-testid={`value-badge-${index}`}>
                    <value.icon className="mr-1 h-4 w-4" />
                    {value.label}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="relative rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://pixabay.com/get/gea19a99acaab2a3d0972f143aac51be622f8b81eee47212da717a25bdef82c32fd9aeab70d0ec293b5a2fffbeb875250ebcb87eb149650b11ae207b0ab66f6e3_1280.jpg"
                  alt="Chef preparing African-Japanese fusion cuisine"
                  className="w-full h-64 object-cover"
                  data-testid="chef-image"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                    alt="African spices and ingredients collection"
                    className="w-full h-32 object-cover"
                    data-testid="spices-image"
                  />
                </div>
                <div className="relative rounded-lg overflow-hidden">
                  <img 
                    src="https://pixabay.com/get/g836402a123430751e1e310baa1183376ddad21d2f62e1974e23c74986c14b44653eb76ddd8ad1852765082eb873e28856577fd300eeeb5173251136c796d97ea_1280.jpg"
                    alt="Japanese sushi rice and nori preparation"
                    className="w-full h-32 object-cover"
                    data-testid="sushi-prep-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
