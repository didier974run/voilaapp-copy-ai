import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Crown, 
  Calendar, 
  Video, 
  CreditCard,
  User,
  Mail,
  Phone,
  Building,
  Download,
  BarChart3,
  Settings
} from "lucide-react";
import Header from "@/components/Header";
import AddPropertyModal from "@/components/AddPropertyModal";
import { toast } from "@/components/ui/sonner";

interface SubscriberUserData {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  createdAt: string;
  plan: string;
  subscriptionStatus: string;
  nextBilling: string;
  videosUsed: number;
  videosAvailable: number;
  properties: any[];
  paymentHistory: any[];
}

const SubscriberDashboard = () => {
  const [userData, setUserData] = useState<SubscriberUserData | null>(null);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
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
  }, [navigate]);

  const handleAddProperty = (propertyData: { title: string; url: string }) => {
    if (!userData) return;

    if (userData.videosUsed >= userData.videosAvailable) {
      toast.error("You've reached your monthly video limit. Upgrade your plan for more videos.");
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
    
    toast.success("Property added! Your video will be ready in 24-48 hours.");
    setIsAddPropertyOpen(false);
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  const usagePercentage = (userData.videosUsed / userData.videosAvailable) * 100;
  const nextBillingDate = new Date(userData.nextBilling).toLocaleDateString();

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
                  <Crown className="w-8 h-8 text-trueview-green" />
                  Welcome back, {userData.fullName}!
                </h1>
                <p className="text-muted-foreground mt-1">
                  {userData.company ? `${userData.company} • ` : ''}
                  {userData.plan.charAt(0).toUpperCase() + userData.plan.slice(1)} Plan
                </p>
              </div>
              <Badge className="bg-green-100 text-green-800 px-3 py-1">
                {userData.subscriptionStatus.charAt(0).toUpperCase() + userData.subscriptionStatus.slice(1)}
              </Badge>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Videos This Month</CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userData.videosAvailable - userData.videosUsed}</div>
                <div className="mt-2">
                  <Progress value={100 - usagePercentage} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {userData.videosUsed} of {userData.videosAvailable} used
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Next Billing</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold">{nextBillingDate}</div>
                <p className="text-xs text-muted-foreground">Auto-renewal enabled</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userData.properties.length}</div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Plan</CardTitle>
                <Crown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold capitalize">{userData.plan}</div>
                <Button variant="link" className="p-0 h-auto text-xs text-trueview-green">
                  Upgrade Plan
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                      onClick={() => setIsAddPropertyOpen(true)}
                      className="bg-trueview-green text-white hover:bg-trueview-green/90"
                      disabled={userData.videosUsed >= userData.videosAvailable}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Add New Property
                    </Button>
                    <Button variant="outline" disabled>
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Analytics
                    </Button>
                    <Button variant="outline" disabled>
                      <Download className="w-4 h-4 mr-2" />
                      Download Videos
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Properties */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Properties</CardTitle>
                </CardHeader>
                <CardContent>
                  {userData.properties.length === 0 ? (
                    <div className="text-center py-8">
                      <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No properties yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Add your first property to get started
                      </p>
                      <Button onClick={() => setIsAddPropertyOpen(true)}>
                        <Video className="w-4 h-4 mr-2" />
                        Add Your First Property
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userData.properties.slice(0, 5).map((property) => (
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
            </TabsContent>

            <TabsContent value="properties" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>All Properties</CardTitle>
                  <Button
                    onClick={() => setIsAddPropertyOpen(true)}
                    disabled={userData.videosUsed >= userData.videosAvailable}
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Add Property
                  </Button>
                </CardHeader>
                <CardContent>
                  {userData.properties.length === 0 ? (
                    <div className="text-center py-8">
                      <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No properties yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Add your first property to get started
                      </p>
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
                          <div className="flex items-center gap-4">
                            <Badge className="bg-yellow-100 text-yellow-800">
                              {property.status}
                            </Badge>
                            <Button size="sm" variant="outline">
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Subscription Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span>Current Plan</span>
                      <span className="font-semibold capitalize">{userData.plan}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status</span>
                      <Badge className="bg-green-100 text-green-800">
                        {userData.subscriptionStatus}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Next Billing</span>
                      <span>{nextBillingDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Videos Remaining</span>
                      <span>{userData.videosAvailable - userData.videosUsed}</span>
                    </div>
                    <div className="pt-4 space-y-2">
                      <Button variant="outline" className="w-full">
                        Change Plan
                      </Button>
                      <Button variant="outline" className="w-full">
                        Update Payment Method
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Payment History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {userData.paymentHistory && userData.paymentHistory.length > 0 ? (
                      <div className="space-y-4">
                        {userData.paymentHistory.map((payment, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded">
                            <div>
                              <p className="font-medium">{payment.plan.name} Plan</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(payment.paymentDate).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">{payment.plan.price}</p>
                              <Badge className="bg-green-100 text-green-800">
                                {payment.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No payment history available</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Profile Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Full Name</Label>
                      <div className="flex items-center gap-3 mt-1">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span>{userData.fullName}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Email</Label>
                      <div className="flex items-center gap-3 mt-1">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{userData.email}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Phone</Label>
                      <div className="flex items-center gap-3 mt-1">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{userData.phone}</span>
                      </div>
                    </div>
                    {userData.company && (
                      <div>
                        <Label className="text-sm font-medium">Company</Label>
                        <div className="flex items-center gap-3 mt-1">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span>{userData.company}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="pt-4">
                    <Button variant="outline" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <AddPropertyModal
        isOpen={isAddPropertyOpen}
        onClose={() => setIsAddPropertyOpen(false)}
        onSubmit={handleAddProperty}
      />
    </div>
  );
};

export default SubscriberDashboard;