import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Clock, User, Scissors, Coffee, CreditCard, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
}
interface Professional {
  id: string;
  name: string;
  specialty: string;
}
interface BookingScreenProps {
  onNavigate: (page: string) => void;
}
type BookingStep = 'services' | 'professional' | 'date' | 'time' | 'extras' | 'summary';
export function BookingScreen({
  onNavigate
}: BookingScreenProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>('services');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedProfessional, setSelectedProfessional] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const services: Service[] = [{
    id: "1",
    name: "Corte de Cabelo",
    price: 35,
    duration: 30
  }, {
    id: "2",
    name: "Barba",
    price: 25,
    duration: 20
  }, {
    id: "3",
    name: "Combo Corte + Barba",
    price: 50,
    duration: 45
  }, {
    id: "4",
    name: "Sobrancelha",
    price: 15,
    duration: 15
  }];
  const professionals: Professional[] = [{
    id: "1",
    name: "Carlos Silva",
    specialty: "Cortes Modernos"
  }, {
    id: "2",
    name: "João Santos",
    specialty: "Barbas Clássicas"
  }, {
    id: "3",
    name: "Pedro Lima",
    specialty: "Cortes Tradicionais"
  }];
  const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
  const extras = [{
    id: "1",
    name: "Café Expresso",
    price: 0
  }, {
    id: "2",
    name: "Cerveja",
    price: 8
  }, {
    id: "3",
    name: "Massagem no Couro Cabeludo",
    price: 15
  }, {
    id: "4",
    name: "Tratamento Capilar",
    price: 25
  }];
  const recentBookings = [{
    date: "15/11/2024",
    service: "Combo Corte + Barba",
    professional: "Carlos Silva"
  }, {
    date: "28/10/2024",
    service: "Corte de Cabelo",
    professional: "João Santos"
  }, {
    date: "12/10/2024",
    service: "Barba",
    professional: "Carlos Silva"
  }];
  const steps: {
    id: BookingStep;
    title: string;
    description: string;
  }[] = [{
    id: 'services',
    title: 'Serviços',
    description: 'Escolha os serviços'
  }, {
    id: 'professional',
    title: 'Profissional',
    description: 'Selecione o profissional'
  }, {
    id: 'date',
    title: 'Data',
    description: 'Escolha a data'
  }, {
    id: 'time',
    title: 'Horário',
    description: 'Selecione o horário'
  }, {
    id: 'extras',
    title: 'Extras',
    description: 'Adicione extras'
  }, {
    id: 'summary',
    title: 'Resumo',
    description: 'Confirme o agendamento'
  }];
  const getCurrentStepIndex = () => steps.findIndex(step => step.id === currentStep);
  const getProgress = () => (getCurrentStepIndex() + 1) / steps.length * 100;
  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => prev.includes(serviceId) ? prev.filter(id => id !== serviceId) : [...prev, serviceId]);
  };
  const toggleExtra = (extraId: string) => {
    setSelectedExtras(prev => prev.includes(extraId) ? prev.filter(id => id !== extraId) : [...prev, extraId]);
  };
  const calculateTotal = () => {
    const servicesTotal = services.filter(service => selectedServices.includes(service.id)).reduce((total, service) => total + service.price, 0);
    const extrasTotal = extras.filter(extra => selectedExtras.includes(extra.id)).reduce((total, extra) => total + extra.price, 0);
    return servicesTotal + extrasTotal;
  };
  const canProceedToNext = () => {
    switch (currentStep) {
      case 'services':
        return selectedServices.length > 0;
      case 'professional':
        return selectedProfessional !== "";
      case 'date':
        return selectedDate !== undefined;
      case 'time':
        return selectedTime !== "";
      case 'extras':
        return true;
      // Extras são opcionais
      case 'summary':
        return true;
      default:
        return false;
    }
  };
  const handleNext = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    }
  };
  const handlePrevious = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id);
    }
  };
  const handleBooking = () => {
    // In a real app, this would save to Supabase and integrate with Stripe
    alert("Agendamento realizado com sucesso! Redirecionando para pagamento...");
  };
  const renderStepContent = () => {
    switch (currentStep) {
      case 'services':
        return <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Escolha os Serviços</h2>
              <p className="text-muted-foreground">Selecione um ou mais serviços que deseja</p>
            </div>
            
            {services.map(service => <div key={service.id} onClick={() => toggleService(service.id)} className={`p-4 rounded-lg border cursor-pointer transition-smooth ${selectedServices.includes(service.id) ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-foreground">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.duration} min</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">R$ {service.price}</p>
                  </div>
                </div>
              </div>)}
          </div>;
      case 'professional':
        return <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Escolha o Profissional</h2>
              <p className="text-muted-foreground">Selecione quem irá fazer o atendimento</p>
            </div>
            
            <div className="space-y-3">
              {professionals.map(professional => <div key={professional.id} onClick={() => setSelectedProfessional(professional.id)} className={`p-4 rounded-lg border cursor-pointer transition-smooth ${selectedProfessional === professional.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-foreground">{professional.name}</h3>
                      <p className="text-sm text-muted-foreground">{professional.specialty}</p>
                    </div>
                    <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                      {selectedProfessional === professional.id && <div className="w-2 h-2 bg-primary rounded-full" />}
                    </div>
                  </div>
                </div>)}
            </div>
          </div>;
      case 'date':
        return <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Escolha a Data</h2>
              <p className="text-muted-foreground">Selecione o dia do seu agendamento</p>
            </div>
            
            <div className="flex justify-center">
              <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border-0" disabled={date => date < new Date()} />
            </div>
          </div>;
      case 'time':
        return <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Escolha o Horário</h2>
              <p className="text-muted-foreground">Selecione o melhor horário para você</p>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map(time => <Button key={time} variant={selectedTime === time ? "default" : "outline"} onClick={() => setSelectedTime(time)} className="h-12">
                  {time}
                </Button>)}
            </div>
          </div>;
      case 'extras':
        return <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Cortesias e Extras</h2>
              <p className="text-muted-foreground">Adicione extras ao seu atendimento (opcional)</p>
            </div>
            
            {extras.map(extra => <div key={extra.id} onClick={() => toggleExtra(extra.id)} className={`p-4 rounded-lg border cursor-pointer transition-smooth ${selectedExtras.includes(extra.id) ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">{extra.name}</span>
                  <span className="text-primary font-semibold">
                    {extra.price === 0 ? 'Grátis' : `R$ ${extra.price}`}
                  </span>
                </div>
              </div>)}
            
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                Você pode pular esta etapa se não quiser adicionar extras
              </p>
            </div>
          </div>;
      case 'summary':
        const selectedServicesData = services.filter(s => selectedServices.includes(s.id));
        const selectedProfessionalData = professionals.find(p => p.id === selectedProfessional);
        const selectedExtrasData = extras.filter(e => selectedExtras.includes(e.id));
        return <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Resumo do Agendamento</h2>
              <p className="text-muted-foreground">Revise os detalhes antes de confirmar</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Serviços</h3>
                {selectedServicesData.map(service => <div key={service.id} className="flex justify-between">
                    <span>{service.name}</span>
                    <span>R$ {service.price}</span>
                  </div>)}
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Profissional</h3>
                <p>{selectedProfessionalData?.name} - {selectedProfessionalData?.specialty}</p>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Data e Horário</h3>
                <p>{selectedDate?.toLocaleDateString('pt-BR')} às {selectedTime}</p>
              </div>

              {selectedExtrasData.length > 0 && <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Extras</h3>
                  {selectedExtrasData.map(extra => <div key={extra.id} className="flex justify-between">
                      <span>{extra.name}</span>
                      <span>{extra.price === 0 ? 'Grátis' : `R$ ${extra.price}`}</span>
                    </div>)}
                </div>}

              <Separator />
              
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">R$ {calculateTotal()}</span>
              </div>
            </div>
          </div>;
      default:
        return null;
    }
  };
  return <div className="min-h-screen bg-background pb-20 md:ml-64">
      <div className="sticky top-0 z-30 bg-background/90 backdrop-blur-lg border-b border-border">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-foreground">Agendar Serviço</h1>
          <p className="text-muted-foreground">Siga os passos para fazer seu agendamento</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Recent Bookings - Only show on first step */}
        {currentStep === 'services' && <Card className="bg-gradient-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <CalendarIcon className="w-5 h-5" />
                Últimos Agendamentos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentBookings.map((booking, index) => <div key={index} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-foreground font-medium">{booking.service}</p>
                    <p className="text-muted-foreground">{booking.professional}</p>
                  </div>
                  <Badge variant="secondary">{booking.date}</Badge>
                </div>)}
            </CardContent>
          </Card>}

        {/* Progress and Steps */}
        

        {/* Step Content */}
        <Card className="bg-gradient-card border-border/50">
          <CardContent className="p-6">
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" disabled={currentStep === 'services'} className="flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Voltar
          </Button>

          {currentStep === 'summary' ? <Button onClick={handleBooking} className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Confirmar Agendamento
            </Button> : <Button onClick={handleNext} disabled={!canProceedToNext()} className="flex items-center gap-2">
              Próximo
              <ChevronRight className="w-4 h-4" />
            </Button>}
        </div>
      </div>
    </div>;
}