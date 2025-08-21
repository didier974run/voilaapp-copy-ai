import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Video, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  Search,
  Filter,
  Mail,
  Phone,
  User,
  Calendar
} from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import Header from '@/components/Header';

interface AdminVideoOrder {
  id: string;
  user_id: string;
  property_url: string;
  music_type: string;
  voiceover: boolean;
  branding_asset?: string;
  order_status: 'pending' | 'in_progress' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
  user_email?: string;
  user_name?: string;
}

const AdminOrderManagement = () => {
  const [orders, setOrders] = useState<AdminVideoOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<AdminVideoOrder | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // In a real implementation, you'd fetch from your admin API
      // For now, we'll simulate the data
      const mockOrders: AdminVideoOrder[] = [
        {
          id: '1',
          user_id: 'user1',
          property_url: 'https://rightmove.co.uk/properties/123456',
          music_type: 'Let AI Choose',
          voiceover: true,
          order_status: 'pending',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          user_email: 'client@example.com',
          user_name: 'John Doe'
        },
        {
          id: '2',
          user_id: 'user2',
          property_url: 'https://zoopla.co.uk/properties/789012',
          music_type: 'Upbeat',
          voiceover: false,
          order_status: 'in_progress',
          created_at: new Date(Date.now() - 86400000).toISOString(),
          updated_at: new Date().toISOString(),
          user_email: 'agent@example.com',
          user_name: 'Jane Smith'
        }
      ];
      
      setOrders(mockOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: AdminVideoOrder['order_status']) => {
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

  const getStatusColor = (status: AdminVideoOrder['order_status']) => {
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

  const updateOrderStatus = async (orderId: string, status: AdminVideoOrder['order_status']) => {
    try {
      // In a real implementation, you'd call your API
      setOrders(prev => prev.map(order => 
        order.id === orderId 
          ? { ...order, order_status: status, updated_at: new Date().toISOString() }
          : order
      ));
      
      toast.success(`Order status updated to ${status}`);
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.user_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.property_url.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.order_status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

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

  if (filteredOrders.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">No orders found</h2>
              <p className="text-muted-foreground mb-4">No video orders match your search or filter.</p>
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
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="w-5 h-5" />
                Video Orders ({filteredOrders.length})
              </CardTitle>
              <div className="flex gap-4 mt-4">
                <Input
                  placeholder="Search by email, name, or property URL"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-64"
                />
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="border rounded px-2 py-1"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredOrders.map(order => (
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
                              {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                            </div>
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {new Date(order.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span>{order.user_name || 'Unknown'}</span>
                            <Mail className="w-4 h-4 text-muted-foreground ml-4" />
                            <span>{order.user_email || 'Unknown'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Video className="w-4 h-4 text-muted-foreground" />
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
                        {order.order_status !== 'completed' && (
                          <>
                            <Button
                              size="sm"
                              className="bg-blue-600 text-white"
                              onClick={() => updateOrderStatus(order.id, 'in_progress')}
                            >
                              Mark In Progress
                            </Button>
                            <Button
                              size="sm"
                              className="bg-green-600 text-white"
                              onClick={() => updateOrderStatus(order.id, 'completed')}
                            >
                              Mark Completed
                            </Button>
                            <Button
                              size="sm"
                              className="bg-red-600 text-white"
                              onClick={() => updateOrderStatus(order.id, 'failed')}
                            >
                              Mark Failed
                            </Button>
                          </>
                        )}
                        {order.order_status === 'completed' && (
                          <Badge className="bg-green-100 text-green-800">Completed</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminOrderManagement; 