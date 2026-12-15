// TODO: Lengkapi terjemahan Bahasa Inggris saat versi EN diaktifkan
import { siteConfig } from '../config/site';

const V = `v${siteConfig.version}`;

export const en = {
  lang: 'en',
  meta: {
    title: 'Monetea — Private, Local-First Personal Finance App',
    description:
      'Manage daily budgets, track bills & installments, and check your safe daily spending limit. Stored locally on your device—no mandatory account, no ads, free core features.',
    ogTitle: 'Monetea — Money + Tea. Your finances, one calm step at a time.',
    ogDescription:
      `Available on Windows ${V}. Free Android version coming soon—join the waitlist.`,
  },
  brand: {
    name: 'Monetea',
    pronunciation: 'Meniti',
    tagline: 'Money + Tea. Your finances, one calm step at a time.',
    version: V,
  },
  nav: {
    links: [
      { label: 'Features', href: '#fitur' },
      { label: 'Privacy', href: '#privasi' },
      { label: 'How It Works', href: '#cara-kerja' },
      { label: 'Roadmap', href: '#roadmap' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: 'Join waitlist',
    themeLabel: 'Toggle dark or light theme',
    menuLabel: 'Open navigation menu',
    langBadge: 'EN',
  },
} as const;
