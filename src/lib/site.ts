// Single source of truth for routes, so nav, footer and breadcrumbs never drift apart.
export const routes = {
  home: '/',
  about: '/about',
  expertise: '/expertise',
  people: '/our-people',
  faqs: '/faqs',
  contact: '/contact',
  privacy: '/privacy-policy',
  legalNotice: '/legal-notice',
} as const;

// Kept to five links so the header stays quiet; the practice menu is built from content.
export const primaryNav = [
  { label: 'The firm', href: routes.about },
  { label: 'Expertise', href: routes.expertise, menu: 'practices' },
  { label: 'Your lawyer', href: routes.people },
  { label: 'Contact', href: routes.contact },
  { label: 'FAQs', href: routes.faqs },
] as const;

export interface Office {
  city: string;
  lines: string[];
  mapQuery: string;
}

export const offices: Office[] = [
  { city: 'New Delhi', lines: ['204, Sunder Nagar', 'New Delhi 110003, India'], mapQuery: '204, Sunder Nagar, New Delhi 110003, India' },
  {
    city: 'Jaipur',
    lines: ['412, Sumer Nagar, Mansarovar', 'Jaipur, Rajasthan 302020'],
    mapQuery: '412, Sumer Nagar, Mansarovar, Jaipur, Rajasthan 302020',
  },
];

export const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
