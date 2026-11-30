import type {
  PricingPlan,
  CaseStudy,
  Testimonial,
  FAQItem,
} from '../types';

export interface MetricItem {
  value: string;
  label: string;
}

export interface PlatformItem {
  name: string;
  badge: string;
}

export interface CredentialItem {
  title: string;
  description: string;
}

export interface PartnerBadgeItem {
  name: string;
  label: string;
  metric: string;
}

export interface ClientContact {
  phoneNumber: string;
  operationalEmail: string;
  whatsApp: {
    phone: string;
    text: string;
  };
  calendarWidgetProvider: string;
}

/**
 * All client-owned business data.
 * Both `clientContent.ts` (production) and `clientContent.mock.ts` (development)
 * must satisfy this exact contract.
 */
export interface ClientContent {
  contact: ClientContact;
  heroMetrics: MetricItem[];
  platformBar: {
    bookingChannels: PlatformItem[];
    operationsTools: PlatformItem[];
  };
  pricingPlans: PricingPlan[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  aboutTrust: {
    companyHistory: string;
    founderBiography: string;
    credentials: CredentialItem[];
    partnerLogoList: PartnerBadgeItem[];
  };
  faqItems: FAQItem[];
}
