import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Product category slugs. These map to the product lines in junyu.md §3.
 * Use the agreed English terms — do NOT machine-translate.
 */
export const PRODUCT_CATEGORIES = [
  'sonic-logging-tube',
  'rebar-coupler',
  'pile-tip',
  'grouting-pipe',
  'cooling-pipe',
  'filter-pipe',
  'corrugated-duct',
  'steel-strand',
  'perforated-grouting-pipe',
  'composite-pipe',
] as const;

/** Human-readable labels for each category (single source for nav/headings). */
export const CATEGORY_LABELS: Record<(typeof PRODUCT_CATEGORIES)[number], string> = {
  'sonic-logging-tube': 'Sonic Logging Tubes (CSL)',
  'rebar-coupler': 'Rebar Couplers',
  'pile-tip': 'Pile Tips (Pile Shoes)',
  'grouting-pipe': 'Grouting Pipes',
  'cooling-pipe': 'Cooling Pipes',
  'filter-pipe': 'Filter Pipes / Well Screens',
  'corrugated-duct': 'Metal Corrugated Pipes',
  'steel-strand': 'Prestressed Steel Strand',
  'perforated-grouting-pipe': 'Perforated Steel Pipes',
  'composite-pipe': 'Composite Pipes (GRP/FRP)',
};

/** Chinese category labels (mirrors CATEGORY_LABELS). */
export const CATEGORY_LABELS_ZH: Record<(typeof PRODUCT_CATEGORIES)[number], string> = {
  'sonic-logging-tube': '声测管（CSL）',
  'rebar-coupler': '钢筋连接套筒',
  'pile-tip': '桩尖',
  'grouting-pipe': '注浆管',
  'cooling-pipe': '冷却管',
  'filter-pipe': '滤水管 / 井管',
  'corrugated-duct': '金属波纹管',
  'steel-strand': '预应力钢绞线',
  'perforated-grouting-pipe': '钢花管',
  'composite-pipe': '复合管（GRP/FRP）',
};

/** Locale-aware category label lookup. */
export const getCategoryLabels = (lang: 'en' | 'zh') =>
  lang === 'zh' ? CATEGORY_LABELS_ZH : CATEGORY_LABELS;

/** One row of a product's spec/SKU table — add rows over time without code changes. */
const variantSchema = z.object({
  sku: z.string().optional(),
  diameter: z.string().optional(),
  wallThickness: z.string().optional(),
  material: z.string().optional(),
  length: z.string().optional(),
  jointType: z.string().optional(),
  notes: z.string().optional(),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    // Content language. English files omit this; Chinese files set `lang: zh`.
    lang: z.enum(['en', 'zh']).default('en'),
    category: z.enum(PRODUCT_CATEGORIES),
    summary: z.string(),
    order: z.number().default(0),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // v1 placeholder images live in /public/images/...; swap to astro:assets with real photos.
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    imageCredit: z.string().optional(),
    imageSource: z.string().url().optional(),
    imageLicense: z.string().optional(),
    // Sonic-tube joint types: Clamp-press / Hydraulic / Socket / Threaded / Sleeve
    jointTypes: z.array(z.string()).optional(),
    // Structured headline specs (all optional — never invent values).
    specs: z
      .object({
        diameter: z.string().optional(),
        wallThickness: z.string().optional(),
        material: z.string().optional(),
        jointType: z.string().optional(),
        length: z.string().optional(),
        application: z.string().optional(),
      })
      .optional(),
    // SKU table: each row is a purchasable variant. Grows as the catalog expands.
    variants: z.array(variantSchema).optional(),
    // Generic catch-all spec rows for anything not covered above.
    specTable: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
    applications: z.array(z.string()).optional(),
    standards: z.array(z.string()).optional(),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).optional(),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    // Content language. English files omit this; Chinese files set `lang: zh`.
    lang: z.enum(['en', 'zh']).default('en'),
    // Drives "feature international cases prominently" ordering.
    region: z.enum(['international', 'domestic']),
    country: z.string().optional(),
    location: z.string().optional(),
    projectType: z.string().optional(),
    date: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    imageCredit: z.string().optional(),
    imageSource: z.string().url().optional(),
    imageLicense: z.string().optional(),
    // Product slugs used on this project → rendered as links.
    productsUsed: z.array(z.string()).optional(),
    summary: z.string(),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).optional(),
  }),
});

export const collections = { products, cases };
