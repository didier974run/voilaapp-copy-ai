import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Gift, 
  Calendar, 
  Video, 
  Crown,
  User,
  Mail,
  Phone,
  Building,
  Apple
} from "lucide-react";
import Header from "@/components/Header";
import AddPropertyModal from "@/components/AddPropertyModal";
import SubscriptionPlansModal from "@/components/SubscriptionPlansModal";
import EnhancedPaymentModal from "@/components/EnhancedPaymentModal";
import { toast } from "@/components/ui/sonner";

interface TrialUserData {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  createdAt: string;
  plan: string;
  trialEndDate: string;
  videosUsed: number;
  videosAvailable: number;
  properties: any[];
  subscriptionStatus: string;
}

const TrialDashboard = () => {
  const [userData, setUserData] = useState<TrialUserData | null>(null);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [daysRemaining, setDaysRemaining] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const authToken = localStorage.getItem('voila_auth_token');
    const userDataStr = localStorage.getItem('voila_user');

    if (!authToken || !userDataStr) {
      navigate('/');
      return;
    }

    const user = JSON.parse(userDataStr);
    setUserData(user);

    // Calculate days remaining
    if (user.trialEndDate) {
      const endDate = new Date(user.trialEndDate);
      const today = new Date();
      const diffTime = endDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysRemaining(Math.max(0, diffDays));
    }
  }, [navigate]);

  const handleAddProperty = (propertyData: { title: string; url: string }) => {
    if (!userData) return;

    if (userData.videosUsed >= userData.videosAvailable) {
      toast.error("You've used your free trial video. Subscribe to add more properties!");
      setIsSubscriptionOpen(true);
      return;
    }

    const newProperty = {
      id: Date.now().toString(),
      title: propertyData.title,
      url: propertyData.url,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const updatedUserData = {
      ...userData,
      properties: [...userData.properties, newProperty],
      videosUsed: userData.videosUsed + 1
    };

    setUserData(updatedUserData);
    localStorage.setItem('voila_user', JSON.stringify(updatedUserData));
    
    toast.success("Property added! Your free trial video will be ready in 24-48 hours.");
    setIsAddPropertyOpen(false);
  };

  const handleSubscriptionSuccess = (subscriptionData: any) => {
    const updatedUserData = {
      ...userData,
      plan: subscriptionData.plan.name.toLowerCase(),
      subscriptionStatus: 'active',
      paymentHistory: [subscriptionData],
      videosAvailable: 10, // Update based on plan
    };

    setUserData(updatedUserData);
    localStorage.setItem('voila_user', JSON.stringify(updatedUserData));
    
    toast.success("Subscription activated! Welcome to your new plan! 🎉");
    navigate('/dashboard');
  };

  const handleQuickSubscribe = () => {
    // Quick subscribe with Premium plan
    const premiumPlan = {
      name: "Premium",
      price: "£300",
      features: [
        "60-90 second enhanced video",
        "Advanced editing and transitions",
        "Licensed music selection",
        "AI voice over",
        "48-hour delivery",
        "Two revisions included"
      ]
    };
    
    setSelectedPlan(premiumPlan);
    setIsPaymentOpen(true);
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  const trialProgress = ((14 - daysRemaining) / 14) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                  <Gift className="w-8 h-8 text-trueview-green" />
                  Welcome, {userData.fullName}!
                </h1>
                <p className="text-muted-foreground mt-1">
                  You're on a free trial - explore all features with no commitment
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={handleQuickSubscribe}
                  className="bg-black text-white hover:bg-gray-800 flex items-center gap-2"
                >
                  <Apple className="w-4 h-4" />
                  Quick Subscribe with Apple Pay
                </Button>
                <Button
                  onClick={() => setIsSubscriptionOpen(true)}
                  className="bg-gradient-to-r from-trueview-green to-trueview-purple text-white"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  View All Plans
                </Button>
              </div>
            </div>
          </div>

          {/* Express Checkout Card */}
          <Card className="mb-8 border-4 border-black bg-gradient-to-br from-black via-gray-900 to-black text-white">
            <CardHeader>
              <CardTitle className="text-center flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Apple className="w-5 h-5 text-black" />
                </div>
                <span className="text-2xl">Express Upgrade</span>
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold">
                  ⚡ INSTANT
                </div>
              </CardTitle>
              <p className="text-center text-sm opacity-90">
                Upgrade instantly with Touch ID, Face ID, or your device passcode
              </p>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-4xl font-bold text-green-400">£300</div>
              <p className="text-sm opacity-75">Premium Plan - Perfect for most properties</p>
              
              <Button
                onClick={handleQuickSubscribe}
                className="w-full max-w-md mx-auto h-16 bg-white text-black hover:bg-gray-100 font-semibold text-lg rounded-xl shadow-lg transition-all duration-200 hover:scale-105"
              >
                <div className="flex items-center justify-center gap-3">
                  <Apple className="w-8 h-8" />
                  <span className="text-xl">Pay</span>
                </div>
              </Button>
              
              <div className="grid grid-cols-3 gap-4 text-center text-xs max-w-md mx-auto">
                <div className="space-y-1">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-white">✓</span>
                  </div>
                  <p className="text-green-400">Instant</p>
                </div>
                <div className="space-y-1">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-white">🛡</span>
                  </div>
                  <p className="text-blue-400">Secure</p>
                </div>
                <div className="space-y-1">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-white">⭐</span>
                  </div>
                  <p className="text-purple-400">Premium</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trial Status Card */}
          <Card className="mb-8 border-trueview-green/20 bg-gradient-to-r from-trueview-green/5 to-trueview-purple/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-trueview-green" />
                Free Trial Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Days Remaining</p>
                  <p className="text-2xl font-bold text-trueview-green">{daysRemaining}</p>
                  <Progress value={100 - trialProgress} className="mt-2" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Free Videos</p>
                  <p className="text-2xl font-bold">
                    {userData.videosAvailable - userData.videosUsed} / {userData.videosAvailable}
                  </p>
                  <p className="text-sm text-muted-foreground">remaining</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Trial Ends</p>
                  <p className="text-lg font-semibold">
                    {new Date(userData.trialEndDate).toLocaleDateString()}
                  </p>
                  <Badge className="mt-1 bg-trueview-green/10 text-trueview-green">
                    Active Trial
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span>{userData.fullName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{userData.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{userData.phone}</span>
                </div>
                {userData.company && (
                  <div className="flex items-center gap-3">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <span>{userData.company}</span>
                  </div>
                )}
                <Button variant="outline" className="w-full mt-4">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Trial Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Property Videos</span>
                    <Badge variant="outline">1 Free Video</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">AI Voice Over</span>
                    <Badge className="bg-green-100 text-green-800">Included</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Advanced Editing</span>
                    <Badge className="bg-green-100 text-green-800">Included</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">48-hour Delivery</span>
                    <Badge className="bg-green-100 text-green-800">Included</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Support</span>
                    <Badge className="bg-green-100 text-green-800">Full Access</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button
              onClick={() => setIsAddPropertyOpen(true)}
              className="bg-trueview-green text-white hover:bg-trueview-green/90"
              disabled={userData.videosUsed >= userData.videosAvailable}
            >
              <Video className="w-4 h-4 mr-2" />
              {userData.videosUsed >= userData.videosAvailable ? 'Trial Video Used' : 'Add Property (Free)'}
            </Button>
            <Button
              onClick={() => setIsSubscriptionOpen(true)}
              variant="outline"
              className="border-trueview-purple text-trueview-purple hover:bg-trueview-purple hover:text-white"
            >
              <Crown className="w-4 h-4 mr-2" />
              View Subscription Plans
            </Button>
          </div>

          {/* Properties Section */}
          <Card>
            <CardHeader>
              <CardTitle>Your Properties</CardTitle>
            </CardHeader>
            <CardContent>
              {userData.properties.length === 0 ? (
                <div className="text-center py-8">
                  <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No properties yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Add your first property to get your free trial video
                  </p>
                  <Button 
                    onClick={() => setIsAddPropertyOpen(true)}
                    disabled={userData.videosUsed >= userData.videosAvailable}
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Add Your First Property
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userData.properties.map((property) => (
                    <div key={property.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-semibold">{property.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          Added {new Date(property.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        {property.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <AddPropertyModal
        isOpen={isAddPropertyOpen}
        onClose={() => setIsAddPropertyOpen(false)}
        onSubmit={handleAddProperty}
      />

      <SubscriptionPlansModal
        isOpen={isSubscriptionOpen}
        onClose={() => setIsSubscriptionOpen(false)}
        userInfo={{
          fullName: userData.fullName,
          email: userData.email,
          phone: userData.phone,
          company: userData.company
        }}
        onSubscriptionSuccess={handleSubscriptionSuccess}
      />

      {selectedPlan && (
        <EnhancedPaymentModal
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          selectedPlan={selectedPlan}
          userInfo={{
            fullName: userData.fullName,
            email: userData.email,
            phone: userData.phone,
            company: userData.company
          }}
          onPaymentSuccess={handleSubscriptionSuccess}
        />
      )}
    </div>
  );
};

export default TrialDashboard;