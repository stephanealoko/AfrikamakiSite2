import { BookOpen, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MenuHighlights() {
  const menuItems = [
    {
      name: "Maki Oyasa",
      description: "Épices berbères, avocat, saumon",
      image: "https://pixabay.com/get/g767061fafb47dfe37d673a82a5a1acb6cfbf2c1da8b9bf1869932bced1e8d8b10373251f7c45d73209e39264756dfa0cf2ec1ebce42e97950c06c3ab000b1106_1280.jpg"
    },
    {
      name: "Maki Asiasa",
      description: "Plantain grillé, poisson fumé",
      image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      name: "Maki Sucré-Salé",
      description: "Mangue, crevettes, piment doux",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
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
              className="bg-[hsl(120_70%_40%)] hover:bg-[hsl(120_70%_35%)] text-white px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-lg mr-4"
              data-testid="button-full-menu"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Voir le Menu Complet
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-[hsl(50_100%_60%)] text-[hsl(50_100%_50%)] hover:bg-[hsl(50_100%_60%)] hover:text-black px-8 py-4 text-lg font-semibold transition-all"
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
