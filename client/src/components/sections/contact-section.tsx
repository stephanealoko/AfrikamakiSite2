import { useState } from 'react';
import { MapPin, Mail, Clock, Send, Instagram, Facebook } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const contactMutation = useMutation({
    mutationFn: (data: typeof formData) => apiRequest('POST', '/api/contact', data),
    onSuccess: () => {
      toast({
        title: "Message envoyé",
        description: "Nous vous répondrons dans les plus brefs délais.",
      });
      setFormData({ prenom: '', nom: '', email: '', sujet: '', message: '' });
      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi du message.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.prenom || !formData.nom || !formData.email || !formData.sujet || !formData.message) {
      toast({
        title: "Champs manquants",
        description: "Veuillez remplir tous les champs.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Localisation",
      detail: "Food Truck Mobile - Paris",
      bgColor: "bg-[hsl(0_85%_55%)]"
    },
    {
      icon: Mail,
      title: "Email",
      detail: "contact@afrikamaki.com",
      bgColor: "bg-[hsl(50_100%_60%)]"
    },
    {
      icon: Clock,
      title: "Horaires",
      detail: "Mar-Dim: 11h30-22h30",
      bgColor: "bg-[hsl(120_70%_40%)]"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6" data-testid="contact-title">
              Contactez-Nous
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="contact-description">
              Prêt à découvrir l'univers Afrikamaki ? Nous sommes là pour vous
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-8">
                Restons en Contact
              </h3>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-4" data-testid={`contact-info-${index}`}>
                    <div className={`w-12 h-12 ${info.bgColor} rounded-full flex items-center justify-center`}>
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{info.title}</h4>
                      <p className="text-muted-foreground">{info.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Suivez-nous</h4>
                <div className="flex space-x-4">
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-[#E4405F] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                    data-testid="social-instagram-contact"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-[#000000] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                    data-testid="social-tiktok-contact"
                  >
                    <FaTiktok className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                    data-testid="social-facebook-contact"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-background rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
                Envoyez-nous un Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="prenom">Prénom</Label>
                    <Input
                      id="prenom"
                      value={formData.prenom}
                      onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                      data-testid="input-prenom"
                    />
                  </div>
                  <div>
                    <Label htmlFor="nom">Nom</Label>
                    <Input
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      data-testid="input-nom"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    data-testid="input-email"
                  />
                </div>
                
                <div>
                  <Label htmlFor="sujet">Sujet</Label>
                  <Select value={formData.sujet} onValueChange={(value) => setFormData({ ...formData, sujet: value })}>
                    <SelectTrigger data-testid="select-sujet">
                      <SelectValue placeholder="Sélectionnez un sujet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">Demande générale</SelectItem>
                      <SelectItem value="commande">Commande événement</SelectItem>
                      <SelectItem value="partenariat">Partenariat</SelectItem>
                      <SelectItem value="presse">Presse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="resize-none"
                    data-testid="textarea-message"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg font-semibold transition-all transform hover:scale-[1.02] shadow-lg"
                  disabled={contactMutation.isPending}
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? (
                    "Envoi en cours..."
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Envoyer le Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
