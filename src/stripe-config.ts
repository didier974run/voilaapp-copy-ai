export const stripeConfig = {
  products: [
    {
      id: 'prod_SVpUu8cWPAJsmR',
      name: 'Growth Plan',
      priceId: 'price_1RanpHHI7zYNpdatH1WNPEAl',
      price: '£699.00',
      description: '4 Premium videos per month (60-90 seconds)Advanced editing and transitionsAI voiceover includedLicensed music selection48-hour delivery2 revisions per videoPriority supportClient-facing shareable links',
      mode: 'subscription' as const,
      features: [
        '4 Premium videos per month (60-90 seconds)',
        'Advanced editing and transitions',
        'AI voiceover included',
        'Licensed music selection',
        '48-hour delivery',
        '2 revisions per video',
        'Priority support',
        'Client-facing shareable links'
      ]
    },
    {
      id: 'prod_SVpTVRuY5TaEC1',
      name: 'Starter Plan',
      priceId: 'price_1RanoBHI7zYNpdatiBqHYWY0',
      price: '£399.00',
      description: '4 Standard property videos per month (60-90 seconds)Basic editing and transitionsLicensed music selectionProperty details text overlay48-hour delivery1 revision per videoMonthly credit rollover (1 month)',
      mode: 'subscription' as const,
      features: [
        '4 Standard property videos per month (60-90 seconds)',
        'Basic editing and transitions',
        'Licensed music selection',
        'Property details text overlay',
        '48-hour delivery',
        '1 revision per video',
        'Monthly credit rollover (1 month)'
      ]
    },
    {
      id: 'prod_SVpST4v7oaTPZD',
      name: 'Deluxe',
      priceId: 'price_1Rann7HI7zYNpdatlb3naAfq',
      price: '£800.00',
      description: 'For luxury properties. Comprehensive property videoAI voice overCharacter implementationLicensed music selectionAdvanced animations and brandingSocial media optimized versionsThree revisions included',
      mode: 'payment' as const,
      features: [
        'Comprehensive property video',
        'AI voice over',
        'Character implementation',
        'Licensed music selection',
        'Advanced animations and branding',
        'Social media optimized versions',
        'Three revisions included'
      ]
    },
    {
      id: 'prod_SVpRciREBhbqN7',
      name: 'Premium',
      priceId: 'price_1RanmBHI7zYNpdatoEwW0puY',
      price: '£300.00',
      description: '£300Ideal for most properties60-90 second enhanced videoAdvanced editing and transitionsLicensed music selectionAI voice over48-hour deliveryTwo revisions included',
      mode: 'payment' as const,
      features: [
        '60-90 second enhanced video',
        'Advanced editing and transitions',
        'Licensed music selection',
        'AI voice over',
        '48-hour delivery',
        'Two revisions included'
      ]
    },
    {
      id: 'prod_SVpPBTX8S3R915',
      name: 'Standard',
      priceId: 'price_1RankNHI7zYNpdatcsjkA4gs',
      price: '£200.00',
      description: 'Perfect for standard properties60-90 second property videoBasic editing and transitionsLicensed music selectionProperty details text overlay48-hour deliveryOne revision included',
      mode: 'payment' as const,
      features: [
        '60-90 second property video',
        'Basic editing and transitions',
        'Licensed music selection',
        'Property details text overlay',
        '48-hour delivery',
        'One revision included'
      ]
    }
  ]
};

export type StripeProduct = typeof stripeConfig.products[0];