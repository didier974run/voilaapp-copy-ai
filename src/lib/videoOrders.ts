import { supabase } from './supabase';

export interface VideoOrderData {
  property_url: string;
  music_type: string;
  voiceover: boolean;
  branding_asset?: string;
}

export interface VideoOrder {
  id: string;
  user_id: string;
  property_url: string;
  music_type: string;
  voiceover: boolean;
  branding_asset?: string;
  order_status: 'pending' | 'in_progress' | 'completed' | 'failed';
  video_file_url?: string;
  video_thumbnail_url?: string;
  video_duration?: number;
  video_size_mb?: number;
  created_at: string;
  updated_at: string;
}

export async function createVideoOrder(orderData: VideoOrderData): Promise<VideoOrder> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('video_orders')
    .insert({
      user_id: user.id,
      ...orderData
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create video order: ${error.message}`);
  }

  // Send email notification
  try {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-video-order-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        orderData: {
          user_email: user.email,
          user_name: user.user_metadata?.full_name || user.email,
          property_url: orderData.property_url,
          music_type: orderData.music_type,
          voiceover: orderData.voiceover,
          branding_asset: orderData.branding_asset,
          order_id: data.id
        }
      }),
    });

    if (!response.ok) {
      console.error('Failed to send email notification');
    }
  } catch (emailError) {
    console.error('Error sending email:', emailError);
    // Don't throw here - the order was created successfully
  }

  return data;
}

export async function getUserVideoOrders(): Promise<VideoOrder[]> {
  const { data, error } = await supabase
    .from('video_orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch video orders: ${error.message}`);
  }

  return data || [];
}

export async function updateVideoOrderStatus(orderId: string, status: VideoOrder['order_status']): Promise<void> {
  const { error } = await supabase
    .from('video_orders')
    .update({ 
      order_status: status,
      updated_at: new Date().toISOString()
    })
    .eq('id', orderId);

  if (error) {
    throw new Error(`Failed to update video order status: ${error.message}`);
  }
}