import { ChevronDown, Utensils, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToMenu = () => {
    const element = document.getElementById('menu-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
          <span className="block" data-testid="hero-title">Afrikamaki</span>
          <span className="block text-3xl md:text-4xl font-sans font-light text-secondary">
            quand l'Afrique roule avec le Japon
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto" data-testid="hero-description">
          Découvrez une fusion culinaire unique où les saveurs africaines rencontrent l'art japonais du maki
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-lg border-l-4 border-[hsl(50_100%_60%)]"
            onClick={scrollToMenu}
            data-testid="button-discover-menu"
          >
            <Utensils className="mr-2 h-5 w-5" />
            Découvrir le Menu
          </Button>
          <Button 
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-foreground px-8 py-4 text-lg font-semibold transition-all"
            data-testid="button-our-story"
          >
            <Play className="mr-2 h-5 w-5" />
            Notre Histoire
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDown className="h-8 w-8" />
      </div>
    </section>
  );
}
