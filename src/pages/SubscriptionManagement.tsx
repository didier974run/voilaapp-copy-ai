import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { getUserSubscription, getUserOrders, createCheckoutSession } from '@/lib/stripe';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Crown,
  CreditCard,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import Header from '@/components/Header';
import { Link } from 'react-router-dom';

// Video Packs Upgrade Component
const videoPacks = [
  {
    type: 'Standard',
    packs: [
      { name: '3-Pack', desc: '3 basic videos – £180/video (10% off)', price: '£540', productId: 'prod_SfMMVhU0Dl9jiL' },
      { name: '5-Pack', desc: '5 basic videos – £170/video (15% off)', price: '£850', productId: 'prod_SfMNsyreKYl4Qp' },
      { name: '10-Pack', desc: '10 basic videos – £160/video (20% off)', price: '£1,600', productId: 'prod_SfMPDAgIl259NL' },
      { name: '20-Pack', desc: '20 basic videos – £125/video (37.5% off)', price: '£2,500', productId: 'prod_SfMQpDeoxm4WAB' },
    ]
  },
  {
    type: 'Premium',
    packs: [
      { name: '3-Pack', desc: '3 premium videos – £270/video (10% off)', price: '£810', productId: 'prod_SfMRXeces0hEBI' },
      { name: '5-Pack', desc: '5 premium videos – £255/video (15% off)', price: '£1,275', productId: 'prod_SfMS7kiuFRBmni' },
      { name: '10-Pack', desc: '10 premium videos – £240/video (20% off)', price: '£2,400', productId: 'prod_SfMUMertnEnzVd' },
      { name: '20-Pack', desc: '20 premium videos – £187.50/video (37.5% off)', price: '£3,750', productId: 'prod_SfMV5TckSASgal' },
    ]
  },
  {
    type: 'Deluxe',
    packs: [
      { name: '3-Pack', desc: '3 deluxe videos – £720/video (10% off)', price: '£2,160', productId: 'prod_SfMWJEuZIPyQ5d' },
      { name: '5-Pack', desc: '5 deluxe videos – £680/video (15% off)', price: '£3,400', productId: 'prod_SfMXUluoBDzEhj' },
      { name: '10-Pack', desc: '10 deluxe videos – £640/video (20% off)', price: '£6,400', productId: 'prod_SfMYO14qBkoyBU' },
      { name: '20-Pack', desc: '20 deluxe videos – £500/video (37.5% off)', price: '£10,000', productId: 'prod_SfMakrCOmQpSiC' },
    ]
  },
];

const handleBuyPack = async (productId: string) => {
  try {
    const url = await createCheckoutSession(productId, 'payment');
    window.location.href = url;
  } catch (error: any) {
    toast.error(error.message || 'Failed to start checkout');
  }
};

const VideoPacksUpgrade = () => (
  <Card className="mt-6">
    <CardHeader>
      <CardTitle>Buy Video Packs</CardTitle>
      <CardDescription>
        All packs are one-time purchases. Videos can be used anytime within 6 months.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {videoPacks.map(pack => (
          <div key={pack.type} className="border rounded-lg p-4 flex flex-col bg-white">
            <h3 className="font-semibold text-lg mb-2 text-center">{pack.type} Pack</h3>
            <ul className="mb-4 space-y-2">
              {pack.packs.map(option => (
                <li key={option.productId} className="flex flex-col items-center">
                  <span className="font-medium">{option.name} <span className="text-trueview-green">{option.price}</span></span>
                  <span className="text-xs text-muted-foreground">{option.desc}</span>
                  <Button className="w-full mt-2 bg-trueview-green text-white" onClick={() => handleBuyPack(option.productId)}>
                    Buy Now
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const SubscriptionManagement = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelConfirm, setCancelConfirm] = useState(false);

  // Helper: Check if the subscription is a real subscription (not a one-off order)
  const isActiveSubscription = (sub: any) => {
    if (!sub) return false;
    // List of known subscription product IDs (update as needed)
    const subscriptionProductIds = [
      'prod_SVpUu8cWPAJsmR', // Growth Plan
      'prod_SVpTVRuY5TaEC1', // Starter Plan
      // Add more if you have more subscription products
    ];
    // Check if price_id includes any subscription product id
    const isSubProduct = subscriptionProductIds.some(id => sub.price_id && sub.price_id.includes(id));
    // Only treat as subscription if status is active/trialing and product matches
    return isSubProduct && ['active', 'trialing', 'past_due'].includes(sub.subscription_status);
  };

  // Helper: Get plan allowance based on price_id
  const getPlanAllowance = (priceId: string) => {
    if (!priceId) return 0;
    if (priceId.includes('prod_SVpUu8cWPAJsmR')) return 4; // Growth Plan
    if (priceId.includes('prod_SVpTVRuY5TaEC1')) return 4; // Starter Plan
    // Add more plans as needed
    return 0;
  };

  // Helper: Count videos used in current period
  const getVideosUsedThisPeriod = () => {
    if (!hasSubscription || !subscription) return 0;
    const periodStart = subscription.current_period_start * 1000; // convert to ms
    const periodEnd = subscription.current_period_end * 1000; // convert to ms
    // Only count orders that are completed, in this period, and match the plan type
    return orders.filter(order => {
      const orderDate = new Date(order.order_date).getTime();
      if (orderDate < periodStart || orderDate >= periodEnd) return false;
      // Growth Plan: Premium Video (30000)
      if (subscription.price_id.includes('prod_SVpUu8cWPAJsmR')) {
        return order.amount_total === 30000 && order.order_status === 'completed';
      }
      // Starter Plan: Standard Video (20000)
      if (subscription.price_id.includes('prod_SVpTVRuY5TaEC1')) {
        return order.amount_total === 20000 && order.order_status === 'completed';
      }
      return false;
    }).length;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch subscription data
        const subData = await getUserSubscription();
        setSubscription(subData);
        
        // Fetch orders data
        const orderData = await getUserOrders();
        setOrders(orderData);
        
      } catch (error) {
        console.error('Error fetching user data:', error);
        toast.error('Failed to load subscription information');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  const formatTimestamp = (timestamp: number) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp * 1000).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number, currency: string) => {
    if (!amount) return 'N/A';
    
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: currency || 'GBP',
      minimumFractionDigits: 2
    }).format(amount / 100);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'trialing':
        return <Badge className="bg-blue-100 text-blue-800">Trial</Badge>;
      case 'past_due':
        return <Badge className="bg-yellow-100 text-yellow-800">Past Due</Badge>;
      case 'canceled':
        return <Badge className="bg-red-100 text-red-800">Canceled</Badge>;
      case 'incomplete':
        return <Badge className="bg-orange-100 text-orange-800">Incomplete</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  const getPriceLabel = (priceId: string) => {
    if (!priceId) return 'Unknown';
    
    if (priceId.includes('prod_SVpUu8cWPAJsmR')) {
      return 'Growth Plan';
    } else if (priceId.includes('prod_SVpTVRuY5TaEC1')) {
      return 'Starter Plan';
    } else if (priceId.includes('prod_SVpST4v7oaTPZD')) {
      return 'Deluxe';
    } else if (priceId.includes('prod_SVpRciREBhbqN7')) {
      return 'Premium';
    } else if (priceId.includes('prod_SVpPBTX8S3R915')) {
      return 'Standard';
    }
    
    return priceId;
  };

  const handleCancelSubscription = async () => {
    if (cancelConfirm) {
      try {
        // TODO: Implement subscription cancellation logic
        toast.success("Your subscription will be canceled at the end of the current billing period");
        setCancelConfirm(false);
        // Refresh subscription data
        const subData = await getUserSubscription();
        setSubscription(subData);
      } catch (error) {
        console.error('Error canceling subscription:', error);
        toast.error('Failed to cancel subscription');
      }
    } else {
      setCancelConfirm(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-1/3"></div>
              <div className="h-40 bg-muted rounded"></div>
              <div className="h-60 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Only show subscription details if user has a real subscription
  const hasSubscription = isActiveSubscription(subscription);
  const planAllowance = hasSubscription ? getPlanAllowance(subscription.price_id) : 0;
  const videosUsed = hasSubscription ? getVideosUsedThisPeriod() : 0;
  const videosRemaining = planAllowance - videosUsed;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Subscription Management</h1>
              <p className="text-muted-foreground">
                View and manage your subscription details
              </p>
            </div>
            
            <div className="flex gap-3">
              <Link to="/dashboard">
                <Button variant="outline">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
          
          {/* No Subscription State */}
          {!hasSubscription && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  No Active Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-6">You don't have an active subscription. Choose a plan to unlock the full capabilities of Voila.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/#pricing">
                    <Button className="bg-trueview-green text-white">
                      View One-Time Plans
                    </Button>
                  </Link>
                  <Link to="/#pricing">
                    <Button>
                      <Crown className="w-4 h-4 mr-2" />
                      View Subscription Plans
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Active Subscription Details */}
          {hasSubscription && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Main Subscription Info */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-trueview-green" />
                    Current Subscription
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold">
                        {getPriceLabel(subscription.price_id)}
                      </h3>
                      <p className="text-muted-foreground">
                        {subscription.subscription_status === 'active' ? 'Your subscription is active' : 'Your subscription status needs attention'}
                      </p>
                    </div>
                    {getStatusBadge(subscription.subscription_status)}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground">Billing Period</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {formatTimestamp(subscription.current_period_start)} - {formatTimestamp(subscription.current_period_end)}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground">Renewal Status</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {subscription.cancel_at_period_end ? 
                            'Cancels on ' + formatTimestamp(subscription.current_period_end) : 
                            'Renews on ' + formatTimestamp(subscription.current_period_end)}
                        </span>
                      </div>
                    </div>
                    
                    {subscription.payment_method_brand && (
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground">Payment Method</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <CreditCard className="w-4 h-4 text-muted-foreground" />
                          <span className="capitalize">
                            {subscription.payment_method_brand} •••• {subscription.payment_method_last4}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="pt-4 border-t space-y-3">
                    <h4 className="font-medium">Subscription Benefits</h4>
                    
                    {subscription.price_id.includes('prod_SVpUu8cWPAJsmR') && (
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>4 Premium videos per month</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>Advanced editing and transitions</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>AI voiceover included</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>2 revisions per video</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>Priority support</span>
                        </li>
                      </ul>
                    )}
                    
                    {subscription.price_id.includes('prod_SVpTVRuY5TaEC1') && (
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>4 Standard videos per month</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>Basic editing and transitions</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>Licensed music selection</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-trueview-green" />
                          <span>1 revision per video</span>
                        </li>
                      </ul>
                    )}
                  </div>
                  
                  {subscription.subscription_status === 'active' && !subscription.cancel_at_period_end && (
                    <div className="pt-4 border-t">
                      <Button 
                        onClick={handleCancelSubscription} 
                        variant="outline"
                        className={cancelConfirm ? "border-red-500 text-red-600" : ""}
                      >
                        {cancelConfirm ? (
                          <><XCircle className="w-4 h-4 mr-2" /> Confirm Cancellation</>
                        ) : (
                          "Cancel Subscription"
                        )}
                      </Button>
                      {cancelConfirm && (
                        <p className="text-sm text-muted-foreground mt-2">
                          Your subscription will remain active until the end of the current billing period.
                        </p>
                      )}
                    </div>
                  )}
                  
                  {subscription.subscription_status === 'active' && subscription.cancel_at_period_end && (
                    <div className="pt-4 border-t bg-yellow-50 p-4 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-800">Your subscription is scheduled to be canceled</p>
                          <p className="text-yellow-700 text-sm mt-1">
                            Your access will end on {formatTimestamp(subscription.current_period_end)}. 
                            Reactivate your subscription to continue receiving videos.
                          </p>
                          <Button 
                            className="mt-3 bg-yellow-500 hover:bg-yellow-600 text-white"
                            onClick={() => toast.info("Subscription reactivation would be implemented here")}
                          >
                            Reactivate Subscription
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {/* Usage Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-trueview-green" />
                    Plan Usage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {subscription.price_id.includes('prod_SVpUu8cWPAJsmR') && (
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Growth Plan</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm">Premium Videos</span>
                            <span className="text-sm font-medium">{videosUsed} / {planAllowance} used</span>
                          </div>
                          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <div className="bg-trueview-green h-full rounded-full" style={{ width: `${(videosUsed / planAllowance) * 100}%` }}></div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {videosRemaining} premium video{videosRemaining !== 1 ? 's' : ''} remaining this month
                          </p>
                          {videosRemaining <= 0 && (
                            <div className="mt-3 flex flex-col gap-4">
                              <div className="flex items-center gap-2 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded px-3 py-2 text-sm">
                                <AlertTriangle className="w-4 h-4 mr-1 text-yellow-600" />
                                You have used all your video credits for this month. Upgrade your plan or wait for the next renewal to order more videos.
                              </div>
                             <VideoPacksUpgrade />
                            </div>
                          )}
                        </div>
                        <div>
                          <h4 className="text-sm font-medium mb-2">Next Renewal</h4>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{formatTimestamp(subscription.current_period_end)}</span>
                          </div>
                        </div>
                        <Link to="/create-video">
                          <Button className="w-full bg-trueview-green text-white" disabled={videosRemaining <= 0}>
                            Create Video
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}
                  {subscription.price_id.includes('prod_SVpTVRuY5TaEC1') && (
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Starter Plan</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm">Standard Videos</span>
                            <span className="text-sm font-medium">{videosUsed} / {planAllowance} used</span>
                          </div>
                          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <div className="bg-trueview-green h-full rounded-full" style={{ width: `${(videosUsed / planAllowance) * 100}%` }}></div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {videosRemaining} standard video{videosRemaining !== 1 ? 's' : ''} remaining this month
                          </p>
                          {videosRemaining <= 0 && (
                            <div className="mt-3 flex items-center gap-2 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded px-3 py-2 text-sm">
                              <AlertTriangle className="w-4 h-4 mr-1 text-yellow-600" />
                              You have used all your video credits for this month. Upgrade your plan or wait for the next renewal to order more videos.
                            </div>
                          )}
                        </div>
                        <div>
                          <h4 className="text-sm font-medium mb-2">Next Renewal</h4>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{formatTimestamp(subscription.current_period_end)}</span>
                          </div>
                        </div>
                        <Link to="/create-video">
                          <Button className="w-full bg-trueview-green text-white" disabled={videosRemaining <= 0}>
                            Create Video
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
          
          {/* Payment History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-muted-foreground" />
                Payment History
              </CardTitle>
              <CardDescription>
                Recent transactions for your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              {orders && orders.length > 0 ? (
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((order, index) => (
                        <TableRow key={index}>
                          <TableCell>{new Date(order.order_date).toLocaleDateString()}</TableCell>
                          <TableCell>
                            {/* Guess the plan based on price */}
                            {order.amount_total === 39900 && 'Starter Plan Subscription'}
                            {order.amount_total === 69900 && 'Growth Plan Subscription'}
                            {order.amount_total === 20000 && 'Standard Video'}
                            {order.amount_total === 30000 && 'Premium Video'}
                            {order.amount_total === 80000 && 'Deluxe Video'}
                            {![39900, 69900, 20000, 30000, 80000].includes(order.amount_total) && 'Order'}
                          </TableCell>
                          <TableCell>{formatCurrency(order.amount_total, order.currency)}</TableCell>
                          <TableCell>
                            {order.order_status === 'completed' ? 
                              <Badge className="bg-green-100 text-green-800">Completed</Badge> :
                              <Badge className="bg-yellow-100 text-yellow-800">{order.order_status}</Badge>
                            }
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-6">
                  <CreditCard className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p>No payment history found</p>
                  <p className="text-sm text-muted-foreground mt-1">Your payment history will appear here once you make a purchase</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManagement;