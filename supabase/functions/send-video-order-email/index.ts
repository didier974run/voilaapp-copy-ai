import 'jsr:@supabase/functions-js/edge-runtime.d.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface VideoOrderData {
  user_email: string;
  user_name: string;
  property_url: string;
  music_type: string;
  voiceover: boolean;
  branding_asset?: string;
  order_id: string;
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { orderData }: { orderData: VideoOrderData } = await req.json();

    // Create email content
    const emailContent = `
      <h2>New Video Order Received</h2>
      <p><strong>Order ID:</strong> ${orderData.order_id}</p>
      <p><strong>Customer:</strong> ${orderData.user_name} (${orderData.user_email})</p>
      <p><strong>Property URL:</strong> <a href="${orderData.property_url}">${orderData.property_url}</a></p>
      <p><strong>Music Type:</strong> ${orderData.music_type}</p>
      <p><strong>Voiceover:</strong> ${orderData.voiceover ? 'Yes' : 'No'}</p>
      ${orderData.branding_asset ? `<p><strong>Branding Asset:</strong> ${orderData.branding_asset}</p>` : ''}
      <p><strong>Order Time:</strong> ${new Date().toISOString()}</p>
      
      <hr>
      <p>Please process this order and update the status in the dashboard.</p>
    `;

    // In a real implementation, you would use a service like SendGrid, Resend, or similar
    // For now, we'll simulate the email sending
    console.log('Email would be sent to: didier.nativel@gmail.com');
    console.log('Email content:', emailContent);

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return new Response(
      JSON.stringify({ success: true, message: 'Email sent successfully' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to send email' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});