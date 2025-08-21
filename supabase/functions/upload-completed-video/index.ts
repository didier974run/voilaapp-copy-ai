import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'npm:@supabase/supabase-js@2.49.1';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

const ADMIN_EMAIL = "contact@voilaapp.ai";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type"
};

Deno.serve(async (req) => {
  // Handle CORS preflight request
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get JWT from Authorization header
    const authHeader = req.headers.get('authorization');
    const jwt = authHeader?.replace('Bearer ', '');

    // Get user from JWT
    const { data: { user }, error: userError } = await supabase.auth.getUser(jwt);
    console.log("Function user:", user?.email);
    if (userError || !user || user.email !== ADMIN_EMAIL) {
      console.error('Unauthorized access attempt:', userError, user?.email);
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const { order_id, video_url, thumbnail_url, duration_seconds, file_size_mb } = await req.json();

    // Update the video order with completed video data
    const updateData = {
      order_status: 'completed',
      video_file_url: video_url,
      video_thumbnail_url: thumbnail_url,
      video_duration: duration_seconds,
      video_size_mb: file_size_mb,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('video_orders')
      .update(updateData)
      .eq('id', order_id)
      .select('user_id, property_url')
      .single();

    if (error) {
      console.error('Error updating video order:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to update video order' }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send completion email to client
    try {
      const { data: userData } = await supabase.auth.admin.getUserById(data.user_id);
      if (userData.user) {
        await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/send-video-completion-email`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`,
          },
          body: JSON.stringify({
            userEmail: userData.user.email,
            orderId: order_id,
            videoUrl: video_url,
            propertyUrl: data.property_url
          }),
        });
      }
    } catch (emailError) {
      console.error('Failed to send completion email:', emailError);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Video uploaded successfully',
        order_id 
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error('Error uploading video:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
}); 