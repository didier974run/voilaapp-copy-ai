import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown } from "lucide-react";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: string;
}

const SubscriptionModal = ({ isOpen, onClose, currentPlan }: SubscriptionModalProps) => {
  const plans = [
    {
      name: "Starter",
      price: "£399",
      period: "/month",
      features: [
        "4 Standard property videos per month",
        "Basic editing and transitions",
        "Licensed music selection",
        "48-hour delivery",
        "1 revision per video"
      ],
      popular: false
    },
    {
      name: "Growth",
      price: "£699", 
      period: "/month",
      features: [
        "4 Premium videos per month",
        "Advanced editing and transitions",
        "AI voiceover included",
        "Licensed music selection",
        "48-hour delivery",
        "2 revisions per video",
        "Priority support"
      ],
      popular: true
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">Upgrade Your Plan</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-6 border rounded-lg ${
                plan.popular 
                  ? 'border-trueview-green shadow-lg shadow-trueview-green/20' 
                  : 'border-border'
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-trueview-green">
                  Most Popular
                </Badge>
              )}
              
              <div className="text-center mb-4">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-trueview-green">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-trueview-green mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-trueview-green to-trueview-purple text-white' 
                    : 'bg-trueview-green text-white hover:bg-trueview-green/90'
                }`}
              >
                <Crown className="w-4 h-4 mr-2" />
                Choose {plan.name}
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubscriptionModal;