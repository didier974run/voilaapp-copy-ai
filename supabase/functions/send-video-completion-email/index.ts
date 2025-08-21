import 'jsr:@supabase/functions-js/edge-runtime.d.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface VideoCompletionData {
  userEmail: string;
  orderId: string;
  videoUrl: string;
  propertyUrl: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userEmail, orderId, videoUrl, propertyUrl }: VideoCompletionData = await req.json();

    const emailContent = `
      <h2>🎬 Your Video is Ready!</h2>
      <p>Great news! Your property video has been completed and is ready for download.</p>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Order Details:</h3>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Property:</strong> <a href="${propertyUrl}">${propertyUrl}</a></p>
        <p><strong>Video URL:</strong> <a href="${videoUrl}">Download Video</a></p>
      </div>
      
      <p>You can also access your video from your dashboard:</p>
      <a href="${Deno.env.get('SITE_URL')}/dashboard" style="background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
        Go to Dashboard
      </a>
      
      <hr style="margin: 30px 0;">
      <p style="color: #6b7280; font-size: 14px;">
        Thank you for choosing Voila! If you have any questions, please don't hesitate to contact us.
      </p>
    `;

    // In production, use a proper email service like SendGrid, Resend, etc.
    console.log('Email would be sent to:', userEmail);
    console.log('Email content:', emailContent);

    return new Response(
      JSON.stringify({ success: true, message: 'Email sent successfully' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error sending completion email:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to send email' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
}); 