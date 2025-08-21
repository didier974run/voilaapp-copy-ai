import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/sonner";
import { useNavigate } from "react-router-dom";
import { Gift, Tag, Percent } from "lucide-react";

interface FreeTrialSignupProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FreeTrialFormData {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  promoCode?: string;
}

const FreeTrialSignup = ({ isOpen, onClose }: FreeTrialSignupProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<any>(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm<FreeTrialFormData>();

  // Predefined promo codes for trial users
  const promoCodes = {
    'FREETRIAL': { discount: 0, type: 'trial_extension', description: 'Extended 21-day trial' },
    'WELCOME': { discount: 0, type: 'bonus_video', description: '1 bonus video included' },
    'NEWUSER': { discount: 15, type: 'future_discount', description: '15% off first paid plan' }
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

  const onSubmit = async (data: FreeTrialFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Determine trial benefits based on promo code
      let trialDays = 14;
      let videosAvailable = 1;
      let futureDiscount = null;
      
      if (appliedPromo) {
        switch (appliedPromo.type) {
          case 'trial_extension':
            trialDays = 21;
            break;
          case 'bonus_video':
            videosAvailable = 2;
            break;
          case 'future_discount':
            futureDiscount = appliedPromo.discount;
            break;
        }
      }
      
      // Create trial user data
      const trialUserData = {
        id: Date.now().toString(),
        ...data,
        createdAt: new Date().toISOString(),
        plan: 'free-trial',
        trialEndDate: new Date(Date.now() + trialDays * 24 * 60 * 60 * 1000).toISOString(),
        videosUsed: 0,
        videosAvailable,
        properties: [],
        subscriptionStatus: 'trial',
        appliedPromo,
        futureDiscount
      };
      
      localStorage.setItem('voila_user', JSON.stringify(trialUserData));
      localStorage.setItem('voila_auth_token', 'trial_token_' + Date.now());
      
      let successMessage = "Welcome to your free trial! 🎉";
      if (appliedPromo) {
        switch (appliedPromo.type) {
          case 'trial_extension':
            successMessage = "Welcome! You've got an extended 21-day trial! 🎉";
            break;
          case 'bonus_video':
            successMessage = "Welcome! You've got 2 free videos to try! 🎉";
            break;
          case 'future_discount':
            successMessage = "Welcome! You'll get 15% off your first paid plan! 🎉";
            break;
        }
      }
      
      toast.success(successMessage);
      onClose();
      navigate('/dashboard');
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-w-[95vw] mx-auto max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-trueview-green to-trueview-purple rounded-full flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            Start Your Free Trial
          </DialogTitle>
          <div className="text-center">
            <p className="text-base sm:text-lg font-semibold text-trueview-green mb-2">
              Free Trial - No Credit Card Required
            </p>
            <p className="text-sm sm:text-base text-muted-foreground">
              Get started with 1 free video and explore all features
            </p>
          </div>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 px-1">
          <div>
            <Label htmlFor="fullName" className="text-sm font-medium">Full Name *</Label>
            <Input
              id="fullName"
              {...register("fullName", { required: "Full name is required" })}
              placeholder="Enter your full name"
              className="mt-1"
            />
            {errors.fullName && (
              <p className="text-sm text-red-500 mt-1">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
            <Input
              id="email"
              type="email"
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address"
                }
              })}
              placeholder="Enter your email"
              className="mt-1"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone" className="text-sm font-medium">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone", { required: "Phone number is required" })}
              placeholder="Enter your phone number"
              className="mt-1"
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="company" className="text-sm font-medium">Company Name (Optional)</Label>
            <Input
              id="company"
              {...register("company")}
              placeholder="Your company or agency name"
              className="mt-1"
            />
          </div>

          {/* Promo Code Section */}
          <div className="border-t pt-4">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-trueview-green" />
              <Label className="text-sm font-semibold">Promo Code (Optional)</Label>
            </div>
            
            {!appliedPromo ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="flex-1 text-sm"
                  />
                  <Button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={isApplyingPromo || !promoCode.trim()}
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                  >
                    {isApplyingPromo ? "..." : "Apply"}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Try: FREETRIAL, WELCOME, NEWUSER
                </p>
              </div>
            ) : (
              <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Percent className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-green-800 text-sm">{appliedPromo.code}</span>
                    </div>
                    <p className="text-xs text-green-700">{appliedPromo.description}</p>
                  </div>
                  <Button
                    type="button"
                    onClick={handleRemovePromo}
                    variant="ghost"
                    size="sm"
                    className="text-green-600 hover:text-green-800 text-xs"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-trueview-green/10 p-4 rounded-lg">
            <h4 className="font-semibold text-trueview-green mb-2 text-sm">What's Included:</h4>
            <ul className="text-sm space-y-1">
              <li>• {appliedPromo?.type === 'bonus_video' ? '2 free property videos' : '1 free property video'}</li>
              <li>• {appliedPromo?.type === 'trial_extension' ? '21-day trial period' : '14-day trial period'}</li>
              <li>• Access to all features</li>
              <li>• No credit card required</li>
              {appliedPromo?.type === 'future_discount' && (
                <li className="text-green-600 font-semibold">• 15% off your first paid plan!</li>
              )}
            </ul>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-trueview-green to-trueview-purple text-white py-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Setting Up Your Trial..." : "Start Free Trial"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FreeTrialSignup;