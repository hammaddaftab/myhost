import type { ClientContent } from './types';

/**
 * Production client-provided content.
 *
 * Replace every `TODO:` placeholder with verified client copy before shipping.
 * `npm run build` runs `scripts/check-content.ts` and fails if any `TODO:` value
 * or empty required list remains.
 *
 * Note: Arrays (`heroMetrics`, `pricingPlans`, `caseStudies`, `testimonials`, etc.)
 * can have any length — add or remove items freely to match what the client provides.
 */
export const clientContent: ClientContent = {
  contact: {
    phoneNumber: 'TODO: client phone number',
    operationalEmail: 'TODO: client operational email',
    whatsApp: {
      phone: 'TODO: client WhatsApp phone number',
      text: 'TODO: default WhatsApp prefill message',
    },
    calendarWidgetProvider: 'TODO: calendar provider (e.g. Google Meet, Zoom)',
  },
  heroMetrics: [
    { value: 'TODO: metric value', label: 'TODO: metric label' },
  ],
  platformBar: {
    bookingChannels: [
      { name: 'TODO: channel name', badge: 'TODO: channel badge' },
    ],
    operationsTools: [
      { name: 'TODO: tool name', badge: 'TODO: tool badge' },
    ],
  },
  pricingPlans: [
    {
      id: 'TODO: plan-id',
      name: 'TODO: plan name',
      tagline: 'TODO: plan tagline',
      priceMonthly: 0,
      priceAnnual: 0,
      percentageRate: 'TODO: optional percentage rate',
      description: 'TODO: plan description',
      features: ['TODO: plan feature'],
      ctaText: 'TODO: plan CTA',
      popular: false,
    },
  ],
  caseStudies: [
    {
      id: 'TODO: case-id',
      tag: 'TODO: case tag',
      title: 'TODO: case title',
      platform: 'Airbnb',
      duration: 'TODO: duration',
      metricHighlight: 'TODO: highlight metric',
      metricLabel: 'TODO: metric label',
      summary: 'TODO: summary',
      challenge: 'TODO: challenge',
      solution: 'TODO: solution',
      result: 'TODO: result',
    },
  ],
  testimonials: [
    {
      id: 'TODO: testimonial-id',
      author: 'TODO: author name',
      role: 'TODO: author role',
      location: 'TODO: author location',
      avatar: 'TODO: author avatar URL',
      quote: 'TODO: client quote',
      rating: 5,
      stats: [
        {
          label: 'TODO: stat label',
          value: 'TODO: stat value',
          before: 'TODO: before value',
          after: 'TODO: after value',
        },
      ],
    },
  ],
  aboutTrust: {
    companyHistory: 'TODO: company history',
    founderBiography: 'TODO: founder biography',
    credentials: [
      {
        title: 'TODO: credential title',
        description: 'TODO: credential description',
      },
    ],
    partnerLogoList: [
      {
        name: 'TODO: partner name',
        label: 'TODO: partner label',
        metric: 'TODO: partner metric',
      },
    ],
  },
  faqItems: [
    {
      id: 'faq-1',
      category: 'General',
      question: 'Do you work with multiple platforms?',
      answer: 'TODO: client answer',
    },
    {
      id: 'faq-2',
      category: 'Reviews',
      question: "How does review removal work / what's your success rate?",
      answer: 'TODO: client answer',
    },
    {
      id: 'faq-3',
      category: 'General',
      question: 'Do I keep control of my listing?',
      answer: 'TODO: client answer',
    },
    {
      id: 'faq-4',
      category: 'Operations',
      question: 'What happens after the free consultation?',
      answer: 'TODO: client answer',
    },
    {
      id: 'faq-5',
      category: 'Pricing',
      question: 'What are the exact terms of the Free-First-5 offer?',
      answer: 'TODO: client answer',
    },
    {
      id: 'faq-6',
      category: 'Pricing',
      question: 'Are there long-term contracts or cancellation penalties?',
      answer: 'TODO: client answer',
    },
    {
      id: 'faq-7',
      category: 'Operations',
      question: 'How do you coordinate with my local cleaners and maintenance team?',
      answer: 'TODO: client answer',
    },
  ],
};
