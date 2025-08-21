import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Check, Tag, Percent } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import EnhancedPaymentModal from "./EnhancedPaymentModal";

interface SubscriptionPlansModalProps {
  isOpen: boolean;
  onClose: () => void;
  userInfo: {
    fullName: string;
    email: string;
    phone: string;
    company?: string;
    propertyUrl?: string;
  };
  onSubscriptionSuccess: (subscriptionData: any) => void;
}

const SubscriptionPlansModal = ({ isOpen, onClose, userInfo, onSubscriptionSuccess }: SubscriptionPlansModalProps) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<any>(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  // Predefined promo codes
  const promoCodes = {
    'WELCOME10': { discount: 10, type: 'percentage', description: '10% off your first order' },
    'SAVE20': { discount: 20, type: 'percentage', description: '20% off limited time' },
    'NEWCLIENT': { discount: 15, type: 'percentage', description: '15% off for new clients' },
    'FIRST50': { discount: 50, type: 'fixed', description: '£50 off your first video' },
    'AGENT25': { discount: 25, type: 'fixed', description: '£25 off for real estate agents' }
  };

  const plans = [
    {
      name: "Standard",
      price: "£200",
      period: "/video",
      features: [
        "60-90 second property video",
        "Basic editing and transitions",
        "Licensed music selection",
        "Property details text overlay",
        "48-hour delivery",
        "One revision included"
      ],
      popular: false
    },
    {
      name: "Premium",
      price: "£300",
      period: "/video",
      features: [
        "60-90 second enhanced video",
        "Advanced editing and transitions",
        "Licensed music selection",
        "AI voice over",
        "48-hour delivery",
        "Two revisions included"
      ],
      popular: true
    },
    {
      name: "Deluxe",
      price: "£800",
      period: "/video",
      features: [
        "Comprehensive property video",
        "AI voice over",
        "Character implementation",
        "Licensed music selection",
        "Advanced animations and branding",
        "Social media optimized versions",
        "Three revisions included"
      ],
      popular: false
    }
  ];

  const calculateDiscountedPrice = (originalPrice: string) => {
    const price = parseFloat(originalPrice.replace('£', ''));
    
    if (!appliedPromo) return price;
    
    if (appliedPromo.type === 'percentage') {
      return price - (price * appliedPromo.discount / 100);
    } else {
      return Math.max(0, price - appliedPromo.discount);
    }
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      toast.error("Please enter a promo code");
      return;
    }

    setIsApplyingPromo(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const upperPromoCode = promoCode.toUpperCase();
    const promo = promoCodes[upperPromoCode as keyof typeof promoCodes];
    
    if (promo) {
      setAppliedPromo({ code: upperPromoCode, ...promo });
      toast.success(`Promo code applied! ${promo.description}`);
    } else {
      toast.error("Invalid promo code. Please try again.");
    }
    
    setIsApplyingPromo(false);
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
    toast.info("Promo code removed");
  };

  const handlePlanSelect = (plan: any) => {
    // Apply promo discount to the selected plan
    const discountedPrice = calculateDiscountedPrice(plan.price);
    const planWithPromo = {
      ...plan,
      originalPrice: plan.price,
      price: `£${discountedPrice.toFixed(2)}`,
      appliedPromo
    };
    
    setSelectedPlan(planWithPromo);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = (paymentData: any) => {
    const subscriptionData = {
      ...paymentData,
      userInfo,
      subscriptionDate: new Date().toISOString(),
      status: 'active',
      nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    onSubscriptionSuccess(subscriptionData);
    setIsPaymentOpen(false);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-3xl text-center font-bold">
              Choose Your Plan
            </DialogTitle>
            <p className="text-center text-muted-foreground">
              Select the perfect plan for your property marketing needs
            </p>
          </DialogHeader>

          {/* Promo Code Section */}
          <div className="bg-gradient-to-r from-trueview-green/5 to-trueview-purple/5 p-6 rounded-lg border border-trueview-green/20 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-5 h-5 text-trueview-green" />
              <h3 className="text-lg font-semibold">Have a Promo Code?</h3>
            </div>
            
            {!appliedPromo ? (
              <div className="space-y-3">
                <div className="flex gap-3 max-w-md">
                  <Input
                    placeholder="Enter promo code (e.g., WELCOME10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleApplyPromo}
                    disabled={isApplyingPromo || !promoCode.trim()}
                    className="bg-trueview-green text-white hover:bg-trueview-green/90"
                  >
                    {isApplyingPromo ? "..." : "Apply"}
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>💡 Try these codes: <span className="font-mono">WELCOME10</span>, <span className="font-mono">SAVE20</span>, <span className="font-mono">NEWCLIENT</span></p>
                </div>
              </div>
            ) : (
              <div className="bg-green-50 p-4 rounded-lg border border-green-200 max-w-md">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Percent className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-green-800">{appliedPromo.code}</span>
                    </div>
                    <p className="text-sm text-green-700">{appliedPromo.description}</p>
                  </div>
                  <Button
                    onClick={handleRemovePromo}
                    variant="ghost"
                    size="sm"
                    className="text-green-600 hover:text-green-800"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, index) => {
              const discountedPrice = calculateDiscountedPrice(plan.price);
              const originalPrice = parseFloat(plan.price.replace('£', ''));
              const savings = originalPrice - discountedPrice;
              
              return (
                <Card key={index} className={`relative ${plan.popular ? 'border-trueview-green shadow-lg shadow-trueview-green/20 scale-105' : ''} hover:shadow-lg transition-all duration-300`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-trueview-green text-white">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <div className="text-4xl font-bold text-trueview-green">
                        £{discountedPrice.toFixed(2)}
                      </div>
                      {appliedPromo && savings > 0 && (
                        <div className="text-lg text-muted-foreground line-through">
                          {plan.price}
                        </div>
                      )}
                      <span className="text-muted-foreground">{plan.period}</span>
                      
                      {appliedPromo && savings > 0 && (
                        <div className="mt-2">
                          <Badge className="bg-green-100 text-green-800">
                            Save £{savings.toFixed(2)}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="w-5 h-5 text-trueview-green mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full ${plan.popular 
                        ? 'bg-gradient-to-r from-trueview-green to-trueview-purple text-white hover:opacity-90' 
                        : 'border-trueview-green text-trueview-green hover:bg-trueview-green hover:text-white'
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => handlePlanSelect(plan)}
                    >
                      Choose {plan.name}
                      {appliedPromo && savings > 0 && (
                        <span className="ml-2 text-xs">
                          (Save £{savings.toFixed(2)})
                        </span>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {appliedPromo && (
            <div className="text-center mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-green-800 font-semibold">
                🎉 Great choice! You'll save money on any plan with code <span className="font-mono">{appliedPromo.code}</span>
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {selectedPlan && (
        <EnhancedPaymentModal
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          selectedPlan={selectedPlan}
          userInfo={userInfo}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </>
  );
};

export default SubscriptionPlansModal;