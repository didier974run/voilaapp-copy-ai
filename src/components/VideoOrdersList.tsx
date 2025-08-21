import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Video, ExternalLink, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { getUserVideoOrders, VideoOrder } from '@/lib/videoOrders';
import { toast } from '@/components/ui/sonner';

const VideoOrdersList = () => {
  const [orders, setOrders] = useState<VideoOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userOrders = await getUserVideoOrders();
      setOrders(userOrders);
    } catch (error: any) {
      console.error('Error fetching video orders:', error);
      toast.error('Failed to load video orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: VideoOrder['order_status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'in_progress':
        return <Video className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'failed':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: VideoOrder['order_status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: VideoOrder['order_status']) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'failed':
        return 'Failed';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5" />
            My Video Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-muted rounded-lg"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5" />
            My Video Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No video orders yet</h3>
            <p className="text-muted-foreground">
              Your video orders will appear here once you create them
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5" />
          My Video Orders ({orders.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={getStatusColor(order.order_status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(order.order_status)}
                        {getStatusText(order.order_status)}
                      </div>
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      <a
                        href={order.property_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-trueview-green hover:underline truncate max-w-md"
                      >
                        {order.property_url}
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>🎵 {order.music_type}</span>
                      <span>🎤 {order.voiceover ? 'With voiceover' : 'No voiceover'}</span>
                      {order.branding_asset && (
                        <span>🏷️ Custom branding</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  {order.order_status === 'completed' && order.video_file_url && (
                    <a
                      href={order.video_file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      style={{ textDecoration: 'none' }}
                    >
                    <Button size="sm" className="bg-trueview-green text-white">
                      Download Video
                    </Button>
                    </a>
                  )}
                  {order.order_status === 'pending' && (
                    <div className="text-center">
                      <div className="text-sm font-medium text-trueview-green">
                        Processing...
                      </div>
                      <div className="text-xs text-muted-foreground">
                        24-48 hours
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {order.order_status === 'pending' && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    🎬 Your video is being processed! You'll receive an email notification when it's ready.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoOrdersList;