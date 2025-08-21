import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import FreeTrialSignup from "./FreeTrialSignup";

const FreeTrial = () => {
  const [isFreeTrialOpen, setIsFreeTrialOpen] = useState(false);

  const handleFreeTrialClick = () => {
    console.log("Free trial button clicked in FreeTrial section");
    setIsFreeTrialOpen(true);
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 bg-gradient-to-r from-trueview-green to-trueview-purple p-1 max-w-4xl mx-auto">
          <CardContent className="bg-background rounded-lg p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Listings?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of real estate professionals who are already creating stunning AI-powered video tours. 
              Start your free trial today – no credit card required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-trueview-green to-trueview-purple text-white px-8 py-4 text-lg hover:opacity-90 transition-opacity relative z-20"
                onClick={handleFreeTrialClick}
              >
                Start Your 14-Day Free Trial
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg"
              >
                Schedule Demo
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-muted-foreground">
              <div className="flex items-center justify-center">
                <span className="text-trueview-green mr-2">✓</span>
                No credit card required
              </div>
              <div className="flex items-center justify-center">
                <span className="text-trueview-green mr-2">✓</span>
                Full access to all features
              </div>
              <div className="flex items-center justify-center">
                <span className="text-trueview-green mr-2">✓</span>
                Cancel anytime
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <FreeTrialSignup 
        isOpen={isFreeTrialOpen} 
        onClose={() => setIsFreeTrialOpen(false)} 
      />
    </section>
  );
};

export default FreeTrial;