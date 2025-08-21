import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight, Crown } from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import Header from '@/components/Header';

const Success = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] = useState<any>(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    
    if (!sessionId) {
      toast.error('Invalid payment session');
      navigate('/');
      return;
    }

    // Verify payment with your backend
    verifyPayment(sessionId);
  }, [searchParams, navigate]);

  const verifyPayment = async (sessionId: string) => {
    try {
      // In a real implementation, you would verify the session with Stripe
      // For now, we'll simulate a successful verification
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setPaymentData({
        sessionId,
        status: 'completed',
        amount: '£399.00',
        plan: 'Starter Plan'
      });
      
      toast.success('Payment verified successfully!');
    } catch (error) {
      console.error('Payment verification failed:', error);
      toast.error('Payment verification failed');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-trueview-green mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Verifying your payment...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-green-200 bg-green-50/50">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-800">
                  Payment Successful!
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center space-y-6">
                <div className="space-y-2">
                  <p className="text-lg text-green-700">
                    Thank you for your purchase!
                  </p>
                <p className="text-muted-foreground">
                    Your subscription has been activated and you can now start creating videos.
                </p>
                </div>

                {paymentData && (
                  <div className="bg-white rounded-lg p-4 border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Plan:</span>
                      <span className="text-trueview-green font-semibold">{paymentData.plan}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Amount:</span>
                      <span className="font-semibold">{paymentData.amount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Status:</span>
                      <span className="text-green-600 font-semibold">Active</span>
                    </div>
                  </div>
                )}
                
                <div className="space-y-4">
                  <Button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full bg-trueview-green text-white hover:bg-trueview-green/90"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                      Go to Dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  
                  <Button 
                    onClick={() => navigate('/create-video')}
                    variant="outline"
                    className="w-full"
                  >
                    Create Your First Video
                    </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  <p>You'll receive a confirmation email shortly.</p>
                  <p>Need help? Contact our support team.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;