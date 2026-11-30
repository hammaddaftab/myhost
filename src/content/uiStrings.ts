/**
 * Developer-owned UI chrome: navigation, headings, form labels, buttons, and static copy.
 * Business data (contact info, pricing, testimonials, case studies, FAQs, metrics) lives in `clientContent`.
 */
export const uiStrings = {
  navbar: {
    brandPrefix: 'MyHost',
    brandSuffix: 'Base',
    homeAriaLabel: 'MyHostBase Home',
    bookAudit: 'Book Free Audit',
  },
  hero: {
    promoBadge: 'LIMITED INTRODUCTORY OFFER',
    promoHeadline: 'First 5 bookings managed 100% free with zero host fees',
    promoDescription: 'Full-service co-hosting with 24/7 guest support and review defense.',
    promoCta: 'Claim Free Bookings',
    categoryPill: 'Co-Hosting & Listing Optimization Platform',
    headlinePart1: 'We Handle the Guests,',
    headlinePart2: 'You Keep the Profits',
    subheadline:
      'We handle 24/7 guest communications in under 5 minutes, dispute unfair negative reviews, and optimize your listings with market data — while you retain 100% control of your property.',
  },
  platformBar: {
    headline: 'Multi-Platform Coverage & Channel Synchronization',
    bookingChannelsTitle: 'Major Booking Channels',
    bookingChannelsSubtitle: 'Where your property is listed & booked',
    operationsToolsTitle: 'Operations Software We Leverage',
    operationsToolsSubtitle: 'Tools powering your daily operations',
  },
  process: {
    eyebrow: 'How It Works',
    title: 'Simple 4-Step Process',
    description:
      'A structured approach to managing your short-term rental—from initial audit to ongoing operations and performance tracking.',
    stepPrefix: 'Step',
    ctaButton: 'Book Free Consultation & Audit',
    ctaSubtext: 'Complimentary initial consultation and comprehensive STR property audit.',
    steps: [
      {
        step: 1,
        title: 'Audit & Consultation',
        subtitle: 'Complimentary initial consultation and comprehensive STR property audit.',
        description:
          'Complimentary initial consultation and comprehensive STR property audit to assess listing performance and opportunity.',
        deliverables: [
          'Complimentary initial consultation',
          'Comprehensive STR property audit',
        ],
      },
      {
        step: 2,
        title: 'Custom Strategy Plan',
        subtitle:
          'Tailored roadmap addressing guest communications, listing optimization, and review management.',
        description:
          'Tailored roadmap addressing guest communications, listing optimization, and review management.',
        deliverables: [
          'Guest communications strategy',
          'Listing optimization',
          'Review management & dispute strategy',
        ],
      },
      {
        step: 3,
        title: 'Active Management',
        subtitle:
          'Daily operations, round-the-clock guest messaging, and support coordination.',
        description:
          'Daily operations, round-the-clock guest messaging, and support coordination.',
        deliverables: [
          'Daily operations',
          'Round-the-clock guest messaging',
          'Support coordination',
        ],
      },
      {
        step: 4,
        title: 'Performance Reporting',
        subtitle:
          'Scheduled reporting cycles delivering insights on occupancy, revenue, ratings, and resolution stats.',
        description:
          'Scheduled reporting cycles delivering insights on occupancy, revenue, ratings, and resolution stats.',
        deliverables: [
          'Scheduled reporting cycles',
          'Occupancy and revenue insights',
          'Ratings and resolution stats',
        ],
      },
    ],
  },
  differentiators: {
    eyebrow: 'Why Choose MyHostBase',
    title: 'Modern Co-Hosting Designed to Outperform Traditional Agencies',
    description:
      'Substantially faster guest response times, proven review disputes, data-backed optimization, and dedicated in-house support.',
    items: [
      {
        title: 'Faster Guest Response Times = Better Ratings',
        subtitle:
          'Rapid guest response SLAs to improve response rate metrics and guest review scores.',
        description:
          'Substantially faster response SLAs to improve response rate metrics and guest review scores. Fast communication converts guest inquiries into confirmed bookings while elevating search placement and guest satisfaction.',
        iconName: 'Zap',
        highlights: [
          '97% verified response rate with rapid turnaround',
          'Direct correlation between response speed and 5-star ratings',
          'Higher conversion from inquiry to confirmed reservation',
        ],
        assets: [
          {
            src: '/assets/differentiators/airbnb-response-rate.jpeg',
            alt: 'Airbnb Host Details showing 97% response rate, responds within an hour',
            label: '97% Response Rate',
          },
          {
            src: '/assets/differentiators/airbnb-rating-493.jpeg',
            alt: 'Airbnb Guest Favorite 4.93 rating',
            label: '4.93 Guest Favorite',
          },
          {
            src: '/assets/differentiators/airbnb-rating-486.jpeg',
            alt: 'Airbnb Guest Favorite 4.86 rating',
            label: '4.86 Guest Favorite',
          },
        ],
      },
      {
        title: 'Proven Review Dispute & Removal Process',
        subtitle:
          'A structured, proven process to dispute and remove unfair or policy-violating negative reviews.',
        description:
          'A structured, proven process to dispute and remove unfair or policy-violating negative reviews. We leverage deep platform policy knowledge and timestamped communication evidence to challenge retaliation and protect Superhost standing.',
        iconName: 'ShieldCheck',
        highlights: [
          'Thorough evidence compilation and policy violation identification',
          'Formal dispute escalation with platform Trust & Safety teams',
          'Protection of hard-earned Superhost status',
        ],
      },
      {
        title: 'Data-Backed Listing Optimization',
        subtitle:
          'Algorithmic and market-data adjustments to photos, titles, descriptions, and dynamic pricing.',
        description:
          'Algorithmic and market-data adjustments to photos, titles, descriptions, and dynamic pricing. We synchronize local event demand, competitor occupancy, and pacing curves to maximize listing visibility and RevPAR.',
        iconName: 'TrendingUp',
        highlights: [
          'Algorithmic pricing adjustments responding to market demand',
          'Strategic photo sequencing and SEO-optimized copy',
          'Continuous performance tuning against local comp sets',
        ],
      },
      {
        title: 'Dedicated Support, Not Outsourced Call Centers',
        subtitle:
          'Assigned account management and guest support rather than impersonal outsourced call centers.',
        description:
          'Assigned account management and guest support rather than impersonal outsourced call centers. Trained hospitality specialists understand your specific property, house manual, and guest needs.',
        iconName: 'Users',
        highlights: [
          'Assigned account management with intimate property familiarity',
          'Zero impersonal third-party outsourced call centers',
          'Verified Superhost co-hosting expertise',
        ],
        assets: [
          {
            src: '/assets/differentiators/cloud-breeze-superhost-logo.jpeg',
            alt: 'Cloud Breeze Holidays - Verified Superhost Co-Host',
            label: 'Superhost Co-Host',
          },
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing & Packages',
    title: 'Tiered Plans Engineered to Maximize Host Profits',
    description:
      'Transparent flat-fee or revenue-share pricing with no long-term lock-ins. Switch between flat monthly rates and commission-based models depending on your portfolio.',
    toggleFlat: 'Flat Monthly Fee',
    togglePercentage: 'Revenue Share (%)',
    billingMonthly: 'Monthly Billing',
    billingAnnual: 'Annual Billing (Save ~15%)',
    popularBadge: 'Most Popular',
    monthSuffix: '/mo',
    annualBillingNote: 'Billed annually',
    monthlyBillingNote: 'Billed monthly',
    featuresHeading: 'Included Core Features:',
    freeTrialBanner: {
      headline: 'Special Launch Guarantee: Free-First-5 Stays',
      subheadline:
        'Experience the difference of rapid response times and 5-star reviews with ZERO risk.',
      badge: 'Zero Risk Guarantee • No Lock-in Contract',
      cta: 'Claim Free Bookings',
      terms: [
        'We manage your next 5 guest reservations completely free of management fees.',
        'Includes full 24/7 guest communication and proactive review defense.',
        'No credit card required to start; no long-term lock-in commitment.',
        "If you don't love the guest reviews and response speed, walk away at zero cost.",
      ],
    },
  },
  socialProof: {
    eyebrow: 'Case Studies & Proof',
    title: 'Proven Results Across 500+ Managed Stays & Disputed Reviews',
    description:
      'Real metrics from real hosts. See how we overturn unfair reviews, optimize listing SEO, and recover tens of thousands in lost revenue.',
    tabCaseStudies: 'Detailed Case Studies',
    tabTestimonials: 'Host Testimonials',
    challengeHeading: 'The Challenge',
    solutionHeading: 'Our Solution',
    resultHeading: 'Verified Outcome',
    ctaScheduleAudit: 'Schedule Free Audit',
    ctaClaimOffer: 'Claim Free Bookings',
  },
  aboutTrust: {
    eyebrow: 'About & Trust',
    title: 'Built by Seasoned Superhosts for Serious Property Investors',
    certificationsTitle: 'Industry Certifications & Software Integrations',
    guarantees: [
      {
        title: '100% Host Listing Ownership',
        description: 'You own your account, listing data, and guest reviews forever.',
      },
      {
        title: 'Zero Lock-In Contracts',
        description: 'Flexible month-to-month terms. Cancel anytime with simple 14-day notice.',
      },
      {
        title: 'Direct Guest Revenue Payouts',
        description: 'All guest payments deposit straight into your own verified bank account.',
      },
    ],
  },
  resources: {
    eyebrow: 'Blog & Resources',
    title: 'STR Best Practice Guides, Policy Updates & Pricing Strategies',
    description:
      'Stay ahead of platform algorithm updates, learn how to dispute retaliatory reviews, and discover how to optimize dynamic pricing for maximum RevPAR.',
    categories: [
      'All',
      'Platform Policy Updates',
      'Seasonal Pricing Strategies',
      'STR Best Practice Guides',
    ],
    readGuideButton: 'Read Guide',
    whatYoullLearn: "What You'll Learn:",
    modalClose: 'Close Guide',
    modalKeyTakeaways: 'Key Takeaways',
    modalAuthorNote: 'Published by MyHostBase STR Research & Compliance Team',
    posts: [
      {
        id: 'blog-1',
        title: 'The 2026 Airbnb Ground Rules & Review Dispute Playbook',
        category: 'Platform Policy Updates',
        readTime: '6 min read',
        date: 'Feb 2026',
        excerpt:
          "A step-by-step tactical guide to overturning unfair 1-star reviews using Airbnb's updated extortion and retaliatory review enforcement policies.",
        markdownContent:
          "A step-by-step tactical guide to overturning unfair 1-star reviews using Airbnb's updated extortion and retaliatory review enforcement policies.",
        tags: ['Airbnb Policies', 'Review Removal', 'Superhost'],
        highlights: [
          'Documenting off-platform refund threats',
          'Using exterior security camera timestamps as proof',
          'Navigating Trust & Safety ticket escalation paths',
        ],
      },
      {
        id: 'blog-2',
        title: 'Dynamic Pricing 101: How to Price Weekday Gaps Without Sacrificing RevPAR',
        category: 'Seasonal Pricing Strategies',
        readTime: '8 min read',
        date: 'Jan 2026',
        excerpt:
          'Why default platform Smart Pricing leaves up to 28% of host revenue on the table, and how to calibrate minimum night stays during seasonal transition months.',
        markdownContent:
          'Why default platform Smart Pricing leaves up to 28% of host revenue on the table, and how to calibrate minimum night stays during seasonal transition months.',
        tags: ['Dynamic Pricing', 'RevPAR', 'Revenue Management'],
        highlights: [
          'Why Airbnb Smart Pricing systematically depresses rates',
          'Pacing curves: When to drop rates and when to hold firm',
          'Optimizing 1-night and 2-night gap fillers',
        ],
      },
      {
        id: 'blog-3',
        title: 'The 15-Minute Rule: Why Guest Response Time Dictates OTA Search Placement',
        category: 'STR Best Practice Guides',
        readTime: '5 min read',
        date: 'Jan 2026',
        excerpt:
          'Data from 12,000+ bookings demonstrates that hosts who reply within 15 minutes convert inquiries into confirmed reservations at a 2.4x higher rate.',
        markdownContent:
          'Data from 12,000+ bookings demonstrates that hosts who reply within 15 minutes convert inquiries into confirmed reservations at a 2.4x higher rate.',
        tags: ['Guest Communications', 'Algorithm SEO', 'Conversion Rate'],
        highlights: [
          'How response speed affects Airbnb search rank position',
          'Automated message flows vs real-time human replies',
          'De-escalating guest complaints before they reach the review screen',
        ],
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Everything You Need to Know About Co-Hosting With MyHostBase',
    description:
      'Straight answers to common questions about platform channels, review dispute removal, payouts, and our Free-First-5 stays guarantee.',
    searchPlaceholder: 'Search frequently asked questions...',
    categories: ['All', 'General', 'Reviews', 'Operations', 'Pricing'],
    emptyState: 'No matching questions found.',
    clearSearch: 'Clear search and view all FAQs',
  },
  bookingContact: {
    eyebrow: 'Contact & Booking',
    title: 'Get Your Free Property Audit & Strategy Call',
    description:
      'Schedule a 1-on-1 consultation on our live calendar, or reach out directly across WhatsApp, phone, or email.',
    directContactEyebrow: 'Direct Channels',
    directContactTitle: 'Reach out to us directly.',
    directContactDescription:
      'Skip the calendar and connect directly with our STR management team through any of our direct channels.',
    channelsLabel: 'DIRECT CHANNELS',
    toggleCalendar: 'Calendar Booking',
    toggleForm: 'Inquiry Form',
    calendarTitle: 'Free Property Audit & Consultation',
    calendarSubtitle: 'Select an available date and time slot for your consultation.',
    formTitle: 'Send an Inquiry Message',
    formSubtitle: 'Leave a direct message and our team will get in touch shortly.',
    dateLabel: 'Choose Date',
    timeLabel: 'Choose Time Slot',
    detailsLabel: 'Your Details',
    nameLabel: 'Your Full Name *',
    namePlaceholder: 'Rachel Adams',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'rachel@example.com',
    phoneLabel: 'Phone Number (Optional)',
    phonePlaceholder: '+1 (555) 234-5678',
    listingUrlLabel: 'Airbnb / VRBO Listing URL (Optional)',
    listingUrlPlaceholder: 'https://airbnb.com/rooms/...',
    messageLabel: 'How can we help your rental business? *',
    messagePlaceholder: 'Tell us about your listing, occupancy goals, or inquiries...',
    calendarSubmitButton: 'Confirm Consultation Booking',
    formSubmitButton: 'Send Inquiry Message',
    calendarSuccessTitle: 'Consultation Booked!',
    calendarSuccessDesc:
      'Your 1-on-1 property consultation has been scheduled. Check your email for confirmation details.',
    formSuccessTitle: 'Message Sent!',
    formSuccessDescPrefix: 'Thank you, ',
    formSuccessDescSuffix: '. We have received your inquiry and will follow up shortly.',
    sendAnother: 'Send another message',
    bookAnother: 'Book another consultation',
    alertMissing: 'Please provide your name and email address.',
    timeSlots: [
      '09:30 AM EST',
      '11:00 AM EST',
      '01:15 PM EST',
      '02:00 PM EST',
      '03:45 PM EST',
      '05:00 PM EST',
    ],
    channelLabels: {
      phoneTitle: 'Direct Phone',
      phoneBadge: 'Toll-Free',
      whatsAppTitle: 'WhatsApp',
      whatsAppBadge: 'Instant',
      whatsAppAction: 'Chat on WhatsApp',
      whatsAppDesc: 'Direct chat on WhatsApp',
      emailTitle: 'Email Desk',
      emailBadge: 'Inquiries',
    },
  },
  footer: {
    brandPrefix: 'MyHost',
    brandSuffix: 'Base',
    homeAriaLabel: 'MyHostBase Home',
    mission:
      'Empowering Airbnb, VRBO, and vacation rental hosts with sub-5m guest response times, policy-backed review defense, and algorithmic dynamic pricing.',
    statusActive: 'All Operations Queues Active',
    statusSla: 'SLA: 3.4m',
    colPlatformTitle: 'Platform',
    colProgramsTitle: 'Programs & Features',
    colContactTitle: 'Direct Connect',
    platformLinks: [
      { label: 'How It Works (Process)', href: '#how-it-works' },
      { label: 'Why Choose MyHostBase', href: '#why-myhost' },
      { label: 'Pricing & Packages', href: '#pricing' },
      { label: 'Case Studies & Proof', href: '#case-studies' },
      { label: 'About & Trust', href: '#about' },
      { label: 'STR Knowledge Base', href: '#resources' },
    ],
    programLinks: [
      { label: 'Free-First-5 Stays Offer', href: '#pricing' },
      { label: 'Custom Portfolio Plan', href: '#pricing' },
      { label: 'Review Dispute Defense', href: '#why-myhost' },
      { label: 'Cleaner Dispatch via Turno', href: '#how-it-works' },
      { label: 'Dynamic Pricing Calibration', href: '#about' },
      { label: 'Host FAQs', href: '#faq' },
    ],
    availability: 'Operating 24/7/365 across all North American and European time zones.',
    copyright:
      'MyHostBase Technologies Inc. All rights reserved. MyHostBase is an independent co-hosting and revenue management service and is not affiliated with Airbnb, Inc. or VRBO.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Co-Hosting',
    disputeGuidelines: 'Review Dispute Guidelines',
    scrollToTop: 'Scroll to top',
  },
  freeFirstFiveModal: {
    badge: 'Zero Risk • No Credit Card Required',
    title: 'Claim Your Free-First-5 Stays',
    description:
      'Test our 24/7 guest communications and review defense across your next 5 reservations at $0 management fee.',
    termsHeading: 'Offer Terms & Conditions:',
    nameLabel: 'Your Full Name *',
    namePlaceholder: 'Rachel Adams',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'rachel@example.com',
    phoneLabel: 'Phone / WhatsApp',
    phonePlaceholder: '+1 (555) 234-5678',
    listingUrlLabel: 'Airbnb / VRBO Link',
    listingUrlPlaceholder: 'https://airbnb.com/rooms/...',
    unitsLabel: 'Number of Properties',
    unitOptions: [
      { value: '1', label: '1 Unit' },
      { value: '2-4', label: '2 to 4 Units' },
      { value: '5+', label: '5+ Units' },
    ],
    submitButton: 'Claim Free Bookings',
    privacyNote: 'We respect your privacy. Zero spam, zero sales pressure.',
    successTitle: 'Free-First-5 Stays Pass Activated!',
    successDescWelcome: 'Welcome, ',
    successDescSuffix:
      '. Your co-hosting launch pass is active. Our onboarding team has sent an introduction packet to ',
    successBullets: [
      '✓ First 5 reservations: $0 management fee',
      '✓ Sub-5m guest response SLA active upon connection',
      '✓ Complete listing ownership & direct payouts preserved',
    ],
    doneButton: 'Done & Return to Site',
    alertMissingFields: 'Please fill out your name and email',
  },
  notificationToast: {
    dismissAria: 'Dismiss notification',
  },
};

export type UiStrings = typeof uiStrings;
