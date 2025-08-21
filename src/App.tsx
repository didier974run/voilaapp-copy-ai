import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import SellSmarter from "./pages/SellSmarter";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import TrialDashboard from "./pages/TrialDashboard";
import SubscriberDashboard from "./pages/SubscriberDashboard";
import ComprehensiveDashboard from "./pages/ComprehensiveDashboard";
import CreateVideo from "./pages/CreateVideo";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Success from "./pages/Success";
import SubscriptionManagement from "./pages/SubscriptionManagement";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import TermsOfService from "./pages/TermsOfService";
import AdminVideoUpload from './pages/AdminVideoUpload';
import Profile from './pages/Profile';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ComingSoon />} />
            <Route path="/sell-smarter" element={<SellSmarter />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/success" element={<Success />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/subscription" element={
              <ProtectedRoute>
                <SubscriptionManagement />
              </ProtectedRoute>
            } />
            <Route path="/create-video" element={
              <ProtectedRoute>
                <CreateVideo />
              </ProtectedRoute>
            } />
            <Route path="/trial-dashboard" element={
              <ProtectedRoute>
                <TrialDashboard />
              </ProtectedRoute>
            } />
            <Route path="/subscriber-dashboard" element={
              <ProtectedRoute>
                <SubscriberDashboard />
              </ProtectedRoute>
            } />
            <Route path="/comprehensive-dashboard" element={
              <ProtectedRoute>
                <ComprehensiveDashboard />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/admin/upload-video" element={
              <ProtectedRoute>
                <AdminVideoUpload />
              </ProtectedRoute>
            } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;