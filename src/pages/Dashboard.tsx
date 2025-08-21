import { useAuth } from '@/components/auth/AuthProvider';
import { getUserSubscription } from '@/lib/stripe';
import { getUserVideoOrders, VideoOrder } from '@/lib/videoOrders';
import { getUserVideoPacks } from '@/lib/stripe';
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button'; 
import { Badge } from '@/components/ui/badge'; 
import { Progress } from '@/components/ui/progress';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Crown, Video, Plus } from 'lucide-react';
import Header from '@/components/Header';
import VideoOrdersList from '@/components/VideoOrdersList';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/sonner';
import { supabase } from '@/lib/supabase';
import Profile from './pages/Profile';

export interface VideoOrderData {
  property_url: string;
  music_type: string;
  voiceover: boolean;
  branding_asset?: string;
  credit_type: 'subscription' | 'oneoff';
  pack_id?: string; // only for oneoff
}

export async function createVideoOrder(orderData: VideoOrderData): Promise<VideoOrder> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  // Insert the video order
  const { data, error } = await supabase
    .from('video_orders')
    .insert({
      user_id: user.id,
      ...orderData
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create video order: ${error.message}`);

  // If using a one-off pack, decrement videos_remaining
  if (orderData.credit_type === 'oneoff' && orderData.pack_id) {
    // Fetch the current pack
    const { data: pack, error: packError } = await supabase
      .from('video_pack_purchases')
      .select('videos_remaining')
      .eq('id', orderData.pack_id)
      .single();
    if (!packError && pack && pack.videos_remaining > 0) {
      await supabase
        .from('video_pack_purchases')
        .update({ videos_remaining: pack.videos_remaining - 1 })
        .eq('id', orderData.pack_id);
    }
  }

  // ...existing email notification logic...

  return data;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [packs, setPacks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [profileForm, setProfileForm] = useState({
    firstName: user?.user_metadata?.firstName || '',
    lastName: user?.user_metadata?.lastName || '',
    company: user?.user_metadata?.company || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
        const sub = await getUserSubscription();
      const ord = await getUserVideoOrders();
      const packData = await getUserVideoPacks();
        setSubscription(sub);
      setOrders(ord);
      setPacks(packData);
      setLoading(false);
    };
    if (user) fetchData();
  }, [user]);

  // Subscription credits logic
  let subscriptionCreditsRemaining = 0;
  let planAllowance = 0;
  let videosUsed = 0;
  const isActiveSub = subscription && (subscription.subscription_status === 'active' || subscription.subscription_status === 'trialing');
  if (isActiveSub) {
    planAllowance = subscription.price_id.includes('prod_SVpUu8cWPAJsmR') ? 4 : 4; // Adjust for your plans
    const periodStart = subscription.current_period_start * 1000;
    const periodEnd = subscription.current_period_end * 1000;
    videosUsed = orders.filter(order =>
      order.created_at >= periodStart &&
      order.created_at < periodEnd &&
      order.credit_type === 'subscription'
    ).length;
    subscriptionCreditsRemaining = planAllowance - videosUsed;
  }

  // One-off credits logic
  const oneOffCreditsRemaining = packs.reduce((sum, pack) => sum + (pack.videos_remaining || 0), 0);

  // UI logic
  const canUseSubscription = isActiveSub && subscriptionCreditsRemaining > 0;
  const canUseOneOff = !isActiveSub && oneOffCreditsRemaining > 0;

  const handleCreateVideo = (creditType: 'subscription' | 'oneoff') => {
    if (creditType === 'oneoff' && packs.length > 1) {
      alert('Select which pack to use (not implemented)');
          } else {
      window.location.href = `/create-video?creditType=${creditType}${creditType === 'oneoff' && packs.length === 1 ? `&packId=${packs[0].id}` : ''}`;
    }
  };

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          firstName: profileForm.firstName,
          lastName: profileForm.lastName,
          company: profileForm.company,
        }
      });
      if (error) throw error;
      toast.success('Profile updated!');
      // Optionally, refresh the page or user context here
    } catch (err: any) {
      toast.error(err.message || 'Failed to update profile');
      } finally {
      setSavingProfile(false);
      }
    };

  const handlePlanAction = async (plan: any) => {
    if (plan.name === "Agency Plan") {
      navigate("/contact");
      return;
    }
    // ...rest of your logic for other plans...
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-1/3"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-muted rounded"></div>
                ))}
              </div>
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
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Crown className="w-8 h-8 text-trueview-green" />
                  Welcome,{" "}
                  {user?.user_metadata?.firstName
                    ? `${user.user_metadata.firstName}${user.user_metadata.lastName ? " " + user.user_metadata.lastName : ""}`
                    : user?.email
                  }!
            </h1>
                {/* Optionally, show company or plan info here */}
                {/* <p className="text-muted-foreground mt-1">
                  {user?.user_metadata?.company ? `${user.user_metadata.company} • ` : ''}
                  {subscription?.planName}
                </p> */}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => navigate('/profile')}>
                  Profile
                </Button>
              </div>
            </div>
          </div>
          {/* Video Credits Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-trueview-green" />
                Videos Available
              </CardTitle>
              </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-6">
                {/* Subscription Credits */}
                {isActiveSub && (
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <div className="text-2xl font-bold">{subscriptionCreditsRemaining}</div>
                        <span className="text-sm text-muted-foreground">remaining this month</span>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        {subscription.price_id.includes('prod_SVpUu8cWPAJsmR') ? 'Premium Videos' : 'Standard Videos'}
                      </Badge>
                    </div>
                    <Progress value={((planAllowance - subscriptionCreditsRemaining) / planAllowance) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {planAllowance - subscriptionCreditsRemaining} of {planAllowance} videos used
                    </p>
                  </div>
                )}

                {/* One-Off Credits */}
                {!isActiveSub && oneOffCreditsRemaining > 0 && (
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                    <div>
                        <div className="text-2xl font-bold">{oneOffCreditsRemaining}</div>
                        <span className="text-sm text-muted-foreground">one-off credits</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800">One-Off Pack</Badge>
                    </div>
                    <Progress value={0} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      Use anytime within 6 months of purchase
                    </p>
                        </div>
                      )}
                    </div>
              <div className="mt-4">
                {/* Create Video Button Logic */}
                {isActiveSub && canUseSubscription && oneOffCreditsRemaining > 0 ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="w-full bg-trueview-green text-white hover:bg-trueview-green/90">
                        Create Video
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleCreateVideo('subscription')}>
                        Use Subscription Credit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleCreateVideo('oneoff')}>
                        Use One-Off Credit
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : isActiveSub && canUseSubscription ? (
                  <Button
                    onClick={() => handleCreateVideo('subscription')}
                    className="w-full bg-trueview-green text-white hover:bg-trueview-green/90"
                  >
                    Create Video
                  </Button>
                ) : !isActiveSub && canUseOneOff ? (
                    <Button 
                    onClick={() => handleCreateVideo('oneoff')}
                    className="w-full bg-trueview-green text-white hover:bg-trueview-green/90"
                    >
                    Create Video
                    </Button>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Button disabled className="w-full">
                      No Credits Available
                    </Button>
                    <div className="text-sm text-muted-foreground mt-2">
                      You have no active video credits. <Link to="/#pricing" className="text-trueview-green underline">Buy a pack</Link> or <Link to="/#pricing" className="text-trueview-green underline">subscribe</Link> to get started.
                    </div>
                  </div>
                )}
              </div>
              </CardContent>
            </Card>

          {/* Quick Actions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button 
                  onClick={() => handleCreateVideo(canUseSubscription ? 'subscription' : 'oneoff')}
                  className="bg-trueview-green text-white hover:bg-trueview-green/90"
                  disabled={!canUseSubscription && !canUseOneOff}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Create Video
                </Button>
                <Button variant="outline" onClick={() => window.location.href = '/subscription'}>
                  <Crown className="w-4 h-4 mr-2" />
                  Manage Subscription
                </Button>
                <Link to="/#pricing" className="flex">
                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add More Videos
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Video Orders List */}
          <VideoOrdersList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;