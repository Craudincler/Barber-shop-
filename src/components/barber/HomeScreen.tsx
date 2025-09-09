import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Clock, Percent, Scissors } from "lucide-react";
import heroImage from "@/assets/barber-hero.jpg";

interface Barbershop {
  id: string;
  name: string;
  distance: string;
  image: string;
  services: string[];
  promotion?: string;
  isFavorite: boolean;
}

interface HomeScreenProps {
  onNavigate: (page: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const barbershops: Barbershop[] = [
    {
      id: "1",
      name: "Barbearia Premium",
      distance: "800m",
      image: heroImage,
      services: ["Corte", "Barba", "Combo"],
      promotion: "20% OFF primeira visita",
      isFavorite: false,
    },
    {
      id: "2",
      name: "Classic Cuts",
      distance: "1.2km",
      image: heroImage,
      services: ["Corte", "Barba", "Sobrancelha"],
      isFavorite: false,
    },
    {
      id: "3",
      name: "Modern Style",
      distance: "2.1km",
      image: heroImage,
      services: ["Corte", "Barba", "Combo", "Massagem"],
      promotion: "Combo corte + barba por R$ 45",
      isFavorite: false,
    },
  ];

  const toggleFavorite = (shopId: string) => {
    setFavorites(prev => 
      prev.includes(shopId) 
        ? prev.filter(id => id !== shopId)
        : [...prev, shopId]
    );
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:ml-64">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background/90 backdrop-blur-lg border-b border-border">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Olá, João!</h1>
              <p className="text-muted-foreground">Encontre sua barbearia ideal</p>
            </div>
            <Button 
              onClick={() => onNavigate('booking')}
              className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow"
            >
              <Scissors className="w-4 h-4 mr-2" />
              Agendar
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">1,250</div>
              <div className="text-sm text-muted-foreground">Pontos</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">Ouro</div>
              <div className="text-sm text-muted-foreground">Nível</div>
            </CardContent>
          </Card>
        </div>

        {/* Promotions */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Promoções Ativas</h2>
          <Card className="bg-gradient-primary border-0 text-primary-foreground">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Percent className="w-8 h-8" />
                <div>
                  <h3 className="font-semibold">Super Desconto!</h3>
                  <p className="text-sm opacity-90">30% OFF em todos os combos hoje</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Barbershops */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Barbearias Próximas</h2>
          <div className="space-y-4">
            {barbershops.map((shop) => (
              <Card key={shop.id} className="bg-gradient-card border-border/50 hover:shadow-glow transition-smooth">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={shop.image} 
                      alt={shop.name}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(shop.id)}
                      className="absolute top-2 right-2 bg-background/80 hover:bg-background/90"
                    >
                      <Heart 
                        className={`w-4 h-4 ${
                          favorites.includes(shop.id) 
                            ? 'fill-red-500 text-red-500' 
                            : 'text-muted-foreground'
                        }`} 
                      />
                    </Button>
                    {shop.promotion && (
                      <Badge className="absolute bottom-2 left-2 bg-primary text-primary-foreground">
                        {shop.promotion}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="mb-2">
                      <h3 className="font-semibold text-foreground">{shop.name}</h3>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {shop.distance}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Aberto
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {shop.services.map((service) => (
                        <Badge key={service} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                    
                    <Button 
                      onClick={() => onNavigate('booking')}
                      className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                    >
                      Agendar Agora
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}