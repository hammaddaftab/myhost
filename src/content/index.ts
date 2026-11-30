import { clientContent } from '@client-content';
import { uiStrings } from './uiStrings';
import type { ClientContact } from './types';

export { uiStrings, clientContent };
export type { UiStrings } from './uiStrings';
export type {
  ClientContent,
  ClientContact,
  MetricItem,
  PlatformItem,
  CredentialItem,
  PartnerBadgeItem,
} from './types';

/**
 * Derive contact link hrefs from the single `clientContent.contact` source of truth.
 */
export function getContactLinks(contact: ClientContact) {
  const digits = contact.phoneNumber.replace(/[^0-9+]/g, '');
  return {
    phoneTel: digits ? `tel:${digits}` : undefined,
    emailMailto: contact.operationalEmail
      ? `mailto:${contact.operationalEmail}?subject=STR%20Co-Hosting%20Inquiry`
      : undefined,
    footerEmailMailto: contact.operationalEmail
      ? `mailto:${contact.operationalEmail}`
      : undefined,
  };
}
