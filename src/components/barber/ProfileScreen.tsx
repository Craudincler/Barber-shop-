import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Mail, 
  Phone, 
  Bell, 
  CreditCard, 
  History, 
  Settings, 
  LogOut,
  Calendar,
  MapPin
} from "lucide-react";

interface ProfileScreenProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function ProfileScreen({ onNavigate, onLogout }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({
    appointments: true,
    promotions: true,
    loyalty: false,
  });

  const userInfo = {
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 99999-9999",
    joinDate: "Janeiro 2024",
    totalAppointments: 24,
    favoriteBarber: "Carlos Silva",
  };

  const recentAppointments = [
    { 
      date: "15/11/2024", 
      service: "Combo Corte + Barba", 
      barber: "Carlos Silva", 
      price: 50
    },
    { 
      date: "28/10/2024", 
      service: "Corte de Cabelo", 
      barber: "João Santos", 
      price: 35
    },
    { 
      date: "12/10/2024", 
      service: "Barba", 
      barber: "Carlos Silva", 
      price: 25
    },
  ];

  const paymentMethods = [
    { id: "1", type: "Cartão", last4: "4532", brand: "Visa" },
    { id: "2", type: "PIX", identifier: "joao.silva@email.com" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:ml-64">
      <div className="sticky top-0 z-30 bg-background/90 backdrop-blur-lg border-b border-border">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Meu Perfil</h1>
              <p className="text-muted-foreground">Gerencie suas informações</p>
            </div>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
            >
              {isEditing ? "Cancelar" : "Editar"}
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* User Info */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-foreground">{userInfo.name}</CardTitle>
                <CardDescription>Cliente desde {userInfo.joinDate}</CardDescription>
                <div className="flex items-center gap-4 mt-2">
                  <Badge variant="secondary">{userInfo.totalAppointments} agendamentos</Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    defaultValue={userInfo.name}
                    disabled={!isEditing}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    defaultValue={userInfo.email}
                    disabled={!isEditing}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    defaultValue={userInfo.phone}
                    disabled={!isEditing}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
            
            {isEditing && (
              <Button className="w-full bg-gradient-primary hover:opacity-90 transition-smooth">
                Salvar Alterações
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <Calendar className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-lg font-semibold text-foreground">{userInfo.totalAppointments}</div>
              <div className="text-sm text-muted-foreground">Agendamentos</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <MapPin className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-lg font-semibold text-foreground">3</div>
              <div className="text-sm text-muted-foreground">Barbearias</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Appointments */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <History className="w-5 h-5" />
              Histórico Recente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((appointment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{appointment.service}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.barber} • {appointment.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">R$ {appointment.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <CreditCard className="w-5 h-5" />
              Métodos de Pagamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div key={method.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">
                        {method.type} {method.brand && `• ${method.brand}`}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {method.last4 ? `**** ${method.last4}` : method.identifier}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                Adicionar Método
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Bell className="w-5 h-5" />
              Notificações
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Lembretes de agendamento</p>
                <p className="text-sm text-muted-foreground">Receba notificações 1 hora antes</p>
              </div>
              <Switch 
                checked={notifications.appointments}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, appointments: checked }))
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Promoções</p>
                <p className="text-sm text-muted-foreground">Ofertas especiais e descontos</p>
              </div>
              <Switch 
                checked={notifications.promotions}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, promotions: checked }))
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Programa de fidelidade</p>
                <p className="text-sm text-muted-foreground">Pontos e recompensas</p>
              </div>
              <Switch 
                checked={notifications.loyalty}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, loyalty: checked }))
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Settings & Logout */}
        <Card className="bg-gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Settings className="w-5 h-5" />
              Configurações
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-2" />
              Configurações Gerais
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Bell className="w-4 h-4 mr-2" />
              Preferências de Notificação
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <CreditCard className="w-4 h-4 mr-2" />
              Configurar Pagamentos
            </Button>
            
            <Separator />
            
            <Button 
              onClick={onLogout}
              variant="destructive" 
              className="w-full justify-start"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair da Conta
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}