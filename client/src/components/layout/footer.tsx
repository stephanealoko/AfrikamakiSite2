import { Link } from 'wouter';
import { Leaf, Instagram, Facebook } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';

export default function Footer() {
  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Notre Concept', href: '/concept' },
    { name: 'Menu', href: '/menu' },
    { name: 'Galerie', href: '/galerie' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <span className="text-3xl font-display font-bold text-primary">Afrikamaki</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-6 bg-[hsl(0_85%_55%)] rounded-full"></div>
                  <div className="w-2 h-6 bg-[hsl(50_100%_60%)] rounded-full"></div>
                  <div className="w-2 h-6 bg-[hsl(120_70%_40%)] rounded-full"></div>
                </div>
              </div>
              <p className="text-background/80 mb-6 max-w-md">
                Une fusion culinaire unique qui célèbre la rencontre entre l'Afrique et le Japon 
                à travers l'art du maki.
              </p>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-[#E4405F] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  data-testid="social-instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-[#000000] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  data-testid="social-tiktok"
                >
                  <FaTiktok className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                  data-testid="social-facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-background mb-4">Navigation</h4>
              <ul className="space-y-2 text-background/80">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      className="hover:text-primary transition-colors"
                      data-testid={`footer-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-background mb-4">Contact</h4>
              <ul className="space-y-2 text-background/80">
                <li data-testid="contact-email">
                  <i className="fas fa-envelope mr-2"></i>
                  contact@afrikamaki.com
                </li>
                <li data-testid="contact-phone">
                  <i className="fas fa-phone mr-2"></i>
                  +33 1 23 45 67 89
                </li>
                <li data-testid="contact-location">
                  <i className="fas fa-map-marker-alt mr-2"></i>
                  Paris, France
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 mt-12 pt-8 text-center text-background/60">
            <p>&copy; 2024 Afrikamaki. Tous droits réservés. | Mentions légales | Politique de confidentialité</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
