/**
 * i18n dictionary + helpers.
 *
 * English is the default locale (served at root, e.g. /products).
 * Chinese is served under the /zh/ prefix (e.g. /zh/products).
 *
 * This file holds the shared "chrome" strings (nav, buttons, footer, cards,
 * forms, product/case detail labels). Long-form page prose lives inline in the
 * page files themselves (English under src/pages, Chinese under src/pages/zh).
 */

export const languages = ['en', 'zh'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

/** Base (English) paths for the primary nav — hrefs are localized at render time. */
export const NAV_PATHS = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.products', href: '/products' },
  { key: 'nav.cases', href: '/cases' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.contact', href: '/contact' },
] as const;

export const ui = {
  en: {
    'lang.name': 'English',
    'lang.switchTo': '切换到中文',

    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.cases': 'Cases',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'cta.requestQuote': 'Request a Quote',
    'cta.browseProducts': 'Browse products',
    'cta.viewProducts': 'View products',
    'cta.defaultHeading': 'Need a quote for your project?',
    'cta.defaultText':
      'Send your specifications and quantities — our export team will reply with pricing and lead times.',

    'skip.toContent': 'Skip to content',

    'footer.explore': 'Explore',
    'footer.contact': 'Contact',
    'footer.since': 'Since',
    'footer.rights': 'All rights reserved.',

    'card.viewDetails': 'View details',
    'card.readCase': 'Read case study',
    'card.international': 'International',
    'card.domestic': 'Domestic',

    'product.breadcrumb': 'Products',
    'product.jointTypes': 'Joint types',
    'product.requestForThis': 'Request a quote for this product',
    'product.allProducts': 'All products',
    'product.specifications': 'Specifications',
    'product.applications': 'Applications',
    'product.standards': 'Standards',
    'product.availableSizes': 'Available sizes',
    'spec.diameter': 'Diameter',
    'spec.wallThickness': 'Wall thickness',
    'spec.material': 'Material / grade',
    'spec.jointType': 'Joint type',
    'spec.length': 'Length',
    'spec.application': 'Application',
    'spec.sku': 'SKU',
    'spec.materialShort': 'Material',
    'spec.notes': 'Notes',

    'case.breadcrumb': 'Cases',
    'case.projectDetails': 'Project details',
    'case.region': 'Region',
    'case.country': 'Country',
    'case.location': 'Location',
    'case.projectType': 'Project type',
    'case.year': 'Year',
    'case.productsUsed': 'Products used',
    'case.startEnquiry': 'Start your enquiry',

    'form.getInTouch': 'Get in touch',
    'form.company': 'Company',
    'form.contactPerson': 'Contact',
    'form.telephone': 'Telephone',
    'form.mobile': 'Mobile / WhatsApp',
    'form.mobileHint': 'Include your country code so our team can contact you on WhatsApp.',
    'form.email': 'Email',
    'form.address': 'Address',
    'form.mapPlaceholder': 'Map embed — placeholder',
    'form.sendRequest': 'Send your request',
    'form.requiredNote': 'are required.',
    'form.fieldsMarked': 'Fields marked',
    'form.name': 'Name',
    'form.country': 'Country',
    'form.productInterest': 'Product interest',
    'form.selectProduct': 'Select a product…',
    'form.otherMultiple': 'Other / multiple',
    'form.message': 'Message',
    'form.messagePlaceholder': 'Tell us sizes, quantities, destination and timeline…',
    'form.submit': 'Send request',
    'form.sending': 'Sending…',
    'form.success': 'Thank you — your request has been received. We’ll reply by email shortly.',
    'form.errorGeneric': 'Something went wrong. Please try again or email us directly.',
    'form.errorNetwork': 'Network error. Please try again or email us directly.',
  },

  zh: {
    'lang.name': '中文',
    'lang.switchTo': 'Switch to English',

    'nav.home': '首页',
    'nav.products': '产品',
    'nav.cases': '案例',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',

    'cta.requestQuote': '获取报价',
    'cta.browseProducts': '浏览产品',
    'cta.viewProducts': '查看产品',
    'cta.defaultHeading': '需要为您的项目报价吗？',
    'cta.defaultText': '发送您的规格和数量，我们的外贸团队将回复价格与交期。',

    'skip.toContent': '跳到正文',

    'footer.explore': '导航',
    'footer.contact': '联系方式',
    'footer.since': '成立于',
    'footer.rights': '版权所有。',

    'card.viewDetails': '查看详情',
    'card.readCase': '查看案例',
    'card.international': '海外',
    'card.domestic': '国内',

    'product.breadcrumb': '产品',
    'product.jointTypes': '接头类型',
    'product.requestForThis': '就此产品获取报价',
    'product.allProducts': '全部产品',
    'product.specifications': '规格参数',
    'product.applications': '应用领域',
    'product.standards': '标准',
    'product.availableSizes': '可选规格',
    'spec.diameter': '直径',
    'spec.wallThickness': '壁厚',
    'spec.material': '材质 / 牌号',
    'spec.jointType': '接头类型',
    'spec.length': '长度',
    'spec.application': '应用',
    'spec.sku': '型号',
    'spec.materialShort': '材质',
    'spec.notes': '备注',

    'case.breadcrumb': '案例',
    'case.projectDetails': '项目详情',
    'case.region': '区域',
    'case.country': '国家 / 地区',
    'case.location': '地点',
    'case.projectType': '项目类型',
    'case.year': '年份',
    'case.productsUsed': '所用产品',
    'case.startEnquiry': '开始询价',

    'form.getInTouch': '联系我们',
    'form.company': '公司',
    'form.contactPerson': '联系人',
    'form.telephone': '电话',
    'form.mobile': '手机 / WhatsApp',
    'form.mobileHint': '请填写国际区号，方便我们的团队通过 WhatsApp 联系您。',
    'form.email': '邮箱',
    'form.address': '地址',
    'form.mapPlaceholder': '地图 — 占位',
    'form.sendRequest': '发送您的需求',
    'form.requiredNote': '为必填项。',
    'form.fieldsMarked': '标记',
    'form.name': '姓名',
    'form.country': '国家 / 地区',
    'form.productInterest': '意向产品',
    'form.selectProduct': '请选择产品…',
    'form.otherMultiple': '其他 / 多种',
    'form.message': '留言',
    'form.messagePlaceholder': '请告知规格、数量、目的地和交期…',
    'form.submit': '发送需求',
    'form.sending': '发送中…',
    'form.success': '感谢您的咨询，我们已收到，将尽快通过邮件回复。',
    'form.errorGeneric': '出了点问题，请重试或直接给我们发邮件。',
    'form.errorNetwork': '网络错误，请重试或直接给我们发邮件。',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['en'];

/** Detect the active locale from the URL path. */
export function getLangFromUrl(url: URL): Lang {
  const seg = url.pathname.split('/').filter(Boolean)[0];
  return seg === 'zh' ? 'zh' : 'en';
}

/** Returns a translator `t(key)` bound to a locale, falling back to English. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Map an English base path to the localized path (adds /zh prefix for Chinese). */
export function localizePath(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  if (path === '/') return '/zh/';
  return `/zh${path}`;
}

/** Given the current pathname, return the equivalent path in the target locale. */
export function switchLocalePath(pathname: string, target: Lang): string {
  // Strip any existing /zh prefix to get the English base path.
  let base = pathname.replace(/^\/zh(?=\/|$)/, '');
  if (base === '') base = '/';
  return localizePath(base, target);
}

/** Localized primary nav (labels + hrefs) for a given locale. */
export function getNav(lang: Lang) {
  const t = useTranslations(lang);
  return NAV_PATHS.map((item) => ({
    label: t(item.key as UIKey),
    href: localizePath(item.href, lang),
  }));
}
