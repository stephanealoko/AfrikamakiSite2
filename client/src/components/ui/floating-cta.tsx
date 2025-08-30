import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button 
        className="w-16 h-16 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-110 animate-pulse bg-primary hover:bg-primary/90"
        data-testid="floating-cart-button"
      >
        <ShoppingCart className="h-6 w-6" />
      </Button>
    </div>
  );
}
