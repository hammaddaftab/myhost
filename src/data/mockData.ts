import { PricingPlan, Testimonial, CaseStudy, ProcessStep, Differentiator, FAQItem, BlogPost } from '../types';
import { uiStrings, clientContent } from '../content';

export const PROCESS_STEPS: ProcessStep[] = uiStrings.process.steps.map(s => ({
  step: s.step,
  title: s.title,
  subtitle: s.subtitle,
  description: s.description,
  deliverables: [...s.deliverables],
  duration: (s as { duration?: string }).duration
}));

export const DIFFERENTIATORS: Differentiator[] = uiStrings.differentiators.items.map(d => ({
  title: d.title,
  subtitle: d.subtitle,
  description: d.description,
  iconName: d.iconName,
  highlights: d.highlights ? [...d.highlights] : undefined,
  assets: (d as { assets?: readonly { src: string; alt: string; label?: string }[] }).assets
    ? [...(d as { assets?: readonly { src: string; alt: string; label?: string }[] }).assets!]
    : undefined
}));

export const PRICING_PLANS: PricingPlan[] = clientContent.pricingPlans.map(p => ({
  id: p.id,
  name: p.name,
  tagline: p.tagline,
  priceMonthly: p.priceMonthly,
  priceAnnual: p.priceAnnual,
  percentageRate: p.percentageRate,
  description: p.description,
  features: [...p.features],
  ctaText: p.ctaText,
  popular: p.popular
}));

export const FREE_FIRST_FIVE_TERMS = {
  headline: uiStrings.pricing.freeTrialBanner.headline,
  subheadline: uiStrings.pricing.freeTrialBanner.subheadline,
  badge: uiStrings.pricing.freeTrialBanner.badge,
  terms: [...uiStrings.pricing.freeTrialBanner.terms]
};

export const CASE_STUDIES: CaseStudy[] = clientContent.caseStudies.map(cs => ({
  id: cs.id,
  tag: cs.tag,
  title: cs.title,
  platform: cs.platform,
  duration: cs.duration,
  metricHighlight: cs.metricHighlight,
  metricLabel: cs.metricLabel,
  summary: cs.summary,
  challenge: cs.challenge,
  solution: cs.solution,
  result: cs.result
}));

export const TESTIMONIALS: Testimonial[] = clientContent.testimonials.map(t => ({
  id: t.id,
  author: t.author,
  role: t.role,
  location: t.location,
  avatar: t.avatar,
  quote: t.quote,
  rating: t.rating,
  stats: t.stats.map(s => ({
    label: s.label,
    value: s.value,
    before: s.before,
    after: s.after
  }))
}));

export const FAQS: FAQItem[] = clientContent.faqItems.map(f => ({
  id: f.id,
  category: f.category,
  question: f.question,
  answer: f.answer
}));

export const BLOG_POSTS: BlogPost[] = uiStrings.resources.posts.map(b => ({
  id: b.id,
  title: b.title,
  category: b.category,
  readTime: b.readTime,
  date: b.date,
  excerpt: b.excerpt,
  tags: [...b.tags],
  highlights: b.highlights ? [...b.highlights] : []
}));

export const TRUST_BADGES = clientContent.aboutTrust.partnerLogoList.map(tb => ({
  name: tb.name,
  label: tb.label,
  metric: tb.metric
}));
