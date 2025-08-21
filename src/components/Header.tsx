import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import FreeTrialSignup from "./FreeTrialSignup";
import { useAuth } from "./auth/AuthProvider";
import { toast } from "@/components/ui/sonner";

const Header = () => {
  const [isFreeTrialOpen, setIsFreeTrialOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();
  
  const isOnSellSmarterPage = location.pathname === '/sell-smarter';
  const isOnContactPage = location.pathname === '/contact';
  const isOnDashboard = location.pathname === '/dashboard';
  const isOnLoginPage = location.pathname === '/login';
  const isOnCreateVideoPage = location.pathname === '/create-video';
  const isNotOnHomePage = isOnSellSmarterPage || isOnContactPage || isOnDashboard || isOnLoginPage || isOnCreateVideoPage;

  // User is logged in if we have a user object from the auth context
  const isLoggedIn = !!user;

  const handleNavClick = (sectionId: string) => {
    if (isNotOnHomePage) {
      // If on any page other than home, navigate to home page with hash
      window.location.href = `/#${sectionId}`;
    } else {
      // If on home page, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("You have been logged out successfully");
      if (isOnDashboard || isOnCreateVideoPage) {
        window.location.href = '/';
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to sign out. Please try again.");
    }
  };

  const handleFreeTrialClick = () => {
    console.log("Free trial button clicked in Header");
    setIsFreeTrialOpen(true);
  };

  // Check if user has an active trial or subscription
  const hasActiveAccount = isLoggedIn;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3">
            <img alt="TrueView Realty Logo" className="h-10 w-auto" src="/lovable-uploads/4153ab8c-a3e6-47d8-9a51-d7fc9ae47d60.png" />
            <span className="text-xl font-bold text-foreground">Voila!</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            {!isOnDashboard && !isOnLoginPage && !isOnCreateVideoPage && (
              <>
                <button onClick={() => handleNavClick('features')} className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  Features
                </button>
                <button onClick={() => handleNavClick('pricing')} className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  Pricing
                </button>
                <button onClick={() => handleNavClick('portfolio')} className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  Portfolio
                </button>
                <Link to="/sell-smarter" className="text-muted-foreground hover:text-foreground transition-colors">
                  Sell Smarter
                </Link>
                <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
                <button onClick={() => handleNavClick('about')} className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  About
                </button>
              </>
            )}
            {(isOnDashboard || isOnLoginPage || isOnCreateVideoPage) && (
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
            )}
          </nav>
          
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <div className="hidden sm:flex items-center space-x-2">
                  {!isOnDashboard && !isOnCreateVideoPage && (
                    <Link to="/dashboard">
                      <Button variant="outline">
                        Dashboard
                      </Button>
                    </Link>
                  )}
                  <Link to="/subscription">
                    <Button variant="outline">
                      Subscription
                    </Button>
                  </Link>
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="hidden sm:flex"
                >
                  Log Out
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="outline" className="hidden sm:inline-flex">
                  Log In
                </Button>
              </Link>
            )}
            
            {/* Only show Start Free Trial button if user doesn't have an active account */}
            {!isOnLoginPage && !hasActiveAccount && (
              <>
                <Button 
                  className="bg-gradient-to-r from-trueview-green to-trueview-purple text-white hover:opacity-90 transition-opacity relative z-20"
                  onClick={handleFreeTrialClick}
                >
                  Start Free Trial
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <FreeTrialSignup 
        isOpen={isFreeTrialOpen} 
        onClose={() => setIsFreeTrialOpen(false)} 
      />
    </header>
  );
};

export default Header;