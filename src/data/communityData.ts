export const COMMUNITY_CONFIG = {
  brandName: 'Trade With Ananya',
  hostName: 'Ananya',
  subscriberCount: '11,355',
  contactHandle: '@AnanyaWings',
  contactUrl: 'https://t.me/AnanyaWings',
  telegramUrl: 'https://t.me/+cwdpCqE6DrowOGI9',
  metaPixelId: '2272719443585642',
  year: 2026,
  images: {
    hostPortrait: '/src/assets/images/ananya_channel_avatar.jpg',
  },
} as const;

export const CHANNEL_HIGHLIGHTS: string[] = [
  'Pure, structured market setups & genuine chart observations',
  '4+ years of hands-on market & price action experience',
  'Educational purposes only — risk-first discipline, no hype',
];

export type LegalDocKey = 'privacy' | 'terms' | 'risk';

export interface LegalDocument {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: '1. Data Collection',
        body: 'This landing page does not collect personal form fields, passwords, or payment details. Basic anonymous ad-measurement events (PageView and outbound Telegram click events via Meta Pixel) are used solely to evaluate campaign performance.',
      },
      {
        heading: '2. External Links (Telegram)',
        body: 'When you choose to click "Join Channel", you are redirected to Telegram. Any activity inside Telegram is governed exclusively by Telegram’s own Privacy Policy and Terms of Service.',
      },
      {
        heading: '3. Cookies & Preferences',
        body: 'Standard browser cookies may be used for advertising attribution in accordance with applicable platform policies. You can disable cookies in your browser or manage ad preferences in your Meta account settings at any time.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: '1. Adults 18+ Only',
        body: 'This website and the Trade With Ananya Telegram community are strictly intended for adults aged 18 and older who are legally permitted to access trading-related educational content in their jurisdiction.',
      },
      {
        heading: '2. Informational Purpose Only',
        body: 'All market notes, setup observations, and community updates are provided strictly for informational and educational discussion. Nothing shared here or on Telegram constitutes financial advice, investment advice, or a solicitation to trade.',
      },
      {
        heading: '3. Independent Community',
        body: 'Trade With Ananya is an independent educational community hosted by Ananya and is not affiliated with, sponsored by, or endorsed by Quotex, Telegram, or Meta Platforms, Inc.',
      },
    ],
  },
  risk: {
    title: 'Full Risk Disclosure',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: '1. High Risk of Loss',
        body: 'Trading financial instruments carries a high degree of risk and may result in the partial or total loss of capital. Never trade with money you cannot afford to lose.',
      },
      {
        heading: '2. No Promised Outcomes',
        body: 'No signal, market analysis, or community discussion guarantees profits, accuracy rates, or future results. Past observations are never a reliable indicator of future performance.',
      },
      {
        heading: '3. Independent Responsibility',
        body: 'Every member is solely responsible for their own trading decisions, risk management, and compliance with applicable local laws and platform terms. Always review every setup independently.',
      },
    ],
  },
};
