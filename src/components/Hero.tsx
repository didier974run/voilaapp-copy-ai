import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { FluidParticles } from "@/components/ui/fluid-particle";
import { TextRotate } from "@/components/ui/text-rotate";
import FreeTrialSignup from "./FreeTrialSignup";

const Hero = () => {
  const [isFreeTrialOpen, setIsFreeTrialOpen] = useState(false);

  const handleFreeTrialClick = () => {
    console.log("Free trial button clicked in Hero");
    setIsFreeTrialOpen(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fluid Particles Background */}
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

      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-10 z-1"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-trueview-green/20 rounded-full animate-float z-2"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-trueview-purple/20 rounded-full animate-float z-2" style={{
        animationDelay: '1s'
      }}></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-trueview-green/20 rounded-full animate-float z-2" style={{
        animationDelay: '2s'
      }}></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          {/* Large logo above the heading - Mobile optimized */}
          <div className="mb-6 sm:mb-8 px-4 sm:px-0 py-0 mx-auto max-w-xs sm:max-w-sm md:max-w-md lg:mx-[240px]">
            <img 
              alt="TrueView Realty Logo" 
              className="h-32 sm:h-40 md:h-48 lg:h-200 w-auto mx-auto mb-4 sm:mb-6" 
              src="/lovable-uploads/fcd38ab2-4095-45f1-8b6d-d5c4b158cc08.png" 
            />
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent px-4 sm:px-0">
            Cinematic Property Videos Without the High Cost
          </h1>
          
          <div className="mb-6 sm:mb-8 max-w-4xl mx-auto px-4 sm:px-0">
            <div className="text-base sm:text-lg md:text-xl text-muted-foreground mb-3 sm:mb-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span>One</span>
              <div className="bg-gradient-to-r from-trueview-green to-trueview-purple px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl">
                <TextRotate
                  texts={["Link", "Click", "Scene"]}
                  mainClassName="text-white font-bold text-base sm:text-lg md:text-xl"
                  staggerFrom="first"
                  initial={{ y: "120%", opacity: 0, scale: 0.8 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: "-120%", opacity: 0, scale: 0.8 }}
                  staggerDuration={0.08}
                  splitLevelClassName="overflow-hidden"
                  transition={{ 
                    type: "spring", 
                    damping: 20, 
                    stiffness: 200,
                    mass: 0.8
                  }}
                  rotationInterval={3000}
                  animatePresenceMode="wait"
                />
              </div>
            </div>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              AI-powered tours that sell properties faster — Voilà!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 px-4 sm:px-0">
            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-gradient-to-r from-trueview-green to-trueview-purple text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg hover:opacity-90 transition-opacity relative z-20"
              onClick={handleFreeTrialClick}
            >
              Start Your Free Trial
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg border-trueview-green text-trueview-green hover:bg-trueview-green hover:text-white"
            >
              Watch Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center px-4 sm:px-0">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-trueview-green mb-2">82%</div>
              <div className="text-sm sm:text-base text-muted-foreground">Prefer Video Listings</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-trueview-purple mb-2">0</div>
              <div className="text-sm sm:text-base text-muted-foreground">Upload</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-trueview-green mb-2">100%</div>
              <div className="text-sm sm:text-base text-muted-foreground">AI-Made No Filming Needed</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>

      <FreeTrialSignup 
        isOpen={isFreeTrialOpen} 
        onClose={() => setIsFreeTrialOpen(false)} 
      />
    </section>
  );
};

export default Hero;