import { Globe, Leaf, Award } from 'lucide-react';

export default function ConceptPreview() {
  const features = [
    {
      icon: Globe,
      title: "Identité Africaine",
      description: "Des ingrédients et épices authentiques d'Afrique sublimés par l'art japonais"
    },
    {
      icon: Leaf,
      title: "Innovation Culinaire",
      description: "Une approche créative qui respecte les traditions tout en innovant"
    },
    {
      icon: Award,
      title: "Qualité Premium",
      description: "Chaque maki est une œuvre d'art culinaire créée avec passion"
    }
  ];

  return (
    <section className="py-20 bg-muted/30 adinkra-pattern">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6" data-testid="concept-title">
              Un Concept Unique
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="concept-description">
              Afrikamaki réinvente l'art culinaire en mariant harmonieusement les traditions japonaises avec les saveurs authentiques d'Afrique
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group" data-testid={`feature-${index}`}>
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform ${
                  index === 0 ? 'bg-[hsl(0_85%_55%)]' : 
                  index === 1 ? 'bg-[hsl(50_100%_60%)]' : 
                  'bg-[hsl(120_70%_40%)]'
                }`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-display font-semibold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
