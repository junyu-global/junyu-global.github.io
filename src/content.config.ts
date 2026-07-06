import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Product category slugs. These map to the product lines in junyu.md §3.
 * Use the agreed English terms — do NOT machine-translate.
 */
export const PRODUCT_CATEGORIES = [
  'sonic-logging-tube',
  'rebar-coupler',
  'grouting-pipe',
  'cooling-pipe',
  'perforated-grouting-pipe',
  'corrugated-duct',
  'filter-pipe',
  'composite-pipe',
] as const;

/** Human-readable labels for each category (single source for nav/headings). */
export const CATEGORY_LABELS: Record<(typeof PRODUCT_CATEGORIES)[number], string> = {
  'sonic-logging-tube': 'Sonic Logging Tubes (CSL)',
  'rebar-coupler': 'Rebar Couplers',
  'grouting-pipe': 'Grouting Pipes',
  'cooling-pipe': 'Cooling Pipes',
  'perforated-grouting-pipe': 'Perforated Grouting Pipes',
  'corrugated-duct': 'Corrugated Ducts',
  'filter-pipe': 'Filter Pipes / Well Screens',
  'composite-pipe': 'Composite Pipes',
};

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
    category: z.enum(PRODUCT_CATEGORIES),
    summary: z.string(),
    order: z.number().default(0),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // v1 placeholder images live in /public/images/...; swap to astro:assets with real photos.
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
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
    // Product slugs used on this project → rendered as links.
    productsUsed: z.array(z.string()).optional(),
    summary: z.string(),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).optional(),
  }),
});

export const collections = { products, cases };
