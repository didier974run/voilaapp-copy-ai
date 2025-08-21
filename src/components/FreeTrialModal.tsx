import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/sonner";
import { useNavigate } from "react-router-dom";

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FreeTrialFormData {
  fullName: string;
  email: string;
  company?: string;
  propertyTitle: string;
  propertyUrl: string;
  acceptTerms: boolean;
}

const FreeTrialModal = ({ isOpen, onClose }: FreeTrialModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<FreeTrialFormData>();
  const acceptTerms = watch("acceptTerms");

  const onSubmit = async (data: FreeTrialFormData) => {
    if (!data.acceptTerms) {
      toast.error("Please accept the terms and conditions to continue");
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call to create user account
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store user data in localStorage (in real app, this would be handled by your backend)
      const userData = {
        id: Date.now().toString(),
        fullName: data.fullName,
        email: data.email,
        company: data.company,
        createdAt: new Date().toISOString(),
        plan: 'free-trial',
        videosUsed: 0,
        videosAvailable: 1,
        properties: [{
          id: Date.now().toString(),
          title: data.propertyTitle,
          url: data.propertyUrl,
          status: 'pending',
          createdAt: new Date().toISOString()
        }]
      };
      
      localStorage.setItem('voila_user', JSON.stringify(userData));
      localStorage.setItem('voila_auth_token', 'demo_token_' + Date.now());
      
      toast.success("You're all set! Your first video is on its way. 🎉");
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
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Start Your Free Trial
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Get your first property video absolutely free - no credit card required
          </p>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              {...register("fullName", { required: "Full name is required" })}
              placeholder="Enter your full name"
            />
            {errors.fullName && (
              <p className="text-sm text-red-500 mt-1">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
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
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="company">Company (Optional)</Label>
            <Input
              id="company"
              {...register("company")}
              placeholder="Your company or agency name"
            />
          </div>

          <div>
            <Label htmlFor="propertyTitle">Property Title *</Label>
            <Input
              id="propertyTitle"
              {...register("propertyTitle", { required: "Property title is required" })}
              placeholder="e.g., Modern 3-Bed House in Central London"
            />
            {errors.propertyTitle && (
              <p className="text-sm text-red-500 mt-1">{errors.propertyTitle.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="propertyUrl">Property Listing URL *</Label>
            <Input
              id="propertyUrl"
              type="url"
              {...register("propertyUrl", { 
                required: "Property URL is required",
                pattern: {
                  value: /^https?:\/\/.+/,
                  message: "Please enter a valid URL"
                }
              })}
              placeholder="https://example.com/property-listing"
            />
            {errors.propertyUrl && (
              <p className="text-sm text-red-500 mt-1">{errors.propertyUrl.message}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="acceptTerms"
              {...register("acceptTerms", { required: true })}
            />
            <Label htmlFor="acceptTerms" className="text-sm">
              I accept the{" "}
              <a href="#" className="text-trueview-green hover:underline">
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-trueview-green hover:underline">
                Privacy Policy
              </a>
            </Label>
          </div>
          {errors.acceptTerms && (
            <p className="text-sm text-red-500">Please accept the terms and conditions</p>
          )}

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-trueview-green to-trueview-purple text-white"
            disabled={isSubmitting || !acceptTerms}
          >
            {isSubmitting ? "Creating Your Account..." : "Start My Free Trial"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FreeTrialModal;