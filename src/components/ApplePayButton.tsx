import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Apple } from "lucide-react";
import { toast } from "@/components/ui/sonner";

interface ApplePayButtonProps {
  amount: string;
  label: string;
  onPaymentSuccess: (paymentData: any) => void;
  onPaymentError?: (error: any) => void;
  disabled?: boolean;
  className?: string;
}

const ApplePayButton = ({ 
  amount, 
  label, 
  onPaymentSuccess, 
  onPaymentError,
  disabled = false,
  className = ""
}: ApplePayButtonProps) => {
  const [isApplePayAvailable, setIsApplePayAvailable] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Check if Apple Pay is available
    if (window.ApplePaySession && ApplePaySession.canMakePayments()) {
      setIsApplePayAvailable(true);
    }
  }, []);

  const handleApplePayClick = async () => {
    if (!window.ApplePaySession) {
      toast.error("Apple Pay is not supported on this device");
      onPaymentError?.("Apple Pay not supported");
      return;
    }

    setIsProcessing(true);

    try {
      const paymentRequest = {
        countryCode: 'GB',
        currencyCode: 'GBP',
        supportedNetworks: ['visa', 'masterCard', 'amex', 'discover'],
        merchantCapabilities: ['supports3DS'],
        total: {
          label: label,
          amount: amount.replace('£', ''),
          type: 'final' as const
        }
      };

      const session = new ApplePaySession(3, paymentRequest);

      session.onvalidatemerchant = async (event) => {
        try {
          // In production, validate with your server
          // For demo, we'll simulate validation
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
        } catch (error) {
          console.error('Merchant validation failed:', error);
          session.abort();
          onPaymentError?.(error);
        }
      };

      session.onpaymentauthorized = async (event) => {
        try {
          // Process payment with your payment processor
          // For demo, simulate successful payment
          setTimeout(() => {
            const paymentData = {
              paymentMethod: 'applepay',
              transactionId: 'APPLE_' + Date.now(),
              amount: amount,
              currency: 'GBP',
              status: 'completed',
              paymentDate: new Date().toISOString(),
              applePayToken: event.payment.token,
              billingContact: event.payment.billingContact
            };

            session.completePayment(ApplePaySession.STATUS_SUCCESS);
            onPaymentSuccess(paymentData);
            toast.success("Payment successful with Apple Pay! 🍎");
          }, 1000);
        } catch (error) {
          console.error('Payment processing failed:', error);
          session.completePayment(ApplePaySession.STATUS_FAILURE);
          onPaymentError?.(error);
          toast.error("Payment failed. Please try again.");
        }
      };

      session.onerror = (error) => {
        console.error('Apple Pay session error:', error);
        onPaymentError?.(error);
        toast.error("Apple Pay encountered an error. Please try another payment method.");
      };

      session.begin();
    } catch (error) {
      console.error('Apple Pay initialization error:', error);
      onPaymentError?.(error);
      toast.error("Unable to start Apple Pay. Please try another payment method.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isApplePayAvailable) {
    return null;
  }

  return (
    <Button
      onClick={handleApplePayClick}
      disabled={disabled || isProcessing}
      className={`
        w-full bg-black text-white hover:bg-gray-800 
        border-0 rounded-lg py-3 px-6 
        font-medium text-base
        transition-all duration-200
        ${className}
      `}
      style={{
        background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
      }}
    >
      {isProcessing ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Processing...</span>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2">
          <Apple className="w-6 h-6" />
          <span>Pay</span>
        </div>
      )}
    </Button>
  );
};

export default ApplePayButton;