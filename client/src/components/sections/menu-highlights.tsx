import { BookOpen, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import makiOyasaImage from '@assets/generated_images/Black_chef_preparing_sushi_85851bb1.png';
import makiAsiasaImage from '@assets/generated_images/Black_chef_presenting_fusion_dishes_af31a2de.png';
import makiSucreSaleImage from '@assets/generated_images/Black_culinary_team_cooking_54a6a5f4.png';

export default function MenuHighlights() {
  const menuItems = [
    {
      name: "Maki Oyasa",
      description: "Épices berbères, avocat, saumon",
      image: makiOyasaImage
    },
    {
      name: "Maki Asiasa",
      description: "Plantain grillé, poisson fumé",
      image: makiAsiasaImage
    },
    {
      name: "Maki Sucré-Salé",
      description: "Mangue, crevettes, piment doux",
      image: makiSucreSaleImage
    }
  ];

  return (
    <section id="menu-section" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6" data-testid="menu-title">
              Nos Créations Signature
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="menu-description">
              Découvrez nos makis exclusifs qui célèbrent la richesse culinaire afro-japonaise
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {menuItems.map((item, index) => (
              <div key={index} className="group cursor-pointer" data-testid={`menu-item-${index}`}>
                <div className="relative overflow-hidden rounded-xl shadow-lg">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-display font-semibold mb-1">{item.name}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-lg mr-4"
              data-testid="button-full-menu"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Voir le Menu Complet
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold transition-all"
              data-testid="button-download-pdf"
            >
              <Download className="mr-2 h-5 w-5" />
              Télécharger PDF
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
