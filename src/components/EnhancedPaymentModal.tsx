import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/sonner";
import { CreditCard, Building2, Check, Shield, Lock, Star, Tag, Percent, Apple, Smartphone } from "lucide-react";
import ApplePayButton from "./ApplePayButton";
import GooglePayButton from "./GooglePayButton";

interface EnhancedPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: {
    name: string;
    price: string;
    features: string[];
  };
  userInfo: {
    fullName: string;
    email: string;
    phone: string;
    company?: string;
    propertyUrl?: string;
  };
  onPaymentSuccess: (paymentData: any) => void;
}

const EnhancedPaymentModal = ({ isOpen, onClose, selectedPlan, userInfo, onPaymentSuccess }: EnhancedPaymentModalProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<any>(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [isApplePayAvailable, setIsApplePayAvailable] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Check Apple Pay availability
  useEffect(() => {
    // Always show Apple Pay in Express Checkout for demo purposes
    // In production, you would check: window.ApplePaySession && ApplePaySession.canMakePayments()
    setIsApplePayAvailable(true);
  }, []);

  // Predefined promo codes
  const promoCodes = {
    'WELCOME10': { discount: 10, type: 'percentage', description: '10% off your first order' },
    'SAVE20': { discount: 20, type: 'percentage', description: '20% off limited time' },
    'NEWCLIENT': { discount: 15, type: 'percentage', description: '15% off for new clients' },
    'FIRST50': { discount: 50, type: 'fixed', description: '£50 off your first video' },
    'AGENT25': { discount: 25, type: 'fixed', description: '£25 off for real estate agents' }
  };

  const calculateDiscountedPrice = () => {
    const originalPrice = parseFloat(selectedPlan.price.replace('£', ''));
    
    if (!appliedPromo) return originalPrice;
    
    if (appliedPromo.type === 'percentage') {
      return originalPrice - (originalPrice * appliedPromo.discount / 100);
    } else {
      return Math.max(0, originalPrice - appliedPromo.discount);
    }
  };

  const getDiscountAmount = () => {
    const originalPrice = parseFloat(selectedPlan.price.replace('£', ''));
    const discountedPrice = calculateDiscountedPrice();
    return originalPrice - discountedPrice;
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

  const handleApplePayClick = async () => {
    setIsProcessing(true);
    
    try {
      // Check if Apple Pay is actually available
      if (window.ApplePaySession && ApplePaySession.canMakePayments()) {
        const paymentRequest = {
          countryCode: 'GB',
          currencyCode: 'GBP',
          supportedNetworks: ['visa', 'masterCard', 'amex', 'discover'],
          merchantCapabilities: ['supports3DS'],
          total: {
            label: `TrueView ${selectedPlan.name} Plan`,
            amount: finalPrice.toFixed(2),
            type: 'final' as const
          }
        };

        const session = new ApplePaySession(3, paymentRequest);

        session.onvalidatemerchant = async (event) => {
          setTimeout(() => {
            session.completeMerchantValidation({
              epochTimestamp: Date.now(),
              expiresAt: Date.now() + 300000,
              merchantSessionIdentifier: 'demo_session_' + Date.now(),
              nonce: 'demo_nonce',
              merchantIdentifier: 'merchant.com.trueview.demo',
              domainName: window.location.hostname,
              displayName: 'TrueView Realty',
              signature: 'demo_signature'
            });
          }, 500);
        };

        session.onpaymentauthorized = async (event) => {
          setTimeout(() => {
            const paymentData = {
              paymentMethod: 'applepay',
              transactionId: 'APPLE_EXPRESS_' + Date.now(),
              amount: `£${finalPrice.toFixed(2)}`,
              currency: 'GBP',
              status: 'completed',
              paymentDate: new Date().toISOString(),
              applePayToken: event.payment.token,
              billingContact: event.payment.billingContact
            };

            session.completePayment(ApplePaySession.STATUS_SUCCESS);
            handleApplePaySuccess(paymentData);
            toast.success("Payment successful with Apple Pay! 🍎");
          }, 1000);
        };

        session.onerror = (error) => {
          console.error('Apple Pay session error:', error);
          toast.error("Apple Pay encountered an error. Please try another payment method.");
        };

        session.begin();
      } else {
        // Fallback for demo purposes when Apple Pay is not available
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const paymentData = {
          paymentMethod: 'applepay',
          transactionId: 'APPLE_DEMO_' + Date.now(),
          amount: `£${finalPrice.toFixed(2)}`,
          currency: 'GBP',
          status: 'completed',
          paymentDate: new Date().toISOString(),
          note: 'Demo payment - Apple Pay not available on this device'
        };

        handleApplePaySuccess(paymentData);
        toast.success("Demo payment successful with Apple Pay! 🍎");
      }
    } catch (error) {
      console.error('Apple Pay error:', error);
      toast.error("Apple Pay is not available. Please use another payment method.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplePaySuccess = (paymentData: any) => {
    const completePaymentData = {
      ...paymentData,
      plan: selectedPlan,
      userInfo,
      originalPrice: selectedPlan.price,
      finalPrice: `£${calculateDiscountedPrice().toFixed(2)}`,
      promoCode: appliedPromo,
      discountAmount: appliedPromo ? `£${getDiscountAmount().toFixed(2)}` : null,
      paymentDate: new Date().toISOString(),
      status: 'completed'
    };
    
    onPaymentSuccess(completePaymentData);
    onClose();
  };

  const handleGooglePaySuccess = (paymentData: any) => {
    const completePaymentData = {
      ...paymentData,
      plan: selectedPlan,
      userInfo,
      originalPrice: selectedPlan.price,
      finalPrice: `£${calculateDiscountedPrice().toFixed(2)}`,
      promoCode: appliedPromo,
      discountAmount: appliedPromo ? `£${getDiscountAmount().toFixed(2)}` : null,
      paymentDate: new Date().toISOString(),
      status: 'completed'
    };
    
    onPaymentSuccess(completePaymentData);
    onClose();
  };

  const handleCardPayment = async (data: any) => {
    setIsProcessing(true);
    
    try {
      // Simulate card payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const paymentData = {
        ...data,
        paymentMethod: 'card',
        plan: selectedPlan,
        userInfo,
        originalPrice: selectedPlan.price,
        finalPrice: `£${calculateDiscountedPrice().toFixed(2)}`,
        promoCode: appliedPromo,
        discountAmount: appliedPromo ? `£${getDiscountAmount().toFixed(2)}` : null,
        transactionId: 'CARD_' + Date.now(),
        paymentDate: new Date().toISOString(),
        status: 'completed'
      };
      
      onPaymentSuccess(paymentData);
      toast.success("Payment successful! Welcome to your new plan! 🎉");
      onClose();
    } catch (error) {
      toast.error("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBankTransfer = () => {
    toast.info("Bank transfer instructions will be sent to your email");
    const paymentData = {
      paymentMethod: 'bank_transfer',
      plan: selectedPlan,
      userInfo,
      originalPrice: selectedPlan.price,
      finalPrice: `£${calculateDiscountedPrice().toFixed(2)}`,
      promoCode: appliedPromo,
      discountAmount: appliedPromo ? `£${getDiscountAmount().toFixed(2)}` : null,
      transactionId: 'BANK_' + Date.now(),
      paymentDate: new Date().toISOString(),
      status: 'pending'
    };
    
    onPaymentSuccess(paymentData);
    onClose();
  };

  const finalPrice = calculateDiscountedPrice();
  const discountAmount = getDiscountAmount();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center">
            Complete Your Subscription
          </DialogTitle>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Bank-level security • SSL encrypted • PCI compliant</span>
          </div>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Order Summary - Sticky Sidebar */}
          <div className="lg:col-span-2">
            <Card className="sticky top-4 border-2 border-trueview-green/20">
              <CardHeader className="bg-gradient-to-r from-trueview-green/5 to-trueview-purple/5">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Star className="w-5 h-5 text-trueview-green" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold">{selectedPlan.name} Plan</h3>
                  <div className="text-4xl font-bold text-trueview-green mt-2">
                    £{finalPrice.toFixed(2)}
                  </div>
                  {appliedPromo && (
                    <div className="text-sm text-muted-foreground line-through">
                      {selectedPlan.price}
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground">per video</p>
                </div>

                {/* Promo Code Section */}
                <div className="border-t border-b py-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-trueview-green" />
                    <span className="font-semibold">Promo Code</span>
                  </div>
                  
                  {!appliedPromo ? (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter promo code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                          className="flex-1"
                        />
                        <Button
                          onClick={handleApplyPromo}
                          disabled={isApplyingPromo || !promoCode.trim()}
                          variant="outline"
                          size="sm"
                        >
                          {isApplyingPromo ? "..." : "Apply"}
                        </Button>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <p>Try: WELCOME10, SAVE20, NEWCLIENT</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <Percent className="w-4 h-4 text-green-600" />
                            <span className="font-semibold text-green-800">{appliedPromo.code}</span>
                          </div>
                          <p className="text-xs text-green-700">{appliedPromo.description}</p>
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
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg">What's Included:</h4>
                  <ul className="space-y-2">
                    {selectedPlan.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <Check className="w-4 h-4 text-trueview-green mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>{selectedPlan.price}</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>-£{discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span>VAT (20%)</span>
                    <span className="text-green-600">Included</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold border-t pt-3">
                    <span>Total</span>
                    <span className="text-trueview-green">£{finalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 text-sm text-green-800 mb-2">
                    <Lock className="w-4 h-4" />
                    <span className="font-semibold">100% Secure Payment</span>
                  </div>
                  <p className="text-xs text-green-700">
                    Your payment is protected by 256-bit SSL encryption and processed by certified payment providers.
                  </p>
                </div>

                <div className="text-center text-xs text-muted-foreground">
                  <p>Money-back guarantee • Cancel anytime</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Methods */}
          <div className="lg:col-span-3 space-y-6">
            {/* EXPRESS CHECKOUT - FEATURED SECTION WITH APPLE PAY */}
            <Card className="border-4 border-black bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
              {/* Premium Badge */}
              <div className="absolute top-4 right-4">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold">
                  ⚡ EXPRESS
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl text-center flex items-center justify-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <Apple className="w-5 h-5 text-black" />
                  </div>
                  Express Checkout
                </CardTitle>
                <p className="text-center text-sm opacity-90">
                  Skip the forms - pay instantly with Touch ID, Face ID, or your device passcode
                </p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Apple Pay - Primary Featured Button */}
                <div className="space-y-3">
                  <div className="text-center">
                    <p className="text-sm opacity-75 mb-3">Recommended • Most Secure • Instant</p>
                  </div>
                  <Button
                    onClick={handleApplePayClick}
                    disabled={isProcessing}
                    className="w-full h-16 bg-white text-black hover:bg-gray-100 font-semibold text-lg rounded-xl shadow-lg transition-all duration-200 hover:scale-105"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-3">
                        <Apple className="w-8 h-8" />
                        <span className="text-xl">Pay</span>
                        <div className="text-right">
                          <div className="text-sm opacity-75">with</div>
                        </div>
                      </div>
                    )}
                  </Button>
                  
                  {appliedPromo && (
                    <div className="text-center text-sm bg-green-900/50 text-green-200 p-3 rounded-lg border border-green-700">
                      🎉 You're saving £{discountAmount.toFixed(2)} with code {appliedPromo.code}!
                    </div>
                  )}
                </div>

                {/* Google Pay - Secondary Option */}
                <div className="space-y-3">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-gray-600" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-black px-3 text-gray-400">or</span>
                    </div>
                  </div>
                  
                  <GooglePayButton
                    amount={`£${finalPrice.toFixed(2)}`}
                    label={`TrueView ${selectedPlan.name} Plan`}
                    onPaymentSuccess={handleGooglePaySuccess}
                    className="h-14 bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-300 rounded-xl font-semibold"
                  />
                </div>

                {/* Express Checkout Benefits */}
                <div className="grid grid-cols-3 gap-4 text-center text-xs">
                  <div className="space-y-1">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-green-400">Instant</p>
                  </div>
                  <div className="space-y-1">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-blue-400">Secure</p>
                  </div>
                  <div className="space-y-1">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-purple-400">Premium</p>
                  </div>
                </div>

                <div className="text-center text-xs opacity-75">
                  <p>✨ No forms to fill • No card details needed • Biometric authentication</p>
                </div>
              </CardContent>
            </Card>

            {/* Alternative Payment Methods */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm uppercase">
                <span className="bg-background px-4 text-muted-foreground font-medium">
                  Traditional Payment Methods
                </span>
              </div>
            </div>

            {/* Card Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Credit or Debit Card
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  We accept all major credit and debit cards
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(handleCardPayment)} className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      className="text-lg h-12"
                      {...register("cardNumber", { required: "Card number is required" })}
                    />
                    {errors.cardNumber && (
                      <p className="text-sm text-red-500 mt-1">{errors.cardNumber.message}</p>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        className="h-12"
                        {...register("expiry", { required: "Expiry date is required" })}
                      />
                      {errors.expiry && (
                        <p className="text-sm text-red-500 mt-1">{errors.expiry.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        className="h-12"
                        {...register("cvv", { required: "CVV is required" })}
                      />
                      {errors.cvv && (
                        <p className="text-sm text-red-500 mt-1">{errors.cvv.message}</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input
                      id="cardName"
                      placeholder="John Doe"
                      className="h-12"
                      {...register("cardName", { required: "Name on card is required" })}
                    />
                    {errors.cardName && (
                      <p className="text-sm text-red-500 mt-1">{errors.cardName.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-trueview-green to-trueview-purple text-white h-12 text-lg font-semibold"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing Payment...
                      </div>
                    ) : (
                      `Pay £${finalPrice.toFixed(2)} Securely`
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Bank Transfer */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Bank Transfer
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Pay directly from your bank account
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">How it works:</h4>
                    <ol className="text-sm text-blue-800 space-y-1">
                      <li>1. Click "Continue with Bank Transfer"</li>
                      <li>2. Receive payment instructions via email</li>
                      <li>3. Complete transfer using your online banking</li>
                      <li>4. Your subscription activates upon payment confirmation</li>
                    </ol>
                    {appliedPromo && (
                      <div className="mt-3 p-2 bg-green-100 rounded text-green-800 text-sm">
                        💰 Your discounted amount: £{finalPrice.toFixed(2)}
                      </div>
                    )}
                  </div>
                  
                  <Button
                    onClick={handleBankTransfer}
                    variant="outline"
                    className="w-full h-12 border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                  >
                    <Building2 className="w-5 h-5 mr-2" />
                    Continue with Bank Transfer
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Security & Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs text-muted-foreground">
              <div className="flex flex-col items-center gap-1">
                <Shield className="w-6 h-6 text-green-600" />
                <span>SSL Secured</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Lock className="w-6 h-6 text-green-600" />
                <span>PCI Compliant</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Check className="w-6 h-6 text-green-600" />
                <span>Money Back Guarantee</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Star className="w-6 h-6 text-green-600" />
                <span>Trusted by 1000+</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnhancedPaymentModal;