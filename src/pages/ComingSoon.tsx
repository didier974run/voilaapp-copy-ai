import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { toast } from "@/components/ui/sonner";
import { Spotlight } from "@/components/ui/spotlight";
import { FluidParticles } from "@/components/ui/fluid-particle";

const ComingSoon = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i)) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Thank you! We'll notify you when we launch");
      setEmail("");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <FluidParticles
          particleDensity={150}
          particleSize={1.5}
          particleColor="rgba(147, 197, 114, 0.3)"
          activeColor="rgba(147, 197, 114, 0.8)"
          maxBlastRadius={200}
          hoverDelay={500}
          interactionDistance={80}
        />
      </div>
      <div className="absolute inset-0 gradient-hero opacity-10 z-1"></div>
      
      {/* Spotlight effect */}
      <Spotlight
        className="top-10 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Logo */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="mx-auto mb-8 w-32 h-32 md:w-40 md:h-40 relative"
          >
            <img 
              src="/lovable-uploads/fcd38ab2-4095-45f1-8b6d-d5c4b158cc08.png" 
              alt="Voila Logo" 
              className="w-full h-full object-contain animate-float" 
            />
          </motion.div>

          {/* Coming Soon text */}
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent"
          >
            Coming Soon
          </motion.h1>
          
          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            We're working hard to bring you an amazing experience. Our AI-powered property video creation platform is almost ready!
          </motion.p>

          {/* Email notification form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            onSubmit={handleSubmit}
            className="max-w-md mx-auto"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Be the first to know when we launch. Sign up for updates:
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-grow"
                required
              />
              <Button 
                type="submit" 
                className="bg-gradient-to-r from-trueview-green to-trueview-purple text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Notify Me"}
              </Button>
            </div>
          </motion.form>

          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-12 flex justify-center space-x-6"
          >
            <a href="https://www.linkedin.com/company/voilaapp/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-trueview-green transition-colors">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/voilarealty/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-trueview-green transition-colors">
              Instagram
            </a>
            <a href="https://www.youtube.com/@Voila-f1k" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-trueview-green transition-colors">
              YouTube
            </a>
          </motion.div>
          
          {/* Home button */}
        </motion.div>
      </div>
      
      {/* Footer */}
      <div className="relative z-10 text-center py-6 text-sm text-muted-foreground">
        <p>© 2025 Voila. All rights reserved.</p>
      </div>
    </div>
  );
};

export default ComingSoon;