/**
 * Single source of truth for company facts, stats, certifications and contact info.
 * Components must read from here — do NOT hard-code these values in markup.
 * Facts are taken from junyu.md (verified from the reference site). Do not invent data.
 */

export const company = {
  name: 'Foshan Nanhai Junyu Building Materials Co., Ltd.',
  shortName: 'Junyu',
  nameZh: '佛山市南海区骏余建筑材料有限公司',
  founded: 2008,
  city: 'Foshan, Guangdong, China',
  tagline: 'Sonic logging tubes & rebar couplers for pile-foundation projects worldwide',
  positioning:
    'One of China’s larger sonic-logging-tube manufacturers, with full in-house R&D, ' +
    'production and sales — supplying infrastructure and civil-engineering projects ' +
    'nationwide and, increasingly, for export.',
} as const;

/** Headline trust numbers shown in the stats band. */
export const stats: { value: string; label: string; note?: string }[] = [
  { value: '2008', label: 'Established', note: 'Foshan, Guangdong' },
  { value: '2,000,000 m', label: 'Sonic logging tubes / month', note: 'Production capacity' },
  { value: '1,000,000 pcs', label: 'Rebar couplers / month', note: 'Production capacity' },
  { value: 'RMB 20M', label: 'Registered capital', note: 'Fixed assets RMB 20M+' },
];

/** Certifications & quality credentials. Add honors here as they are verified. */
export const certifications: { name: string; detail?: string }[] = [
  {
    name: 'ISO Quality Management System',
    detail: 'Certificate No. 04924Q01736R0S',
  },
  // TODO: add further honors/standards once verified — do not invent.
];

/**
 * Contact details — verified from the reference site (junyu.md §10).
 * Keep accurate; do not fabricate.
 */
export const contact = {
  contactName: 'Ms. Zhan',
  contactNameZh: '占女士',
  tel: '+86 757-8127-3530',
  mobile: '+86 138-2341-6191',
  // Export-facing email for the English site.
  email: 'junyupipe@gmail.com',
  // Domestic email — reference only, not shown prominently on the export site.
  emailDomestic: '825086359@qq.com',
  address:
    '~400 m northwest of Mahong Market, Pingsheng Industrial Zone, ' +
    'Nanhai District, Foshan, Guangdong, China',
  // TODO Phase 2: replace with the purchased English domain + dedicated sales@ inbox.
  domain: 'junyu-export.example.com',
} as const;

/** Primary navigation — single source so Header & Footer stay in sync. */
export const nav: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Cases', href: '/cases' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
