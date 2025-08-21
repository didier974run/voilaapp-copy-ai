import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star, Flame, Rocket } from "lucide-react";
import { StarBorder } from "@/components/ui/star-border";
import { stripeConfig } from "@/stripe-config";
import { createCheckoutSession } from "@/lib/stripe";
import { toast } from "@/components/ui/sonner";
import { useAuth } from "@/components/auth/AuthProvider";
import { useNavigate } from "react-router-dom";

const ProPlans = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Filter for subscription products only
  const subscriptionProducts = stripeConfig.products.filter(product => product.mode === 'subscription');

  const plans = [
    {
      ...subscriptionProducts.find(p => p.name === 'Starter Plan')!,
      icon: <Star className="w-6 h-6 text-yellow-500" />,
      buttonText: "Choose this Plan",
      popular: false,
      buttonStyle: "solid-green"
    },
    {
      ...subscriptionProducts.find(p => p.name === 'Growth Plan')!,
      icon: <Flame className="w-6 h-6 text-orange-500" />,
      buttonText: "Choose this Plan",
      popular: true,
      buttonStyle: "default"
    },
    {
      name: "Agency Plan",
      icon: <Rocket className="w-6 h-6 text-purple-500" />,
      price: "Custom pricing",
      period: "(15+ videos/month)",
      features: [
        "Deluxe-level cinematic video production",
        "Comprehensive editing and branding",
        "AI voiceover + character implementation",
        "Social-media optimized formats",
        "Up to 3 revisions per video",
        "White-labeled client delivery pages",
        "Dedicated account/project manager",
        "Fully branded for your agency"
      ],
      buttonText: "Contact",
      popular: false,
      buttonStyle: "outline",
      priceId: null
    }
  ];

  const handlePlanAction = async (plan: any) => {
    if (plan.name === "Agency Plan") {
      navigate("/contact");
      return;
    }

    if (!user) {
      navigate('/login');
      return;
    }

    if (!plan.priceId) return;

    setLoading(plan.priceId);
    
    try {
      const url = await createCheckoutSession(plan.priceId, 'subscription');
      window.location.href = url;
    } catch (error: any) {
      toast.error(error.message || 'Failed to create checkout session');
    } finally {
      setLoading(null);
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Voila Pro Plans</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            For agents and agencies who want cinematic videos delivered on autopilot.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-trueview-green shadow-lg shadow-trueview-green/20 scale-105' : ''} hover:shadow-lg transition-all duration-300`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-trueview-green text-white px-6 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="flex items-center justify-center gap-3 mb-4">
                  {plan.icon}
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                </div>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-trueview-green">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-trueview-green mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <StarBorder
                  className="w-full"
                  color={plan.popular 
                    ? "hsl(var(--trueview-green))" 
                    : plan.buttonStyle === "solid-green" 
                      ? "hsl(var(--trueview-green))" 
                      : plan.buttonStyle === "outline" 
                        ? "hsl(var(--trueview-green))" 
                        : "hsl(var(--trueview-green))"
                  }
                  speed="5s"
                  onClick={() => handlePlanAction(plan)}
                >
                  <div className={`w-full text-center ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-trueview-green to-trueview-purple text-white' 
                      : plan.buttonStyle === "solid-green" 
                        ? 'bg-trueview-green text-white hover:bg-trueview-green/90' 
                        : plan.buttonStyle === "outline" 
                          ? 'border-trueview-green text-trueview-green hover:bg-trueview-green hover:text-white' 
                          : 'bg-trueview-green text-white hover:bg-trueview-green/90'
                  } transition-colors duration-300 rounded-[20px] py-3 px-6`}>
                    {loading === plan.priceId ? 'Loading...' : plan.buttonText}
                  </div>
                </StarBorder>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProPlans;