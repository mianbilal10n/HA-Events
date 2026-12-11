import { BUSINESS_CONFIG } from '../config/businessConfig';

export type WhatsAppInquiryTopic =
  | 'general'
  | 'wedding-planning'
  | 'complete-wedding'
  | 'mehndi'
  | 'mayun'
  | 'nikkah'
  | 'barat-walima'
  | 'engagement'
  | 'birthday'
  | 'corporate'
  | 'gallery-category'
  | 'planner-submission'
  | 'service'
  | 'experience';

const CONTEXTUAL_MESSAGES: Record<WhatsAppInquiryTopic, string> = {
  general:
    'Assalam-o-Alaikum HA Events! I would love to discuss planning an upcoming celebration with your team.',
  'wedding-planning':
    'Assalam-o-Alaikum HA Events! We are looking for wedding planning and styling services and would love to discuss our ideas.',
  'complete-wedding':
    'Assalam-o-Alaikum HA Events! We are interested in complete wedding management for our upcoming celebrations.',
  mehndi:
    'Assalam-o-Alaikum HA Events! We would like to inquire about Mehndi event planning and traditional styling.',
  mayun:
    'Assalam-o-Alaikum HA Events! We would like to inquire about Mayun celebration arrangements.',
  nikkah:
    'Assalam-o-Alaikum HA Events! We are planning a Nikkah ceremony and would love to explore your serene styling options.',
  'barat-walima':
    'Assalam-o-Alaikum HA Events! We would like to inquire about Barat and Walima event planning and decor.',
  engagement:
    'Assalam-o-Alaikum HA Events! We are planning an Engagement celebration and would love to speak with you.',
  birthday:
    'Assalam-o-Alaikum HA Events! We would like to inquire about styling and planning a Birthday celebration.',
  corporate:
    'Assalam-o-Alaikum HA Events! We are looking to organize a Corporate Event and would like to discuss arrangements.',
  'gallery-category':
    'Assalam-o-Alaikum HA Events! I admired the styling inspiration in your portfolio and would like to inquire about a similar celebration.',
  'planner-submission':
    'Assalam-o-Alaikum HA Events! Here are our upcoming event details.',
  service:
    'Assalam-o-Alaikum HA Events! I would like to inquire about your event services.',
  experience:
    'Assalam-o-Alaikum HA Events! I would love to learn more about your signature event experiences.',
};

export function buildWhatsAppUrl(
  topic: WhatsAppInquiryTopic = 'general',
  customMessage?: string,
  subjectName?: string
): string {
  let message = customMessage ?? CONTEXTUAL_MESSAGES[topic];

  if (!customMessage && subjectName) {
    if (topic === 'service') {
      message = `Assalam-o-Alaikum HA Events! I would like to inquire about your "${subjectName}" service.`;
    } else if (topic === 'experience') {
      message = `Assalam-o-Alaikum HA Events! I am interested in your "${subjectName}" signature collection and would love to discuss our event.`;
    } else if (topic === 'gallery-category') {
      message = `Assalam-o-Alaikum HA Events! I was exploring the "${subjectName}" concepts in your portfolio and would like to inquire for our upcoming event.`;
    }
  }

  const encoded = encodeURIComponent(message);
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encoded}`;
}

export interface WhatsAppAnalyticsEvent {
  event: 'whatsapp_cta_click';
  source: string;
  topic: WhatsAppInquiryTopic;
  subject?: string;
  timestamp: string;
}

/**
 * Lightweight client-side analytics tracker for WhatsApp CTA conversions.
 * Emits a CustomEvent on window and pushes to dataLayer if present.
 */
export function trackWhatsAppClick(
  source: string,
  topic: WhatsAppInquiryTopic,
  subject?: string
): void {
  const payload: WhatsAppAnalyticsEvent = {
    event: 'whatsapp_cta_click',
    source,
    topic,
    subject,
    timestamp: new Date().toISOString(),
  };

  try {
    window.dispatchEvent(new CustomEvent('ha_whatsapp_click', { detail: payload }));
    const win = window as unknown as { dataLayer?: unknown[] };
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(payload);
    }
  } catch {
    // No-op if window is unavailable
  }
}
