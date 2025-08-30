import { Calendar, ArrowRight } from 'lucide-react';
import teamBrainstormImage from '@assets/generated_images/Black_culinary_team_brainstorming_abb0508a.png';

export default function BlogSection() {
  const blogPosts = [
    {
      title: "Festival Culinaire Afro-Asiatique",
      excerpt: "Nous participons au premier festival dédié aux fusions culinaires afro-asiatiques à Paris.",
      date: "15 Décembre 2024",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Focus Ingrédient : Le Fonio",
      excerpt: "Découvrez comment nous intégrons cette céréale africaine ancestrale dans nos créations.",
      date: "10 Décembre 2024",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      title: "Dans les Coulisses d'Afrikamaki",
      excerpt: "Rencontrez notre équipe et découvrez les secrets de notre processus créatif.",
      date: "5 Décembre 2024",
      image: teamBrainstormImage
    }
  ];

  return (
    <section id="blog" className="py-20 bg-background pattern-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6" data-testid="blog-title">
              Actualités & Inspirations
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="blog-description">
              Suivez notre aventure culinaire et découvrez nos dernières créations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article 
                key={index} 
                className="bg-card rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow"
                data-testid={`blog-post-${index}`}
              >
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {post.excerpt}
                  </p>
                  <a href="#" className="text-primary hover:text-primary/80 font-medium inline-flex items-center">
                    Lire la suite <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
