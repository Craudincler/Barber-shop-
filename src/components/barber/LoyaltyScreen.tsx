import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Gift, Zap, Crown, Award } from "lucide-react";

interface Reward {
  id: string;
  name: string;
  pointsCost: number;
  discount: number;
  description: string;
  type: 'percentage' | 'service' | 'product';
}

interface LoyaltyScreenProps {
  onNavigate: (page: string) => void;
}

export function LoyaltyScreen({ onNavigate }: LoyaltyScreenProps) {
  const [currentPoints, setCurrentPoints] = useState(1250);
  const [currentLevel, setCurrentLevel] = useState("Ouro");
  
  const levels = [
    { name: "Bronze", minPoints: 0, maxPoints: 499, color: "bg-amber-600", benefits: ["5% desconto"] },
    { name: "Prata", minPoints: 500, maxPoints: 999, color: "bg-gray-400", benefits: ["10% desconto", "Café grátis"] },
    { name: "Ouro", minPoints: 1000, maxPoints: 1999, color: "bg-yellow-500", benefits: ["15% desconto", "Bebida grátis", "Agendamento prioritário"] },
    { name: "Diamante", minPoints: 2000, maxPoints: Infinity, color: "bg-blue-500", benefits: ["20% desconto", "Todos os extras grátis", "Atendimento VIP"] },
  ];

  const rewards: Reward[] = [
    { id: "1", name: "5% de Desconto", pointsCost: 100, discount: 5, description: "Válido para qualquer serviço", type: "percentage" },
    { id: "2", name: "10% de Desconto", pointsCost: 200, discount: 10, description: "Válido para qualquer serviço", type: "percentage" },
    { id: "3", name: "Corte Grátis", pointsCost: 350, discount: 35, description: "Um corte de cabelo grátis", type: "service" },
    { id: "4", name: "15% de Desconto", pointsCost: 300, discount: 15, description: "Válido para qualquer serviço", type: "percentage" },
    { id: "5", name: "Combo Grátis", pointsCost: 500, discount: 50, description: "Corte + Barba grátis", type: "service" },
    { id: "6", name: "20% de Desconto", pointsCost: 400, discount: 20, description: "Válido para qualquer serviço", type: "percentage" },
  ];

  const recentActivity = [
    { date: "15/11/2024", action: "Agendamento realizado", points: 50 },
    { date: "28/10/2024", action: "Agendamento realizado", points: 50 },
    { date: "28/10/2024", action: "Indicação de amigo", points: 100 },
    { date: "12/10/2024", action: "Agendamento realizado", points: 50 },
    { date: "28/09/2024", action: "Compartilhamento nas redes", points: 15 },
  ];

  const getCurrentLevelInfo = () => {
    return levels.find(level => 
      currentPoints >= level.minPoints && currentPoints <= level.maxPoints
    ) || levels[0];
  };

  const getNextLevelInfo = () => {
    const currentLevelIndex = levels.findIndex(level => 
      currentPoints >= level.minPoints && currentPoints <= level.maxPoints
    );
    return levels[currentLevelIndex + 1] || null;
  };

  const getProgressToNextLevel = () => {
    const nextLevel = getNextLevelInfo();
    if (!nextLevel) return 100;
    
    const currentLevelInfo = getCurrentLevelInfo();
    const pointsInCurrentLevel = currentPoints - currentLevelInfo.minPoints;
    const pointsNeededForNextLevel = nextLevel.minPoints - currentLevelInfo.minPoints;
    
    return (pointsInCurrentLevel / pointsNeededForNextLevel) * 100;
  };

  const redeemReward = (reward: Reward) => {
    if (currentPoints >= reward.pointsCost) {
      setCurrentPoints(prev => prev - reward.pointsCost);
      alert(`Parabéns! Você resgatou: ${reward.name}`);
    }
  };

  const currentLevelInfo = getCurrentLevelInfo();
  const nextLevelInfo = getNextLevelInfo();
  const progressToNext = getProgressToNextLevel();

  return (
    <div className="min-h-screen bg-background pb-20 md:ml-64">
      <div className="sticky top-0 z-30 bg-background/90 backdrop-blur-lg border-b border-border">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-foreground">Programa de Fidelidade</h1>
          <p className="text-muted-foreground">Acumule pontos e ganhe recompensas</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Current Status */}
        <Card className="bg-gradient-primary border-0 text-primary-foreground">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center">
                <div className={`w-16 h-16 rounded-full ${currentLevelInfo.color} flex items-center justify-center shadow-glow`}>
                  {currentLevel === "Bronze" && <Award className="w-8 h-8 text-white" />}
                  {currentLevel === "Prata" && <Star className="w-8 h-8 text-white" />}
                  {currentLevel === "Ouro" && <Trophy className="w-8 h-8 text-white" />}
                  {currentLevel === "Diamante" && <Crown className="w-8 h-8 text-white" />}
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold">{currentLevel}</h2>
                <p className="text-3xl font-bold">{currentPoints.toLocaleString()} pontos</p>
              </div>
              
              {nextLevelInfo && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm opacity-90">
                    <span>Progresso para {nextLevelInfo.name}</span>
                    <span>{nextLevelInfo.minPoints - currentPoints} pontos restantes</span>
                  </div>
                  <Progress value={progressToNext} className="bg-primary-foreground/20" />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Level Benefits */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Zap className="w-5 h-5" />
              Benefícios do Nível {currentLevel}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {currentLevelInfo.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Available Rewards */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Gift className="w-5 h-5" />
              Recompensas Disponíveis
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Troque seus pontos por descontos e serviços
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-smooth"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{reward.name}</h3>
                    <p className="text-sm text-muted-foreground">{reward.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {reward.pointsCost} pontos
                      </Badge>
                      {reward.type === 'percentage' && (
                        <Badge variant="outline" className="text-xs">
                          {reward.discount}% OFF
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => redeemReward(reward)}
                    disabled={currentPoints < reward.pointsCost}
                    className="ml-4"
                    variant={currentPoints >= reward.pointsCost ? "default" : "secondary"}
                  >
                    {currentPoints >= reward.pointsCost ? "Resgatar" : "Insuficiente"}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Atividades Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.date}</p>
                  </div>
                  <Badge className="bg-primary text-primary-foreground">
                    +{activity.points} pts
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* How to Earn Points */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Como Ganhar Pontos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-foreground">Cada agendamento realizado</span>
                <Badge variant="secondary">+50 pontos</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground">Indicar um amigo</span>
                <Badge variant="secondary">+100 pontos</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground">Compartilhar nas redes sociais</span>
                <Badge variant="secondary">+15 pontos</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground">Check-in na barbearia</span>
                <Badge variant="secondary">+10 pontos</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}