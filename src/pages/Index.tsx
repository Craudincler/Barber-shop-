import { useState } from "react";
import { LoginScreen } from "@/components/barber/LoginScreen";
import { HomeScreen } from "@/components/barber/HomeScreen";
import { BookingScreen } from "@/components/barber/BookingScreen";
import { LoyaltyScreen } from "@/components/barber/LoyaltyScreen";
import { ProfileScreen } from "@/components/barber/ProfileScreen";
import { Navigation } from "@/components/ui/navigation";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<'client' | 'admin' | null>(null);
  const [currentPage, setCurrentPage] = useState("home");

  const handleLogin = (type: 'client' | 'admin') => {
    setUserType(type);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setCurrentPage("home");
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <HomeScreen onNavigate={handlePageChange} />;
      case "booking":
        return <BookingScreen onNavigate={handlePageChange} />;
      case "loyalty":
        return <LoyaltyScreen onNavigate={handlePageChange} />;
      case "profile":
        return <ProfileScreen onNavigate={handlePageChange} onLogout={handleLogout} />;
      default:
        return <HomeScreen onNavigate={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentPage()}
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
    </div>
  );
};

export default Index;
