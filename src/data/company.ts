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
  tagline: 'Foundation materials manufactured in Foshan and supplied worldwide',
  positioning:
    'An integrated manufacturer of sonic logging tubes, rebar couplers and related ' +
    'foundation materials, with in-house R&D, production and sales for major infrastructure ' +
    'projects across China and growing international markets.',
} as const;

/** Headline trust numbers shown in the stats band. */
export const stats: { value: string; label: string; note?: string }[] = [
  { value: '2008', label: 'Established', note: 'Foshan, Guangdong' },
  { value: '2,000,000 m', label: 'Sonic logging tubes / month', note: 'Production capacity' },
  { value: '1,000,000 pcs', label: 'Rebar couplers / month', note: 'Production capacity' },
  { value: 'RMB 20M', label: 'Registered capital', note: 'Fixed assets RMB 20M+' },
];

/** Chinese labels for the stats band (values are language-neutral numbers). */
export const statsZh: { value: string; label: string; note?: string }[] = [
  { value: '2008', label: '成立年份', note: '广东佛山' },
  { value: '2,000,000 米', label: '声测管月产能', note: '生产能力' },
  { value: '1,000,000 件', label: '钢筋套筒月产能', note: '生产能力' },
  { value: '2000 万元', label: '注册资本', note: '固定资产 2000 万元+' },
];

/** Certifications & quality credentials. Add honors here as they are verified. */
export const certifications: { name: string; detail?: string }[] = [
  {
    name: 'ISO 9001:2015 Quality Management',
    detail: '04924Q01736R0S · valid through Oct. 29, 2027',
  },
  {
    name: 'ISO 14001:2015 Environmental Management',
    detail: '04924E00944R1S · valid through Oct. 29, 2027',
  },
  {
    name: 'ISO 45001:2018 Occupational Health & Safety',
    detail: '04924S00834R1S · valid through Oct. 29, 2027',
  },
];

/** Chinese labels for certifications (certificate numbers are language-neutral). */
export const certificationsZh: { name: string; detail?: string }[] = [
  {
    name: 'ISO 9001:2015 质量管理体系',
    detail: '04924Q01736R0S · 有效期至 2027 年 10 月 29 日',
  },
  {
    name: 'ISO 14001:2015 环境管理体系',
    detail: '04924E00944R1S · 有效期至 2027 年 10 月 29 日',
  },
  {
    name: 'ISO 45001:2018 职业健康安全管理体系',
    detail: '04924S00834R1S · 有效期至 2027 年 10 月 29 日',
  },
];

/** Locale-aware getters for the stats band and cert strip. */
export const getStats = (lang: 'en' | 'zh') => (lang === 'zh' ? statsZh : stats);
export const getCertifications = (lang: 'en' | 'zh') =>
  lang === 'zh' ? certificationsZh : certifications;

/**
 * Contact details — verified from the reference site (junyu.md §10).
 * Keep accurate; do not fabricate.
 */
export const contact = {
  contactName: 'Ms. Meihua Zhan',
  contactNameZh: '占美华女士',
  tel: '+86 757-8127-3530',
  mobile: '+86 181-2569-1594',
  // Export-facing email for the English site.
  email: 'junyupipe@gmail.com',
  // Domestic email — reference only, not shown prominently on the export site.
  emailDomestic: '825086359@qq.com',
  address: 'Pingsheng Industrial Zone, Guicheng Subdistrict, Nanhai District, Foshan, Guangdong, China',
  addressZh: '中国广东省佛山市南海区桂城街道平胜工业区',
  // TODO Phase 2: replace with the purchased English domain + dedicated sales@ inbox.
  domain: 'junyu-export.example.com',
} as const;

/** Verified international milestone from the August 2026 company profile. */
export const exportMilestone = {
  year: 2026,
  destination: 'Ethiopia',
  product: '7-wire prestressed steel strand',
  sizes: '12.7 mm & 15.2 mm',
  shipment: '6 × 20-ft containers',
  partner: 'ZAWIYA Trading Co., Ltd. (Guangzhou, China)',
} as const;

/** Primary navigation — single source so Header & Footer stay in sync. */
export const nav: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Cases', href: '/cases' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
