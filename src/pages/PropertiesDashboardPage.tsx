import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import PropertiesDashboard from "@/components/PropertiesDashboard";

const PropertiesDashboardPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const authToken = localStorage.getItem('voila_auth_token');
    
    if (!authToken) {
      navigate('/');
      return;
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <PropertiesDashboard />
        </div>
      </div>
    </div>
  );
};

export default PropertiesDashboardPage;