import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { StarBorder } from "@/components/ui/star-border";
import { stripeConfig } from "@/stripe-config";
import { createCheckoutSession } from "@/lib/stripe";
import { toast } from "@/components/ui/sonner";
import { useAuth } from "@/components/auth/AuthProvider";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Filter for one-time payment products only
  const oneTimeProducts = stripeConfig.products.filter(product => product.mode === 'payment');

  // Reorder products: Standard, Premium, Deluxe
  const reorderedProducts = [
    oneTimeProducts.find(p => p.name === 'Standard'),
    oneTimeProducts.find(p => p.name === 'Premium'), 
    oneTimeProducts.find(p => p.name === 'Deluxe')
  ].filter(Boolean);

  const handlePurchase = async (priceId: string, productName: string) => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(priceId);
    
    try {
      const url = await createCheckoutSession(priceId, 'payment');
      window.location.href = url;
    } catch (error: any) {
      toast.error(error.message || 'Failed to create checkout session');
    } finally {
      setLoading(null);
    }
  };

  return (
    <section className="py-20 bg-card/50 backdrop-blur-sm" id="pricing">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Simple, Transparent <span className="bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent">Pricing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Affordable options for every property type
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reorderedProducts.map((product, index) => (
            <Card key={product.id} className={`relative border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 ${product.name === 'Premium' ? 'border-trueview-green shadow-lg shadow-trueview-green/20 scale-105' : ''}`}>
              {product.name === 'Premium' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-trueview-green to-trueview-purple text-white px-6 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">{product.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-trueview-green">{product.price}</span>
                </div>
                <p className="text-muted-foreground mt-2">per video</p>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-trueview-green mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <StarBorder
                  className="w-full"
                  color="hsl(var(--trueview-green))"
                  speed="4s"
                  onClick={() => handlePurchase(product.priceId, product.name)}
                >
                  <div className={`w-full text-center ${product.name === 'Premium'
                    ? 'bg-gradient-to-r from-trueview-green to-trueview-purple text-white' 
                    : 'border-trueview-green text-trueview-green hover:bg-trueview-green hover:text-white'
                  } transition-colors duration-300 rounded-[20px] py-3 px-6`}>
                    {loading === product.priceId ? 'Loading...' : `Choose ${product.name}`}
                  </div>
                </StarBorder>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="text-trueview-green hover:underline ml-1">
            Need a custom plan?
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;