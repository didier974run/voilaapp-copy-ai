import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/sonner";
import { CreditCard, Smartphone, Building2, Check, Apple, Shield, Lock } from "lucide-react";

interface PaymentModalProps {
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

const PaymentModal = ({ isOpen, onClose, selectedPlan, userInfo, onPaymentSuccess }: PaymentModalProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("applepay");
  const [isApplePayAvailable, setIsApplePayAvailable] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Check Apple Pay availability
  useEffect(() => {
    if (window.ApplePaySession && ApplePaySession.canMakePayments()) {
      setIsApplePayAvailable(true);
    } else {
      // If Apple Pay not available, default to card
      setPaymentMethod("card");
    }
  }, []);

  const handleApplePayment = async () => {
    if (!window.ApplePaySession) {
      toast.error("Apple Pay is not supported on this device");
      return;
    }

    setIsProcessing(true);

    try {
      const paymentRequest = {
        countryCode: 'GB',
        currencyCode: 'GBP',
        supportedNetworks: ['visa', 'masterCard', 'amex'],
        merchantCapabilities: ['supports3DS'],
        total: {
          label: `TrueView ${selectedPlan.name} Plan`,
          amount: selectedPlan.price.replace('£', ''),
          type: 'final'
        },
        lineItems: [
          {
            label: `${selectedPlan.name} Plan`,
            amount: selectedPlan.price.replace('£', ''),
            type: 'final'
          }
        ]
      };

      const session = new ApplePaySession(3, paymentRequest);

      session.onvalidatemerchant = async (event) => {
        // In a real implementation, you would validate with your server
        // For demo purposes, we'll simulate success
        setTimeout(() => {
          session.completeMerchantValidation({});
        }, 1000);
      };

      session.onpaymentauthorized = async (event) => {
        // Process the payment with your payment processor
        // For demo purposes, we'll simulate success
        setTimeout(() => {
          const paymentData = {
            paymentMethod: 'applepay',
            plan: selectedPlan,
            userInfo,
            transactionId: 'APPLE_' + Date.now(),
            paymentDate: new Date().toISOString(),
            status: 'completed',
            applePayToken: event.payment.token
          };

          session.completePayment(ApplePaySession.STATUS_SUCCESS);
          onPaymentSuccess(paymentData);
          toast.success("Payment successful with Apple Pay! 🎉");
          onClose();
        }, 1500);
      };

      session.onerror = (error) => {
        console.error('Apple Pay error:', error);
        toast.error("Apple Pay payment failed. Please try another method.");
        session.abort();
      };

      session.begin();
    } catch (error) {
      console.error('Apple Pay error:', error);
      toast.error("Apple Pay is not available. Please use another payment method.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGooglePay = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate Google Pay processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const paymentData = {
        paymentMethod: 'googlepay',
        plan: selectedPlan,
        userInfo,
        transactionId: 'GOOGLE_' + Date.now(),
        paymentDate: new Date().toISOString(),
        status: 'completed'
      };
      
      onPaymentSuccess(paymentData);
      toast.success("Payment successful with Google Pay! 🎉");
      onClose();
    } catch (error) {
      toast.error("Google Pay payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const onSubmit = async (data: any) => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const paymentData = {
        ...data,
        plan: selectedPlan,
        userInfo,
        paymentMethod,
        transactionId: 'TXN_' + Date.now(),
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Complete Your Subscription
          </DialogTitle>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Secure payment powered by industry-leading encryption</span>
          </div>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{selectedPlan.name} Plan</span>
                  <span className="font-bold text-2xl text-trueview-green">{selectedPlan.price}</span>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {selectedPlan.features.slice(0, 5).map((feature, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <Check className="w-4 h-4 text-trueview-green mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>{selectedPlan.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>VAT (20%)</span>
                    <span>Included</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span className="text-trueview-green">{selectedPlan.price}</span>
                  </div>
                </div>

                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-green-800">
                    <Lock className="w-4 h-4" />
                    <span className="font-medium">Secure Payment</span>
                  </div>
                  <p className="text-xs text-green-700 mt-1">
                    Your payment information is encrypted and secure
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Methods */}
          <div className="space-y-6">
            {/* Apple Pay - Prominent Display */}
            {isApplePayAvailable && (
              <Card className="border-2 border-black bg-black text-white">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <Apple className="w-8 h-8" />
                      <span className="text-2xl font-medium">Pay</span>
                    </div>
                    <p className="text-sm opacity-90">
                      Pay securely with Touch ID, Face ID, or your device passcode
                    </p>
                    <Button
                      onClick={handleApplePayment}
                      disabled={isProcessing}
                      className="w-full bg-white text-black hover:bg-gray-100 font-medium py-3 rounded-lg"
                    >
                      {isProcessing ? (
                        "Processing..."
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <Apple className="w-5 h-5" />
                          <span>Pay with Apple Pay</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Alternative Payment Methods */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or pay with
                </span>
              </div>
            </div>

            <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="card" className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <span className="hidden sm:inline">Card</span>
                </TabsTrigger>
                <TabsTrigger value="googlepay" className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  <span className="hidden sm:inline">Google Pay</span>
                </TabsTrigger>
                <TabsTrigger value="bank" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Bank</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="card" className="space-y-4 mt-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      className="text-lg"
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
                      {...register("cardName", { required: "Name on card is required" })}
                    />
                    {errors.cardName && (
                      <p className="text-sm text-red-500 mt-1">{errors.cardName.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-trueview-green to-trueview-purple text-white py-3 text-lg"
                    disabled={isProcessing}
                  >
                    {isProcessing ? "Processing Payment..." : `Pay ${selectedPlan.price}`}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="googlepay" className="space-y-4 mt-6">
                <Card className="border-2 border-blue-200 bg-blue-50">
                  <CardContent className="p-6 text-center">
                    <div className="space-y-4">
                      <div className="flex items-center justify-center">
                        <img 
                          src="https://developers.google.com/pay/api/web/guides/resources/logo-guidelines/google-pay-mark.svg" 
                          alt="Google Pay" 
                          className="h-12"
                        />
                      </div>
                      <p className="text-sm text-gray-600">
                        Pay quickly and securely with Google Pay
                      </p>
                      <Button
                        onClick={handleGooglePay}
                        disabled={isProcessing}
                        className="w-full bg-black text-white hover:bg-gray-800 py-3"
                      >
                        {isProcessing ? (
                          "Processing..."
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <Smartphone className="w-5 h-5" />
                            <span>Pay with Google Pay</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="bank" className="space-y-4 mt-6">
                <Card className="border-2 border-gray-200">
                  <CardContent className="p-6 text-center">
                    <div className="space-y-4">
                      <Building2 className="w-12 h-12 text-gray-400 mx-auto" />
                      <div>
                        <h3 className="font-semibold mb-2">Bank Transfer</h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Complete your payment via secure bank transfer
                        </p>
                      </div>
                      <Button
                        onClick={() => toast.info("Bank transfer details will be provided after confirmation")}
                        variant="outline"
                        className="w-full py-3"
                        disabled={isProcessing}
                      >
                        <Building2 className="w-4 h-4 mr-2" />
                        Continue with Bank Transfer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Security Notice */}
            <div className="text-center text-xs text-muted-foreground space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-4 h-4" />
                <span>256-bit SSL encryption</span>
              </div>
              <p>
                Your payment information is processed securely. We do not store credit card details.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;