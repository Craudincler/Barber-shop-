import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, Calendar, Trophy, User, Menu, X } from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Início", icon: Home },
    { id: "booking", label: "Agendar", icon: Calendar },
    { id: "loyalty", label: "Fidelidade", icon: Trophy },
    { id: "profile", label: "Perfil", icon: User },
  ];

  return (
    <>
      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-t border-border md:hidden">
        <div className="flex justify-around items-center py-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant="ghost"
              size="sm"
              onClick={() => onPageChange(id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 h-auto ${
                currentPage === id 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={18} />
              <span className="text-xs">{label}</span>
            </Button>
          ))}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-card/50 backdrop-blur-lg border-r border-border flex-col z-40">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            BarberPro
          </h1>
        </div>
        
        <nav className="flex-1 px-4">
          {navItems.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant={currentPage === id ? "secondary" : "ghost"}
              onClick={() => onPageChange(id)}
              className="w-full justify-start mb-2 transition-smooth"
            >
              <Icon className="mr-3" size={18} />
              {label}
            </Button>
          ))}
        </nav>
      </aside>
    </>
  );
}