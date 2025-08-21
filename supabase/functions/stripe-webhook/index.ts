import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import Stripe from 'npm:stripe@17.7.0';
import { createClient } from 'npm:@supabase/supabase-js@2.49.1';

const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')!;
const stripeWebhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')!;
const stripe = new Stripe(stripeSecret, {
  appInfo: {
    name: 'Bolt Integration',
    version: '1.0.0',
  },
});

const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

const singleVideoProductIds = {
  'prod_SVpPBTX8S3R915': 'Standard',
  'prod_SVpRciREBhbqN7': 'Premium',
  'prod_SVpST4v7oaTPZD': 'Deluxe',
};
const productIdToPack = {
  'prod_SfMMVhU0Dl9jiL': { pack_type: 'Standard', pack_size: 3 },
  'prod_SfMNsyreKYl4Qp': { pack_type: 'Standard', pack_size: 5 },
  'prod_SfMPDAgIl259NL': { pack_type: 'Standard', pack_size: 10 },
  'prod_SfMQpDeoxm4WAB': { pack_type: 'Standard', pack_size: 20 },
  'prod_SfMRXeces0hEBI': { pack_type: 'Premium', pack_size: 3 },
  'prod_SfMS7kiuFRBmni': { pack_type: 'Premium', pack_size: 5 },
  'prod_SfMUMertnEnzVd': { pack_type: 'Premium', pack_size: 10 },
  'prod_SfMV5TckSASgal': { pack_type: 'Premium', pack_size: 20 },
  'prod_SfMWJEuZIPyQ5d': { pack_type: 'Deluxe', pack_size: 3 },
  'prod_SfMXUluoBDzEhj': { pack_type: 'Deluxe', pack_size: 5 },
  'prod_SfMYO14qBkoyBU': { pack_type: 'Deluxe', pack_size: 10 },
  'prod_SfMakrCOmQpSiC': { pack_type: 'Deluxe', pack_size: 20 },
};

async function getUserIdFromCustomerId(customerId: string) {
  const { data, error } = await supabase
    .from('stripe_customers')
    .select('user_id')
    .eq('customer_id', customerId)
    .single();
  if (error || !data) {
    throw new Error('Could not find user for Stripe customer');
  }
  return data.user_id;
}

Deno.serve(async (req) => {
  try {
    // Handle OPTIONS request for CORS preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204 });
    }

    if (req.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    // get the signature from the header
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return new Response('No signature found', { status: 400 });
    }

    // get the raw body
    const body = await req.text();

    // verify the webhook signature
    let event: Stripe.Event;

    try {
      event = await stripe.webhooks.constructEventAsync(body, signature, stripeWebhookSecret);
    } catch (error: any) {
      console.error(`Webhook signature verification failed: ${error.message}`);
      return new Response(`Webhook signature verification failed: ${error.message}`, { status: 400 });
    }

    EdgeRuntime.waitUntil(handleEvent(event));

    return Response.json({ received: true });
  } catch (error: any) {
    console.error('Error processing webhook:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});

async function handleEvent(event: Stripe.Event) {
  const stripeData = event?.data?.object ?? {};

  if (!stripeData) {
    return;
  }

  if (!('customer' in stripeData)) {
    return;
  }

  // for one time payments, we only listen for the checkout.session.completed event
  if (event.type === 'payment_intent.succeeded' && event.data.object.invoice === null) {
    return;
  }

  const { customer: customerId } = stripeData;

  if (!customerId || typeof customerId !== 'string') {
    console.error(`No customer received on event: ${JSON.stringify(event)}`);
  } else {
    let isSubscription = true;

    if (event.type === 'checkout.session.completed') {
      const { mode } = stripeData as Stripe.Checkout.Session;

      isSubscription = mode === 'subscription';

      console.info(`Processing ${isSubscription ? 'subscription' : 'one-time payment'} checkout session`);
    }

    const { mode, payment_status } = stripeData as Stripe.Checkout.Session;

    if (isSubscription) {
      console.info(`Starting subscription sync for customer: ${customerId}`);
      await syncCustomerFromStripe(customerId);
    } else if (mode === 'payment' && payment_status === 'paid') {
      try {
        // Extract the necessary information from the session
        const { id: checkout_session_id, payment_intent, amount_subtotal, amount_total, currency } = stripeData;

        // --- Try to get the product_id from metadata or line_items ---
        let productId = null;
        if (stripeData.metadata && stripeData.metadata.product_id) {
          productId = stripeData.metadata.product_id;
        }
        if (!productId && stripeData.display_items && stripeData.display_items[0]?.custom?.product) {
          productId = stripeData.display_items[0].custom.product;
        }
        if (!productId && stripeData.line_items && stripeData.line_items.data[0]?.price?.product) {
          productId = stripeData.line_items.data[0].price.product;
        }
        if (!productId && stripeData?.items?.[0]?.price?.product) {
          productId = stripeData.items[0].price.product;
        }

        // --- Single Video Purchase ---
        if (productId && singleVideoProductIds[productId]) {
          // Insert into your single video order logic (stripe_orders)
          const { error: orderError } = await supabase.from('stripe_orders').insert({
            checkout_session_id,
            payment_intent_id: payment_intent,
            customer_id: customerId,
          amount_subtotal,
          amount_total,
          currency,
            payment_status,
            status: 'completed',
            product_id: productId,
            video_type: singleVideoProductIds[productId]
          });
          if (orderError) {
            console.error('Error inserting single video order:', orderError);
            return;
          }
          console.info(`Successfully processed single video purchase for session: ${checkout_session_id}`);
        }
        // --- Video Pack Purchase ---
        else if (productId && productIdToPack[productId]) {
          const { pack_type, pack_size } = productIdToPack[productId];
          const user_id = await getUserIdFromCustomerId(customerId);
          const purchased_at = new Date().toISOString();
          const expires_at = new Date(Date.now() + 6 * 30 * 24 * 60 * 60 * 1000).toISOString();
          const { error: packError } = await supabase.from('video_pack_purchases').insert({
            user_id,
            product_id: productId,
            pack_type,
            pack_size,
            videos_remaining: pack_size,
            videos_total: pack_size,
            purchased_at,
            expires_at,
            status: 'active',
            stripe_session_id: checkout_session_id
          });
          if (packError) {
            console.error('Error inserting video pack purchase:', packError);
          } else {
            console.info(`Inserted video pack purchase for user ${user_id}, pack: ${pack_type} ${pack_size}`);
          }
        }
        // --- Fallback: Unknown product ---
        else {
          // Insert into stripe_orders as a generic order for tracking
        const { error: orderError } = await supabase.from('stripe_orders').insert({
          checkout_session_id,
          payment_intent_id: payment_intent,
          customer_id: customerId,
          amount_subtotal,
          amount_total,
          currency,
          payment_status,
            status: 'completed',
            product_id: productId || null,
            video_type: null
        });
        if (orderError) {
            console.error('Error inserting generic order:', orderError);
          return;
          }
          console.info(`Processed unknown product purchase for session: ${checkout_session_id}`);
        }
      } catch (error) {
        console.error('Error processing one-time payment or video pack:', error);
      }
    }
  }
}

// based on the excellent https://github.com/t3dotgg/stripe-recommendations
async function syncCustomerFromStripe(customerId: string) {
  try {
    // fetch latest subscription data from Stripe
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      limit: 1,
      status: 'all',
      expand: ['data.default_payment_method'],
    });

    // TODO verify if needed
    if (subscriptions.data.length === 0) {
      console.info(`No active subscriptions found for customer: ${customerId}`);
      const { error: noSubError } = await supabase.from('stripe_subscriptions').upsert(
        {
          customer_id: customerId,
          subscription_status: 'not_started',
        },
        {
          onConflict: 'customer_id',
        },
      );

      if (noSubError) {
        console.error('Error updating subscription status:', noSubError);
        throw new Error('Failed to update subscription status in database');
      }
    }

    // assumes that a customer can only have a single subscription
    const subscription = subscriptions.data[0];

    // store subscription state
    const { error: subError } = await supabase.from('stripe_subscriptions').upsert(
      {
        customer_id: customerId,
        subscription_id: subscription.id,
        price_id: subscription.items.data[0].price.id,
        current_period_start: subscription.current_period_start,
        current_period_end: subscription.current_period_end,
        cancel_at_period_end: subscription.cancel_at_period_end,
        ...(subscription.default_payment_method && typeof subscription.default_payment_method !== 'string'
          ? {
              payment_method_brand: subscription.default_payment_method.card?.brand ?? null,
              payment_method_last4: subscription.default_payment_method.card?.last4 ?? null,
            }
          : {}),
        status: subscription.status,
      },
      {
        onConflict: 'customer_id',
      },
    );

    if (subError) {
      console.error('Error syncing subscription:', subError);
      throw new Error('Failed to sync subscription in database');
    }
    console.info(`Successfully synced subscription for customer: ${customerId}`);
  } catch (error) {
    console.error(`Failed to sync subscription for customer ${customerId}:`, error);
    throw error;
  }
}