import { TEMPLATE_CATALOG } from '../config/templateCatalog.js';

/** Ensure UI shows full catalog even if DB seed is outdated */
export function mergeTemplatesWithCatalog(apiTemplates = []) {
  const bySlug = new Map();

  apiTemplates.forEach((t) => {
    bySlug.set(t.slug, t);
  });

  TEMPLATE_CATALOG.forEach((cat) => {
    const existing = bySlug.get(cat.slug);
    const merged = {
      ...(existing || {}),
      _id: existing?._id || cat.slug,
      slug: cat.slug,
      name: cat.name,
      layout: cat.layout,
      category: cat.category,
      countryCode: cat.countryCode,
      countryLabel: cat.countryLabel,
      region: cat.region,
      flag: cat.flag,
      sortOrder: cat.sortOrder,
      defaultTheme: {
        primaryColor: cat.primary,
        secondaryColor: cat.secondary,
        backgroundColor: cat.bg,
        fontFamily: cat.font,
      },
    };
    bySlug.set(cat.slug, merged);
  });

  return [...bySlug.values()].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
}
