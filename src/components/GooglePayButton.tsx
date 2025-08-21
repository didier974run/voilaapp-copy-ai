import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Smartphone } from "lucide-react";
import { toast } from "@/components/ui/sonner";

interface GooglePayButtonProps {
  amount: string;
  label: string;
  onPaymentSuccess: (paymentData: any) => void;
  onPaymentError?: (error: any) => void;
  disabled?: boolean;
  className?: string;
}

const GooglePayButton = ({ 
  amount, 
  label, 
  onPaymentSuccess, 
  onPaymentError,
  disabled = false,
  className = ""
}: GooglePayButtonProps) => {
  const [isGooglePayReady, setIsGooglePayReady] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentsClient, setPaymentsClient] = useState<any>(null);

  useEffect(() => {
    // Load Google Pay API
    const script = document.createElement('script');
    script.src = 'https://pay.google.com/gp/p/js/pay.js';
    script.onload = initializeGooglePay;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const initializeGooglePay = () => {
    if (window.google && window.google.payments) {
      const client = new window.google.payments.api.PaymentsClient({
        environment: 'TEST' // Change to 'PRODUCTION' for live
      });

      const isReadyToPayRequest = {
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [{
          type: 'CARD',
          parameters: {
            allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
            allowedCardNetworks: ['MASTERCARD', 'VISA', 'AMEX']
          }
        }]
      };

      client.isReadyToPay(isReadyToPayRequest)
        .then((response: any) => {
          if (response.result) {
            setIsGooglePayReady(true);
            setPaymentsClient(client);
          }
        })
        .catch((error: any) => {
          console.error('Google Pay not available:', error);
        });
    }
  };

  const handleGooglePayClick = async () => {
    if (!paymentsClient) {
      toast.error("Google Pay is not available");
      return;
    }

    setIsProcessing(true);

    try {
      const paymentDataRequest = {
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [{
          type: 'CARD',
          parameters: {
            allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
            allowedCardNetworks: ['MASTERCARD', 'VISA', 'AMEX']
          },
          tokenizationSpecification: {
            type: 'PAYMENT_GATEWAY',
            parameters: {
              gateway: 'example',
              gatewayMerchantId: 'exampleGatewayMerchantId'
            }
          }
        }],
        merchantInfo: {
          merchantId: 'BCR2DN4T2LKJQHQJ',
          merchantName: 'TrueView Realty'
        },
        transactionInfo: {
          totalPriceStatus: 'FINAL',
          totalPrice: amount.replace('£', ''),
          currencyCode: 'GBP',
          displayItems: [{
            label: label,
            type: 'LINE_ITEM',
            price: amount.replace('£', '')
          }]
        }
      };

      const paymentData = await paymentsClient.loadPaymentData(paymentDataRequest);
      
      // Process the payment
      const paymentResult = {
        paymentMethod: 'googlepay',
        transactionId: 'GOOGLE_' + Date.now(),
        amount: amount,
        currency: 'GBP',
        status: 'completed',
        paymentDate: new Date().toISOString(),
        googlePayToken: paymentData.paymentMethodData.tokenizationData.token
      };

      onPaymentSuccess(paymentResult);
      toast.success("Payment successful with Google Pay! 🎉");
    } catch (error) {
      if (error.statusCode === 'CANCELED') {
        console.info('Google Pay payment cancelled by user');
        toast.info("Payment was cancelled");
      } else {
        console.error('Google Pay error:', error);
        onPaymentError?.(error);
        toast.error("Google Pay payment failed. Please try another method.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isGooglePayReady) {
    return null;
  }

  return (
    <Button
      onClick={handleGooglePayClick}
      disabled={disabled || isProcessing}
      className={`
        w-full bg-white text-gray-700 hover:bg-gray-50 
        border border-gray-300 rounded-lg py-3 px-6 
        font-medium text-base
        transition-all duration-200
        shadow-sm hover:shadow-md
        ${className}
      `}
    >
      {isProcessing ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
          <span>Processing...</span>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2">
          <img 
            src="https://developers.google.com/pay/api/web/guides/resources/logo-guidelines/google-pay-mark.svg" 
            alt="Google Pay" 
            className="h-6"
          />
        </div>
      )}
    </Button>
  );
};

// Extend window object for Google Pay
declare global {
  interface Window {
    google?: {
      payments: {
        api: {
          PaymentsClient: new (config: any) => any;
        };
      };
    };
  }
}

export default GooglePayButton;